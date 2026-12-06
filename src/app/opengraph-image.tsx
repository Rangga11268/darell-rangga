import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Darell Rangga — Fullstack & AI Systems Engineer | Portfolio";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#09090b",
        color: "#fafafa",
        padding: "48px 56px",
        position: "relative",
        fontFamily: "sans-serif",
      }}
    >
      {/* Subtle Inner Studio Frame */}
      <div
        style={{
          position: "absolute",
          inset: "20px",
          border: "1px solid #27272a",
          borderRadius: "24px",
          display: "flex",
        }}
      />

      {/* Top Metadata Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          padding: "0 12px",
          fontSize: 18,
          color: "#a1a1aa",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
        }}
      >
        <span>darellrangga.me</span>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "#e4e4e7",
          }}
        >
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "9999px",
              backgroundColor: "#10b981",
              display: "flex",
            }}
          />
          <span>Portfolio // 2026</span>
        </div>
        <span>Indonesia</span>
      </div>

      {/* Center Safe-Zone Focal Block (looks crisp even in 1:1 Google Search crop) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          maxWidth: "580px",
          textAlign: "center",
        }}
      >
        {/* DR Monogram Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "76px",
            height: "76px",
            borderRadius: "20px",
            backgroundColor: "#fafafa",
            color: "#09090b",
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: "-0.04em",
          }}
        >
          DR
        </div>

        {/* Name — clean 2-line or single-block hierarchy with zero overlap */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span
            style={{
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              color: "#fafafa",
              textTransform: "uppercase",
            }}
          >
            Darell Rangga
          </span>
          <span
            style={{
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "0.08em",
              lineHeight: 1.3,
              color: "#a1a1aa",
              textTransform: "uppercase",
            }}
          >
            Fullstack &amp; AI Systems Engineer
          </span>
        </div>

        {/* Minimal Stack Pills inside center safe-zone */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginTop: "6px",
          }}
        >
          {["Next.js", "Python", "Rust", "Laravel"].map((tag) => (
            <span
              key={tag}
              style={{
                padding: "6px 14px",
                borderRadius: "9999px",
                border: "1px solid #27272a",
                backgroundColor: "#18181b",
                color: "#e4e4e7",
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Proof Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          padding: "0 12px",
          fontSize: 16,
          color: "#71717a",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        <span>Juara 1 IT Bootcamp &apos;26</span>
        <span>SINTA 3 Research</span>
        <span>12+ Production Systems</span>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
