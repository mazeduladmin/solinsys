import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Solinsys Technology — Solution & Innovation for Systems";

/** Generated social preview — no external assets, always in sync with the brand. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#071426",
          backgroundImage:
            "radial-gradient(ellipse 60% 70% at 12% 0%, rgba(37,99,235,0.55), transparent 60%), radial-gradient(ellipse 50% 60% at 95% 15%, rgba(124,58,237,0.45), transparent 60%), radial-gradient(ellipse 45% 55% at 75% 100%, rgba(34,211,238,0.28), transparent 65%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Header: mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 44 44">
            <defs>
              <linearGradient id="og-stroke" x1="4" y1="4" x2="40" y2="40">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="52%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
              <linearGradient id="og-node" x1="12" y1="10" x2="34" y2="36">
                <stop offset="0%" stopColor="#67E8F9" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
            </defs>
            <path
              d="M22 2.6 38.4 12.1v19L22 40.6 5.6 31.2v-19L22 2.6Z"
              fill="none"
              stroke="url(#og-stroke)"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M22 22 22 9.4" stroke="url(#og-stroke)" strokeWidth="2" />
            <path d="M22 22 11.2 28.2" stroke="url(#og-stroke)" strokeWidth="2" />
            <path d="M22 22 32.8 28.2" stroke="url(#og-stroke)" strokeWidth="2" />
            <circle cx="22" cy="22" r="4.4" fill="url(#og-node)" />
            <circle cx="22" cy="9.4" r="2.5" fill="url(#og-node)" />
            <circle cx="11.2" cy="28.2" r="2.5" fill="url(#og-node)" />
            <circle cx="32.8" cy="28.2" r="2.5" fill="url(#og-node)" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1.2 }}>
              Solinsys
            </span>
            <span
              style={{
                fontSize: 18,
                letterSpacing: 4,
                color: "#22D3EE",
                textTransform: "uppercase",
                marginTop: 4,
              }}
            >
              Technology
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 950 }}>
          <span
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2.4,
            }}
          >
            Building Intelligent Digital Solutions for a Smarter Future.
          </span>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: 28,
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 24,
              color: "rgba(255,255,255,0.72)",
              letterSpacing: 1,
            }}
          >
            <span style={{ color: "#22D3EE" }}>{"//"}</span>
            Solution &amp; Innovation for Systems
          </span>
          <span style={{ fontSize: 24, color: "rgba(255,255,255,0.5)" }}>
            solinsys.com
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
