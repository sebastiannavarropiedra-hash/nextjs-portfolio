"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, login } from "../services/apiService";
import ParticlesBackground from "../Components/ParticlesBackground";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./login.css";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      try {
        const session = await getSession();
        const { authenticated, user } = session ?? {};

        if (isMounted && authenticated && user) {
          router.replace("/Projects");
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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      router.replace("/Projects");
      router.refresh();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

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
            <p className="login-subtitle">Sign in to manage your portfolio users.</p>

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

            {error && <p className="login-error" role="alert">{error}</p>}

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
