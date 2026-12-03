import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site-config";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || SITE_CONFIG.secondaryLine).slice(0, 90);
  const eyebrow = (searchParams.get("eyebrow") || SITE_CONFIG.shortName).slice(0, 48);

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
          alignItems: "center",
          borderBottom: "1px solid #D9D0BB",
          paddingBottom: "24px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              fontFamily: "Georgia, serif",
            }}
          >
            {SITE_CONFIG.wordmark}
          </span>
          <span
            style={{
              fontSize: "14px",
              letterSpacing: "0.14em",
              color: "#4B5568",
              marginTop: "6px",
            }}
          >
            CONSULTING SERVICES
          </span>
        </div>
        <span
          style={{
            fontSize: "16px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#4B5568",
            border: "1px solid #D9D0BB",
            backgroundColor: "#FFFCF2",
            padding: "8px 16px",
          }}
        >
          {eyebrow}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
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
            fontSize: title.length > 52 ? "50px" : "58px",
            lineHeight: 1.12,
            fontWeight: 600,
            fontFamily: "Georgia, serif",
            color: "#0F1C36",
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: "260px",
            height: "2px",
            backgroundColor: "#B08A3E",
            marginTop: "24px",
          }}
        />
        <div
          style={{
            width: "260px",
            height: "1px",
            backgroundColor: "#B08A3E",
            marginTop: "4px",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #D9D0BB",
          paddingTop: "20px",
          fontSize: "18px",
          color: "#4B5568",
        }}
      >
        <span>{SITE_CONFIG.descriptor}</span>
        <span>
          {SITE_CONFIG.address.city} · {SITE_CONFIG.phone.display}
        </span>
      </div>
    </div>,
    { width: 1200, height: 630 }
  );
}
