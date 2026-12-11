import { ImageResponse } from "next/og";
import { hero, site } from "@/data/site";

// The preview card shown when the site is shared on LinkedIn, WhatsApp, X, etc.
export const alt = `${site.name}: ${hero.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0e14",
          color: "#f2f4f7",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="120" height="68" viewBox="-4 -12 178 100">
            <g fill="#e6e8ec">
              <polygon points="0,0 49,37 44,51 15,30 15,67 0,80" />
              <polygon points="63,52 77,42 77,67 63,78" />
              <polygon points="99,7 166,7 152,19 108,19 100,27 106,33 147,33 168,52 144,74 77,74 95,59 142,59 149,52.5 142,46 95,46 83,30" />
            </g>
            <polygon fill="#2f7bff" points="10,86 56.5,44.5 116,-9 59.5,47.5" />
          </svg>
          <div style={{ fontSize: 34, color: "#a0a9b8" }}>{site.name}</div>
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, color: "#2f7bff", lineHeight: 1.05, maxWidth: 980 }}>
          {hero.headline}
        </div>
        <div style={{ fontSize: 28, color: "#a0a9b8" }}>
          Fast websites · Booking systems · Automations
        </div>
      </div>
    ),
    { ...size },
  );
}
