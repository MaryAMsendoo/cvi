import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { organization } from "@/lib/content";

/** The picture shown when a link to the site is shared (WhatsApp, LinkedIn, X…). */
export const alt = `${organization.name} — empowering young Nigerians for inclusive governance`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo.jpeg"));
  const logoSrc = `data:image/jpeg;base64,${logo.toString("base64")}`;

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
          background: "linear-gradient(135deg, #053137 0%, #056b78 55%, #078b9b 100%)",
          color: "#f5fbfb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={112} height={112} alt="" style={{ borderRadius: "24px" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, letterSpacing: 6, opacity: 0.8 }}>{organization.shortName}</div>
            <div style={{ fontSize: 26, opacity: 0.8 }}>{organization.location}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>{organization.name}</div>
          <div style={{ fontSize: 34, lineHeight: 1.3, opacity: 0.9, maxWidth: "980px" }}>
            Empowering citizens and young people for inclusive governance in Nigeria&apos;s Middle Belt.
          </div>
        </div>
        <div style={{ display: "flex", width: "160px", height: "10px", background: "#f4514f", borderRadius: "5px" }} />
      </div>
    ),
    size,
  );
}
