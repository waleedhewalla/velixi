import type { L10n } from "@/i18n/config";

/** Original 3D section artwork (public/images/art, 1536×1024 plus a -768 copy). */
export type Art = { src: string; alt: L10n };

export const art = {
  problem: {
    src: "/images/art/planning-chaos-to-order.webp",
    alt: {
      en: "3D illustration: piles of spreadsheets and warning lights on one side become a clean, live production schedule on the other",
      ar: "رسم ثلاثي الأبعاد: أكوام جداول البيانات وأضواء التحذير في جانب تتحول إلى جدول إنتاج واضح ومباشر في الجانب الآخر",
    },
  },
  transformerPlant: {
    src: "/images/art/transformer-plant.webp",
    alt: {
      en: "3D illustration of a power transformer being built, with machines connected to an AI planning core",
      ar: "رسم ثلاثي الأبعاد لمحول كهربائي قيد التصنيع، وماكينات متصلة بنواة تخطيط بالذكاء الاصطناعي",
    },
  },
  quality: {
    src: "/images/art/vision-quality.webp",
    alt: {
      en: "3D illustration of a camera inspecting parts on a conveyor and setting a defective one aside",
      ar: "رسم ثلاثي الأبعاد لكاميرا تفحص القطع على سير ناقل وتستبعد قطعة معيبة",
    },
  },
  maintenance: {
    src: "/images/art/predictive-maintenance.webp",
    alt: {
      en: "3D illustration of a motor, gearbox and pump fitted with sensors feeding a small edge computer",
      ar: "رسم ثلاثي الأبعاد لمحرك وعلبة تروس ومضخة مزودة بحساسات متصلة بحاسب طرفي صغير",
    },
  },
} satisfies Record<string, Art>;

/** Cover art for blog categories that have one (keyed by the English category). */
export const categoryArt: Record<string, Art> = {
  Quality: art.quality,
  Maintenance: art.maintenance,
};

/** The 768-px copy of an artwork, for srcSet. */
export const artSmall = (src: string) => src.replace(/\.webp$/, "-768.webp");
