import { ImageResponse } from "next/og";
import { getOgFonts } from "@/lib/og-fonts";
import { SITE_CONFIG } from "@/lib/site-config";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.secondaryLine}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const fonts = await getOgFonts();

  return new ImageResponse(
    <div
      style={{
        width: "1200px",
        height: "630px",
        backgroundColor: "#F4F0E8",
        color: "#0E1B33",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        border: "12px solid #0E1B33",
        fontFamily: '"IBM Plex Sans", sans-serif',
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "1px solid #D8CEBC",
          paddingBottom: "24px",
          fontSize: "20px",
          color: "#4A5260",
        }}
      >
        <span>{SITE_CONFIG.name}</span>
        <span>Bengaluru</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            width: "52px",
            height: "4px",
            backgroundColor: "#B89146",
            marginBottom: "22px",
          }}
        />
        <div
          style={{
            fontSize: "58px",
            lineHeight: 1.1,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
          }}
        >
          {SITE_CONFIG.secondaryLine}
        </div>
        <div
          style={{
            width: "220px",
            height: "2px",
            backgroundColor: "#9E3424",
            marginTop: "24px",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #D8CEBC",
          paddingTop: "20px",
          fontSize: "18px",
          color: "#4A5260",
        }}
      >
        <span>{SITE_CONFIG.descriptor}</span>
        <span>{SITE_CONFIG.phone.display}</span>
      </div>
    </div>,
    { ...size, fonts }
  );
}
