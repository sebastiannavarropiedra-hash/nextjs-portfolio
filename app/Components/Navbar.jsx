"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getSession, logout } from "../services/apiService";
import { runNavbarAuthAction } from "../services/authNavigation.cjs";
import "../Styles/Navbar.css";

const readThemePreference = () => {
  const preference = window.localStorage.getItem("theme");
  return preference === "light" || preference === "dark"
    ? preference
    : "system";
};

const subscribeThemePreference = (callback) => {
  const handleStorage = (event) => {
    if (event.key === "theme" || event.key === null) callback();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener("theme-change", callback);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("theme-change", callback);
  };
};

const subscribeSystemPreference = (callback) => {
  const colorPreference = window.matchMedia("(prefers-color-scheme: dark)");
  colorPreference.addEventListener("change", callback);
  return () => colorPreference.removeEventListener("change", callback);
};

const readSystemDarkMode = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches;

const readServerThemePreference = () => "loading";

// Barra compartida; la página actual se marca con la propiedad "active".
export default function Navbar({ active }) {
  const themePreference = useSyncExternalStore(
    subscribeThemePreference,
    readThemePreference,
    readServerThemePreference
  );
  const systemDarkMode = useSyncExternalStore(
    subscribeSystemPreference,
    readSystemDarkMode,
    () => false
  );
  const [authenticated, setAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const themeReady = themePreference !== "loading";
  const darkMode =
    themePreference === "dark" ||
    (themePreference === "system" && systemDarkMode);

  useEffect(() => {
    if (!themeReady) return;

    const colorScheme = document.querySelector('meta[name="color-scheme"]');
    colorScheme?.setAttribute(
      "content",
      themePreference === "system" ? "light dark" : themePreference
    );
    document.documentElement.classList.toggle("dark-mode", darkMode);
  }, [darkMode, themePreference, themeReady]);

  const handleThemeToggle = () => {
    const nextTheme = darkMode ? "light" : "dark";
    const systemTheme = systemDarkMode ? "dark" : "light";
    const nextPreference = nextTheme === systemTheme ? "system" : nextTheme;

    if (nextPreference === "system") {
      localStorage.removeItem("theme");
    } else {
      localStorage.setItem("theme", nextPreference);
    }
    window.dispatchEvent(new Event("theme-change"));
  };

  useEffect(() => {
    let isMounted = true;

    getSession()
      .then((session) => {
        if (isMounted) {
          setAuthenticated(Boolean(session?.authenticated && session.user));
        }
      })
      .catch(() => {
        if (isMounted) {
          setAuthenticated(false);
          setAuthError(
            "Could not verify your session. Please try logging in again."
          );
        }
      })
      .finally(() => {
        if (isMounted) setAuthLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAuthClick = async () => {
    if (authLoading || authBusy) return;

    setAuthBusy(true);
    setAuthError("");

    try {
      const nextAuthenticated = await runNavbarAuthAction({
        authenticated,
        pathname: pathname || "/",
        push: (href) => router.push(href),
        replace: (href) => router.replace(href),
        signOut: logout,
        refresh: () => router.refresh(),
      });
      setAuthenticated(nextAuthenticated);
    } catch {
      setAuthError("Could not sign out. Please try again.");
    } finally {
      setAuthBusy(false);
    }
  };

  // Los enlaces llevan a cada sección del portafolio.
  return (
    <div className="nav-container">
      <nav className="navbar">
        <div className="nav-background">
          <ul className="nav-list Upperborder ">
            <li className={active === "Home" ? "nav-item active " : "nav-item"}>
              <Link href="/">
                <i className="fa-solid fa-house" aria-hidden="true"></i>Home
              </Link>
            </li>
            <li
              className={active === "Aboutme" ? "nav-item active" : "nav-item"}
            >
              <Link href="/Aboutme">
                <i className="fa-solid fa-user" aria-hidden="true"></i>About
              </Link>
            </li>
            <li
              className={active === "Projects" ? "nav-item active" : "nav-item"}
            >
              <Link href="/Projects">
                <i className="fa-solid fa-briefcase" aria-hidden="true"></i>
                Projects
              </Link>
            </li>
            <li
              className={active === "Contact" ? "nav-item active" : "nav-item"}
            >
              <Link href="/contact">
                <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                Contact
              </Link>
            </li>
            <li className="theme-toggle">
              <button
                type="button"
                className="btn"
                onClick={handleThemeToggle}
                aria-label={
                  themePreference === "system" || !themeReady
                    ? `Switch to ${darkMode ? "light" : "dark"} theme`
                    : "Use system theme"
                }
                title={
                  themePreference === "system" || !themeReady
                    ? `Switch to ${darkMode ? "light" : "dark"} theme`
                    : "Use system theme"
                }
              >
                {darkMode ? (
                  <i className="fa-solid fa-sun" aria-hidden="true"></i>
                ) : (
                  <i className="fa-solid fa-moon" aria-hidden="true"></i>
                )}
              </button>
            </li>
            <li className="nav-item nav-auth-item">
              <button
                type="button"
                className="nav-login"
                onClick={handleAuthClick}
                disabled={authLoading || authBusy}
                aria-busy={authLoading || authBusy}
                aria-label={
                  authLoading
                    ? "Checking session"
                    : authBusy
                    ? "Updating session"
                    : authenticated
                    ? "Log out"
                    : "Log in"
                }
              >
                {authLoading || authBusy
                  ? "..."
                  : authenticated
                  ? "Log out"
                  : "Log in"}
              </button>
              {authError && (
                <span className="nav-auth-error" role="alert">
                  {authError}
                </span>
              )}
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}
