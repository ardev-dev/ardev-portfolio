/**
 * ─── مصدر المحتوى الموحّد (ثنائي اللغة) لموقع ardev.dev ─────────────────────
 * كل نصّ قابل للترجمة يُكتب كـ { en, ar }. أسماء التقنيات تبقى كما هي في اللغتين.
 * الأرقام والمسمّيات مطابقة للسيرة الذاتية الرسمية (مُتحقَّق منها).
 */

export type L = { en: string; ar: string };
const same = (s: string): L => ({ en: s, ar: s });

export const profile = {
  brand: "AR Dev",
  name: { en: "Abdulrahman Morshed", ar: "عبدالرحمن مرشد" } as L,
  firstName: { en: "Abdulrahman", ar: "عبدالرحمن" } as L,
  role: { en: "Senior Software Engineer", ar: "مهندس برمجيات خبير" } as L,
  tagline: {
    en: "I build software products and run them in production.",
    ar: "أبني منتجات برمجية وأُشغّلها في الإنتاج.",
  } as L,
  positioning: {
    en: "Senior Software Engineer & Technical Lead at Somow.",
    ar: "مهندس برمجيات خبير وقائد تقني في سُمو.",
  } as L,
  about: {
    en: "I start with the problem, not the framework. Requirements, system design, implementation, testing, deployment — then production support, which is where most of the real decisions show up. That has taken me across mobile apps, Django backends, real-time systems, payment integrations and AI tooling. I've moved between stacks when the product required it: Java, then Flutter, then Django, then Next.js, then multi-agent systems. The tools changed; the process didn't.",
    ar: "أبدأ من المشكلة لا من الإطار. تحليل المتطلبات، تصميم النظام، التنفيذ، الاختبار، النشر — ثم الدعم في الإنتاج، وهناك تظهر أغلب القرارات الحقيقية. هذا نقلني بين تطبيقات الجوّال وخلفيات Django والأنظمة اللحظية وتكاملات الدفع وأدوات الذكاء الاصطناعي. وانتقلتُ بين التقنيات حين تطلّب المنتج ذلك: Java ثم Flutter ثم Django ثم Next.js ثم أنظمة الوكلاء. تغيّرت الأدوات، ولم تتغيّر الطريقة.",
  } as L,
  /** نبذة البطل — مكتوبة كما أتحدّث، لا كما تُكتب السير الذاتية. */
  intro: [
    {
      en: "I'm Abdulrahman, a software engineer based in Buraydah. For seven years I've built products and stayed with them after launch — Flutter apps, Django backends, Next.js web, payment integrations and real-time systems.",
      ar: "أنا عبدالرحمن، مهندس برمجيات مقيم في بريدة. منذ سبع سنوات أبني منتجات وأبقى معها بعد الإطلاق — تطبيقات Flutter، وخلفيات Django، وواجهات Next.js، وتكاملات الدفع والأنظمة اللحظية.",
    },
    {
      en: "Today I lead engineering at Somow and I'm responsible for Abber, Wisal and Azbah — from architecture and the backend through payments, releases and whatever breaks in production.",
      ar: "أقود اليوم الهندسة في سُمو، وأنا المسؤول عن عبر ووصال وعزبة — من المعمارية والخلفية إلى المدفوعات والإصدارات وما يتعطّل في الإنتاج.",
    },
    {
      en: "I also prepare and submit Somow's bids for government tenders on Etimad, from reading the RFP booklet to the technical and financial proposals.",
      ar: "وأُعدّ عروض سُمو في المنافسات الحكومية على منصة اعتماد وأقدّمها، من قراءة كراسة الشروط إلى العرضين الفني والمالي.",
    },
    {
      en: "The part I care about is what happens after launch: architecture the team can work in, review that catches things early, and monitoring that tells you before a user does. On my team that took QA-reported defects down by half.",
      ar: "وما يعنيني حقّاً هو ما بعد الإطلاق: معمارية يعمل الفريق داخلها، ومراجعة تلتقط الخلل مبكّراً، ومراقبة تُخبرك قبل أن يُخبرك المستخدم. هذا خفّض العيوب المُبلَّغة من الجودة إلى النصف في فريقي.",
    },
  ] as L[],
  facts: [
    { label: { en: "Role", ar: "الدور" } as L, value: { en: "Senior Software Engineer & Technical Lead", ar: "مهندس برمجيات خبير وقائد تقني" } as L },
    { label: { en: "Company", ar: "الجهة" } as L, value: { en: "Somow", ar: "سُمو" } as L },
    { label: { en: "Based in", ar: "مقيم في" } as L, value: { en: "Buraydah, Saudi Arabia", ar: "بريدة، السعودية" } as L },
    { label: { en: "Works on", ar: "يعمل على" } as L, value: { en: "Mobile · Backend · Web · Payments · Etimad tenders", ar: "جوّال · خلفية · ويب · مدفوعات · منافسات اعتماد" } as L },
    { label: { en: "Languages", ar: "اللغات" } as L, value: { en: "Arabic (native) · English (working)", ar: "العربية (أمّ) · الإنجليزية (عمل)" } as L },
  ],
  location: { en: "Buraydah, Saudi Arabia", ar: "بريدة، السعودية" } as L,
  status: {
    en: "Open to senior engineering and technical leadership roles",
    ar: "متاح لأدوار هندسية خبيرة وقيادة تقنية",
  } as L,
  email: "me@ardev.dev",
};

export const socials = {
  github: "https://github.com/ardev-dev",
  githubHandle: "github.com/ardev-dev",
  pubdev: "https://pub.dev/publishers/ardev.dev/packages",
  pubdevHandle: "pub.dev/ardev.dev",
  linkedin: "https://www.linkedin.com/in/ardev-dev",
  linkedinHandle: "linkedin.com/in/ardev-dev",
  email: "mailto:me@ardev.dev",
};

/** نصوص الواجهة العامّة. */
export const ui = {
  viewWork: { en: "View my work", ar: "شاهد أعمالي" } as L,
  getInTouch: { en: "Get in touch", ar: "تواصل معي" } as L,
  basedIn: { en: "based in", ar: "مقيم في" } as L,
  flagship: { en: "Flagship", ar: "الأبرز" } as L,
  letsBuild: { en: "Let's build", ar: "لنبنِ معاً" } as L,
  ctaTitleA: { en: "Have a system worth building right?", ar: "لديك نظام يستحق أن يُبنى بإتقان؟" } as L,
  ctaTitleB: { en: "Let's talk.", ar: "لنتحدّث." } as L,
  builtWith: { en: "Built with Next.js & Framer Motion.", ar: "بُني بـ Next.js وFramer Motion." } as L,
  emailLabel: { en: "Email", ar: "البريد" } as L,
  langLabel: { en: "العربية", ar: "EN" } as L, // نصّ زرّ التبديل: يعرض اللغة الأخرى
  moreWork: { en: "More products & systems", ar: "منتجات وأنظمة أخرى" } as L,
};

/** عناوين الأقسام. */
export const sections = {
  work: {
    eyebrow: { en: "Selected Work", ar: "أعمال مختارة" } as L,
    title: { en: "Products I build and operate", ar: "منتجات أبنيها وأُشغّلها" } as L,
    subtitle: {
      en: "Systems I designed, built and still operate — mobile, web and backend.",
      ar: "أنظمة صمّمتُها وبنيتُها وما زلتُ أُشغّلها — جوّال وويب وخلفية.",
    } as L,
  },
  openSource: {
    eyebrow: { en: "Open Source", ar: "مفتوح المصدر" } as L,
    title: { en: "Published packages", ar: "حزم منشورة" } as L,
    subA: { en: "Maintained Dart packages on pub.dev under the", ar: "حزم Dart مُصانة على pub.dev تحت الناشر" } as L,
    subB: { en: "publisher — solving real gaps the community was stuck on.", ar: "— تحلّ ثغرات حقيقية عَلِق عندها المجتمع." } as L,
  },
  skills: {
    eyebrow: { en: "Capabilities", ar: "القدرات" } as L,
    title: { en: "How I work", ar: "طريقتي في العمل" } as L,
    subtitle: {
      en: "The tools change; the engineering process stays the same. These are the ones I've used in production so far.",
      ar: "تتغيّر الأدوات وتبقى الطريقة. وهذه ما استخدمتُه منها في الإنتاج حتى الآن.",
    } as L,
  },
  experience: {
    eyebrow: { en: "Experience", ar: "الخبرة" } as L,
    title: { en: "Where I've worked", ar: "أين عملت" } as L,
  },
};

/** أرقام تظهر كعدّادات متحرّكة. */
export const stats: { value: number; suffix: string; label: L }[] = [
  { value: 7, suffix: "+", label: { en: "Years engineering", ar: "سنوات في الهندسة" } },
  { value: 101, suffix: "", label: { en: "Apps & services shipped", ar: "تطبيقات وخدمات مُنجَزة" } },
  { value: 20, suffix: "", label: { en: "Live on Apple, Google & Huawei", ar: "منشورة الآن على المتاجر" } },
  { value: 7.6, suffix: "M+", label: { en: "Lines of code authored", ar: "أسطر برمجية مؤلَّفة" } },
];

export type SkillGroup = { title: L; items: L[] };

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Lifecycle", ar: "دورة الحياة" },
    items: [
      { en: "Requirements & Analysis", ar: "تحليل المتطلبات" },
      { en: "Architecture & Design", ar: "المعمارية والتصميم" },
      { en: "Integration", ar: "التكامل" },
      { en: "Testing / QA", ar: "الاختبار / الجودة" },
      { en: "Deployment", ar: "النشر" },
      { en: "Production Support", ar: "الدعم الإنتاجي" },
    ],
  },
  {
    title: { en: "Backend & Distributed Systems", ar: "الخلفية والأنظمة الموزّعة" },
    items: ["Python", "Java", "Node.js", "Django", "Django REST", "Celery", "Redis", "PostgreSQL", "Docker", "AWS S3", "Microservices", "Distributed Systems", "Scalability"].map(same),
  },
  {
    title: { en: "Web & Mobile", ar: "الويب والموبايل" },
    items: ["Next.js", "TypeScript", "React", "Flutter", "Dart", "Swift", "Kotlin", "Clean Architecture", "BLoC"].map(same),
  },
  {
    title: { en: "Real-Time & Platforms", ar: "الزمن الحقيقي والمنصّات" },
    items: [same("WebRTC (Agora)"), same("WebSocket"), same("Firebase"), same("CI/CD"), same("Sentry")],
  },
  {
    title: { en: "Payments & Fintech", ar: "المدفوعات والدفع الرقمي" },
    items: [
      "HyperPay", "Tap", "Tamara", "Mada", "STC Pay", "Apple Pay",
      "Google Pay", "PayPal", "Visa", "Mastercard", "Stripe", "Network International",
      "Samsung Pay", "3D Secure",
    ].map(same),
  },
  {
    title: { en: "AI & Automation", ar: "الذكاء الاصطناعي والأتمتة" },
    items: [
      { en: "AI-Assisted Development", ar: "تطوير مدعوم بالذكاء الاصطناعي" },
      same("Claude Code"), same("Cursor"), same("GitHub Copilot"), same("Codex"), same("Gemini"), same("Claude"),
      { en: "LLM Tooling", ar: "أدوات النماذج اللغوية" },
      { en: "Multi-Agent Systems", ar: "أنظمة الوكلاء المتعددة" },
      { en: "Automation", ar: "الأتمتة" },
    ],
  },
  {
    title: { en: "Government Tenders", ar: "المنافسات الحكومية" },
    items: [
      { en: "Etimad Platform", ar: "منصة اعتماد" },
      { en: "RFP Booklet Analysis", ar: "دراسة كراسات الشروط" },
      { en: "Compliance Matrices", ar: "مصفوفات الامتثال" },
      { en: "Technical Proposals", ar: "العروض الفنية" },
      { en: "Financial Proposals & Pricing", ar: "العروض المالية والتسعير" },
      { en: "Cost Models", ar: "نماذج التكلفة" },
      { en: "Bid Qualification", ar: "تقييم مناسبة المنافسة" },
    ],
  },
];

/** شريط التقنيات المتحرّك (أسماء تقنيات — لا تُترجم). */
export const marquee = [
  "Django", "Flutter", "Next.js", "TypeScript", "Python", "Java", "Node.js", "PostgreSQL", "WebRTC",
  "Docker", "Redis", "Celery", "Swift", "Kotlin", "React", "WebSocket", "AWS S3", "Firebase",
  "Claude Code", "Cursor", "Copilot", "Codex", "Gemini", "AI-Assisted",
];

export type Project = {
  slug: string;
  name: string;
  nameAr?: string;
  kind: L;
  blurb: L;
  /** ما أثبتَه المشروع فعليّاً — أرقام لا صفات. */
  metrics?: { value: string; label: L }[];
  tags: string[];
  links: { label: L; href: string }[];
  /** صور حقيقيّة: لقطات المتجر للتطبيقات، ولقطات الموقع الحيّ للويب. */
  shots?: string[];
  cover?: string;
  /** اعرض لقطة الموقع الحقيقية في صفحة المشروع بدل لقطات الهاتف. */
  heroWeb?: boolean;
  icon?: string;
  featured?: boolean;
  year: string;
};

const appStore: L = { en: "App Store", ar: "App Store" };
const googlePlay: L = { en: "Google Play", ar: "Google Play" };
const website: L = { en: "Website", ar: "الموقع" };
const source: L = { en: "Source", ar: "المصدر" };

export const projects: Project[] = [
  {
    slug: "abber",
    name: "Abber",
    nameAr: "عبر",
    year: "2022 — Now",
    kind: { en: "Dream & Vision Interpretation Marketplace", ar: "سوق تفسير الأحلام والرؤى" },
    blurb: {
      en: "A marketplace where someone sends a dream and gets it interpreted by a vetted interpreter. I built and run it end-to-end: a Django backend covering ~30 business domains, the Flutter app, payments, wallet, store, live sessions — and the production operation behind all of it.",
      ar: "سوق يُرسل فيه المستخدم حلمه فيصله تفسيره من معبّر موثّق. بنيتُه وأُشغّله بكامله: خلفية Django تغطّي نحو ٣٠ مجالاً، وتطبيق Flutter، والمدفوعات والمحفظة والمتجر والجلسات المباشرة — والتشغيل الإنتاجي وراء ذلك كلّه.",
    },
    metrics: [
      { value: "23K+", label: { en: "users", ar: "مستخدم" } },
      { value: "66K+", label: { en: "transactions", ar: "معاملة" } },
      { value: "700K+", label: { en: "live messages", ar: "رسالة لحظية" } },
      { value: "4.7★", label: { en: "App Store", ar: "App Store" } },
    ],
    tags: ["Flutter", "Django", "WebRTC", "Payments", "Real-time"],
    links: [
      { label: appStore, href: "https://apps.apple.com/app/id6461119454" },
      { label: googlePlay, href: "https://play.google.com/store/apps/details?id=co.abber_dev.abber_app" },
      { label: website, href: "https://abber.co" },
    ],
    shots: ["/apps/abber-v2-1.webp", "/apps/abber-v2-2.webp", "/apps/abber-v2-3.webp", "/apps/abber-v2-4.webp"],
    cover: "/apps/abber-web-2.webp",
    icon: "/apps/abber-icon-2.webp",
    featured: true,
  },
  {
    slug: "maskani",
    name: "Maskani",
    nameAr: "مسكني",
    year: "2024 — Now",
    kind: { en: "Social Real-Estate Platform", ar: "منصّة عقارية اجتماعية" },
    blurb: {
      en: "A real-estate platform where owners deal with clients directly — listings, services, jobs, property requests and real-time chat. I built three client applications against one Django platform in Docker: the Flutter app, an internal operations app, and the Next.js web app. It runs across six countries.",
      ar: "منصّة عقارية يتعامل فيها الملّاك مع العملاء مباشرةً — إعلانات وخدمات ووظائف وطلبات عقار ومحادثة لحظية. بنيتُ ثلاث واجهات على منصّة Django واحدة بحاويات: تطبيق Flutter، وتطبيق تشغيل داخلي، وواجهة الويب بـ Next.js. تعمل في ستّ دول.",
    },
    metrics: [
      { value: "3", label: { en: "client stacks", ar: "واجهات" } },
      { value: "6", label: { en: "countries", ar: "دول" } },
      { value: "24/7", label: { en: "real-time chat", ar: "محادثة لحظية" } },
    ],
    tags: ["Next.js", "TypeScript", "Flutter", "Django", "Docker"],
    links: [{ label: website, href: "https://maskani.homes" }],
    cover: "/apps/maskani-web-2.webp",
    icon: "/apps/maskani-icon-2.webp",
    featured: true,
  },
  {
    slug: "wisal",
    name: "Wisal",
    nameAr: "وصال",
    year: "2024 — Now",
    kind: { en: "Consultation Marketplace", ar: "سوق استشارات" },
    blurb: {
      en: "Paid consultations with verified vendors over chat and VoIP calls, settled through a wallet. I designed the money flows around double-entry accounting rules instead of treating the wallet as a running balance, so refunds, holds and payouts reconcile.",
      ar: "استشارات مدفوعة مع مزوّدين موثّقين عبر المحادثة والمكالمات، تُسوّى بمحفظة. صمّمتُ التدفّقات المالية على قواعد القيد المزدوج بدل التعامل مع المحفظة كرصيد يزيد وينقص، فتتطابق الاستردادات والحجوزات والتحويلات.",
    },
    metrics: [
      { value: "2×", label: { en: "entry ledger", ar: "قيد مزدوج" } },
      { value: "VoIP", label: { en: "in-app calls", ar: "مكالمات" } },
    ],
    tags: ["Flutter", "Django", "VoIP", "Double-Entry"],
    links: [
      { label: appStore, href: "https://apps.apple.com/app/id6755353238" },
      { label: googlePlay, href: "https://play.google.com/store/apps/details?id=io.somow.wisalapp" },
      { label: website, href: "https://wisal.somow.sa" },
    ],
    shots: ["/apps/wisal-1.webp", "/apps/wisal-2.webp", "/apps/wisal-3.webp"],
    cover: "/apps/wisal-web-2.webp",
    icon: "/apps/wisal-icon.webp",
  },
  {
    slug: "buildingplanner",
    name: "Building Planner",
    nameAr: "مخطط البناء",
    year: "2026",
    kind: { en: "Construction Planning App", ar: "تطبيق تخطيط البناء" },
    blurb: {
      en: "Enter a plot's dimensions and get a 2D plan for every floor, a 3D model you can walk through with the real sun, electrical, water and safety layouts, a bill of quantities at your own prices, and the cost and a dated build schedule. It exports a PDF report or an AutoCAD DXF file, works in any country in Arabic and English, and needs no server or account.",
      ar: "يُدخل المستخدم أبعاد أرضه فيحصل على مخطط 2D لكل طابق، ومجسّم 3D يتجوّل فيه تحت الشمس الحقيقية، ومنظومات الكهرباء والماء والسلامة، وجدول كميات بأسعاره هو، والكلفة ومدّة البناء بتواريخ حقيقية. يصدّر تقرير PDF وملف أوتوكاد DXF، ويعمل في أي دولة بالعربية والإنجليزية بلا خادم ولا حساب.",
    },
    metrics: [
      { value: "2D + 3D", label: { en: "plans and walk-through", ar: "مخطط ومجسّم" } },
      { value: "PDF · DXF", label: { en: "exports", ar: "تصدير" } },
      { value: "0", label: { en: "servers needed", ar: "خوادم مطلوبة" } },
    ],
    tags: ["React", "TypeScript", "three.js", "Capacitor"],
    links: [{ label: website, href: "https://buildingplanner.pages.dev/en/" }],
    shots: ["/apps/buildingplanner-1.webp", "/apps/buildingplanner-2.webp", "/apps/buildingplanner-3.webp"],
    cover: "/apps/buildingplanner-web.webp",
    icon: "/apps/buildingplanner-icon.webp",
  },
  {
    slug: "azbah",
    name: "Azbah",
    nameAr: "عزبة",
    year: "2025 — Now",
    kind: { en: "Group Expenses & Settle-Up", ar: "مشاركة المصاريف والتسوية" },
    blurb: {
      en: "Group members split expenses and settle claims between each other by wallet or cash, on a strict double-entry ledger with an operations panel behind it. Financial edge cases are resolved in the ledger rather than patched in the interface.",
      ar: "أعضاء المجموعة يتقاسمون المصاريف ويسوّون مطالباتهم بينهم بالمحفظة أو نقداً، على دفتر بالقيد المزدوج خلفه لوحة تشغيل. الحالات المالية الطرفية تُحسم في الدفتر لا تُرقَّع في الواجهة.",
    },
    metrics: [
      { value: "PostgreSQL", label: { en: "ledger store", ar: "دفتر الحسابات" } },
      { value: "Django REST", label: { en: "backend", ar: "الخلفية" } },
    ],
    tags: ["Flutter", "Django REST", "PostgreSQL", "Accounting"],
    links: [
      { label: appStore, href: "https://apps.apple.com/app/id6761391341" },
      { label: googlePlay, href: "https://play.google.com/store/apps/details?id=io.somow.azbah" },
      { label: website, href: "https://azbah.somow.sa" },
    ],
    shots: ["/apps/azbah-1.webp", "/apps/azbah-2.webp", "/apps/azbah-3.webp"],
    cover: "/apps/azbah-web-2.webp",
    heroWeb: true,
    icon: "/apps/azbah-icon.webp",
  },
  {
    slug: "wasselak",
    name: "Wasselak",
    nameAr: "وصّلك",
    year: "2023",
    kind: { en: "Express-Delivery Platform", ar: "منصّة توصيل سريع" },
    blurb: {
      en: "Customer, captain, business, employee and admin apps plus a web dashboard, all on one Django backend and one domain model, with live GPS tracking over WebSocket and REST APIs tuned for mobile networks.",
      ar: "تطبيقات العميل والمندوب والمنشأة والموظّف والإدارة، ولوحة ويب معها، على خلفية Django واحدة ونموذج مجال واحد، مع تتبّع GPS لحظي عبر WebSocket وواجهات REST مضبوطة لشبكات الجوّال.",
    },
    metrics: [
      { value: "5", label: { en: "apps, one core", ar: "تطبيقات بنواة واحدة" } },
      { value: "GPS", label: { en: "live tracking", ar: "تتبّع لحظي" } },
    ],
    tags: ["Flutter", "Django", "WebSocket", "Maps"],
    links: [{ label: source, href: "https://github.com/wasselak-com" }],
  },
  {
    slug: "factforge",
    name: "FactForge",
    year: "2025",
    kind: { en: "Multi-Agent AI System", ar: "نظام وكلاء ذكاء اصطناعي" },
    blurb: {
      en: "A Python pipeline of agents that takes an idea to a published video — script, fact-check, text-to-speech, render, publish — with no human step in between. Each stage hands the next a validated contract.",
      ar: "خطّ إنتاج بايثون من وكلاء يأخذ الفكرة إلى فيديو منشور — نصّ، تدقيق حقائق، تحويل صوتي، إخراج، نشر — بلا خطوة بشرية بينها. كل مرحلة تُسلّم التالية عقداً مُتحقَّقاً منه.",
    },
    metrics: [
      { value: "6", label: { en: "agent stages", ar: "مراحل وكلاء" } },
      { value: "0", label: { en: "human steps", ar: "خطوات بشرية" } },
    ],
    tags: ["Python", "Multi-Agent", "LLM Tooling", "Automation"],
    links: [],
  },
];

export type Pkg = {
  name: string;
  blurb: L;
  points: string;
  href: string;
  note?: L;
};

export const packages: Pkg[] = [
  {
    name: "solar_community_icons",
    blurb: {
      en: "2,500+ icons packaged for Flutter — founder and maintainer.",
      ar: "أكثر من ٢٥٠٠ أيقونة مهيّأة لـ Flutter — المؤسّس والمشرف.",
    },
    points: "160 / 160",
    href: "https://pub.dev/packages/solar_community_icons",
  },
  {
    name: "flutter_websocket_manager",
    blurb: {
      en: "WebSocket connection manager: headers and query params, text or JSON sending, connection state and event callbacks.",
      ar: "مدير اتصال WebSocket: ترويسات ومعاملات استعلام، وإرسال نص أو JSON، وحالة الاتصال واستدعاءات للأحداث.",
    },
    points: "160 / 160",
    href: "https://pub.dev/packages/flutter_websocket_manager",
  },
  {
    name: "video_compressor_plus",
    blurb: {
      en: "Native-encoder compression — no FFmpeg, no app-size bloat. Revived an abandoned package.",
      ar: "ضغط بالمشفّر الأصلي — بلا FFmpeg وبلا تضخيم حجم التطبيق. إحياء لحزمة مهجورة.",
    },
    points: "pub.dev",
    href: "https://pub.dev/packages/video_compressor_plus",
    note: { en: "Adds Swift Package Manager support", ar: "أضافت دعم Swift Package Manager" },
  },
];

export type Role = {
  company: string;
  title: L;
  period: L;
  href?: string;
  points: L[];
};

export const roles: Role[] = [
  {
    company: "Somow",
    href: "https://somow.sa",
    title: { en: "Senior Software Engineer & Technical Lead", ar: "مهندس برمجيات خبير وقائد تقني" },
    period: { en: "May 2022 — Present · Buraydah", ar: "مايو ٢٠٢٢ — الآن · بريدة" },
    points: [
      {
        en: "Promoted from Flutter Developer to Senior Software Engineer & Technical Lead. Responsible for Abber, Wisal and Azbah from architecture through production support.",
        ar: "تُرقّيت من مطوّر Flutter إلى مهندس برمجيات خبير وقائد تقني. مسؤول عن عبر ووصال وعزبة من المعمارية إلى الدعم في الإنتاج.",
      },
      {
        en: "Run Abber in production for 23,000+ users, with 66,000+ transactions, 700K+ real-time messages and 2.9M+ notifications, and over six months of zero downtime.",
        ar: "أشغّل عبر في الإنتاج لأكثر من ٢٣ ألف مستخدم، بأكثر من ٦٦ ألف معاملة و٧٠٠ ألف رسالة لحظية و٢٫٩ مليون إشعار، وبلا أي توقّف لأكثر من ستة أشهر.",
      },
      {
        en: "Cut QA-reported defects by 50% by introducing engineering standards, code review and production monitoring.",
        ar: "خفضتُ العيوب المُبلَّغة من الجودة ٥٠٪ عبر معايير هندسية ومراجعة كود ومراقبة إنتاج.",
      },
      {
        en: "Led weekly architecture reviews for 4–6 engineers and wrote the Clean Architecture handbook the team works from.",
        ar: "قدتُ مراجعات معمارية أسبوعية لفريق ٤–٦ مهندسين، وكتبتُ دليل المعمارية النظيفة المعتمد لدى الفريق.",
      },
      {
        en: "Technical point of contact for external providers — Tamara, Meta, Huawei and payment gateways.",
        ar: "نقطة الاتصال التقنية مع المزوّدين الخارجيين — تمارا وMeta وهواوي وبوّابات الدفع.",
      },
      {
        en: "Prepare and submit Somow's bids for government tenders on Etimad: qualifying the tender against the company's licensed activities, studying the RFP booklet, building the compliance matrix, and writing the technical and financial proposals with their pricing.",
        ar: "أُعدّ عروض سُمو في المنافسات الحكومية على منصة اعتماد وأقدّمها: تقييم مناسبة المنافسة لأنشطة الشركة المرخّصة، ودراسة كراسة الشروط، وبناء مصفوفة الامتثال، وكتابة العرضين الفني والمالي بتسعيرهما.",
      },
      {
        en: "Built an AI multi-agent pipeline that tracks new IT tenders on Etimad, pulls their booklets and drafts the technical proposal, financial proposal, cost model and compliance matrix for final review.",
        ar: "بنيتُ خطّاً من وكلاء الذكاء الاصطناعي يرصد منافسات تقنية المعلومات الجديدة على اعتماد، ويسحب كراساتها، ويُعدّ مسودة العرض الفني والمالي ونموذج التكلفة ومصفوفة الامتثال للمراجعة النهائية.",
      },
    ],
  },
  {
    company: "Independent",
    title: { en: "Flutter & Android Developer", ar: "مطوّر Flutter وأندرويد" },
    period: { en: "2019 — 2022 · Remote", ar: "٢٠١٩ — ٢٠٢٢ · عن بُعد" },
    points: [
      {
        en: "Shipped cross-platform apps with REST integrations to the App Store and Google Play.",
        ar: "أطلقتُ تطبيقات متعدّدة المنصّات بتكاملات REST إلى App Store وGoogle Play.",
      },
      {
        en: "Built production Android apps in Java for clients — requirements through Play Store release.",
        ar: "بنيتُ تطبيقات أندرويد إنتاجية بلغة Java للعملاء — من المتطلبات إلى النشر.",
      },
    ],
  },
];

/* ————————————————————————————————————————————————————————————
   الفهرس الكامل: كل ما بُني فعلاً، مجموعاً بحسب المجال.
   المصدر: مستودعات GitHub الحقيقية عبر مؤسّسات المنتجات — لا تجميل.
   ———————————————————————————————————————————————————————————— */

export type Work = {
  name: string;
  nameAr?: string;
  kind: L;
  /**
   * وصف المشروع في الشريحة: فقرة من **215 إلى 238 حرفاً** بكل لغة، وهو الطول الذي يملأ
   * أربعة أسطر تماماً في صندوق الوصف (448px بخطّ 15px). توحيد الطول هو ما يوحّد شكل الشرائح،
   * فلا تُكتب أقصر ولا أطول. المصدر كود المشروع نفسه لا التخمين.
   */
  about?: L;
  stack: string[];
  year: string;
  href?: string;
  /** تصاميم حقيقية فقط: لقطات المتجر أو لقطات من التطبيق نفسه. بلا لقطات → ملصق البنية. */
  shots?: string[];
  /** لقطة الموقع الحيّ، للمشاريع التي واجهتها ويب. */
  cover?: string;
  icon?: string;
  /** مكوّنات المنتج الواحد (تطبيق، إدارة، موقع…): تُعرض أيقوناتٍ في بطاقته بدل بطاقة لكلٍّ منها. */
  parts?: Part[];
};

export type PartType =
  | "app" | "admin" | "web" | "watch" | "blog" | "backend" | "driver" | "store" | "staff" | "ai" | "studio" | "legacy" | "rebuild";

export type Part = {
  type: PartType;
  /** يخالف التسمية الافتراضية للنوع في components/site/work/Parts.tsx. */
  label?: L;
  /** الشعار الحقيقي للمكوّن. بلا شعار (كالخلفية) → رمز نوعه. */
  icon?: string;
  href?: string;
};

export type WorkGroup = {
  id: string;
  title: L;
  desc: L;
  items: Work[];
};

export const catalog: WorkGroup[] = [
  {
    id: "marketplaces",
    title: { en: "Consultations", ar: "استشارات" },
    desc: {
      en: "Two-sided products: a request goes in, a vetted professional answers, money moves.",
      ar: "منتجات ذات طرفين: يدخل الطلب، فيردّ مختصّ موثّق، وينتقل المال.",
    },
    items: [
      { name: "Abber", nameAr: "عبر", kind: { en: "Dream interpretation marketplace", ar: "سوق تفسير الأحلام والرؤى" }, about: { en: "Marketplace where a vetted interpreter answers a user's dream by text, voice or video. One Django backend runs it all: the Flutter app with calls, live sessions and wallet, an admin app, an Apple Watch companion, a website and a blog app.", ar: "سوق يُرسل فيه المستخدم حلمه إلى معبّر موثّق فيجيبه نصاً أو صوتاً أو بالفيديو. منظومة كاملة على خلفية Django واحدة: تطبيق Flutter بالمكالمات والبثّ والمحفظة، وتطبيق إدارة، ورفيق لساعة Apple، وموقع ويب، وتطبيق للمدوّنة." }, stack: ["Flutter", "Django", "WebRTC", "Swift", "Nuxt"], year: "2022 — Now", href: "https://abber.co", shots: ["/apps/abber-v2-1.webp", "/apps/abber-v2-2.webp", "/apps/abber-v2-3.webp"], icon: "/apps/abber-icon-2.webp", parts: [
        { type: "app", icon: "/apps/abber-icon-2.webp" },
        { type: "admin", icon: "/work/abber-admin-icon.webp" },
        { type: "web", icon: "/apps/abber-icon-2.webp", href: "https://abber.co" },
        { type: "watch", icon: "/apps/abber-icon-2.webp" },
        { type: "blog", icon: "/work/abber-blog-icon.webp" },
        { type: "backend" },
      ] },
      { name: "Wisal", nameAr: "وصال", kind: { en: "Consultations with calls, wallet and double-entry ledger", ar: "استشارات بمكالمات ومحفظة وقيد مزدوج" }, about: { en: "Consultation marketplace linking clients to verified vendors over chat and Agora calls, settled by wallet. A Flutter app, an admin app and a Qwik website share a Django backend that posts every money movement to a double-entry ledger.", ar: "سوق استشارات يربط العملاء بمزوّدين موثّقين عبر المحادثة ومكالمات Agora الصوتية، وتُسوّى طلباته بالمحفظة. تطبيق Flutter وتطبيق إدارة وموقع Qwik، على خلفية Django واحدة تسجّل كل حركة مالية قيداً محاسبياً بنظام القيد المزدوج." }, stack: ["Flutter", "Django", "Agora", "Qwik"], year: "2023 — Now", href: "https://wisal.somow.sa", shots: ["/apps/wisal-1.webp", "/apps/wisal-2.webp", "/apps/wisal-3.webp"], icon: "/apps/wisal-icon.webp", parts: [
        { type: "app", icon: "/apps/wisal-icon.webp" },
        { type: "admin", icon: "/work/wisal-admin-icon.webp" },
        { type: "web", icon: "/apps/wisal-icon.webp", href: "https://wisal.somow.sa" },
        { type: "backend" },
      ] },
      { name: "Manam", nameAr: "منام", kind: { en: "A vertical of Abber on the same backend", ar: "امتداد رأسي لعبر على الخلفية نفسها" }, about: { en: "Dream interpretation app built as a vertical of Abber. Its own Flutter codebase and Arabic-only design carry the same orders, chat, calls, live sessions and wallet. An app header lets the shared Django backend tell the two clients apart.", ar: "تطبيق لتفسير الأحلام مبنيّ امتداداً رأسياً لعبر. شيفرة Flutter مستقلّة بتصميمها الخاص وواجهة عربية فقط، تحمل الخصائص نفسها: الطلبات والمحادثة والمكالمات والبثّ والمحفظة. يرسل ترويسة باسم التطبيق لتميّزه خلفية Django المشتركة عن عبر." }, stack: ["Flutter"], year: "2026", shots: ["/work/manam-1.webp", "/work/manam-2.webp", "/work/manam-3.webp"], icon: "/work/manam-icon.webp" },
    ],
  },
  {
    id: "realestate",
    title: { en: "Real estate", ar: "العقار" },
    desc: { en: "Listings, ownership and the people around a property.", ar: "العروض والملكية ومن يدور حول العقار." },
    items: [
      { name: "Maskani", nameAr: "مسكني", kind: { en: "Social real-estate platform", ar: "منصّة عقارية اجتماعية" }, about: { en: "Social real estate platform where owners and clients deal directly: listings, services, jobs, property requests and live chat. One Django backend with Channels serves the Flutter app, the Next.js site and an admin app for moderators.", ar: "منصّة عقارية اجتماعية يتعامل فيها المالك مع العميل مباشرةً: إعلانات وخدمات ووظائف وطلبات عقار ومحادثة لحظية. خلفية Django واحدة مع Channels تخدم تطبيق Flutter وموقع Next.js وتطبيق إدارة للمشرفين يراجع البلاغات والتوثيق." }, stack: ["Flutter", "Django", "Next.js"], year: "2025 — Now", href: "https://maskani.homes", cover: "/apps/maskani-web-2.webp", icon: "/apps/maskani-icon-2.webp", parts: [
        { type: "app", icon: "/apps/maskani-icon-2.webp" },
        { type: "admin", icon: "/apps/maskani-icon-2.webp" },
        { type: "web", icon: "/apps/maskani-icon-2.webp", href: "https://maskani.homes" },
        { type: "backend" },
      ] },
      { name: "Building Planner", nameAr: "مخطط البناء", kind: { en: "Construction planning · mobile app and site", ar: "تخطيط البناء · تطبيق جوّال وموقع" }, about: { en: "Turns a plot's dimensions into floor plans, a walkable 3D model, electrical, water and safety layouts, a priced bill of quantities, and the cost and build schedule, with PDF and DXF export. React and three.js in Capacitor, on a tested TypeScript calculation engine, fully offline.", ar: "يحوّل أبعاد الأرض إلى مخطط لكل طابق ومجسّم 3D يُتجوَّل فيه، ومنظومات الكهرباء والماء والسلامة، وجدول كميات مسعّر، والكلفة والجدول الزمني، مع تصدير PDF و DXF. مبنيّ بـ React و three.js داخل Capacitor على محرّك حسابات TypeScript مختبَر، ويعمل كاملاً بلا إنترنت." }, stack: ["React", "three.js", "Capacitor"], year: "2026", href: "https://buildingplanner.pages.dev/en/", shots: ["/apps/buildingplanner-1.webp", "/apps/buildingplanner-2.webp", "/apps/buildingplanner-3.webp"], icon: "/apps/buildingplanner-icon.webp", parts: [{ type: "app", icon: "/apps/buildingplanner-icon.webp" }, { type: "web", icon: "/apps/buildingplanner-icon.webp", href: "https://buildingplanner.pages.dev/en/" }] },
      { name: "Dalal", nameAr: "دلال", kind: { en: "Early prototype: a Flutter sign-in screen on a token-auth Django API", ar: "نموذج أوّلي: شاشة دخول بـ Flutter على واجهة Django بمصادقة الرموز" }, about: { en: "Early prototype of a real estate market app for Yemen. Only sign-in exists: a Flutter form posts to a Django REST Framework token endpoint, stores the token and opens a placeholder page. The backend adds a users route and a test view.", ar: "نموذج أوّلي لتطبيق سوق عقارات في اليمن. لم يُنجَز منه سوى الدخول: نموذج Flutter يرسل بيانات الدخول إلى مسار الرموز في Django REST Framework ويحفظ الرمز ثم يفتح صفحة رئيسية مؤقّتة. الخلفية تعرض المستخدمين ومساراً تجريبياً محمياً." }, stack: ["Flutter", "Django"], year: "2023", icon: "/brand/dalal-icon.webp" },
    ],
  },
  {
    id: "logistics",
    title: { en: "Delivery & logistics", ar: "التوصيل واللوجستيات" },
    desc: { en: "Fleets, drivers and live position — where a late update is a lost order.", ar: "أساطيل وسائقون وموقع لحظي — حيث التأخّر في التحديث طلبٌ ضائع." },
    items: [
      { name: "Wasselak", nameAr: "وصّلك", kind: { en: "Express-delivery platform: five apps on one core", ar: "منصّة توصيل سريع: خمسة تطبيقات بنواة واحدة" }, about: { en: "Delivery platform of five Flutter apps on one Django core. Customers order and follow each status live, captains take offers over WebSocket, stores run their catalogue, staff watch the city queue and managers control branches and wallets.", ar: "منصّة توصيل من خمسة تطبيقات Flutter على نواة Django واحدة. العميل يطلب ويتابع طلبه لحظيّاً، والمندوب يستقبل العروض عبر WebSocket، والمنشأة تدير منتجاتها، والموظّف يراقب طلبات المدينة، والإدارة تضبط الفروع والعروض والمحافظ." }, stack: ["Flutter", "Django", "WebSocket", "PostGIS"], year: "2023", shots: ["/work/wasselak-2.webp", "/work/wasselak-1.webp", "/work/wasselak-3.webp"], icon: "/work/wasselak-icon.webp", parts: [
        { type: "app", label: { en: "Customer", ar: "العميل" }, icon: "/work/wasselak-icon.webp" },
        { type: "driver", icon: "/work/wasselak-icon.webp" },
        { type: "store", icon: "/work/wasselak-icon.webp" },
        { type: "staff", icon: "/work/wasselak-icon.webp" },
        { type: "admin", icon: "/work/wasselak-icon.webp" },
        { type: "backend" },
      ] },
      { name: "TruckGo", nameAr: "ترك جو", kind: { en: "Freight marketplace", ar: "سوق لنقل البضائع" }, about: { en: "Freight marketplace, partly unfinished. The shipper sets the route on a map and books or bargains, and drivers answer with price offers from their own app. A Django platform runs orders, wallets and chat, beside a cost-estimate ML trial.", ar: "سوق لنقل البضائع، وفيه أجزاء لم تكتمل. يحدّد صاحب الشحنة المسار على الخريطة ثم يحجز أو يفاوض، ويرسل السائق عروض السعر من تطبيقه الخاص. منصّة Django تدير الطلبات والمحافظ والمحادثة، ومعها تجربة تعلّم آلة لتقدير تكلفة الشحنة." }, stack: ["Flutter", "Django", "Python"], year: "2022 — 2023", shots: ["/work/truckgo-1.webp", "/work/truckgo-2.webp", "/work/truckgo-3.webp"], icon: "/work/truckgo-icon.webp", parts: [
        { type: "app", label: { en: "Shipper", ar: "العميل" }, icon: "/work/truckgo-icon.webp" },
        { type: "driver", label: { en: "Driver", ar: "السائق" }, icon: "/work/truckgo-icon.webp" },
        { type: "web", icon: "/work/truckgo-icon.webp" },
        { type: "ai" },
        { type: "backend", href: "https://github.com/ardev-dev/resarsh_project" },
      ] },
      { name: "Mapbox App", kind: { en: "Ride-booking demo: place search, route and fare review", ar: "تجربة حجز رحلات: بحث أماكن ومسار ومراجعة الأجرة" }, about: { en: "Ride-booking demo, not a product. The user sees the current location on a map, searches pickup and drop-off places, then reviews the route with distance and arrival time. Flutter, mapbox_gl and Dio calls to Mapbox search and directions.", ar: "تجربة لحجز الرحلات وليست منتجاً. يرى المستخدم موقعه الحالي على الخريطة، ويبحث عن نقطتي الانطلاق والوصول، ثم يراجع المسار المرسوم مع المسافة ووقت الوصول. مبنيّة بـ Flutter ومكتبة mapbox_gl، مع طلبات Dio إلى خدمات Mapbox للبحث والاتجاهات." }, stack: ["Flutter", "Mapbox"], year: "2023", href: "https://github.com/ardev-dev/mapbox_app", shots: ["/work/mapbox-2.webp", "/work/mapbox-1.webp", "/work/mapbox-3.webp"], icon: "/brand/mapbox-app-icon.webp" },
      { name: "Mawsil", nameAr: "موصل", kind: { en: "Food delivery: a Flutter app on a Django backend", ar: "توصيل طعام: تطبيق Flutter على خلفية Django" }, about: { en: "Food delivery app in an early form. Its home lists popular and recommended dishes from a REST API, each with a detail page, quantity and add to cart; the cart is stored on the device. Flutter with GetX, fed by a Django REST backend.", ar: "تطبيق توصيل طعام في صورته الأولى. تعرض الشاشة الرئيسية الأطباق الرائجة والمقترحة من واجهة REST، ولكل طبق صفحة تفاصيل فيها الكمية والإضافة إلى السلّة، وتُحفظ السلّة على الجهاز. مبنيّ بـ Flutter و GetX، وتغذّيه خلفية Django REST مستقلة." }, stack: ["Flutter", "Django"], year: "2022", href: "https://github.com/ardev-dev/mawsil", shots: ["/work/mawsil-2.webp", "/work/mawsil-1.webp", "/work/mawsil-3.webp"], icon: "/brand/mawsil-icon.webp" },
      { name: "DBCargo", nameAr: "دي بي كارجو", kind: { en: "Cargo shipping app", ar: "تطبيق شحن بضائع" }, about: { en: "Prototype of a travel and cargo app. It has a home with package tracking, a flight search with a ticket list, and a stepped cargo shipment flow with items and a wishlist. Flutter with GetX; content is hard-coded, with no backend.", ar: "نموذج أوّلي لتطبيق سفر وشحن بضائع. فيه شاشة رئيسية لتتبّع الطرود، وبحث عن الرحلات الجوية مع قائمة تذاكر، ومسار شحن على مراحل يضمّ الأصناف وقائمة المفضّلة. مبنيّ بـ Flutter و GetX، ومحتواه ثابت في الشيفرة دون خادم، فهو عمل واجهات فقط." }, stack: ["Flutter"], year: "2022", href: "https://github.com/ardev-dev/DBCargo", shots: ["/work/dbcargo-2.webp", "/work/dbcargo-1.webp", "/work/dbcargo-3.webp"], icon: "/brand/dbcargo-icon.webp" },
      { name: "Shipperit", nameAr: "شيبرت", kind: { en: "Shipping app, with a Flutter web build", ar: "تطبيق شحن، مع نسخة ويب بـ Flutter" }, about: { en: "Shipping and flight booking prototype, sharing its code with DBCargo under another brand. Screens cover a service grid, a flight search form with dates, passengers and class, and a cargo item form. Flutter and GetX, plus a web build.", ar: "نموذج أوّلي للشحن وحجز الرحلات، يشترك في شيفرته مع DBCargo بعلامة مختلفة. تشمل شاشاته شبكة الخدمات، ونموذج البحث عن رحلة بالتاريخ وعدد المسافرين والدرجة، ونموذج إضافة أصناف الشحنة. مبنيّ بـ Flutter و GetX، وله نسخة ويب مبنيّة بـ Flutter." }, stack: ["Flutter"], year: "2022", href: "https://github.com/ardev-dev/shipperit-flutter", shots: ["/work/shipperit-2.webp", "/work/shipperit-1.webp", "/work/shipperit-3.webp"], icon: "/brand/shipperit-icon.webp" },
    ],
  },
  {
    id: "finance",
    title: { en: "Accounting & payments", ar: "المحاسبة والمدفوعات" },
    desc: { en: "Ledgers, wallets and gateways — where a rounding error is a real loss.", ar: "دفاتر ومحافظ وبوّابات — حيث خطأ التقريب خسارة حقيقية." },
    items: [
      { name: "Retirement Calculator", nameAr: "حاسبة التقاعد", kind: { en: "Optional retirement planning for Iraq", ar: "تخطيط التقاعد الاختياري في العراق" }, about: { en: "Unofficial calculator for Iraq's optional retirement scheme. It works out the pension, retirement date and monthly payment, and plans the cheapest path to category 15, with a PDF report. React in Capacitor on a tested TypeScript engine.", ar: "حاسبة غير رسمية للتقاعد الاختياري في العراق. تحسب الراتب وموعد التقاعد والقسط الشهري، وترسم أرخص طريق إلى راتب الفئة 15 مع تقرير PDF، بالعربية والكردية. مبنيّة بـ React داخل Capacitor على محرّك حسابات TypeScript مختبَر." }, stack: ["React", "TypeScript", "Capacitor"], year: "2026", href: "https://play.google.com/store/apps/details?id=com.retirecalc.iq", shots: ["/work/retirecalc-1.webp", "/work/retirecalc-2.webp", "/work/retirecalc-3.webp"], icon: "/work/retirecalc-icon.webp", parts: [
        { type: "app", icon: "/work/retirecalc-icon.webp", href: "https://play.google.com/store/apps/details?id=com.retirecalc.iq" },
        { type: "web", icon: "/work/retirecalc-icon.webp", href: "https://retirecalc-iq.pages.dev" },
      ] },
      { name: "Kushak", nameAr: "كشك", kind: { en: "Accounting for kiosks and shops: branches, settlements, invoices, staff, stock", ar: "محاسبة الأكشاك والمحلات: فروع وتسويات وفواتير وموظّفون ومخزون" }, about: { en: "Accounting app for kiosk and small-shop owners with several branches. It records point-of-sale invoices, stock, staff work days and settlements between branches, and exports PDF reports. Flutter and BLoC on Firestore with a Hive cache.", ar: "تطبيق محاسبة لأصحاب الأكشاك والمحلات الصغيرة متعدّدة الفروع. يسجّل فواتير البيع من شاشة نقطة بيع، والمخزون وأيام عمل الموظّفين والتسويات بين الفروع، ويصدّر التقارير بصيغة PDF. مبنيّ بـ Flutter و BLoC على Firestore مع تخزين محلّي عبر Hive." }, stack: ["Flutter", "Firebase"], year: "2026", icon: "/work/kushak-icon.webp", shots: ["/work/kushak-1.webp", "/work/kushak-2.webp", "/work/kushak-3.webp"] },
      { name: "Alminshar", nameAr: "المنشار", kind: { en: "Accounting system for a sawmill business", ar: "نظام محاسبي لمنشرة" }, about: { en: "Bookkeeping for a sawmill business. A chart-of-accounts tree feeds statements, sales and purchase invoices, vouchers, warehouses and an income statement, with per-user permissions. Flutter and BLoC on Firestore, with Google Drive backup.", ar: "نظام محاسبي أُعدّ لمنشرة. شجرة دليل الحسابات تغذّي كشوف الحساب وفواتير البيع والشراء والسندات والمستودعات وقائمة الدخل، مع صلاحيات لكل مستخدم. مبنيّ بـ Flutter و BLoC على Firestore، ومعه نسخ احتياطي للبيانات إلى Google Drive واستعادة منه." }, stack: ["Flutter"], year: "2024", shots: ["/work/alminshar-1.webp", "/work/alminshar-2.webp", "/work/alminshar-3.webp"], icon: "/brand/alminshar-icon.webp" },
      { name: "Azbah", nameAr: "عزبة", kind: { en: "Expense splitting and settle-up on a double-entry ledger", ar: "تقسيم المصاريف والتسوية على قيد مزدوج" }, about: { en: "Group members split shared expenses and settle claims by wallet or cash, each movement posted to a double-entry ledger. A Flutter app live on both stores, an operations app and a website, on Django REST, PostgreSQL and WebSocket.", ar: "أعضاء المجموعة يتقاسمون المصاريف ويسوّون مطالباتهم بالمحفظة أو نقداً، وكل حركة تُقيَّد في دفتر بالقيد المزدوج. تطبيق Flutter منشور على المتجرين، وتطبيق تشغيل، وموقع ويب، على خلفية Django REST و PostgreSQL مع أحداث WebSocket." }, stack: ["Flutter", "Django", "PostgreSQL"], year: "2024 — Now", href: "https://azbah.somow.sa", shots: ["/apps/azbah-1.webp", "/apps/azbah-2.webp", "/apps/azbah-3.webp"], icon: "/apps/azbah-icon.webp", parts: [
        { type: "app", icon: "/apps/azbah-icon.webp" },
        { type: "admin", icon: "/work/azbah-admin-icon.webp" },
        { type: "web", icon: "/apps/azbah-icon.webp", href: "https://azbah.somow.sa" },
        { type: "backend" },
        { type: "legacy", icon: "/brand/ezbh-icon.webp" },
      ] },
      { name: "Aleuhda", nameAr: "عهدة", kind: { en: "Payments: payment requests, wallet and verification, on its own organisation", ar: "مدفوعات: طلبات دفع ومحفظة وتحقّق، بمؤسّسة مستقلّة" }, about: { en: "Custody wallet app from early Flutter work. An owner sets a budget on each wallet and shares it with contacts; a holder withdraws within a set limit or sends a payment request the owner accepts or rejects. Cubit on Firebase and Firestore.", ar: "تطبيق محافظ عهدة من أعمال Flutter المبكّرة. يحدّد المالك لكل محفظة ميزانية ويشاركها مع جهات اتصاله، ويسحب حاملها منها ضمن صلاحيته أو يرسل طلب دفع يقبله المالك أو يرفضه. مبنيّ بـ Cubit على Firebase Auth و Firestore، بواجهة عربية وإنجليزية." }, stack: ["Flutter"], year: "2022", shots: ["/work/aleuhda-1.webp", "/work/aleuhda-2.webp", "/work/aleuhda-3.webp"], icon: "/brand/aleuhda-icon.webp" },
      { name: "Payment gateways", nameAr: "بوّابات الدفع", kind: { en: "HyperPay, Stripe, Network International, Tamara and PayPal in production apps", ar: "HyperPay و Stripe و Network International وتمارا و PayPal في تطبيقات الإنتاج" }, about: { en: "Payments in the Abber and Wisal production apps, behind one adapter per gateway on the Django backend. Cards, Mada, Apple Pay, Google Pay and Samsung Pay run through HyperPay, Stripe and Network International with 3-D Secure; Tamara and PayPal use hosted checkouts. Webhooks are verified before any order is settled.", ar: "تكاملات الدفع في تطبيقَي الإنتاج عبر ووصال، بمحوّل لكل بوّابة على خلفية Django. البطاقات ومدى و Apple Pay و Google Pay و Samsung Pay تمرّ عبر HyperPay و Stripe و Network International مع 3-D Secure، وتمارا و PayPal بصفحات دفع مستضافة. ولا يُسوّى أي طلب قبل التحقّق من إشعار البوّابة." }, stack: ["3D Secure", "Dart", "Kotlin"], year: "2023 — Now", shots: ["/work/payments-2.webp", "/work/payments-1.webp", "/work/payments-3.webp"], icon: "/brand/payment-gateways-icon.webp" },
      { name: "HyperPay Flutter", kind: { en: "HyperPay checkout demo built on the hyperpay plugin", ar: "تجربة دفع HyperPay مبنيّة على حزمة hyperpay" }, about: { en: "Small integration demo for HyperPay in Flutter. Its one checkout screen takes card details, opens a payment session and pays through the hyperpay plugin; the vendor's Kotlin demo activities sit in the Android module. Endpoints are empty.", ar: "نموذج تجريبي لربط HyperPay في Flutter. شاشته الوحيدة تأخذ بيانات البطاقة وتفتح جلسة دفع وتدفع عبر إضافة hyperpay، وفي وحدة Android أنشطة Kotlin التجريبية المرفقة مع حزمة المزوّد. نقاط الاتصال متروكة فارغة، فهو مرجع للربط لا تطبيق يعمل." }, stack: ["Flutter", "Kotlin"], year: "2023", href: "https://github.com/ardev-dev/hyperpay-flutter", shots: ["/work/hyperpay-2.webp", "/work/hyperpay-3.webp"], icon: "/brand/hyperpay-flutter-icon.webp" },
    ],
  },
  {
    id: "social",
    title: { en: "Social & content", ar: "المنصّات الاجتماعية والمحتوى" },
    desc: { en: "Feeds, chat and communities — products whose value is other people.", ar: "خلاصات ودردشة ومجتمعات — منتجات قيمتها في الناس أنفسهم." },
    items: [
      { name: "Social Network", kind: { en: "Starter scaffold for a Firebase social app: Google sign-in and page skeletons", ar: "هيكل أوّلي لتطبيق اجتماعي على Firebase: دخول عبر Google وهياكل الصفحات" }, about: { en: "Starter scaffold for a Firebase social app, left from an early learning stage. Only the signed-out splash exists: a title and a Google sign-in button that is not wired up. Timeline, profile, search and upload pages are placeholders.", ar: "هيكل أوّلي لتطبيق اجتماعي على Firebase، باقٍ من مرحلة التعلّم الأولى. الموجود فعلاً شاشة الدخول فقط: عنوان وزرّ دخول عبر Google لم يُربط بعد بأيّ منطق. أمّا صفحات الخلاصة والملف الشخصي والبحث والرفع فمجرّد عناصر نائبة بلا محتوى." }, stack: ["Flutter", "Firebase"], year: "2023", href: "https://github.com/ardev-dev/social-network", icon: "/brand/social-network-icon.webp" },
      { name: "KingLink", nameAr: "كينج لينك", kind: { en: "WhatsApp group-link directory", ar: "دليل روابط مجموعات واتساب" }, about: { en: "WhatsApp group-link directory for Arabic users: browse by section, open, comment, report or post a group, with view counts. First a Java app on Google Play until the developer account was suspended, then rebuilt in Flutter on Django REST.", ar: "دليل لروابط مجموعات واتساب: يتصفّح الزائر المجموعات بحسب القسم ويفتح الرابط ويعلّق ويبلّغ أو ينشر رابطه، وتُحتسب المشاهدات. بُني أولاً بالجافا ونُشر في Google Play حتى أُوقف حساب المطوّر، ثم أُعيد بناؤه بـ Flutter على Django REST." }, stack: ["Java", "Flutter", "Django"], year: "2019", shots: ["/work/kinglink-1.webp", "/work/kinglink-3.webp"], icon: "/brand/kinglink-icon.webp" },
      { name: "Linkati", nameAr: "لينكاتي", kind: { en: "Link directory and community", ar: "دليل روابط ومجتمع" }, about: { en: "Directory for sharing links to WhatsApp groups and Telegram channels; each link passes a word filter and admin activation. The later rebuild, first named Wasla, adds chat, a questions community and quiz challenges. Flutter and Firebase.", ar: "دليل لمشاركة روابط مجموعات واتساب وقنوات تيليجرام، يمرّ كل رابط فيه على فحص كلمات ثم تفعيل المشرف. وإعادة بنائه التي حملت أوّلاً اسم «وصلة» تضيف الدردشة ومجتمعاً للتساؤلات وتحدّيات أسئلة بنقاط. مبنيّ بـ Flutter و Firebase." }, stack: ["Flutter", "Firebase", "BLoC"], year: "2023 — 2026", shots: ["/work/linkati-1.webp", "/work/linkati-2.webp", "/work/linkati-3.webp"], icon: "/work/linkati-icon.webp", parts: [
        { type: "app", icon: "/work/linkati-icon.webp" },
        { type: "rebuild", icon: "/brand/wasla-icon.webp" },
      ] },
      { name: "Story", nameAr: "ستوري", kind: { en: "Photo-sharing app: feed, profiles and comments", ar: "تطبيق مشاركة صور: خلاصة وملفّات وتعليقات" }, about: { en: "Instagram-style photo sharing: sign up, crop and upload photos, follow people, and browse a feed, profile grids and comments. First a Java app on Google Play until the developer account was suspended, then rebuilt in Flutter on Firebase.", ar: "تطبيق لمشاركة الصور على نمط Instagram: يسجّل المستخدم ويقصّ الصورة ويرفعها ويتابع غيره، ويتصفّح الخلاصة وشبكة المنشورات والتعليقات. بُني أولاً بالجافا ونُشر في Google Play حتى أُوقف حساب المطوّر، ثم أُعيد بناؤه بـ Flutter على Firebase." }, stack: ["Java", "Flutter", "Firebase"], year: "2019", href: "https://github.com/ardev-dev/story-flutter", shots: ["/work/story-2.webp", "/work/story-1.webp", "/work/story-3.webp"], icon: "/brand/story-icon.webp" },
      { name: "Blogstory", nameAr: "بلوق ستوري", kind: { en: "Content app for study opportunities", ar: "تطبيق محتوى للفرص الدراسية" }, about: { en: "Community app for students seeking study opportunities: members ask, answer, vote and read articles. A Java app on Google Play from 2019 until the developer account was suspended, then moved to Flutter with BLoC on Firestore.", ar: "تطبيق مجتمعي للطلاب الباحثين عن فرص دراسية: يسأل الأعضاء ويجيبون ويصوّتون ويقرؤون المقالات. نُشر بالجافا في Google Play منذ 2019 حتى أُوقف حساب المطوّر، ثم نُقل إلى Flutter مع BLoC على Firestore." }, stack: ["Java", "Flutter", "Firebase"], year: "2019", icon: "/work/blogstory-icon.webp", shots: ["/work/blogstory-2.webp", "/work/blogstory-1.webp", "/work/blogstory-3.webp"] },
      { name: "Mogamo3aty", nameAr: "مجموعاتي", kind: { en: "Group-link directory: newest, most viewed and adding links", ar: "دليل روابط مجموعات: الأحدث والأكثر مشاهدة وإضافة روابط" }, about: { en: "Directory of group links for WhatsApp, Facebook and Twitter. Home lists the newest, oldest and most viewed links, each section opens a full list, and anyone can submit a link checked against banned words. Flutter on Firestore with ads.", ar: "دليل لروابط المجموعات على واتساب وفيسبوك وتويتر. تعرض الصفحة الرئيسية الأحدث والأقدم والأكثر مشاهدة، ويفتح كل قسم قائمته الكاملة، ويضيف أيّ زائر رابطاً يُفحص مقابل كلمات محظورة. مبني بـ Flutter على Firestore مع إعلانات." }, stack: ["Flutter"], year: "2023", icon: "/work/mogamo3aty-icon.webp", shots: ["/work/mogamo3aty-2.webp", "/work/mogamo3aty-1.webp", "/work/mogamo3aty-3.webp"] },
      { name: "WhatsApp Stickers", nameAr: "ملصقات واتساب", kind: { en: "Sticker-pack app for WhatsApp", ar: "تطبيق حِزم ملصقات لواتساب" }, about: { en: "Sticker app shipping Arabic packs for WhatsApp. It lists the bundled packs, previews the stickers in each and adds a pack to WhatsApp, then marks it as added. Flutter, with packs kept as WebP files and a JSON manifest, plus an ad banner.", ar: "تطبيق ملصقات يحمل حِزماً عربية جاهزة لواتساب. يعرض الحِزم المضمّنة فيه ويستعرض ملصقات كل حزمة ثم يضيفها إلى واتساب ويُظهر أنها أُضيفت. مبني بـ Flutter، والحِزم محفوظة داخله صوراً بصيغة WebP مع ملف JSON يصفها، وفيه شريط إعلاني." }, stack: ["Flutter"], year: "2021", href: "https://github.com/ardev-dev/whatsApp_stickers-flutter_app", icon: "/work/stickers-icon.webp", shots: ["/work/stickers-3.webp"] },
    ],
  },
  {
    id: "commerce",
    title: { en: "Commerce & retail", ar: "التجارة والتجزئة" },
    desc: { en: "Catalogue, cart, checkout — and the back office behind them.", ar: "كتالوج وسلّة ودفع — وما خلفها من إدارة." },
    items: [
      { name: "Khashkhash", nameAr: "خشخاش", kind: { en: "Produce catalogue on Django with WhatsApp inquiries, Docker and CI", ar: "كتالوج خضار وفواكه بـ Django مع استفسار واتساب، Docker وتكامل مستمرّ" }, about: { en: "Online catalogue for a fruit and vegetable seller. Shoppers browse products by category with discount prices and send a WhatsApp inquiry from the product page. Django with Docker Compose, PostgreSQL, Nginx and a GitHub Actions deploy.", ar: "كتالوج إلكتروني لبائع فواكه وخضروات. يتصفّح الزائر المنتجات بحسب التصنيف مع أسعار الخصم ويرسل استفساره عبر واتساب من صفحة المنتج. مبني بـ Django ويُنشر عبر Docker Compose مع PostgreSQL و Nginx ومسار نشر آلي على GitHub Actions." }, stack: ["Django", "Docker"], year: "2025", cover: "/work/khashkhash-web.webp", icon: "/brand/khashkhash-icon.webp" },
      { name: "Danya", nameAr: "دانيا", kind: { en: "Django store with accounts and product catalogue", ar: "متجر Django بحسابات وكتالوج منتجات" }, about: { en: "Small Django shop built as practice. It has a product list, a product page and a form for adding products, next to sign-up, login and logout. Server-rendered Bootstrap templates on SQLite; the code has no cart or checkout.", ar: "متجر صغير بـ Django أُنجز على سبيل التمرين. فيه قائمة منتجات وصفحة للمنتج ونموذج لإضافة منتج جديد، إلى جانب إنشاء الحساب وتسجيل الدخول والخروج. قوالب Bootstrap تُولَّد على الخادم فوق SQLite، ولا يتضمّن الكود سلّة ولا إتمام شراء." }, stack: ["Django"], year: "2023", cover: "/work/danya-web.webp", icon: "/brand/danya-icon.webp" },
      { name: "E-commerce", nameAr: "متجر إلكتروني", kind: { en: "Django storefront in two generations", ar: "متجر Django بجيلين" }, about: { en: "Django storefront from the learning period, in two generations. The first has a guest cart, checkout with a PayPal button and an orders view; the second splits store from dashboard and adds a full admin panel, set up to deploy on Heroku.", ar: "متجر بـ Django من مرحلة التعلّم، على جيلين. الأول بسلّة تعمل للزائر وإتمام طلب بزرّ PayPal وعرض للطلبات بحسب العميل، والثاني يفصل المتجر عن لوحة التحكّم ويضيف لوحة إدارة كاملة بجداول الطلبات، ومُهيّأ للنشر على Heroku." }, stack: ["Django", "JavaScript"], year: "2020", href: "https://github.com/ardev-dev/E-commerce-Pro", cover: "/work/ecommerce-pro-web.webp", icon: "/brand/e-commerce-pro-icon.webp", parts: [
        { type: "web", label: { en: "First", ar: "الأول" }, icon: "/brand/e-commerce-icon.webp", href: "https://github.com/ardev-dev/E-commerce" },
        { type: "web", label: { en: "Pro", ar: "الثاني" }, icon: "/brand/e-commerce-pro-icon.webp", href: "https://github.com/ardev-dev/E-commerce-Pro" },
      ] },
      { name: "Mateam", nameAr: "مطعمي", kind: { en: "Restaurant management site and app", ar: "موقع وتطبيق لإدارة المطاعم" }, about: { en: "Restaurant ordering site with a thin companion app. The Django site covers the menu, cart, checkout, order tracking, customer chat and dashboards for orders, kitchen and delivery. Its REST API feeds a Flutter app that only lists dishes.", ar: "موقع طلبات لمطعم ومعه تطبيق مرافق بسيط. يغطّي موقع Django قائمة الأطباق والسلّة وإتمام الطلب وتتبّعه ومحادثة العميل، ولوحات للطلبات والمطبخ والتوصيل. وتغذّي واجهته البرمجية تطبيق Flutter صغيراً يكتفي بعرض الأطباق وتفاصيلها." }, stack: ["JavaScript", "Flutter"], year: "2021", href: "https://github.com/ardev-dev/Mateam", shots: ["/work/mateam-app-1.webp", "/work/mateam-app-2.webp"], icon: "/brand/mateam-icon.webp" },
      { name: "WiseBuy", nameAr: "وايز باي", kind: { en: "Price-comparison research: product and review scrapers", ar: "بحث لمقارنة الأسعار: جامعات بيانات للمنتجات والتقييمات" }, about: { en: "Research scripts for a price-comparison idea, not a finished product. Python scrapers collect product listings, prices and ratings from marketplaces, compare one product across two of them and score review sentiment. Output goes to CSV.", ar: "سكربتات بحثية لفكرة مقارنة أسعار، وليست منتجاً مكتملاً. تجمع أدوات Python قوائم المنتجات وأسعارها وتقييماتها من متاجر إلكترونية، وتقارن سعر المنتج الواحد بين متجرين، وتقيس اتجاه آراء المشترين في المراجعات. تُحفظ النتائج في ملفات CSV." }, stack: ["Python"], year: "2023", cover: "/work/wisebuy-web.webp", icon: "/brand/wisebuy-icon.webp" },
    ],
  },
  {
    id: "business",
    title: { en: "Business & operations", ar: "الأعمال والتشغيل" },
    desc: { en: "The systems a company runs on rather than sells.", ar: "أنظمة تُدار بها الشركة لا تُباع." },
    items: [
      { name: "Somow", nameAr: "سُمو", kind: { en: "Company website with a design-system showcase", ar: "موقع الشركة مع عرض لنظام التصميم" }, about: { en: "Website of Somow IT, in Arabic and English with a dark mode. Pages cover services, products, case studies, careers and a contact form, beside a design-system showcase. React transpiled in the browser, no build step, served by NGINX.", ar: "موقع شركة سُمو لتقنية المعلومات بالعربية والإنجليزية مع وضع داكن. صفحاته تغطّي الخدمات والمنتجات ودراسات الحالة والوظائف ونموذج تواصل، ومعه عرض لنظام التصميم. مكتوب بـ React يُحوَّل في المتصفّح بلا خطوة بناء، ويقدّمه NGINX ملفات ثابتة." }, stack: ["React", "NGINX"], year: "2024 — Now", href: "https://somow.sa", cover: "/apps/somow-web.webp", icon: "/work/somow-icon.webp" },
      { name: "Moqawlat", nameAr: "مقاولات", kind: { en: "Contracting platform", ar: "منصّة مقاولات" }, about: { en: "Ledger app for a contracting business. It tracks contracts, customers, workers, merchants, debts and cash boxes as journal entries in several currencies. Flutter and Cubit on Firestore, offline drafts in Hive and a scheduled month close.", ar: "دفتر محاسبي لأعمال مقاولات. يتابع العقود والعملاء والعمّال والتجّار والديون والصناديق قيوداً يومية بعدّة عملات. مبنيّ بـ Flutter و Cubit على Firestore، مع مسوّدات تُحفظ بلا اتصال عبر Hive ثم تُرحَّل، وقفل شهري مجدول للفترات المحاسبية." }, stack: ["Flutter"], year: "2026", icon: "/work/moqawlat-icon.webp", shots: ["/work/moqawlat-1.webp", "/work/moqawlat-2.webp", "/work/moqawlat-3.webp"] },
      { name: "Purete", nameAr: "بيوريتي", kind: { en: "Multi-service Django behind NGINX, a database per service", ar: "عدّة خدمات Django خلف NGINX، قاعدة بيانات لكل خدمة" }, about: { en: "Backend of a services marketplace, split into Django services for accounts, vendors, orders, wallet, payments and chats. Each owns a PostgreSQL database, they talk over gRPC, and NGINX routes requests. Runs on Docker Compose with CI.", ar: "خلفية لمنصّة خدمات مقسّمة إلى خدمات Django مستقلّة للحسابات والمزوّدين والطلبات والمحفظة والمدفوعات والمحادثات وغيرها. لكل خدمة قاعدة PostgreSQL خاصّة، وتتخاطب الخدمات عبر gRPC، ويوجّه NGINX الطلبات. تعمل على Docker Compose مع فحوص CI." }, stack: ["Django", "Docker", "NGINX"], year: "2024", cover: "/work/purete-web.webp", icon: "/brand/purete-icon.webp" },
      { name: "AppProof", kind: { en: "Beta-testing platform with real users", ar: "منصّة اختبار تطبيقات بمستخدمين حقيقيين" }, about: { en: "Beta-testing platform where developers order tests and real users try Android apps. The Flutter tester app measures daily usage and files reports; a Next.js dashboard serves developers, testers and admins. Both run on Django REST.", ar: "منصّة يطلب فيها المطوّرون اختبار تطبيقاتهم على Android بمستخدمين حقيقيين. تطبيق المختبِرين بـ Flutter يقيس الاستخدام اليومي ويرفع التقارير، ولوحة ويب بـ Next.js للمطوّر والمختبِر والمدير، وكلاهما على خلفية Django REST." }, stack: ["Flutter", "Django", "Next.js"], year: "2026", shots: ["/work/appproof-app-2.webp", "/work/appproof-app-1.webp", "/work/appproof-app-3.webp"], icon: "/brand/appproof-icon.webp", parts: [
        { type: "app", icon: "/brand/appproof-icon.webp" },
        { type: "web", icon: "/brand/appproof-web-icon.webp" },
        { type: "backend" },
      ] },
    ],
  },
  {
    id: "network",
    title: { en: "Networking & infrastructure", ar: "الشبكات والبنية التحتية" },
    desc: {
      en: "Talking to hardware and the protocols underneath, not to an API someone wrapped for you.",
      ar: "مخاطبة العتاد والبروتوكولات تحته، لا واجهة جاهزة لفّها لك غيرك.",
    },
    items: [
      { name: "MikroTik Manager Pro", nameAr: "مدير MikroTik", kind: { en: "Router and hotspot admin, code-gated licensing", ar: "إدارة الموجّهات وكروت Hotspot، بترخيص بأكواد تفعيل" }, about: { en: "Router admin app for hotspot operators. It talks to RouterOS over the MikroTik API socket, with no backend, to manage users, generate up to 1,000 vouchers at once, design the cards and print them on A4. Arabic and English, light and dark.", ar: "تطبيق لإدارة الموجّهات لمشغّلي شبكات Hotspot. يتّصل بنظام RouterOS مباشرةً عبر مقبس MikroTik API دون خادم، فيدير المستخدمين ويولّد حتى 1000 كرت دفعةً واحدة، وفيه مصمّم للكروت وطباعة على ورق A4. بالعربية والإنجليزية، بوضع فاتح وداكن." }, stack: ["Flutter", "MikroTik API", "Firebase"], year: "2026", href: "https://play.google.com/store/apps/details?id=com.mikrotik.managerpro.mikrotik_manager_pro", shots: ["/work/mikrotik-v2-1.webp", "/work/mikrotik-v2-2.webp", "/work/mikrotik-v2-3.webp"], icon: "/work/mikrotik-icon.webp" },
      { name: "Custom Socket Push", kind: { en: "Push delivery experiment: FCM messages as local notifications", ar: "تجربة إيصال إشعارات: رسائل FCM كإشعارات محلية" }, about: { en: "Early push delivery experiment in Flutter. The active code reads the Firebase Cloud Messaging token, posts a test message and shows foreground messages as local notifications. A WebSocket listener in a background task is commented out.", ar: "تجربة مبكّرة في إيصال الإشعارات داخل Flutter. الشيفرة العاملة تقرأ رمز Firebase Cloud Messaging وترسل رسالة اختبار، وتعرض الرسائل الواردة أثناء فتح التطبيق إشعارات محلية. أمّا مستمع WebSocket داخل مهمّة خلفية فباقٍ معطّلاً في التعليقات." }, stack: ["Flutter", "Firebase"], year: "2023", href: "https://github.com/ardev-dev/custom-socket-push-notifications-flutter", cover: "/work/socket-push-web.webp", icon: "/brand/custom-socket-push-icon.webp" },
    ],
  },
  {
    id: "education",
    title: { en: "Education & children", ar: "التعليم والأطفال" },
    desc: { en: "Arabic-first learning, where the language is the hard part.", ar: "تعلّم عربي أوّلاً، واللغة نفسها هي الجزء الصعب." },
    items: [
      { name: "Burhan", nameAr: "بُرهان", kind: { en: "Interactive Saudi curriculum and live courses", ar: "المنهج السعودي تفاعلياً وكورسات مباشرة" }, about: { en: "Learning platform that turns Saudi school textbooks into interactive 3D books and links students to teachers in live courses. A Flutter app and a matching Qwik site, an admin app and a studio that makes the books, on one Django backend.", ar: "منصّة تعليمية تحوّل كتب المنهج السعودي إلى كتب تفاعلية مجسّمة، وتربط الطالب بالمعلم في كورسات وحصص مباشرة. تطبيق Flutter وموقع Qwik بالتجربة نفسها، وتطبيق إدارة، واستوديو خاصّ تُصنع فيه الكتب، وكلّها على خلفية Django واحدة." }, stack: ["Flutter", "Django", "Qwik", "three.js"], year: "2026", shots: ["/work/burhan-1.webp", "/work/burhan-2.webp", "/work/burhan-3.webp"], icon: "/work/burhan-icon.webp", parts: [
        { type: "app", icon: "/work/burhan-icon.webp" },
        { type: "admin", icon: "/work/burhan-admin-icon.webp" },
        { type: "web", icon: "/work/burhan-icon.webp" },
        { type: "studio" },
        { type: "backend" },
      ] },
      { name: "Lumi", nameAr: "لومي", kind: { en: "Arabic learning assistant for children", ar: "مساعد تعليمي ذكي للأطفال العرب" }, about: { en: "Learning companion for Arabic-speaking children. A voice assistant listens, answers through Gemini and speaks back, beside letter and number games. A PIN guards the parent report. Flutter, Riverpod and local Drift storage. Early build.", ar: "رفيق تعليمي للأطفال الناطقين بالعربية. مساعد صوتي يستمع إلى الطفل ويجيبه عبر Gemini وينطق الردّ، ومعه ألعاب الحروف والأرقام. يفتح الوالدان تقرير التقدّم برمز سرّي. مبنيّ بـ Flutter و Riverpod مع قاعدة Drift محلية، وما زال نسخة مبكّرة." }, stack: ["Flutter"], year: "2026", shots: ["/work/lumi-2.webp", "/work/lumi-1.webp", "/work/lumi-3.webp"], icon: "/brand/lumi-icon.webp" },
      { name: "Faheem", nameAr: "فهيم", kind: { en: "Smart learning platform for organisations: its marketing site", ar: "منصّة تعليم ذكي للجهات: موقعها التسويقي" }, about: { en: "Bilingual marketing site for a learning platform for organisations. Arabic and English pages are written in JSX and prerendered to static HTML by a Node script, so browsers load no React, just a small script. Forms are not wired yet.", ar: "موقع تسويقي بلغتين لمنصّة تعليمية موجّهة إلى الجهات. تُكتب الصفحات العربية والإنجليزية بصيغة JSX ثم يحوّلها سكربت Node عند البناء إلى HTML ثابت، فلا يحمّل المتصفّح React بل سكربتاً صغيراً. النماذج شكلية ولم تُربط بخلفية بعد." }, stack: ["HTML", "Node"], year: "2026", href: "https://faheem.wisalapp.com", cover: "/work/faheem-web.webp", icon: "/work/faheem-icon.webp" },
      { name: "Minasa", nameAr: "منصة", kind: { en: "Exam platform: teachers build exam rooms, students answer", ar: "منصّة اختبارات: المعلّم ينشئ غرف الاختبار والطالب يجيب" }, about: { en: "Exam platform from early Django work. A teacher opens an exam room per subject with multiple choice or true/false questions. Students enter with teacher and room ids, answer against a countdown, and the teacher reviews each submission.", ar: "منصّة اختبارات من أعمال Django المبكّرة. ينشئ المعلّم غرفة اختبار لكل مادة ويكتب أسئلة الاختيار من متعدّد أو الصواب والخطأ. يدخل الطالب برقم المعلّم ورقم الغرفة ويجيب أمام عدّاد تنازلي، ثم يراجع المعلّم إجابات كل طالب على حدة." }, stack: ["Django"], year: "2019", href: "https://github.com/ardev-dev/minasa", cover: "/work/minasa-web.webp", icon: "/brand/minasa-icon.webp" },
      { name: "Library System", nameAr: "نظام مكتبة", kind: { en: "Desktop app for cataloguing and lending", ar: "برنامج سطح مكتب للفهرسة والإعارة" }, about: { en: "Desktop library manager from early Python work. A PyQt window built in Qt Designer handles books, members, lending, branches, authors and publishers, with staff permissions and report export. It queries MySQL directly; login is a stub.", ar: "برنامج سطح مكتب لإدارة مكتبة من أعمال Python المبكّرة. نافذة PyQt مصمّمة في Qt Designer تدير الكتب والأعضاء وحركات الإعارة والفروع والمؤلّفين والناشرين، مع صلاحيات للموظفين وتصدير للتقارير. يستعلم من MySQL مباشرةً، وشاشة الدخول لم تكتمل." }, stack: ["Python"], year: "2019", href: "https://github.com/ardev-dev/system-Library", cover: "/work/library-web.webp", icon: "/brand/library-system-icon.webp" },
    ],
  },
  {
    id: "games",
    title: { en: "Games", ar: "ألعاب" },
    desc: { en: "Built for the parts engineering rarely asks for — timing, feel and state.", ar: "بُنيت لأجزاء نادراً ما تطلبها الهندسة — التوقيت والإحساس والحالة." },
    items: [
      { name: "Sweetra", nameAr: "سويترا", kind: { en: "Match-three candy game: Flame engine, economy, in-app purchases, ads", ar: "لعبة مطابقة حلوى: بمحرّك Flame واقتصاد داخلي ومشتريات وإعلانات" }, about: { en: "Match-three candy game in Arabic and English. Levels sit on a campaign map with boosters, blockers, an economy, purchases and rewarded ads. Its match engine is pure Dart, separate from the Flame rendering, and a solver checks levels.", ar: "لعبة مطابقة حلوى بالعربية والإنجليزية. تتوزّع المراحل على خريطة حملة فيها معزّزات وعوائق واقتصاد داخلي ومشتريات وإعلانات بمكافأة. محرّك المطابقة مكتوب بـ Dart خالصة ومفصول عن العرض بمحرّك Flame، ويتحقّق حلّال آلي من المراحل." }, stack: ["Flutter", "Flame", "Firebase"], year: "2026", shots: ["/work/sweetra-v2-1.webp", "/work/sweetra-v2-2.webp", "/work/sweetra-v2-3.webp"], icon: "/work/sweetra-icon.webp" },
      { name: "Jumal", nameAr: "جُمل", kind: { en: "Arabic word-search with a saved progression system", ar: "بحث عن الكلمات العربية بنظام تقدّم محفوظ" }, about: { en: "Arabic word-search puzzle. Each level shows clues in a carousel and the player traces the answers across adjacent letters on a grid, earning points, timed stars and hints, plus a daily reward and a level map. Progress is saved in Hive.", ar: "لعبة ألغاز للبحث عن الكلمات العربية. تعرض كل مرحلة أسئلتها في شريط متحرّك، ويرسم اللاعب الإجابات بين حروف متجاورة على الشبكة فيكسب نقاطاً ونجوماً بحسب الوقت وتلميحات، مع مكافأة يومية وخريطة مراحل. يُحفظ التقدّم محلياً عبر Hive." }, stack: ["Flutter", "Hive"], year: "2026", href: "https://github.com/ardev-dev/jumal", shots: ["/work/jumal-1.webp", "/work/jumal-2.webp", "/work/jumal-3.webp"], icon: "/brand/jumal-icon.webp" },
      { name: "TicTacTonz", nameAr: "اتحداك", kind: { en: "Two-player match game", ar: "لعبة تحدٍّ بين لاعبين" }, about: { en: "Tic-tac-toe for two players sharing one phone. A single board screen alternates turns, detects a win or a draw, shows the result in a dialog and keeps a score for each player. Plain Flutter with setState; a small early game.", ar: "لعبة إكس أو للاعبَين على هاتف واحد. تتولّى شاشة لوحة واحدة تبديل الأدوار واكتشاف الفوز أو التعادل، ثم تعرض النتيجة في نافذة وتحتفظ برصيد كل لاعب. مكتوبة بـ Flutter وإدارة حالة عبر setState، وهي لعبة صغيرة من الأعمال المبكّرة." }, stack: ["Flutter"], year: "2022", href: "https://github.com/ardev-dev/tictactonz", icon: "/work/tictactonz-icon.webp", shots: ["/work/tictactonz-1.webp", "/work/tictactonz-2.webp", "/work/tictactonz-3.webp"] },
      { name: "Crush Game", kind: { en: "Project scaffold only: a sign-in screen stub, no game code yet", ar: "هيكل مشروع فقط: شاشة دخول مبدئية، بلا كود لعبة بعد" }, about: { en: "Empty project scaffold; the game its name suggests was never written. The repository holds only a Flutter app shell and a sign-in screen stub showing one line of text. The sign-up file is empty and there is no board, art or game logic.", ar: "هيكل مشروع فارغ، فاللعبة التي يوحي بها اسمه لم تُكتب قطّ. لا يضمّ المستودع سوى قالب تطبيق Flutter وشاشة دخول مبدئية تعرض سطراً نصّياً واحداً؛ أمّا ملف إنشاء الحساب ففارغ، ولا توجد لوحة لعب ولا رسوم ولا أيّ منطق للّعبة." }, stack: ["Flutter"], year: "2023", href: "https://github.com/ardev-dev/crush-game", icon: "/brand/crush-game-icon.webp" },
      { name: "Hue Mixer", kind: { en: "RGB colour mixer with HEX, HSL, Flutter and CSS codes", ar: "خالط ألوان RGB يُخرج أكواد HEX و HSL و Flutter و CSS" }, about: { en: "Colour mixer for designers and developers. Three RGB sliders blend a colour in an animated preview, and a sheet lists its HEX, RGB, HSL, Flutter and CSS codes with tap to copy. A single-file Flutter app on setState, Arabic interface.", ar: "أداة لمزج الألوان للمصمّمين والمطوّرين. تمزج منزلقات RGB الثلاثة لوناً يظهر في معاينة متحرّكة، وتعرض ورقة سفلية أكواده بصيغ HEX و RGB و HSL و Flutter و CSS مع النسخ بنقرة. تطبيق Flutter في ملف واحد بواجهة عربية وحالة عبر setState." }, stack: ["Flutter"], year: "2025", href: "https://github.com/ardev-dev/hue_mixer", shots: ["/work/hue-mixer-1.webp", "/work/hue-mixer-2.webp", "/work/hue-mixer-3.webp"], icon: "/brand/hue-mixer-icon.webp" },
    ],
  },
  {
    id: "ai",
    title: { en: "AI & automation", ar: "ذكاء وأتمتة" },
    desc: { en: "Pipelines that run without a human in the loop.", ar: "خطوط إنتاج تعمل بلا تدخّل بشري." },
    items: [
      { name: "FactForge", kind: { en: "Idea to published video across seven pipeline stages", ar: "من الفكرة إلى فيديو منشور عبر سبع مراحل" }, about: { en: "Autonomous video pipeline for an educational YouTube channel. Python agents pick an idea, write the script, check facts on the web, voice it with local Kokoro TTS, render in Remotion and publish through the YouTube API, stage by stage.", ar: "خطّ إنتاج آلي للفيديو لقناة تعليمية على YouTube. وكلاء Python يختارون الفكرة ويكتبون النصّ ويدقّقون الحقائق من مصادر الويب، ثم يُسجَّل الصوت محلياً بـ Kokoro TTS ويُخرَج الفيديو بـ Remotion ويُنشر عبر YouTube API، مرحلةً بعد مرحلة." }, stack: ["Python", "LLM"], year: "2026", href: "https://github.com/ardev-dev/FactForge", cover: "/work/factforge-web.webp", icon: "/work/factforge-icon.webp" },
      { name: "CutReact", kind: { en: "Automated video editing and audio engineering", ar: "مونتاج فيديو وهندسة صوت آليّان" }, about: { en: "Automated pipeline for voiceover Shorts. Python scripts find a Creative Commons clip, narrate it with Kokoro TTS, time each word with faster-whisper, render captions in Remotion, merge with FFmpeg and upload to YouTube once audits pass.", ar: "خطّ إنتاج آلي لمقاطع قصيرة بتعليق صوتي. سكربتات Python تجد مقطعاً برخصة المشاع الإبداعي، وتولّد التعليق بـ Kokoro TTS، وتوقّت كل كلمة بـ faster-whisper، وتُخرج النصّ المتزامن بـ Remotion، ثم تدمج بـ FFmpeg وترفع إلى YouTube بعد التدقيق." }, stack: ["Python", "FFmpeg"], year: "2026", cover: "/work/cutreact-web.webp", icon: "/brand/cutreact-icon.webp" },
      { name: "Etimad Tenders", nameAr: "منافسات اعتماد", kind: { en: "Agents that track Etimad IT tenders, pull their booklets and draft the proposals", ar: "وكلاء يرصدون منافسات تقنية المعلومات على اعتماد، ويسحبون كراساتها، ويُعدّون مسودات العروض" }, about: { en: "Internal tooling for bidding on government IT tenders on Etimad. Python skills for Claude Code watch new tenders, pull their booklets and sort them by fit; a multi-agent workflow drafts the offer. A Django and Nuxt portal tracks stages.", ar: "أدوات داخلية للتقديم على منافسات تقنية المعلومات عبر منصّة اعتماد. مهارات Python داخل Claude Code ترصد المنافسات الجديدة وتسحب كراساتها وتفرزها بحسب الملاءمة، ثم يُعدّ خطّ وكلاء مسودة العرض، وتتابع بوابة Django و Nuxt مراحل كل منافسة." }, stack: ["Multi-Agent", "LLM"], year: "2026", cover: "/work/etimad-web-2.webp", icon: "/brand/etimad-tenders-icon.webp" },
    ],
  },
  {
    id: "oss",
    title: { en: "Open source", ar: "مفتوح المصدر" },
    desc: { en: "Packages other teams depend on — published, versioned, maintained.", ar: "حزم تعتمد عليها فرق أخرى — منشورة ومُصدّرة ومصانة." },
    items: [
      { name: "solar_community_icons", kind: { en: "2,500+ Flutter icons · 160/160 on pub.dev", ar: "أكثر من ٢٥٠٠ أيقونة لـ Flutter · ١٦٠/١٦٠ على pub.dev" }, about: { en: "Flutter icon package shipping the Solar community set as two icon fonts, bold and linear, with 2,500+ glyphs exposed as IconData constants. Custom icons are appended by script so existing code points stay fixed. Rated 160/160 on pub.dev.", ar: "حزمة أيقونات لـ Flutter تقدّم مجموعة Solar المجتمعية في خطَّي أيقونات، عريض وخطّي، بأكثر من ٢٥٠٠ رمز معرَّف كثوابت IconData. تُلحَق الأيقونات المخصّصة بآخر الخط عبر سكربت فلا يتغيّر أي رمز قائم. منشورة على pub.dev بتقييم ١٦٠/١٦٠." }, stack: ["Dart"], year: "2026", href: "https://pub.dev/packages/solar_community_icons", shots: ["/work/solar-1.webp"], icon: "/brand/solar-community-icons-icon.webp" },
      { name: "flutter_websocket_manager", kind: { en: "WebSocket manager: connection state, JSON sending and event callbacks", ar: "مدير WebSocket: حالة الاتصال وإرسال JSON واستدعاءات الأحداث" }, about: { en: "Dart package wrapping web_socket_channel in one manager class. It connects with headers and query parameters, sends text or JSON, tracks connection state and reports connect, message, close and error via callbacks. Published on pub.dev.", ar: "حزمة Dart صغيرة تغلّف web_socket_channel في صنف واحد لإدارة الاتصال. تفتح الاتصال بترويسات ومعاملات استعلام، وترسل نصاً أو JSON، وتتابع حالة الاتصال، وتبلّغ عن الاتصال والرسائل والإغلاق والأخطاء عبر دوالّ استدعاء. منشورة على pub.dev." }, stack: ["Dart"], year: "2026", href: "https://pub.dev/packages/flutter_websocket_manager", cover: "/work/websocket-manager-web.webp", icon: "/brand/flutter-websocket-manager-icon.webp" },
      { name: "video_compressor_plus", kind: { en: "Native-encoder compression with no FFmpeg, continuing a stalled package", ar: "ضغط بالمشفّر الأصلي بلا FFmpeg، استكمالاً لحزمة متوقّفة" }, about: { en: "Flutter plugin that compresses and trims video, mutes audio and extracts thumbnails with platform encoders (AVAssetExportSession, MediaCodec) and no FFmpeg. It continues the stalled video_compress and adds Swift Package Manager support.", ar: "إضافة Flutter تضغط الفيديو وتقصّه وتحذف صوته وتستخرج صوره المصغّرة بمشفّرات النظام نفسها (AVAssetExportSession وMediaCodec) بلا FFmpeg. تُكمل حزمة video_compress المتوقّفة وتضيف دعم Swift Package Manager، وهي منشورة على pub.dev." }, stack: ["Swift", "Kotlin"], year: "2026", href: "https://pub.dev/packages/video_compressor_plus", shots: ["/work/video-compressor-1.webp", "/work/video-compressor-2.webp", "/work/video-compressor-3.webp"], icon: "/brand/video-compressor-plus-icon.webp" },
      { name: "shared_utils", kind: { en: "The internal Flutter framework the team builds on", ar: "الإطار الداخلي لـ Flutter الذي يبني عليه الفريق" }, about: { en: "Internal Flutter library shared by the team's apps. It bundles a Dio API layer with failure mapping, WebSocket and SSE managers with reconnection, guarded BLoC classes, formatters, pickers, update checks and Sentry setup, used via git.", ar: "مكتبة Flutter داخلية تتشاركها تطبيقات الفريق تفادياً لتكرار الكود. تضمّ طبقة API على Dio مع توحيد الأخطاء، ومديرَي WebSocket وSSE بإعادة اتصال، وأصناف BLoC آمنة، ومنسّقات ومنتقيات وفحص التحديثات وتهيئة Sentry. تُستهلك كاعتمادية git." }, stack: ["Dart"], year: "2026", href: "https://github.com/AbberApp/shared_utils", cover: "/work/shared-utils-web.webp", icon: "/brand/shared-utils-icon.webp" },
      { name: "voice_call_core", kind: { en: "Non-UI core of Abber's voice calls: states, quality and recording", ar: "نواة مكالمات عبر الصوتية بلا واجهة: الحالات والجودة والتسجيل" }, about: { en: "Private Flutter plugin holding the non-UI core of Abber's voice calls. It defines call states, WebRTC quality settings and connection stats, records call audio and uploads it to Firebase Storage per order. Apps inject endpoints and keys.", ar: "إضافة Flutter خاصة تحمل النواة غير المرئية لمكالمات عبر الصوتية. تعرّف حالات المكالمة وإعدادات جودة WebRTC وإحصاءات الاتصال، وتسجّل صوت المكالمة وترفعه إلى Firebase Storage مرتبطاً بطلبه. يحقن التطبيق المضيف العناوين والمفاتيح." }, stack: ["Dart", "Swift"], year: "2025", href: "https://github.com/AbberApp/voice_call_core", cover: "/work/voice-call-core-web.webp", icon: "/brand/voice-call-core-icon.webp" },
      { name: "hyperpay_flutter_plugin", kind: { en: "Early HyperPay SDK binding over a method channel", ar: "ربط مبكّر لحزمة HyperPay عبر قناة أصلية" }, about: { en: "Early Flutter plugin binding the HyperPay SDK over a method channel. The Dart side defines the ReadyUI checkout call, test and live modes, card brands and result mapping; the Android side bundles the SDK but its handler is unfinished.", ar: "إضافة Flutter مبكّرة تربط حزمة HyperPay للجوّال عبر method channel. يعرّف جانب Dart استدعاء واجهة الدفع ReadyUI ووضعَي الاختبار والإنتاج وأنواع البطاقات وتفسير النتيجة، أمّا جانب Android فيضمّ الحزمة الأصلية لكنّ معالجه لم يكتمل." }, stack: ["Dart", "Java"], year: "2023", href: "https://github.com/ardev-dev/hyperpay_flutte_plugin", cover: "/work/hyperpay-plugin-web.webp", icon: "/brand/hyperpay-flutter-plugin-icon.webp" },
      { name: "clean-architecture", kind: { en: "Clean Architecture skeleton: one feature across three layers", ar: "هيكل Clean Architecture: خاصية واحدة على ثلاث طبقات" }, about: { en: "Flutter skeleton laying out one feature in Clean Architecture layers. Domain holds the entity, repository contract and use case; data holds the model, two data sources and the repository; presentation holds a BLoC. Most bodies are stubs.", ar: "هيكل Flutter يوزّع ميزة واحدة على طبقات Clean Architecture. في domain الكيان وعقد المستودع وحالة الاستخدام، وفي data النموذج ومصدرا البيانات وتنفيذ المستودع، وفي طبقة العرض BLoC. تعود النتائج بـ Either من dartz، ومعظم الأجسام غير منفَّذ." }, stack: ["Dart"], year: "2023", href: "https://github.com/ardev-dev/clean-architecture", cover: "/work/clean-architecture-web.webp", icon: "/brand/clean-architecture-icon.webp" },
      { name: "intl_phone_utils", kind: { en: "Dial-code lookup: country, flag and national number", ar: "استخراج الدولة والعلم والرقم المحلي من مفتاح الاتصال" }, about: { en: "Dart helper built on the intl_phone_field country table. From a full phone number it matches the dial code and returns the country code, flag or national number, plus a flag image widget. Early work; shared_utils has a class of that name.", ar: "أداة Dart مبنية على جدول الدول في intl_phone_field. تطابق مفتاح الاتصال في رقم هاتف كامل فتعيد رمز الدولة أو علمها أو الرقم المحلي بلا المفتاح، ومعها ودجت يعرض صورة العلم. عمل مبكّر، ويوجد اليوم صنف بالاسم نفسه داخل مكتبة shared_utils." }, stack: ["Dart"], year: "2023", href: "https://github.com/ardev-dev/intl_phone_utils", cover: "/work/intl-phone-web.webp", icon: "/brand/intl-phone-utils-icon.webp" },
    ],
  },
  {
    id: "tools",
    title: { en: "Desktop & web tools", ar: "أدوات سطح المكتب والويب" },
    desc: { en: "Small, single-purpose things built to be used, not demoed.", ar: "أشياء صغيرة أحاديّة الغرض بُنيت لتُستخدم لا لتُعرض." },
    items: [
      { name: "CopyPaste", kind: { en: "macOS menu-bar clipboard manager", ar: "مدير حافظة في شريط قوائم macOS" }, about: { en: "Clipboard history for macOS that lives in the menu bar. It watches the pasteboard for text and images, keeps recent items searchable, pins the ones worth keeping and opens with a global shortcut. SwiftUI, with history kept as local JSON.", ar: "سجلّ للحافظة على macOS يعيش في شريط القوائم. يراقب ما يُنسخ من نصوص وصور، ويُبقي العناصر الأخيرة قابلة للبحث، ويثبّت المهمّ منها، ويُفتح باختصار عامّ من لوحة المفاتيح. مبنيّ بـ SwiftUI، ويُحفظ السجلّ في ملف JSON محلي دون أي اتصال بالشبكة." }, stack: ["SwiftUI"], year: "2026", cover: "/work/copypaste-web.webp", icon: "/brand/copypaste-icon.webp" },
      { name: "WhatsApp Notification Saver", kind: { en: "Recovers deleted messages from the notification log", ar: "يستعيد الرسائل المحذوفة من سجلّ الإشعارات" }, about: { en: "Android app that keeps a copy of incoming WhatsApp and WhatsApp Business notifications, so a message stays readable after its sender deletes it. A Kotlin notification listener feeds a Flutter UI over platform channels, with Hive storage.", ar: "تطبيق Android يحتفظ بنسخة من إشعارات واتساب وواتساب للأعمال الواردة، فتبقى الرسالة مقروءة بعد أن يحذفها مرسلها. مستمع إشعارات وخدمة أمامية مكتوبان بلغة Kotlin يغذّيان واجهة Flutter عبر قنوات المنصّة، والتخزين محلّي في Hive." }, stack: ["Flutter", "Android"], year: "2026", shots: ["/work/wa-saver-2.webp", "/work/wa-saver-1.webp", "/work/wa-saver-3.webp"], icon: "/brand/whatsapp-notification-saver-icon.webp" },
      { name: "ardev.dev", kind: { en: "This portfolio: deck UI, bilingual, own analytics stack", ar: "هذا الملف: واجهة شرائح، ثنائي اللغة، بمنظومة تحليلات خاصة" }, about: { en: "The site this slideshow runs on: a portfolio in Arabic and English, laid out as full-screen pages flipped by wheel, touch or arrow keys. Built with Next.js and Framer Motion from one data file, with a consent-gated tracker on Firestore.", ar: "الموقع الذي تُعرض عليه هذه الشرائح: ملف أعمال بالعربية والإنجليزية على هيئة صفحات بملء الشاشة تُقلَّب بالعجلة أو اللمس أو الأسهم. مبني بـ Next.js و Framer Motion من ملف بيانات واحد، مع متتبّع زيارات يعمل بموافقة الزائر ويكتب في Firestore." }, stack: ["Next.js", "Firebase"], year: "2026", href: "https://ardev.dev", cover: "/work/ardev-web.webp", icon: "/brand/ardev-dev-icon.webp" },
      { name: "Oxfile", kind: { en: "Free file tools for PDFs, images and documents, in nine languages, all in the browser", ar: "أدوات ملفات مجانية لـPDF والصور والمستندات، بتسع لغات، كلّها في المتصفّح" }, about: { en: "Free file-tools site for PDFs, images and document conversion, with interface and blog in nine languages. Files are processed in the browser with pdf-lib, pdf.js and canvas. Next.js with next-intl and MDX; some converters are pending.", ar: "موقع أدوات ملفات مجانية لملفات PDF والصور وتحويل المستندات، واجهته ومدوّنته بتسع لغات. تُعالَج الملفات داخل المتصفّح بمكتبتي pdf-lib و pdf.js وشيفرة canvas. مبني بـ Next.js مع next-intl و MDX، وبعض المحوّلات لم يكتمل بعد." }, stack: ["Next.js", "TypeScript", "MDX"], year: "2026", cover: "/work/oxfile-web.webp", icon: "/brand/oxfile-icon.webp" },
      { name: "QR Generator", kind: { en: "QR codes for links, WhatsApp, Wi-Fi, email, phone, SMS and vCard, exported as PNG or SVG", ar: "أكواد QR للروابط وواتساب والواي فاي والبريد والهاتف والرسائل وبطاقات الاتصال، تُصدَّر PNG أو SVG" }, about: { en: "QR code maker for links, text, WhatsApp, Wi-Fi logins, email, phone, SMS and vCards. Each type has its own form, plus colour, size, margin and error-correction settings. The qrcode library draws it in the browser for PNG or SVG export.", ar: "صانع أكواد QR للروابط والنصوص وواتساب وشبكات Wi-Fi والبريد والهاتف والرسائل وبطاقات vCard. لكل نوع نموذجه، مع إعدادات للألوان والحجم والهامش ومستوى تصحيح الخطأ. تولّد مكتبة qrcode الكود داخل المتصفّح، ويُنزَّل بصيغة PNG أو SVG." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/qr-web.webp", icon: "/brand/qr-generator-icon.webp" },
      { name: "ColorCraft", kind: { en: "Colour tools: picker, palette generator, gradient builder and contrast checker", ar: "أدوات ألوان: منتقي ومولّد لوحات وباني تدرّجات وفاحص تباين" }, about: { en: "Colour tools for web design: a picker showing a colour in HEX, RGB, HSL, CMYK and LAB, a palette tool for scales, tints and shades, a builder for linear, radial and conic CSS gradients, and a WCAG contrast checker. Built on chroma-js.", ar: "أدوات ألوان لتصميم الويب: منتقٍ يعرض اللون بصيغ HEX و RGB و HSL و CMYK و LAB، ومولّد لوحات يبني سلالم ودرجات فاتحة وداكنة، وباني تدرّجات CSS خطّية ودائرية ومخروطية، وفاحص تباين وفق WCAG. مبنية على مكتبة chroma-js داخل Next.js." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/colorcraft-web.webp", icon: "/brand/colorcraft-icon.webp" },
      { name: "TypeBlaze", kind: { en: "Typing speed test in WPM with live accuracy, difficulty levels and personal bests", ar: "اختبار سرعة الكتابة بالكلمة في الدقيقة مع دقّة لحظية ومستويات صعوبة وأفضل النتائج" }, about: { en: "Typing speed test that measures words per minute and accuracy live. The player picks a difficulty and duration, then sees each character marked right or wrong. A client-side Next.js component; the best score is kept in localStorage.", ar: "اختبار لسرعة الكتابة يقيس الكلمات في الدقيقة ونسبة الدقّة أثناء الكتابة. يختار المستخدم مستوى الصعوبة والمدّة، ثم يُلوَّن كل حرف صحيحاً أو خاطئاً لحظة كتابته. مكوّن Next.js يعمل داخل المتصفّح، وأفضل نتيجة تُحفظ في localStorage." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/typeblaze-web.webp", icon: "/brand/typeblaze-icon.webp" },
      { name: "CalcPro", kind: { en: "Calculator suite: scientific, loan, BMI, percentage, age, units, tip and discount", ar: "مجموعة حاسبات: علمية وقروض وكتلة الجسم ونسب وعمر ووحدات وإكرامية وخصم" }, about: { en: "Everyday calculators on one tabbed page: scientific, loan instalments, BMI, percentages, age, unit conversion, tip per person and discount. Each is a small React component over plain formula functions, in Next.js with no backend.", ar: "حاسبات يومية في صفحة واحدة بتبويبات: علمية، وأقساط القروض، ومؤشّر كتلة الجسم، والنسب المئوية، والعمر، وتحويل الوحدات، والإكرامية لكل شخص، والخصم. كل حاسبة مكوّن React صغير، والمعادلات دوالّ بسيطة مستقلّة، ضمن تطبيق Next.js بلا خادم خلفي." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/calcpro-web.webp", icon: "/brand/calcpro-icon.webp" },
      { name: "BrainQuiz", kind: { en: "Trivia quiz with 8 categories, 3 difficulty levels, timer, streaks and score tracking", ar: "اختبار معلومات بثماني فئات وثلاثة مستويات ومؤقّت وسلاسل إجابات وتتبّع للنتيجة" }, about: { en: "Trivia game with a built-in question bank across science, history, geography, technology and more. The player sets category, difficulty and length, answers against a timer, builds streaks, then reviews the answers. Client-side Next.js.", ar: "لعبة أسئلة معلومات ببنك أسئلة مضمَّن في مجالات كالعلوم والتاريخ والجغرافيا والتقنية. يحدّد اللاعب الفئة والصعوبة وعدد الأسئلة، ويجيب قبل انتهاء المؤقّت، وتُحتسب له سلاسل الإجابات الصحيحة، ثم يراجع إجاباته. تعمل في المتصفّح على Next.js." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/brainquiz-web.webp", icon: "/brand/brainquiz-icon.webp" },
      { name: "ResumeForge", kind: { en: "Résumé builder with live preview, exported to PDF", ar: "منشئ سيرة ذاتية بمعاينة حيّة، يُصدَّر PDF" }, about: { en: "Résumé builder with a form beside a live preview. Sections cover personal details, experience, education, skills, languages, projects and certifications. Drafts autosave to localStorage; PDF export uses the browser print dialog.", ar: "منشئ سيرة ذاتية يضع نموذج التحرير بجوار معاينة حيّة للصفحة. تشمل الأقسام البيانات الشخصية والخبرات والتعليم والمهارات واللغات والمشاريع والشهادات. تُحفظ المسوّدة تلقائياً في localStorage، ويتمّ تصدير PDF عبر نافذة الطباعة في المتصفّح." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/resumeforge-web.webp", icon: "/brand/resumeforge-icon.webp" },
      { name: "TimerPro", kind: { en: "Pomodoro timer, stopwatch with laps, countdown and world clock", ar: "مؤقّت بومودورو وساعة إيقاف بلفّات وعدّ تنازلي وساعة عالمية" }, about: { en: "Time tools on one page: a Pomodoro cycle with focus and break periods, a stopwatch with laps, marking the fastest and slowest, a countdown with presets, and a world clock searchable by city. React in Next.js, using Intl.DateTimeFormat.", ar: "أدوات وقت في صفحة واحدة: دورة بومودورو بفترات تركيز واستراحة، وساعة إيقاف تسجّل اللفّات وتميّز أسرعها وأبطأها، وعدّ تنازلي بمدد جاهزة، وساعة عالمية تبحث باسم المدينة. مكوّنات React في Next.js، والمناطق الزمنية عبر Intl.DateTimeFormat." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/timer-web.webp", icon: "/brand/timerpro-icon.webp" },
      { name: "PassGen", kind: { en: "Password generator with strength checker, passphrases and bulk generation, all in the browser", ar: "مولّد كلمات مرور مع فاحص قوّة وعبارات مرور وتوليد بالجملة، كلّه في المتصفّح" }, about: { en: "Password tool with a generator offering length and character-set options, a strength checker estimating entropy and crack time, a passphrase builder and bulk generation. Randomness comes from crypto.getRandomValues, in the browser.", ar: "أداة كلمات مرور بعدّة أوضاع: مولّد بخيارات للطول وأنواع الأحرف، وفاحص قوّة يقدّر الإنتروبيا وزمن الكسر، ومنشئ عبارات مرور، وتوليد بالجملة. مصدر العشوائية crypto.getRandomValues، وكل شيء يُنفَّذ داخل المتصفّح ضمن صفحة Next.js." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/passgen-web.webp", icon: "/brand/passgen-icon.webp" },
      { name: "NumWords", kind: { en: "Numbers to words in nine languages, Arabic first", ar: "تحويل الأرقام إلى كلمات بتسع لغات، أوّلها العربية" }, about: { en: "Converter that spells a number out in words in nine languages, including Arabic, English, French, Turkish and Japanese. Modes cover plain numbers, currency amounts and ordinals. Each language has its own hand-written TypeScript routine.", ar: "محوّل يكتب الرقم بالكلمات بتسع لغات، منها العربية والإنجليزية والفرنسية والتركية واليابانية. أوضاعه تشمل الأرقام المجرّدة والمبالغ بالعملات والأعداد الترتيبية. لكل لغة دالّة TypeScript مكتوبة يدوياً، وتعمل في المتصفّح ضمن صفحة Next.js." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/numwords-web.webp", icon: "/brand/numwords-icon.webp" },
      { name: "CodeSnap", kind: { en: "Code turned into shareable images with themes, fonts and backgrounds, exported as PNG or SVG", ar: "تحويل الكود إلى صور قابلة للمشاركة بسمات وخطوط وخلفيات، تُصدَّر PNG أو SVG" }, about: { en: "Turns a code snippet into a styled image. The user picks language, theme, font, background, padding and a macOS or Windows window frame, then exports PNG or SVG. Prism does the highlighting; html-to-image renders it in the browser.", ar: "يحوّل مقطع الكود إلى صورة منسّقة للمشاركة. يختار المستخدم اللغة والسمة والخط والخلفية والهوامش وإطار نافذة على طراز macOS أو Windows، ثم يصدّر PNG أو SVG. التلوين بمكتبة Prism، والتحويل إلى صورة بمكتبة html-to-image داخل المتصفّح." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/codesnap-web.webp", icon: "/brand/codesnap-icon.webp" },
      { name: "MarkFlow", kind: { en: "Markdown editor with live preview and export to HTML, PDF and Markdown", ar: "محرّر ماركداون بمعاينة حيّة وتصدير إلى HTML وPDF وماركداون" }, about: { en: "Markdown editor with source and rendered page side by side or alone. A toolbar inserts headings, lists, links and tasks; counters show words and reading time. Text autosaves locally and exports as Markdown, HTML or printed PDF.", ar: "محرّر Markdown يعرض المصدر بجوار المعاينة، أو أحدهما منفرداً. شريط أدوات يُدرج العناوين والقوائم والروابط والمهام، وعدّادات للكلمات وزمن القراءة. يُحفظ النص محلياً ويُصدَّر Markdown أو HTML أو PDF عبر الطباعة، والتحويل بمكتبة marked." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/markflow-web.webp", icon: "/brand/markflow-icon.webp" },
      { name: "Units Converter", kind: { en: "Unit converter for length, weight, temperature, area, speed, volume, time, energy, pressure and data", ar: "محوّل وحدات للطول والوزن والحرارة والمساحة والسرعة والحجم والزمن والطاقة والضغط والبيانات" }, about: { en: "Unit converter for length, weight, temperature, area, speed, volume, time, energy, pressure and data size. A value is shown in the chosen unit and in every other unit of its category. Conversion tables are plain TypeScript data.", ar: "محوّل وحدات يغطّي الطول والوزن والحرارة والمساحة والسرعة والحجم والزمن والطاقة والضغط وحجم البيانات. عند إدخال قيمة يظهر التحويل بين الوحدتين المختارتين ومعه الناتج بكل وحدات الفئة. جداول التحويل بيانات TypeScript بسيطة في صفحة Next.js." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/units-web.webp", icon: "/brand/units-converter-icon.webp" },
      { name: "AgeBlaze", kind: { en: "Exact age in years down to seconds, with life stats and a birthday countdown", ar: "العمر بدقّة من السنوات إلى الثواني، مع إحصاءات حياة وعدّ تنازلي ليوم الميلاد" }, about: { en: "Age calculator that takes a birth date and shows the age in years, months and days, with totals down to seconds. It adds the weekday of birth, a countdown to the next birthday and estimated life statistics. Runs client-side on Next.js.", ar: "حاسبة عمر تأخذ تاريخ الميلاد وتعرض العمر بالسنوات والأشهر والأيام، مع إجماليات جارية حتى الثواني. تضيف اسم يوم الميلاد من الأسبوع، وعدّاً تنازلياً ليوم الميلاد القادم، وإحصاءات تقديرية كعدد نبضات القلب. تعمل في المتصفّح ضمن صفحة Next.js." }, stack: ["Next.js", "TypeScript"], year: "2026", cover: "/work/age-web.webp", icon: "/brand/ageblaze-icon.webp" },
    ],
  },
  {
    id: "early",
    title: { en: "Early work", ar: "البدايات" },
    desc: { en: "Where it started: Django and front-end projects from the first years.", ar: "من حيث بدأتُ: مشاريع Django وواجهات من السنوات الأولى." },
    items: [
      { name: "Discussion Boards", nameAr: "لوحات النقاش", kind: { en: "Django discussion boards with accounts", ar: "لوحات نقاش بـ Django مع حسابات" }, about: { en: "First Django project, a discussion forum built while learning the framework. Boards hold topics and topics hold Markdown posts; users sign up, log in, open topics, reply and edit their posts. It covers models, auth, forms and pagination.", ar: "أول مشروع Django، منتدى نقاش بُني أثناء تعلّم الإطار. الأقسام تضمّ مواضيع والمواضيع تضمّ ردوداً تُكتب بـ Markdown، والمستخدم يسجّل ويدخل ويفتح موضوعاً ويردّ ويعدّل ردوده. يغطّي النماذج والمصادقة والاستمارات وترقيم الصفحات." }, stack: ["Django"], year: "2019", href: "https://github.com/ardev-dev/frist_project-boards", cover: "/work/boards-web.webp", icon: "/brand/discussion-boards-icon.webp" },
      { name: "Django Blog", nameAr: "مدوّنة Django", kind: { en: "Bookstore dashboard: customers, books and order tracking", ar: "لوحة مكتبة كتب: عملاء وكتب ومتابعة الطلبات" }, about: { en: "Learning project that, despite its name, is a bookstore back office in Django. A dashboard counts orders by status and lists customers; each customer page shows their orders, created through inline formsets, then edited or deleted.", ar: "مشروع تعليمي هو في حقيقته، خلافاً لاسمه، لوحة إدارة لمكتبة كتب بـ Django. تعرض اللوحة أعداد الطلبات حسب حالتها وقائمة العملاء، ولكل عميل صفحة بطلباته، وتُنشأ الطلبات عبر inline formsets ثم تُعدَّل أو تُحذف. يتمرّن على النماذج العلائقية." }, stack: ["Django"], year: "2018", href: "https://github.com/ardev-dev/second_project", cover: "/work/django-blog-web.webp", icon: "/brand/django-blog-icon.webp" },
      { name: "HTML Templates", nameAr: "قوالب HTML", kind: { en: "Hand-written HTML and CSS: a courses landing page", ar: "HTML وCSS مكتوبة يدوياً: صفحة هبوط لدورات" }, about: { en: "Hand-written static page from the start of learning web development: a landing page for a courses site. It has a header menu, a courses section with video counts, learning paths for desktop, web and mobile, and a footer contact form.", ar: "صفحة ثابتة مكتوبة يدوياً من بدايات تعلّم الويب: صفحة هبوط لموقع دورات. فيها ترويسة بقائمة، وقسم للدورات بعدد المقاطع، ومسارات تعلّم لسطح المكتب والويب والجوّال، واستمارة تواصل في التذييل. التخطيط مبني على float في CSS، وبلا أي JavaScript." }, stack: ["HTML", "CSS"], year: "2018", href: "https://github.com/ardev-dev/html-templates", cover: "/work/html-templates-web.webp", icon: "/brand/html-templates-icon.webp" },
      { name: "To-do API", nameAr: "واجهة مهام", kind: { en: "Django REST API with accounts and to-dos", ar: "واجهة REST بـ Django للحسابات والمهام" }, about: { en: "REST API written to learn Django REST Framework: to-dos with accounts. Users register and log in by email to get a token, then list, create, update and delete their own tasks. It covers a custom user model, serializers and permissions.", ar: "واجهة REST كُتبت لتعلّم Django REST Framework: مهام مع حسابات. يسجّل المستخدم ويدخل ببريده فيحصل على رمز، ثم يعرض مهامه وحده وينشئها ويعدّلها ويحذفها. يغطّي نموذج مستخدم مخصّصاً والمصادقة بالرمز والمسلسِلات وأصناف الصلاحيات." }, stack: ["Django"], year: "2023", href: "https://github.com/ardev-dev/API-progict", cover: "/work/todo-api-web.webp", icon: "/brand/to-do-api-icon.webp" },
      { name: "Portfolio 2023", nameAr: "ملفّي في 2023", kind: { en: "Earlier personal site, adapted from an open-source template", ar: "موقعي الشخصي السابق، مُعدَّل عن قالب مفتوح المصدر" }, about: { en: "Earlier personal site adapted from an open-source portfolio template. One page covers about, skills, education, work and contact, with separate experience and projects pages; skills and projects load from JSON files. Runs on GitHub Pages.", ar: "موقع شخصي سابق مبني على قالب مفتوح المصدر بعد تكييفه. صفحة واحدة تعرض النبذة والمهارات والتعليم والأعمال والتواصل، مع صفحتين منفصلتين للخبرة والمشاريع، وتُحمَّل المهارات والمشاريع من ملفات JSON. يُنشر عبر GitHub Pages." }, stack: ["HTML", "CSS"], year: "2023", href: "https://github.com/ardev-dev/abdulrahman", cover: "/work/portfolio-2023-web.webp", icon: "/brand/portfolio-2023-icon.webp" },
      { name: "Al-Mashriqi Furniture", nameAr: "مؤسسة المشرقي للأثاث", kind: { en: "Multi-page website for a furniture and furnishings company", ar: "موقع متعدّد الصفحات لمؤسسة أثاث ومفروشات" }, about: { en: "Arabic RTL website for a furniture and hotel furnishings supplier. Static pages cover home, about, services, products, past work, team, testimonials and contact, where the form opens a prefilled WhatsApp message. Built with Bootstrap.", ar: "موقع عربي باتجاه من اليمين إلى اليسار لمؤسسة توريد أثاث ومفروشات فندقية. صفحات للرئيسية ومن نحن والخدمات وأقسام المنتجات والأعمال والفريق وآراء العملاء والتواصل، وفيها استمارة تفتح رسالة واتساب جاهزة. مبني بـ Bootstrap وشريط صور Swiper." }, stack: ["HTML", "CSS"], year: "2026", href: "https://github.com/ardev-dev/home-work", cover: "/work/almashriqi-web.webp", icon: "/brand/al-mashriqi-furniture-icon.webp" },
    ],
  },
];

/** أرقام الفهرس — محسوبة من GitHub، لا مقدّرة. */
export const catalogStats = [
  { value: "133", label: { en: "repositories", ar: "مستودعاً" } },
  { value: "13", label: { en: "organisations", ar: "مؤسّسة" } },
  { value: "7", label: { en: "published packages", ar: "حزمة منشورة" } },
  { value: "2019", label: { en: "shipping since", ar: "أُطلق منذ" } },
];

/** التطبيقات المنشورة في المتاجر — تُستخدم في بيانات schema.org المهيكلة. */
export const storeApps = [
  {
    name: "Abber",
    category: "LifestyleApplication",
    url: "https://abber.co",
    stores: [
      "https://apps.apple.com/app/id6461119454",
      "https://play.google.com/store/apps/details?id=co.abber_dev.abber_app",
    ],
  },
  {
    name: "Wisal",
    category: "BusinessApplication",
    url: "https://wisal.somow.sa",
    stores: [
      "https://apps.apple.com/app/id6755353238",
      "https://play.google.com/store/apps/details?id=io.somow.wisalapp",
    ],
  },
  {
    name: "Azbah",
    category: "FinanceApplication",
    url: "https://azbah.somow.sa",
    stores: [
      "https://apps.apple.com/app/id6761391341",
      "https://play.google.com/store/apps/details?id=io.somow.azbah",
    ],
  },
];
