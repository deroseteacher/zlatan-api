import posthog from "posthog-js";

let isInitialized = false;

export function initPostHog() {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

  if (typeof window === "undefined" || !key || isInitialized) {
    return;
  }

  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com",
    capture_pageview: true
  });
  isInitialized = true;
}

export function captureEvent(name: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined" || !isInitialized) {
    return;
  }

  posthog.capture(name, properties);
}
