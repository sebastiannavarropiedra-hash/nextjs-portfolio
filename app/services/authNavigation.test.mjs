import assert from "node:assert/strict";
import test from "node:test";
import {
  createLoginHref,
  getSafeReturnTo,
  runNavbarAuthAction,
} from "./authNavigation.cjs";

test("keeps valid in-app destinations after login", () => {
  for (const pathname of [
    "/",
    "/Aboutme",
    "/projects",
    "/dashboard",
    "/contact",
  ]) {
    assert.equal(getSafeReturnTo(pathname), pathname);
  }
});

test("rejects external, malformed, and login-loop return destinations", () => {
  for (const pathname of [
    "https://example.com",
    "//example.com",
    "javascript:alert(1)",
    "/\\example.com",
    "/login?returnTo=/dashboard",
  ]) {
    assert.equal(getSafeReturnTo(pathname), "/dashboard");
  }
});

test("encodes the internal destination in the login URL", () => {
  assert.equal(createLoginHref("/Aboutme"), "/login?returnTo=%2FAboutme");
});

test("login action opens the login form with the current destination", async () => {
  const navigations = [];
  let signOutCalled = false;

  const nextAuthenticated = await runNavbarAuthAction({
    authenticated: false,
    pathname: "/Aboutme",
    push: (href) => navigations.push(href),
    replace: () => assert.fail("login should use push"),
    signOut: async () => {
      signOutCalled = true;
    },
    refresh: () => assert.fail("login should not refresh"),
  });

  assert.equal(nextAuthenticated, false);
  assert.deepEqual(navigations, ["/login?returnTo=%2FAboutme"]);
  assert.equal(signOutCalled, false);
});

test("logout calls the backend and returns protected dashboard to login", async () => {
  const navigations = [];
  let signOutCalled = false;

  await runNavbarAuthAction({
    authenticated: true,
    pathname: "/dashboard",
    push: () => assert.fail("protected logout should replace the route"),
    replace: (href) => navigations.push(href),
    signOut: async () => {
      signOutCalled = true;
    },
    refresh: () => assert.fail("protected logout should return to login"),
  });

  assert.equal(signOutCalled, true);
  assert.deepEqual(navigations, ["/login?returnTo=%2Fdashboard"]);
});

test("logout from a public Projects page refreshes that page", async () => {
  let refreshCalled = false;

  await runNavbarAuthAction({
    authenticated: true,
    pathname: "/projects",
    push: () => assert.fail("public logout should not navigate to login"),
    replace: () => assert.fail("public logout should not replace the route"),
    signOut: async () => {},
    refresh: () => {
      refreshCalled = true;
    },
  });

  assert.equal(refreshCalled, true);
});

test("failed logout does not navigate or refresh", async () => {
  let navigationCalled = false;
  let refreshCalled = false;

  await assert.rejects(
    runNavbarAuthAction({
      authenticated: true,
      pathname: "/dashboard",
      push: () => {
        navigationCalled = true;
      },
      replace: () => {
        navigationCalled = true;
      },
      signOut: async () => {
        throw new Error("Backend unavailable");
      },
      refresh: () => {
        refreshCalled = true;
      },
    }),
    /Backend unavailable/
  );

  assert.equal(navigationCalled, false);
  assert.equal(refreshCalled, false);
});
