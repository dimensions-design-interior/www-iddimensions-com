declare global {
  interface Window {
    dataLayer?: unknown[][];
  }
}

const measurementId = "G-SNJ7K2D1ZZ"; 

let initialized = false;

export function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args);
}

export function initAnalytics() {
  if (typeof window === "undefined" || initialized) return;

  initialized = true;

  window.dataLayer = window.dataLayer || [];

  const scriptExists = document.querySelector(
    `script[src*="googletagmanager.com/gtag/js?id=${measurementId}"]`
  );

  if (!scriptExists) {
    const script = document.createElement("script");

    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;

    document.head.appendChild(script);
  }

  gtag("js", new Date());

  // Disable automatic page views.
  // Page views will be tracked manually on route changes.
  gtag("config", measurementId, {
    send_page_view: false,
  });
}

export function trackPageView(path: string) {
  if (typeof window === "undefined") return;

  gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(
  name: string,
  params?: Record<string, unknown>
) {
  if (typeof window === "undefined") return;

  gtag("event", name, params ?? {});
}
