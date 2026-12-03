"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getSession, logout } from "../services/apiService";
import { runNavbarAuthAction } from "../services/authNavigation.cjs";
import "../Styles/Navbar.css";

// Barra compartida; la página actual se marca con la propiedad "active".
export default function Navbar({ active }) {
  const [darkMode, setDarkMode] = useState(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  // La preferencia se lee cuando ya estamos en el navegador.
  useEffect(() => {
    setDarkMode(localStorage.getItem("theme") === "dark");
  }, []);

  // Aplica el tema elegido y lo recuerda para la próxima visita.
  useEffect(() => {
    if (darkMode === null) return;

    document.documentElement.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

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
          setAuthError("Could not verify your session. Please try logging in again.");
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
              <Link href="/"><i className="fa-solid fa-house" aria-hidden="true"></i>Home</Link>
            </li>
            <li className={active === "Aboutme" ? "nav-item active" : "nav-item"}>
              <Link href="/Aboutme"><i className="fa-solid fa-user" aria-hidden="true"></i>About</Link>
            </li>
            <li className={active === "Projects" ? "nav-item active" : "nav-item"}>
              <Link href="/Projects"><i className="fa-solid fa-briefcase" aria-hidden="true"></i>Projects</Link>
            </li>
            <li className={active === "Contact" ? "nav-item active" : "nav-item"}>
              <Link href="/contact"><i className="fa-solid fa-envelope" aria-hidden="true"></i>Contact</Link>
            </li>
            <li className="theme-toggle">
              <button type="button" className="btn" onClick={() => setDarkMode((enabled) => !enabled)}>
                {darkMode ? <i className="fa-solid fa-sun" aria-hidden="true"></i> : <i className="fa-solid fa-moon" aria-hidden="true"></i>}
              </button>
            </li>
            <li className="nav-item nav-auth-item">
              <button
                type="button"
                className="nav-login"
                onClick={handleAuthClick}
                disabled={authLoading || authBusy}
                aria-busy={authLoading || authBusy}
                aria-label={authLoading ? "Checking session" : authBusy ? "Updating session" : authenticated ? "Log out" : "Log in"}
              >
                {authLoading || authBusy ? "..." : authenticated ? "Log out" : "Log in"}
              </button>
              {authError && <span className="nav-auth-error" role="alert">{authError}</span>}
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}