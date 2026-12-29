import { ImageResponse } from "next/og";
import { OgMark } from "@/components/brand/mark";

export const ogSize = { width: 1200, height: 630 };

/**
 * Shared social-card layout for per-page Open Graph images.
 * Latin text only: the built-in OG font has no Arabic glyphs, so cards use
 * the English title for both locales (the page title itself stays localized).
 */
export function renderOg({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  const size = title.length > 70 ? 52 : title.length > 45 ? 60 : 68;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(ellipse 70% 60% at 90% 0%, rgba(247,146,58,0.28), transparent 60%), linear-gradient(170deg, #0F1B30 0%, #0A1220 60%, #08101C 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <OgMark size={56} />
          <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: 6 }}>VELIXI</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#F8A66A", textTransform: "uppercase", letterSpacing: 2 }}>{eyebrow}</div>
          <div style={{ display: "flex", fontSize: size, fontWeight: 800, lineHeight: 1.1 }}>{title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.75)" }}>
          {footer ?? "AI for manufacturing · Egypt & the Gulf · Consult · Build · Integrate"}
        </div>
      </div>
    ),
    ogSize,
  );
}
