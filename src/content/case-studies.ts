import type { L10n } from "@/i18n/config";
import { starTransMetrics, type Metric } from "./proof";

export type CaseStudy = {
  slug: string;
  /**
   * Publish gate. Drafts (false) never render, never enter the sitemap and are
   * never linked – flip to true only when the customer has signed off the
   * text and every number (see the pilot measurement sheet in the content kit).
   */
  published: boolean;
  client: string;
  clientAr: string;
  industry: L10n;
  location: L10n;
  /** Offering slugs used (CONFIGURABLE – must exist in catalog/offerings.ts). */
  offerings: string[];
  /** Capability slugs this story demonstrates; drives links from /capabilities pages. */
  capabilities: string[];
  title: L10n;
  summary: L10n;
  publishedAt: string;
  updatedAt: string;
  /** Path under /public. The PDF download is tracked as a KPI conversion. */
  pdf?: string;
  metrics: Metric[];
  challenge: L10n<string[]>;
  solution: { offering: string; body: L10n }[];
  results: { period: L10n; body: L10n }[];
};

const allCaseStudies: CaseStudy[] = [
  {
    slug: "star-trans",
    published: true,
    client: "Star Trans",
    clientAr: "ستار ترانس",
    industry: { en: "Electrical Transformer Technology", ar: "تكنولوجيا المحولات الكهربائية" },
    location: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
    offerings: ["ai-production-scheduling"],
    capabilities: ["production-scheduling"],
    title: {
      en: "How Star Trans Eliminated Manual Planning in 8 Weeks",
      ar: "كيف تخلّصت ستار ترانس من التخطيط اليدوي خلال 8 أسابيع",
    },
    summary: {
      en: "From a two-to-three-day manual planning cycle in Excel to automated production schedules with IPE – live in 8 weeks.",
      ar: "من دورة تخطيط يدوية على Excel تستغرق يومين إلى ثلاثة أيام إلى جداول إنتاج تلقائية مع IPE – خلال 8 أسابيع.",
    },
    publishedAt: "2026-09-20",
    updatedAt: "2026-09-25",
    pdf: "/downloads/star-trans-case-study.pdf",
    metrics: starTransMetrics,
    challenge: {
      en: [
        "Star Trans builds power, distribution and pad-mount transformers to order. Every week, the planning team spent two to three days building the schedule by hand in Excel. By the time it was published, reality had already moved: copper or core material arrived late, core-and-coil assembly was overloaded, a utility customer changed priority.",
        "Global planning suites were quoted at 12–18 months of implementation with English-only interfaces and no local support.",
      ],
      ar: [
        "تصنّع ستار ترانس محولات القدرة والتوزيع والمحولات المركّبة على قواعد حسب الطلب. كل أسبوع، كان فريق التخطيط يقضي من يومين إلى ثلاثة أيام في بناء الجدول يدوياً على Excel. وعند نشره كان الواقع قد تغيّر: تأخر وصول النحاس أو مواد القلب، حمل زائد على تجميع القلب والملفات، عميل من شركات الكهرباء غيّر أولوياته.",
        "أما أنظمة التخطيط العالمية فكانت عروضها تتطلب 12–18 شهراً للتنفيذ بواجهات إنجليزية فقط ودون دعم محلي.",
      ],
    },
    solution: [
      {
        offering: "ai-production-scheduling",
        body: {
          en: "IPE was connected to Star Trans' manufacturing orders, materials and work-centre data and modelled their real constraints – core and coil assembly, tank fabrication and the test bay. The planning team now generates a full schedule in under a minute and re-plans on the spot when something changes.",
          ar: "رُبط IPE بأوامر التصنيع والخامات ومراكز العمل في ستار ترانس ونُمذجت قيودهم الفعلية – تجميع القلب والملفات وتصنيع الخزانات ومحطة الاختبار. أصبح فريق التخطيط يُنتج جدولاً كاملاً في أقل من دقيقة، ويعيد التخطيط فوراً عند أي تغيير.",
        },
      },
    ],
    results: [
      {
        period: { en: "Day 30", ar: "اليوم 30" },
        body: {
          en: "Planning cycle cut from days to minutes. Planners shift their time from building schedules to managing exceptions such as material shortages and capacity overloads.",
          ar: "تقلصت دورة التخطيط من أيام إلى دقائق. تحوّل وقت المخططين من بناء الجداول إلى إدارة الاستثناءات مثل نقص الخامات والحمل الزائد على الطاقة.",
        },
      },
      {
        period: { en: "Day 90", ar: "اليوم 90" },
        body: {
          en: "80% reduction in planning time, with IPE in daily use by the planning team.",
          ar: "انخفاض وقت التخطيط بنسبة 80%، مع استخدام IPE يومياً من فريق التخطيط.",
        },
      },
    ],
  },
  // ─── Pilot drafts (Track 3) – hidden until published: true ───────────────
  // TODO(Waleed): replace the bracketed fields with signed pilot data at day 90.
  {
    slug: "pilot-vision-quality",
    published: false,
    client: "[Pilot customer – quality]",
    clientAr: "[عميل تجريبي – الجودة]",
    industry: { en: "[Industry]", ar: "[القطاع]" },
    location: { en: "Egypt", ar: "مصر" },
    offerings: ["vision-quality-control"],
    capabilities: ["quality-control"],
    title: { en: "[How <customer> raised first-pass yield on <line> in 90 days]", ar: "[كيف رفعت <العميل> نسبة النجاح من أول مرة على <الخط> خلال 90 يوماً]" },
    summary: { en: "[One sentence: the line, the defect, the result.]", ar: "[جملة واحدة: الخط والعيب والنتيجة.]" },
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    metrics: [
      { id: "fpy", value: null, label: { en: "First-pass yield", ar: "نسبة النجاح من أول مرة" } },
      { id: "scrap", value: null, label: { en: "Scrap rate", ar: "نسبة الهالك" } },
      { id: "golive", value: null, label: { en: "Weeks to go-live", ar: "أسابيع حتى التشغيل" } },
    ],
    challenge: { en: ["[Baseline and pain, from the pilot sheet.]"], ar: ["[الخط الأساسي والمشكلة من ورقة القياس.]"] },
    solution: [{ offering: "vision-quality-control", body: { en: "[What was installed and connected.]", ar: "[ما الذي رُكّب ورُبط.]" } }],
    results: [
      { period: { en: "Day 30", ar: "اليوم 30" }, body: { en: "[Signed day-30 result.]", ar: "[نتيجة اليوم 30 الموقّعة.]" } },
      { period: { en: "Day 90", ar: "اليوم 90" }, body: { en: "[Signed day-90 result.]", ar: "[نتيجة اليوم 90 الموقّعة.]" } },
    ],
  },
  {
    slug: "pilot-cost-margin",
    published: false,
    client: "[Pilot customer – costing]",
    clientAr: "[عميل تجريبي – التكاليف]",
    industry: { en: "[Industry]", ar: "[القطاع]" },
    location: { en: "Egypt", ar: "مصر" },
    offerings: ["erp-ai-integration"],
    capabilities: ["executive-decision-intelligence"],
    title: { en: "[How <customer> found the margin hidden in its standard costs]", ar: "[كيف وجدت <العميل> الهامش المختفي في تكاليفها المعيارية]" },
    summary: { en: "[One sentence: products covered, the gap found, the decision taken.]", ar: "[جملة واحدة: المنتجات والفجوة والقرار.]" },
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    metrics: [
      { id: "gap", value: null, label: { en: "Cost-per-unit gap found", ar: "فجوة تكلفة الوحدة المكتشفة" } },
      { id: "skus", value: null, label: { en: "Products costed on actuals", ar: "منتجات بتكلفة فعلية" } },
      { id: "close", value: null, label: { en: "Days to close", ar: "أيام الإقفال" } },
    ],
    challenge: { en: ["[Baseline and pain, from the pilot sheet.]"], ar: ["[الخط الأساسي والمشكلة من ورقة القياس.]"] },
    solution: [{ offering: "erp-ai-integration", body: { en: "[Data connected and how actual cost is computed.]", ar: "[البيانات المربوطة وطريقة حساب التكلفة الفعلية.]" } }],
    results: [
      { period: { en: "Day 30", ar: "اليوم 30" }, body: { en: "[Signed day-30 result.]", ar: "[نتيجة اليوم 30 الموقّعة.]" } },
      { period: { en: "Day 90", ar: "اليوم 90" }, body: { en: "[Signed day-90 result.]", ar: "[نتيجة اليوم 90 الموقّعة.]" } },
    ],
  },
];

/** Published case studies only – the single list every page, link and sitemap uses. */
export const caseStudies: CaseStudy[] = allCaseStudies.filter((c) => c.published);

/** Drafts waiting for customer sign-off (for the team; never rendered). */
export const draftCaseStudies: CaseStudy[] = allCaseStudies.filter((c) => !c.published);

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
