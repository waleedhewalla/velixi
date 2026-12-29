import type { Accent } from "./types";

/**
 * Tailwind classes per brand accent. Kept literal so Tailwind's scanner sees
 * them, and in its own module so client components can import it without
 * pulling the catalog data into the browser bundle.
 */
export const accentClasses: Record<Accent, { text: string; bg: string; border: string; softBg: string; button: string; /** Text colour on `bg`. */ onBg: string }> = {
  orange: {
    text: "text-brand-orange-dark",
    bg: "bg-brand-orange",
    border: "border-brand-orange",
    softBg: "bg-brand-orange/10",
    button: "bg-brand-orange-dark hover:bg-brand-orange-deep text-ink",
    onBg: "text-ink",
  },
  navy: {
    text: "text-brand-navy",
    bg: "bg-white/25",
    border: "border-white/20",
    softBg: "bg-white/[0.06]",
    button: "bg-brand-navy hover:bg-brand-navy-dark text-white",
    onBg: "text-white",
  },
  teal: {
    text: "text-brand-teal-dark",
    bg: "bg-brand-teal",
    border: "border-brand-teal",
    softBg: "bg-brand-teal/10",
    button: "bg-brand-teal-dark hover:bg-brand-orange-deep text-ink",
    onBg: "text-ink",
  },
};
