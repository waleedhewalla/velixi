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
