import type { L10n } from "@/i18n/config";

/**
 * Homepage copy. Structural lists (service models, categories, capabilities)
 * are NOT here – the homepage renders them straight from the catalog, so new
 * offerings appear without touching this file. Only editorial copy lives here.
 */
export const home = {
  seo: {
    title: {
      en: "VELIXI | AI Solutions & System Integration for Manufacturers in Egypt & the Gulf",
      ar: "VELIXI | حلول الذكاء الاصطناعي وتكامل الأنظمة للمصانع في مصر والخليج",
    },
    description: {
      en: "AI consulting, pre-built AI tools, custom models and ERP integration for manufacturers – production planning, forecasting, quality and supply chain. Arabic-first. Book a 30-minute call.",
      ar: "استشارات وأدوات ذكاء اصطناعي جاهزة ونماذج مخصصة وتكامل مع ERP للمصانع – تخطيط الإنتاج والتنبؤ والجودة وسلاسل الإمداد. بالعربية أولاً. احجز مكالمة مدتها 30 دقيقة.",
    },
    keywords: {
      en: ["AI manufacturing software Egypt", "AI consulting manufacturing", "ERP AI integration", "production planning AI", "AI quality control"],
      ar: ["برنامج ذكاء اصطناعي للصناعة المصرية", "استشارات الذكاء الاصطناعي للتصنيع", "تكامل الذكاء الاصطناعي مع ERP", "تخطيط الإنتاج بالذكاء الاصطناعي", "ضبط الجودة بالذكاء الاصطناعي"],
    },
  },
  badges: {
    en: ["Deployed at Star Trans", "Arabic-native", "SAP-experienced team"],
    ar: ["مُطبّق في ستار ترانس", "عربي أصيل", "فريق بخبرة SAP"],
  } as L10n<string[]>,
  // Three coloured headline lines (white / teal / orange), same visual as before.
  h1: {
    en: ["AI-Powered Manufacturing Intelligence.", "Built on Your Data.", "Embedded in Your ERP and Factory Systems."],
    ar: ["تصنيع ذكي مدعوم بالذكاء الاصطناعي.", "مبني على بياناتك.", "مدمج في نظام ERP وأنظمة مصنعك."],
  } as L10n<string[]>,
  h2: {
    en: "We consult, build and integrate AI for manufacturers in Egypt and the Gulf – from production planning and quality to supply chain and the boardroom.",
    ar: "نقدم الاستشارات ونبني ونُكامل حلول الذكاء الاصطناعي للمصانع في مصر والخليج – من تخطيط الإنتاج والجودة إلى سلاسل الإمداد ومجلس الإدارة.",
  },
  /** Version B of the "hero" A/B test (content/experiments.ts). Same three-colour layout. */
  h1B: {
    en: ["One plan for the whole plant.", "In Arabic.", "Live in 8 weeks."],
    ar: ["خطة واحدة للمصنع كله.", "بالعربية.", "تعمل خلال 8 أسابيع."],
  } as L10n<string[]>,
  /**
   * Numbers band under the hero. Every figure must be verifiable: counts come
   * from the catalog; customers and partners appear only past the thresholds
   * in proof.ts. Star Trans figures come from its case study.
   */
  stats: {
    title: { en: "VELIXI in numbers", ar: "VELIXI بالأرقام" },
    solutions: { en: "AI solutions & services", ar: "حلاً وخدمة ذكاء اصطناعي" },
    departments: { en: "Plant departments covered", ar: "إدارات في المصنع نغطيها" },
    erp: { en: "SAP & ERP projects delivered by our team", ar: "مشروعاً في SAP و ERP نفّذها فريقنا" },
    years: { en: "Years in manufacturing & ERP", ar: "عاماً في التصنيع و ERP" },
    weeks: { en: "Weeks to go-live at Star Trans", ar: "أسابيع حتى التشغيل في ستار ترانس" },
    planning: { en: "Planning time at Star Trans", ar: "من وقت التخطيط في ستار ترانس" },
    customers: { en: "Manufacturers working with us", ar: "مصانع تعمل معنا" },
    partners: { en: "Technology partners", ar: "شركاء تقنيون" },
  },
  problem: {
    eyebrow: { en: "The pain you already know", ar: "الألم الذي تعرفه جيداً" },
    title: { en: "Your plant runs on yesterday's information.", ar: "مصنعك يُدار بمعلومات الأمس." },
    lead: {
      en: "The same problems show up in every factory we walk into. Each one is a use case AI now solves reliably.",
      ar: "المشكلات نفسها تظهر في كل مصنع نزوره. وكل واحدة منها حالة استخدام يحلها الذكاء الاصطناعي اليوم بموثوقية.",
    },
    /** Capability slugs whose `problem` line is shown as a pain card (CONFIGURABLE). */
    capabilities: ["production-scheduling", "quality-control", "supply-chain-optimization"],
  },
  /** "The problem we solve" – text beside a product screen (home, section 2). */
  problemSolve: {
    title: { en: "The problem we solve", ar: "المشكلة التي نحلها" },
    paras: {
      en: [
        "Most plants in Egypt and the Gulf still plan production in Excel. The weekly schedule takes two to three days to build, is out of date by the time it is shared, and every late material, stopped machine or urgent order starts the cycle again.",
        "IPE closes that gap.",
        "It connects to the data already in your ERP and on the shop floor, models your real constraints, and gives your planners a feasible schedule in under a minute – so their time goes to decisions, not spreadsheets.",
      ],
      ar: [
        "ما زالت معظم المصانع في مصر والخليج تخطط الإنتاج على Excel. يستغرق بناء الجدول الأسبوعي يومين إلى ثلاثة أيام، ويصبح قديماً قبل أن يُشارك، وكل خامة متأخرة أو ماكينة متوقفة أو طلبية عاجلة تعيد الدورة من البداية.",
        "IPE يسد هذه الفجوة.",
        "يتصل بالبيانات الموجودة في نظام ERP وعلى أرض المصنع، ويُنمذج قيودك الفعلية، ويمنح المخططين جدولاً قابلاً للتنفيذ في أقل من دقيقة – ليذهب وقتهم إلى القرارات لا إلى الجداول.",
      ],
    } as L10n<string[]>,
  },
  /** The core platform block (home, section 3). */
  platform: {
    eyebrow: { en: "Production planning engine", ar: "محرك تخطيط الإنتاج" },
    title: { en: "IPE", ar: "IPE" },
    intro: {
      en: "VELIXI's core platform: a constraint-based planning engine that sits on top of your ERP and shop-floor data to build, check and re-plan production schedules in real time – in Arabic and English.",
      ar: "المنصة الأساسية لدى VELIXI: محرك تخطيط قائم على القيود يعمل فوق بيانات نظام ERP وأرض المصنع ليبني جداول الإنتاج ويتحقق منها ويعيد تخطيطها لحظياً – بالعربية والإنجليزية.",
    },
    integrates: {
      en: "Integrates with SAP, Oracle, Microsoft Dynamics, Odoo and Excel.",
      ar: "يتكامل مع SAP وOracle وMicrosoft Dynamics وOdoo وExcel.",
    },
    cta: { en: "Explore IPE", ar: "اكتشف IPE" },
  },
  /** Proof numbers (home, section 4): two-tone title + two groups of figures. */
  proofNumbers: {
    title: {
      en: ["Built on enterprise experience.", "Proven on the factory floor."],
      ar: ["مبني على خبرة مؤسسية.", "مُثبت على أرض المصنع."],
    } as L10n<string[]>,
    team: { en: "Track record", ar: "سجل الإنجاز" },
    plant: { en: "IPE at Star Trans", ar: "IPE في ستار ترانس" },
    schedule: { en: "To generate a full schedule", ar: "لإنتاج جدول كامل" },
  },
  /** Department "suites" (home, section 5). */
  suites: {
    title: { en: "Solutions by department", ar: "الحلول حسب الإدارة" },
    lead: {
      en: "One plant, nine departments. Each starts from the problem that team faces every week – and the solution that answers it.",
      ar: "مصنع واحد وتسع إدارات. تبدأ كل منها من المشكلة التي يواجهها فريقها كل أسبوع – والحل الذي يجيب عنها.",
    },
  },
  /** Case studies and insights (home, section 6). */
  cases: {
    title: { en: "Case studies & insights", ar: "دراسات حالة ورؤى" },
    lead: { en: "What better planning is worth in a real plant.", ar: "قيمة التخطيط الأفضل في مصنع حقيقي." },
    tag: { en: "Case study", ar: "دراسة حالة" },
    cta: { en: "Explore case studies", ar: "استكشف دراسات الحالة" },
  },
  heroArt: {
    en: "3D illustration of a smart factory whose machines are connected to a glowing AI planning core",
    ar: "رسم ثلاثي الأبعاد لمصنع ذكي ترتبط ماكيناته بنواة تخطيط مضيئة تعمل بالذكاء الاصطناعي",
  },
  integratesLabel: { en: "Works with your systems", ar: "يعمل مع أنظمتك" },
  picker: {
    tablist: { en: "Choose your department", ar: "اختر إدارتك" },
    pains: { en: "Sound familiar?", ar: "هل يبدو هذا مألوفاً؟" },
    solutions: { en: "Where to start", ar: "من أين تبدأ" },
    seeAll: { en: "See all for this department", ar: "كل حلول هذه الإدارة" },
  },
  showcase: {
    eyebrow: { en: "See the product", ar: "شاهد المنتج" },
    title: { en: "Real software your teams use every day", ar: "برمجيات حقيقية تستخدمها فرقك كل يوم" },
    lead: {
      en: "Screens below are from IPE, our production planning engine, running live with sample data.",
      ar: "الشاشات أدناه من IPE، محرك تخطيط الإنتاج لدينا، يعمل فعلياً ببيانات تجريبية.",
    },
    /** Offering slugs with `media` to feature (CONFIGURABLE). */
    offerings: ["ai-production-scheduling"],
  },
  tryIt: {
    eyebrow: { en: "Try it now", ar: "جرّبه الآن" },
    title: { en: "Estimate your planning savings – no sign-up", ar: "احسب مقدار التوفير في التخطيط – دون تسجيل" },
    lead: {
      en: "Tools you can use right now, no sign-up. The savings calculator runs entirely in your browser.",
      ar: "أدوات يمكنك استخدامها الآن دون تسجيل. حاسبة الوفر تعمل بالكامل في متصفحك.",
    },
  },
  insightsTitle: { en: "Insights for plant leaders", ar: "رؤى لقادة المصانع" },
  services: {
    eyebrow: { en: "How we work", ar: "كيف نعمل" },
    title: { en: "Consult. Build. Integrate.", ar: "نستشير. نبني. نُكامل." },
    lead: {
      en: "Engage us for one step or all three. Most clients start with a short assessment and move to build and integration once the business case is proven.",
      ar: "تعامل معنا في خطوة واحدة أو في الثلاث. يبدأ معظم عملائنا بتقييم قصير ثم ينتقلون إلى البناء والتكامل بعد إثبات الجدوى.",
    },
  },
  catalog: {
    eyebrow: { en: "What we deliver", ar: "ما الذي نقدمه" },
    title: { en: "AI solutions for the whole plant", ar: "حلول ذكاء اصطناعي للمصنع كله" },
  },
  capabilities: {
    eyebrow: { en: "Manufacturing use cases", ar: "حالات استخدام في التصنيع" },
    title: { en: "Start from the problem, not the product", ar: "ابدأ من المشكلة، لا من المنتج" },
  },
  proof: {
    eyebrow: { en: "Case study", ar: "دراسة حالة" },
    quote: {
      en: "From 3-day manual planning to automated schedules in 8 weeks.",
      ar: "من تخطيط يدوي يستغرق 3 أيام إلى جداول تلقائية خلال 8 أسابيع.",
    },
  },
  why: {
    eyebrow: { en: "Why VELIXI", ar: "لماذا VELIXI" },
    title: { en: "Built for how MENA manufacturers actually work", ar: "مصمم لطريقة عمل مصانع المنطقة فعلاً" },
    items: [
      {
        title: { en: "Arabic-native, not translated", ar: "عربي أصيل، لا مترجم" },
        body: {
          en: "Screens, reports and AI reasoning built in Arabic for the shop floor and the boardroom.",
          ar: "شاشات وتقارير وتحليل بالذكاء الاصطناعي مبنية بالعربية لأرض المصنع ولمجلس الإدارة.",
        },
      },
      {
        title: { en: "Weeks, not 18 months", ar: "أسابيع، لا 18 شهراً" },
        body: {
          en: "Global suites take 12–18 months and a large SI partner. We deliver in phases measured in weeks, with a local team.",
          ar: "الأنظمة العالمية تحتاج 12–18 شهراً وشريك تنفيذ كبير. نحن نسلّم على مراحل تُقاس بالأسابيع، بفريق محلي.",
        },
      },
      {
        title: { en: "Integration is our home ground", ar: "التكامل هو ملعبنا" },
        body: {
          en: "55+ SAP projects behind the team. We connect AI to the systems you run – we don't rip and replace.",
          ar: "خلف الفريق أكثر من 55 مشروع SAP. نربط الذكاء الاصطناعي بأنظمتك – ولا نستبدلها.",
        },
      },
      {
        title: { en: "Local data, contract and pricing", ar: "بيانات وعقد وتسعير محلي" },
        body: {
          en: "Egypt-hosted option, an Egyptian company behind the contract, and EGP pricing.",
          ar: "خيار استضافة داخل مصر، وشركة مصرية وراء العقد، وتسعير بالجنيه.",
        },
      },
    ],
  },
  founder: {
    eyebrow: { en: "Who you call if something goes wrong", ar: "من تتصل به إذا حدثت مشكلة" },
    creds: {
      en: ["24 years of enterprise transformation", "55+ SAP projects delivered", "PMP-certified project leadership", "SAP Activate methodology"],
      ar: ["24 عاماً من التحول المؤسسي", "أكثر من 55 مشروع SAP منفّذ", "قيادة مشاريع معتمدة PMP", "منهجية SAP Activate"],
    } as L10n<string[]>,
    quote: {
      en: "We are not an agency, and not just a platform. We are your operating partner.",
      ar: "لسنا وكالة، ولسنا مجرد منصة. نحن شريكك في التشغيل.",
    },
    team: { en: "The VELIXI team", ar: "فريق VELIXI" },
    role: { en: "Senior consultants and delivery leads", ar: "مستشارون أوائل وقادة تنفيذ" },
  },
  finalCta: {
    title: { en: "Tell us the problem. We'll show you the AI.", ar: "أخبرنا بالمشكلة. وسنريك الحل." },
    body: {
      en: "30 minutes with a senior consultant. Your plant, your systems, Arabic or English. No contract required.",
      ar: "30 دقيقة مع مستشار أول. مصنعك وأنظمتك، بالعربية أو الإنجليزية. دون أي التزام تعاقدي.",
    },
  },
};
