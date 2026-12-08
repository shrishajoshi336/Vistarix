import { ImageResponse } from "next/og";
import { getOgFonts } from "@/lib/og-fonts";
import { SITE_CONFIG } from "@/lib/site-config";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || SITE_CONFIG.secondaryLine).slice(0, 90);
  const eyebrow = (searchParams.get("eyebrow") || SITE_CONFIG.shortName).slice(0, 48);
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
          alignItems: "center",
          borderBottom: "1px solid #D8CEBC",
          paddingBottom: "24px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            }}
          >
            {SITE_CONFIG.wordmark}
          </span>
          <span
            style={{
              fontSize: "14px",
              letterSpacing: "0.02em",
              color: "#4A5260",
              marginTop: "6px",
            }}
          >
            Consulting Services
          </span>
        </div>
        <span
          style={{
            fontSize: "16px",
            color: "#4A3308",
            border: "1px solid #D8CEBC",
            backgroundColor: "#EFE4CA",
            borderRadius: "999px",
            padding: "8px 18px",
          }}
        >
          {eyebrow}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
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
            fontSize: title.length > 52 ? "50px" : "58px",
            lineHeight: 1.1,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            color: "#0E1B33",
          }}
        >
          {title}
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
          alignItems: "center",
          borderTop: "1px solid #D8CEBC",
          paddingTop: "20px",
          fontSize: "18px",
          color: "#4A5260",
        }}
      >
        <span>{SITE_CONFIG.descriptor}</span>
        <span>
          {SITE_CONFIG.address.city}, {SITE_CONFIG.phone.display}
        </span>
      </div>
    </div>,
    { width: 1200, height: 630, fonts }
  );
}
