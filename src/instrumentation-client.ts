import posthog from "posthog-js";
import { isPersonaKey, defaultPersona } from "@/content/personas";

const projectToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

// Persona comes from the landing URL (?p=founder). The home page without a
// param is the default persona. Other pages carry no persona.
function currentPersona(): string | undefined {
  const p = new URLSearchParams(window.location.search).get("p");
  if (p && isPersonaKey(p)) return p;
  return window.location.pathname === "/" ? defaultPersona : undefined;
}

if (projectToken && host) {
  posthog.init(projectToken, {
    api_host: host,
    defaults: "2026-08-30",
    // No cookies or local storage, so no consent banner is needed for analytics.
    cookieless_mode: "always",
    // Stamp the persona on every event instead of relying on stored properties.
    before_send: (event) => {
      if (event) {
        const persona = currentPersona();
        if (persona) event.properties = { ...event.properties, persona };
      }
      return event;
    },
  });

  // One conversion event for every booking link on the site.
  document.addEventListener(
    "click",
    (e) => {
      const link = (e.target as Element | null)?.closest?.("a[href*='cal.com']");
      if (!link) return;
      const section = link.closest("section[id]")?.id ?? (link.closest("header") ? "nav" : "footer");
      // The link leaves the page, so send now with a beacon instead of queueing.
      posthog.capture(
        "cta_click",
        { location: section, label: link.textContent?.trim() },
        { transport: "sendBeacon", send_instantly: true },
      );
    },
    { capture: true },
  );
}
