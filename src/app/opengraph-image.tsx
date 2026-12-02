import { DATA } from "@/data/resume";
import { ImageResponse } from "next/og";

// ponytail: edge, because next/og 14.2.4 on Node can't prerender on Windows (Invalid URL); revisit on the Next 16 upgrade
export const runtime = "edge";
export const alt = `${DATA.name}, portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [regular, bold] = await Promise.all([
    fetch(new URL("./fonts/Inter-Regular.ttf", import.meta.url)).then((r) => r.arrayBuffer()),
    fetch(new URL("./fonts/Inter-Bold.ttf", import.meta.url)).then((r) => r.arrayBuffer()),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#ffffff",
          color: "#0a0a0a",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3 }}>
            {DATA.name}
          </div>
          <div style={{ fontSize: 36, color: "#525252", lineHeight: 1.35, maxWidth: 980 }}>
            {DATA.description}
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#737373" }}>
          {new URL(DATA.url).host}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: bold, weight: 700, style: "normal" },
      ],
    }
  );
}
