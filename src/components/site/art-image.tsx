import { artSmall, type Art } from "@/content/art";
import { asset } from "@/lib/utils";

/** Card cover with 3D artwork: decorative (the card title says what it is), zooms on hover. */
export function CardArt({ a }: { a?: Art }) {
  if (!a) return null;
  return (
    <span className="relative block aspect-[16/10] overflow-hidden border-b border-white/[0.06] bg-[#0A1220]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(artSmall(a.src))}
        width={768}
        height={512}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
      />
    </span>
  );
}

/** Side artwork for page heroes: faded edges, slow float (off with reduced motion). */
export function HeroArt({ a, locale, className }: { a?: Art; locale: "en" | "ar"; className?: string }) {
  if (!a) return null;
  return (
    <div className={`section-art ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(a.src)}
        srcSet={`${asset(artSmall(a.src))} 768w, ${asset(a.src)} 1536w`}
        sizes="(min-width: 1024px) 520px, 100vw"
        width={1536}
        height={1024}
        alt={a.alt[locale]}
        decoding="async"
        className="block h-auto w-full"
      />
    </div>
  );
}
