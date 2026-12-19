"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, login } from "../services/apiService";
import {
  DEFAULT_AUTH_RETURN_TO,
  getSafeReturnTo,
} from "../services/authNavigation.cjs";
import ParticlesBackground from "../Components/ParticlesBackground";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./login.css";

// Esta pantalla permite iniciar sesión y redirige a la persona si ya tiene una.
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  // Al entrar, revisamos una vez si el navegador ya tiene una sesión válida.
  useEffect(() => {
    let isMounted = true;
    const returnTo = getSafeReturnTo(
      new URLSearchParams(window.location.search).get("returnTo")
    );

    const checkSession = async () => {
      try {
        const session = await getSession();
        const { authenticated, user } = session ?? {};

        if (isMounted && authenticated && user) {
          router.replace(returnTo);
          router.refresh();
        }
      } catch (sessionError) {
        if (isMounted) {
          setError(
            sessionError instanceof Error
              ? `Unable to check your session: ${sessionError.message}`
              : "Unable to check your session."
          );
        }
      } finally {
        if (isMounted) {
          setCheckingSession(false);
        }
      }
    };

    void checkSession();

    return () => {
      isMounted = false;
    };
  }, [router]);

  // Envía el correo y la contraseña; el servidor guarda la sesión en una cookie.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      const returnTo = getSafeReturnTo(
        new URLSearchParams(window.location.search).get("returnTo") ||
          DEFAULT_AUTH_RETURN_TO
      );
      router.replace(returnTo);
      router.refresh();
    } catch (loginError) {
      setError(
        loginError instanceof Error ? loginError.message : "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // Mientras se revisa la cookie, evitamos mostrar el formulario antes de tiempo.
  if (checkingSession) {
    return <main className="login-checking">Checking session...</main>;
  }

  return (
    <div className="LoginContainer">
      <ParticlesBackground />

      <Navbar active="Login" />

      <div className="LoginContent">
        <main className="login-page">
          <form className="login-card" onSubmit={handleSubmit}>
            <h1>Welcome back</h1>
            <p className="login-subtitle">
              Sign in to access the user-management dashboard.
            </p>
            <p className="login-subtitle">
              For testing you can use the next users:
            </p>
            <p className="login-subtitle">
              DEMO_READER=lamicok750@bonuscable.com DEMO_READER=JzWM3knnx8FCzKu
              DEMO_EDITOR=nopobi3305@bonuscable.com DEMO_EDITOR=JzWM3knnx8FCzKu
            </p>

            <div className="login-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button className="login-button" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </main>

        <div />

        <Footer />
        <div />
      </div>
    </div>
  );
}
