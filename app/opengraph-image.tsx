import { ImageResponse } from "next/og";

export const alt = "Kuvlo field service software for owner-operators";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px",
          color: "white",
          background:
            "radial-gradient(circle at top left, #164e63 0%, #07111f 52%, #2e1065 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <div
            style={{
              width: "76px",
              height: "76px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "20px",
              background: "linear-gradient(135deg, #67e8f9, #38bdf8, #8b5cf6)",
              color: "#07111f",
              fontSize: "40px",
              fontWeight: 900,
            }}
          >
            K
          </div>
          <div style={{ fontSize: "42px", fontWeight: 800 }}>Kuvlo</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "920px" }}>
          <div style={{ fontSize: "76px", lineHeight: 1.05, fontWeight: 900 }}>
            Run every job from one simple app.
          </div>
          <div style={{ marginTop: "28px", fontSize: "30px", color: "#cbd5e1" }}>
            Schedule. Manage customers. Invoice. Get paid.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: "24px", color: "#67e8f9" }}>
          Free for up to 5 clients · kuvlo.io
        </div>
      </div>
    ),
    size,
  );
}
