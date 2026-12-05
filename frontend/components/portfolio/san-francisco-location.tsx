import { MapPin } from "lucide-react";

/** A small decorative bridge; the location remains ordinary readable text. */
export function SanFranciscoLocation({ label }: { label: string }) {
  return (
    <p className="portfolio-meta portfolio-location">
      <MapPin className="portfolio-location-pin" aria-hidden="true" />
      <span>{label}</span>
      <svg
        className="portfolio-bridge"
        viewBox="0 0 64 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 22h58M16 27V5h4v22M44 27V5h4v22" />
        <path d="M3 19Q10 16 16 7M20 7Q32 28 44 7M48 7Q55 16 61 19" />
        <path d="M8 17v5m5-9v9m12-8v8m7-4v4m7-8v8m12-9v9m5-5v5M16 12h4m-4 7h4m24-7h4m-4 7h4" opacity=".7" />
        <path d="M5 29h10m9 0h16m9 0h10" opacity=".35" />
        <circle className="portfolio-bridge-light" cx="4" cy="21" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    </p>
  );
}
