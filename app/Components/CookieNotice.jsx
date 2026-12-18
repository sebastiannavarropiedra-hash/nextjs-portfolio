"use client";

import { useSyncExternalStore } from "react";
import "../Styles/CookieNotice.css";

const DISMISSED_KEY = "portfolio-cookie-notice-dismissed";
const CHANGE_EVENT = "cookie-notice-change";
let dismissedInCurrentSession = false;

const subscribeToDismissal = (callback) => {
  const handleStorage = (event) => {
    if (event.key === DISMISSED_KEY || event.key === null) {
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
};

const readDismissal = () => {
  if (dismissedInCurrentSession) {
    return true;
  }

  try {
    return window.localStorage.getItem(DISMISSED_KEY) === "true";
  } catch (error) {
    console.error("Could not read the cookie notice preference", error);
    return false;
  }
};

const readServerDismissal = () => true;

export default function CookieNotice() {
  const isDismissed = useSyncExternalStore(
    subscribeToDismissal,
    readDismissal,
    readServerDismissal
  );

  const dismissNotice = () => {
    dismissedInCurrentSession = true;

    try {
      window.localStorage.setItem(DISMISSED_KEY, "true");
    } catch (error) {
      console.error("Could not save the cookie notice preference", error);
    }

    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  if (isDismissed) {
    return null;
  }

  return (
    <aside className="cookie-notice" aria-labelledby="cookie-notice-title">
      <div className="cookie-notice__content">
        <h2 id="cookie-notice-title">Privacy &amp; cookies</h2>
        <p>
          We use an essential session cookie to keep your dashboard sign-in
          active. This browser also stores your theme and this notice preference
          in local storage. No analytics or advertising cookies are configured.
        </p>
      </div>
      <button
        className="cookie-notice__dismiss"
        type="button"
        onClick={dismissNotice}
      >
        Got it
      </button>
    </aside>
  );
}
