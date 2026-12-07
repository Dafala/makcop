import { useEffect } from "react";

const allowedEvents = new Set([
  "webinar_registration_page",
  "webinar_registration_click",
  "zoom_click",
  "knowledge_video_click",
  "survey_click",
  "resource_download",
  "external_resource_click"
]);

export function trackEngagement(eventType: string) {
  if (!allowedEvents.has(eventType)) return;

  if (navigator.doNotTrack === "1") return;

  fetch("/api/community/engagement", {
    method: "POST",
    credentials: "omit",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ eventType }),
    keepalive: true,
    referrerPolicy: "no-referrer"
  }).catch(() => {});
}

export default function EngagementTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;

      const explicit = event.target.closest(
        "[data-engagement]"
      );

      if (explicit) {
        const type = explicit.getAttribute(
          "data-engagement"
        );

        if (type && allowedEvents.has(type)) {
          trackEngagement(type);
          return;
        }
      }

      const anchor = event.target.closest("a[href]");

      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }

      let url: URL;

      try {
        url = new URL(anchor.href);
      } catch {
        return;
      }

      const host = url.hostname.toLowerCase();
      const path = url.pathname;
      const current = window.location.pathname;

      const local = url.origin === window.location.origin;

      const zoom =
        host === "zoom.us" ||
        host.endsWith(".zoom.us");

      const youtube =
        host === "youtu.be" ||
        host === "youtube.com" ||
        host.endsWith(".youtube.com");

      const googleForm =
        host === "forms.gle" ||
        (
          host === "docs.google.com" &&
          path.startsWith("/forms/")
        );

      if (local && path.startsWith("/register/")) {
        trackEngagement("webinar_registration_page");

      } else if (zoom) {
        trackEngagement("zoom_click");

      } else if (googleForm &&
                 current.startsWith("/register/")) {
        trackEngagement("webinar_registration_click");

      } else if (googleForm &&
                 current.startsWith("/survey")) {
        trackEngagement("survey_click");

      } else if (youtube) {
        trackEngagement("knowledge_video_click");

      } else if (
        local &&
        /^\/api\/community\/resources\/files\/[0-9]+$/.test(path)
      ) {
        trackEngagement("resource_download");

      } else if (
        !local &&
        url.protocol === "https:" &&
        current === "/community/resources"
      ) {
        trackEngagement("external_resource_click");
      }
    }

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  return null;
}
