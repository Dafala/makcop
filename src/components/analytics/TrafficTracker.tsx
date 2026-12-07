import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const allowedPages = new Set([
  "/",
  "/about",
  "/about-cop",
  "/knowledge-hub",
  "/patterns",
  "/community",
  "/events",
  "/survey",
  "/publications",
  "/contact",
  "/register/q4-2026"
]);

export default function TrafficTracker() {
  const { pathname } = useLocation();
  const previous = useRef("");

  useEffect(() => {
    const pagePath =
      pathname.replace(/\/+$/, "") || "/";

    if (previous.current === pagePath) return;

    previous.current = pagePath;

    if (!allowedPages.has(pagePath)) return;

    if (navigator.doNotTrack === "1") return;

    fetch("/api/community/traffic/page-view", {
      method: "POST",
      credentials: "omit",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ pagePath }),
      referrerPolicy: "no-referrer",
      keepalive: true
    }).catch(() => {
      // Analytics must not interrupt website navigation.
    });

  }, [pathname]);

  return null;
}
