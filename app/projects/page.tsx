"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSession } from "../services/apiService";
import Projects from "../Pages/Projects.jsx";

export default function ProjectsPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [sessionError, setSessionError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      try {
        const session = await getSession();

        if (!isMounted) return;

        if (session?.authenticated && session.user) {
          setAuthorized(true);
        } else {
          router.replace("/login");
        }
      } catch (error) {
        if (isMounted) {
          setSessionError(
            error instanceof Error
              ? `Unable to verify your session: ${error.message}`
              : "Unable to verify your session."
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

  if (checkingSession) {
    return <main className="login-checking">Checking session...</main>;
  }

  if (sessionError) {
    return (
      <main className="login-checking" role="alert">
        <p>{sessionError}</p>
        <Link href="/login">Return to sign in</Link>
      </main>
    );
  }

  if (!authorized) {
    return <main className="login-checking">Redirecting to sign in...</main>;
  }

  return <Projects />;
}
