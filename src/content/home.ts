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
      en: [
        "AI manufacturing software Egypt",
        "AI consulting manufacturing",
        "ERP AI integration",
        "production planning AI",
        "AI quality control",
      ],
      ar: [
        "برنامج ذكاء اصطناعي للصناعة المصرية",
        "استشارات الذكاء الاصطناعي للتصنيع",
        "تكامل الذكاء الاصطناعي مع ERP",
        "تخطيط الإنتاج بالذكاء الاصطناعي",
        "ضبط الجودة بالذكاء الاصطناعي",
      ],
    },
  },
  badges: {
    en: ["Deployed at Star Trans", "Arabic-native", "SAP-experienced team"],
    ar: ["مُطبّق في ستار ترانس", "عربي أصيل", "فريق بخبرة SAP"],
  } as L10n<string[]>,
  // Headline: one full-width statement line, then two muted lines (sentence case).
  h1: {
    en: ["AI-powered manufacturing intelligence.", "Built on your data.", "Embedded in your ERP and factory systems."],
    ar: ["تصنيع ذكي مدعوم بالذكاء الاصطناعي.", "مبني على بياناتك.", "مدمج في نظام ERP وأنظمة مصنعك."],
  } as L10n<string[]>,
  h2: {
    en: "We consult, build and integrate AI for manufacturers in Egypt and the Gulf – from production planning and quality to supply chain and the boardroom.",
    ar: "نقدم الاستشارات ونبني ونُكامل حلول الذكاء الاصطناعي للمصانع في مصر والخليج – من تخطيط الإنتاج والجودة إلى سلاسل الإمداد ومجلس الإدارة.",
  },
  /** Version B of the "hero" A/B test (content/experiments.ts). Same three-colour layout. */
  h1B: {
    en: ["One plan for the whole plant.", "In Arabic and English.", "Live in 8 weeks."],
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
  /** Section 2 – the planning week, before and after (paragraphs reused as the story). */
  problemSolve: {
    title: { en: "Same plant. Same team. A different week.", ar: "المصنع نفسه، والفريق نفسه، وأسبوع مختلف." },
    paras: {
      en: [
        "Most plants in Egypt and the Gulf still plan production in Excel. The weekly schedule takes two to three days to build, is out of date by the time it is shared, and every late material, stopped machine or urgent order starts the cycle again.",
        "IPE breaks that cycle.",
        "It connects to the data already in your ERP and on the shop floor, models your real constraints, and gives your planners a feasible schedule in under a minute – so their time goes to decisions, not spreadsheets.",
      ],
      ar: [
        "ما زالت معظم المصانع في مصر والخليج تخطط الإنتاج على Excel. يستغرق بناء الجدول الأسبوعي يومين إلى ثلاثة أيام، ويصبح قديماً قبل أن يُشارك، وكل خامة متأخرة أو ماكينة متوقفة أو طلبية عاجلة تعيد الدورة من البداية.",
        "IPE يكسر هذه الدورة.",
        "يتصل بالبيانات الموجودة في نظام ERP وعلى أرض المصنع، ويُنمذج قيودك الفعلية، ويمنح المخططين جدولاً قابلاً للتنفيذ في أقل من دقيقة – ليذهب وقتهم إلى القرارات لا إلى الجداول.",
      ],
    } as L10n<string[]>,
  },
  /** Week comparison rows (section 2): blocks on a Sunday–Thursday axis, in days. */
  week: {
    today: { en: "Today · Excel", ar: "اليوم · Excel" },
    ipe: { en: "With IPE", ar: "مع IPE" },
    days: { en: ["Sun", "Mon", "Tue", "Wed", "Thu"], ar: ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس"] } as L10n<
      string[]
    >,
    todayBlocks: [
      { start: 0, len: 1, tone: "muted", label: { en: "Collect orders & stock", ar: "جمع الطلبات والمخزون" } },
      { start: 1, len: 1.6, tone: "muted", label: { en: "Build the schedule by hand", ar: "بناء الجدول يدوياً" } },
      { start: 2.6, len: 0.6, tone: "muted", label: { en: "Share", ar: "النشر" } },
      { start: 3.2, len: 1.8, tone: "alert", label: { en: "A machine stops – start again", ar: "توقفت ماكينة – ابدأ من جديد" } },
    ],
    ipeBlocks: [
      { start: 0, len: 0.4, tone: "hot", label: { en: "Schedule", ar: "الجدول" } },
      { start: 0.4, len: 2.8, tone: "calm", label: { en: "Planners manage exceptions", ar: "المخططون يديرون الاستثناءات" } },
      { start: 3.2, len: 0.4, tone: "hot", label: { en: "Re-plan", ar: "إعادة" } },
      { start: 3.6, len: 1.4, tone: "calm", label: { en: "Back to decisions", ar: "العودة للقرارات" } },
    ],
    legend: {
      en: "Illustrative week. Two to three days to build in Excel versus a schedule in under a minute with IPE.",
      ar: "أسبوع توضيحي: يومان إلى ثلاثة لبناء الجدول على Excel مقابل جدول في أقل من دقيقة مع IPE.",
    },
  },
  /** The core platform block (home, section 3). */
  platform: {
    eyebrow: { en: "The planning engine", ar: "محرك التخطيط" },
    title: { en: "IPE", ar: "IPE" },
    intro: {
      en: "VELIXI's core platform: a constraint-based planning engine that sits on top of your ERP and shop-floor data to build, check and re-plan production schedules in real time – in Arabic and English.",
      ar: "المنصة الأساسية لدى VELIXI: محرك تخطيط قائم على القيود يعمل فوق بيانات نظام ERP وأرض المصنع ليبني جداول الإنتاج ويتحقق منها ويعيد تخطيطها لحظياً – بالعربية والإنجليزية.",
    },
    cta: { en: "Explore IPE", ar: "اكتشف IPE" },
  },
  /** Proof (home): the Star Trans story as a timeline, plus the team's track record. */
  proofNumbers: {
    eyebrow: { en: "Proof from a running plant", ar: "دليل من مصنع يعمل" },
    start: { en: "Before", ar: "قبل" },
    startBody: {
      en: "The weekly schedule was built by hand in Excel over two to three days.",
      ar: "كان الجدول الأسبوعي يُبنى يدوياً على Excel خلال يومين إلى ثلاثة أيام.",
    },
    golive: { en: "Week 8", ar: "الأسبوع 8" },
    goliveBody: { en: "IPE live on the plant's real constraints.", ar: "IPE يعمل على القيود الفعلية للمصنع." },
    read: { en: "Read the full story", ar: "اقرأ القصة كاملة" },
    team: { en: "Track record", ar: "سجل الإنجاز" },
    record: {
      en: "55+ SAP & ERP projects delivered by our team · 24 years in manufacturing & ERP",
      ar: "أكثر من 55 مشروعاً في SAP و ERP نفّذها فريقنا · 24 عاماً في التصنيع و ERP",
    },
    plant: { en: "IPE at Star Trans", ar: "IPE في ستار ترانس" },
    schedule: { en: "To generate a full schedule", ar: "لإنتاج جدول كامل" },
  },
  /** Department "suites" (home, section 5). */
  suites: {
    title: { en: "Start where it hurts", ar: "ابدأ من حيث تكمن المشكلة" },
    lead: {
      en: "One plant, nine departments. Each starts from the problem that team faces every week – and the solution that answers it.",
      ar: "مصنع واحد وتسع إدارات. تبدأ كل منها من المشكلة التي يواجهها فريقها كل أسبوع – والحل الذي يجيب عنها.",
    },
  },
  /** Case studies and insights (home, section 6). */
  cases: {
    title: { en: "Notes from the factory floor", ar: "ملاحظات من أرض المصنع" },
    lead: { en: "Practical notes on planning, quality and maintenance from plants like yours.", ar: "ملاحظات عملية في التخطيط والجودة والصيانة من مصانع مثل مصنعك." },
    tag: { en: "Case study", ar: "دراسة حالة" },
    cta: { en: "Explore case studies", ar: "استكشف دراسات الحالة" },
  },
  heroArt: {
    en: "3D illustration of a smart factory whose machines are connected to a glowing AI planning core",
    ar: "رسم ثلاثي الأبعاد لمصنع ذكي ترتبط ماكيناته بنواة تخطيط مضيئة تعمل بالذكاء الاصطناعي",
  },
  integratesLabel: { en: "Connects to", ar: "يتصل بـ" },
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
    title: { en: "Put your own numbers in", ar: "جرّب بأرقامك أنت" },
    lead: {
      en: "Free tools, no sign-up. The savings calculator runs entirely in your browser.",
      ar: "أدوات مجانية دون تسجيل. حاسبة الوفر تعمل بالكامل في متصفحك.",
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
      en: [
        "24 years of enterprise transformation",
        "55+ SAP projects delivered",
        "PMP-certified project leadership",
        "SAP Activate methodology",
      ],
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
