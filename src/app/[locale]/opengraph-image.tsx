import { ImageResponse } from "next/og";
import { locales, type Locale } from "@/i18n/config";
import { OgMark } from "@/components/brand/mark";

export const alt = "VELIXI – AI solutions for manufacturing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// Latin-only text: the default OG font has no Arabic glyphs, so both locales
// share the English wordmark and product line.
export default function OgImage({ params }: { params: { locale: Locale } }) {
  const tagline = params.locale === "ar" ? "Arabic-first AI for manufacturers · Egypt & GCC" : "AI solutions & system integration for MENA manufacturers";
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
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <OgMark size={68} />
          <div style={{ fontSize: 42, fontWeight: 600, letterSpacing: 8 }}>VELIXI</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1 }}>AI-Powered Manufacturing Intelligence.</div>
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1, color: "#FF9A40" }}>Built on Your Data.</div>
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1, color: "#FF9A40" }}>Embedded in Your ERP and Factory Systems.</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "rgba(255,255,255,0.75)" }}>{`${tagline} – Consult · Build · Integrate`}</div>
      </div>
    ),
    size,
  );
}
