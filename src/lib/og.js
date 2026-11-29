import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

export function renderPortfolioOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101114",
          color: "#F5F5F5",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #272830",
            paddingBottom: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "22px",
              color: "#A1A1AA",
              letterSpacing: "0.02em",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#8B5CF6",
              }}
            />
            <span>{siteConfig.location.display}</span>
          </div>

          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "#1B1C22",
              border: "1px solid #272830",
              color: "#A1A1AA",
              fontSize: "18px",
            }}
          >
            Portfolio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#F5F5F5",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "36px",
              fontWeight: 400,
              letterSpacing: "-0.015em",
              color: "#A1A1AA",
            }}
          >
            {siteConfig.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #272830",
            paddingTop: "28px",
            fontSize: "20px",
            color: "#A1A1AA",
          }}
        >
          <div style={{ display: "flex" }}>React &middot; Next.js &middot; JavaScript</div>
          <div style={{ display: "flex", color: "#8B5CF6" }}>
            {siteConfig.url.replace(/^https?:\/\//, "")}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
