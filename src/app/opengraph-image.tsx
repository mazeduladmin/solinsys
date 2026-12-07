import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Solinsys Technology — Solution & Innovation for Systems";

/** Brand mark inlined as a data URI so the card always matches the favicon. */
const logoDataUri = `data:image/png;base64,${fs
  .readFileSync(path.join(process.cwd(), "public/images/logo.png"))
  .toString("base64")}`;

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
          <img
            src={logoDataUri}
            width={72}
            height={72}
            style={{ objectFit: "contain" }}
            alt=""
          />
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
