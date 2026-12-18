"use client";

import { useEffect, useRef, useState } from "react";
import "../Styles/ScrollToTop.css";

export default function ScrollToTop() {
  const sentinelRef = useRef(null);
  const buttonRef = useRef(null);
  const hasScrolledRef = useRef(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }

        hasScrolledRef.current = !entry.isIntersecting;
        setIsVisible(
          hasScrolledRef.current || document.activeElement === buttonRef.current
        );
      },
      { rootMargin: "200px 0px 0px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  };

  const handleBlur = () => {
    if (!hasScrolledRef.current) {
      setIsVisible(false);
    }
  };

  return (
    <>
      <span
        className="scroll-to-top-sentinel"
        ref={sentinelRef}
        aria-hidden="true"
      />
      <button
        className={`scroll-to-top-button${isVisible ? " is-visible" : ""}`}
        ref={buttonRef}
        type="button"
        aria-label="Scroll to top"
        aria-hidden={!isVisible}
        tabIndex={isVisible ? 0 : -1}
        onClick={handleScrollToTop}
        onBlur={handleBlur}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          fill="currentColor"
          viewBox="0 0 16 16"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fillRule="evenodd"
            d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-7.5 3.5a.5.5 0 0 1-1 0V5.707L5.354 7.854a.5.5 0 1 1-.708-.708l3-3a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.707z"
          />
        </svg>
      </button>
    </>
  );
}
