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
  /** Cropped to 1536×800 (768×400 copy). */
  consultBuildIntegrate: {
    src: "/images/art/consult-build-integrate.webp",
    alt: {
      en: "3D illustration of three linked platforms: assessing a plant, building an AI module, and connecting it to the plant's systems",
      ar: "رسم ثلاثي الأبعاد لثلاث منصات متصلة: تقييم المصنع، ثم بناء وحدة ذكاء اصطناعي، ثم ربطها بأنظمة المصنع",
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

const cover = (name: string, en: string, ar: string): Art => ({ src: `/images/art/${name}.webp`, alt: { en, ar } });

/** Cover art per blog category (keyed by the English category). */
export const categoryArt: Record<string, Art> = {
  Quality: art.quality,
  Maintenance: art.maintenance,
  "HR & Workforce": cover(
    "workforce-planning",
    "3D illustration of workstations on a factory floor under a balanced shift roster",
    "رسم ثلاثي الأبعاد لمحطات عمل في المصنع أسفل جدول ورديات متوازن",
  ),
  "Supply Chain": cover(
    "supply-chain",
    "3D illustration of a warehouse with racks, a forklift and a truck, under a demand forecast chart",
    "رسم ثلاثي الأبعاد لمستودع به أرفف ورافعة شوكية وشاحنة أسفل منحنى توقع الطلب",
  ),
  "Finance & Costing": cover(
    "product-costing",
    "3D illustration of a machined part on stacked cost layers for material, labour and machine time",
    "رسم ثلاثي الأبعاد لقطعة مصنّعة فوق طبقات التكلفة: الخامات والعمالة ووقت الماكينة",
  ),
  "S&OP": cover(
    "sales-operations-planning",
    "3D illustration of a scale balancing customer demand against production capacity around a monthly plan",
    "رسم ثلاثي الأبعاد لميزان يوازن بين طلب العملاء وطاقة الإنتاج حول خطة شهرية",
  ),
  Compliance: cover(
    "compliance",
    "3D illustration of a factory's emission meters feeding a shielded server and a certified report",
    "رسم ثلاثي الأبعاد لعدادات انبعاثات مصنع ترسل بياناتها إلى خادم محمي وتقرير معتمد",
  ),
  Operations: cover(
    "on-time-delivery",
    "3D illustration of a production line flowing from raw material to a truck leaving on time",
    "رسم ثلاثي الأبعاد لخط إنتاج يمتد من الخامات حتى شاحنة تغادر في موعدها",
  ),
};

const named = (name: string, en: string, ar: string): Art => ({ src: `/images/art/${name}.webp`, alt: { en, ar } });

/** Hero artwork per department page (keyed by department slug). */
export const departmentArt: Record<string, Art> = {
  production: named(
    "production-capacity",
    "3D illustration of a production line whose machines show their capacity, under a live schedule grid",
    "رسم ثلاثي الأبعاد لخط إنتاج تظهر فيه طاقة كل ماكينة أسفل شبكة جدول مباشر",
  ),
  sop: categoryArt["S&OP"],
  quality: art.quality,
  maintenance: art.maintenance,
  "supply-chain": categoryArt["Supply Chain"],
  "finance-costing": categoryArt["Finance & Costing"],
  "sales-marketing": named(
    "capacity-quoting",
    "3D illustration of a quote with a delivery date, linked to the factory line that will make it",
    "رسم ثلاثي الأبعاد لعرض سعر بموعد تسليم مرتبط بخط الإنتاج الذي سيصنعه",
  ),
  hr: categoryArt["HR & Workforce"],
  executive: named(
    "executive-dashboard",
    "3D illustration of a boardroom dashboard fed by data from the plant, warehouse and finance",
    "رسم ثلاثي الأبعاد للوحة مؤشرات في قاعة الإدارة تغذيها بيانات المصنع والمخازن والمالية",
  ),
};

/** Hero artwork for solution pages (keyed by offering slug). */
export const offeringArt: Record<string, Art> = {
  "ai-production-scheduling": named(
    "ipe-replanning",
    "3D illustration of a planning console whose holographic schedule re-plans instantly above the machines",
    "رسم ثلاثي الأبعاد لوحدة تخطيط يعاد فيها ترتيب الجدول فوق الماكينات فوراً",
  ),
};

/** Hero artwork for case studies (keyed by case-study slug). */
export const caseArt: Record<string, Art> = {
  "star-trans": art.transformerPlant,
};

/** Artwork in the closing "book a plant review" panel. */
export const ctaArt: Art = named(
  "plant-review",
  "3D illustration of a factory seen through a magnifying lens, beside a calendar with one day highlighted",
  "رسم ثلاثي الأبعاد لمصنع تحت عدسة مكبرة بجوار تقويم تظهر فيه مواعيد محددة",
);

/** Per-article covers that override the category cover (keyed by slug). */
export const postArt: Record<string, Art> = {
  "egypt-pdpl-where-your-ai-runs": cover(
    "data-protection",
    "3D illustration of a local data centre whose data streams stay inside a glowing boundary, under a padlock",
    "رسم ثلاثي الأبعاد لمركز بيانات محلي تبقى تدفقات بياناته داخل حدود مضيئة أسفل قفل",
  ),
};

/** Cover for a post: its own artwork, else its category's. */
export const postCover = (p: { slug: string; category: { en: string } }): Art | undefined =>
  postArt[p.slug] ?? categoryArt[p.category.en];

/** The 768-px copy of an artwork, for srcSet. */
export const artSmall = (src: string) => src.replace(/\.webp$/, "-768.webp");
