import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site-config";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.secondaryLine}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "1200px",
        height: "630px",
        backgroundColor: "#FAF6EA",
        color: "#0F1C36",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        border: "12px solid #0F1C36",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "1px solid #D9D0BB",
          paddingBottom: "24px",
          fontSize: "20px",
          letterSpacing: "0.08em",
          color: "#4B5568",
        }}
      >
        <span>{SITE_CONFIG.name.toUpperCase()}</span>
        <span>BENGALURU</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            width: "48px",
            height: "4px",
            backgroundColor: "#B5412C",
            marginBottom: "22px",
          }}
        />
        <div
          style={{
            fontSize: "58px",
            lineHeight: 1.12,
            fontWeight: 600,
            fontFamily: "Georgia, serif",
          }}
        >
          {SITE_CONFIG.secondaryLine}
        </div>
        <div
          style={{
            width: "260px",
            height: "2px",
            backgroundColor: "#B08A3E",
            marginTop: "24px",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #D9D0BB",
          paddingTop: "20px",
          fontSize: "18px",
          color: "#4B5568",
        }}
      >
        <span>{SITE_CONFIG.descriptor}</span>
        <span>{SITE_CONFIG.phone.display}</span>
      </div>
    </div>,
    { ...size }
  );
}
