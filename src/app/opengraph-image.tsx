import { ImageResponse } from "next/og";

export const alt = "Bardal Transportes · No vendemos kilómetros. Vendemos tranquilidad y gestión.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background: "linear-gradient(135deg, #0A1D22 0%, #0E2A30 60%, #2F7A72 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              background: "#2F7A72",
              border: "3px solid #5CD0B6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            B
          </div>
          <div style={{ fontSize: 36, fontWeight: 700 }}>Bardal Transportes</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 950 }}>
            No vendemos kilómetros. Vendemos tranquilidad y gestión.
          </div>
          <div style={{ fontSize: 30, marginTop: 24, color: "#5CD0B6" }}>
            Transporte express Mallorca – península · Una furgoneta, un solo cliente
          </div>
        </div>
      </div>
    ),
    size,
  );
}
