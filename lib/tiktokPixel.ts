export const TIKTOK_PIXEL_ID = "DCP2ITJC77U0K7TNO9SG";

declare global {
  interface Window {
    ttq?: {
      page: () => void;
      track: (eventName: string, params?: Record<string, unknown>) => void;
      identify?: (params: Record<string, unknown>) => void;
    };
  }
}

export function trackTikTokEvent(
  eventName: string,
  params?: Record<string, unknown>
) {
  if (
    typeof window !== "undefined" &&
    window.ttq &&
    typeof window.ttq.track === "function"
  ) {
    if (params) {
      window.ttq.track(eventName, params);
    } else {
      window.ttq.track(eventName);
    }
  }
}
