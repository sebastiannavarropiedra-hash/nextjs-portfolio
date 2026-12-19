// Direct sign-ins go to the protected dashboard, not the public projects page.
const DEFAULT_AUTH_RETURN_TO = "/dashboard";

function getSafeReturnTo(value) {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(value) ||
    /^\/login(?:[/?#]|$)/i.test(value)
  ) {
    return DEFAULT_AUTH_RETURN_TO;
  }

  return value;
}

function createLoginHref(returnTo) {
  const safeReturnTo = getSafeReturnTo(returnTo);
  return `/login?returnTo=${encodeURIComponent(safeReturnTo)}`;
}

async function runNavbarAuthAction({
  authenticated,
  pathname,
  push,
  replace,
  signOut,
  refresh,
}) {
  if (!authenticated) {
    if (pathname !== "/login") push(createLoginHref(pathname));
    return false;
  }

  await signOut();

  if (pathname === "/dashboard") {
    replace(createLoginHref(pathname));
  } else {
    refresh();
  }

  return false;
}

exports.DEFAULT_AUTH_RETURN_TO = DEFAULT_AUTH_RETURN_TO;
exports.getSafeReturnTo = getSafeReturnTo;
exports.createLoginHref = createLoginHref;
exports.runNavbarAuthAction = runNavbarAuthAction;
