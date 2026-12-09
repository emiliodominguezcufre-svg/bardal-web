import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Bardal Transportes · No vendemos kilómetros. Vendemos tranquilidad y gestión.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const badge = await readFile(join(process.cwd(), "public/brand/badge.png"));
  const badgeSrc = `data:image/png;base64,${badge.toString("base64")}`;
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
          <img src={badgeSrc} width={140} height={140} alt="" />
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
