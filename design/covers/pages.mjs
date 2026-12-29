/** صفحات ورقة التصميم: أبرز المشاريع أوّلًا، ثم مجموعات صفحة الأعمال بترتيبها. */
const star = ["Abber", "Maskani", "Wisal", "Azbah"];
const rest = (s) => s.split(" | ").filter((n) => !star.includes(n));
export const pageIds = { top: "dcb81aee8d83" };
export const groups = [
  { id: "top", title: "أبرز المشاريع", en: "Highlights", names: star },
  { id: "marketplaces", title: "استشارات", en: "Consultations", names: rest("Abber Web | Abber Admin | Abber Watch | Abber Blog | Manam | Wisal Web | Wisal Admin") },
  { id: "realestate", title: "العقار", en: "Real estate", names: rest("Building Planner | Maskani Admin | Dalal") },
  { id: "logistics", title: "التوصيل واللوجستيات", en: "Delivery and logistics", names: rest("Wasselak | Wasselak Captain | Wasselak Business | Wasselak Employee | Wasselak Admin | Wasselak Core | TruckGo | TruckGo Driver | TruckGo Web | Mapbox App | Mawsil | DBCargo | Shipperit") },
  { id: "finance", title: "المحاسبة والمدفوعات", en: "Accounting and payments", names: rest("Kushak | Alminshar | Azbah Admin | Azbah Web | Ezbh | Aleuhda | Payment gateways | HyperPay Flutter") },
  { id: "social", title: "المنصّات الاجتماعية والمحتوى", en: "Social and content", names: rest("Wasla | Social Network | KingLink | Linkati | Story | Blogstory | Mogamo3aty | WhatsApp Stickers") },
  { id: "commerce", title: "التجارة والتجزئة", en: "Commerce and retail", names: rest("Khashkhash | Danya | E-commerce | E-commerce Pro | Mateam | WiseBuy") },
  { id: "business", title: "الأعمال والتشغيل", en: "Business and operations", names: rest("Somow | Moqawlat | Purete | AppProof | AppProof Web") },
  { id: "network", title: "الشبكات والبنية التحتية", en: "Networking", names: rest("MikroTik Manager Pro | Custom Socket Push") },
  { id: "education", title: "التعليم والأطفال", en: "Education and children", names: rest("Lumi | Faheem | Minasa | Library System") },
  { id: "games", title: "ألعاب", en: "Games", names: rest("Sweetra | Jumal | TicTacTonz | Crush Game | Hue Mixer") },
  { id: "ai", title: "ذكاء وأتمتة", en: "AI and automation", names: rest("FactForge | CutReact | TruckGo AI | Etimad Tenders") },
  { id: "oss", title: "مفتوح المصدر", en: "Open source", names: rest("solar_community_icons | flutter_websocket_manager | video_compressor_plus | shared_utils | voice_call_core | hyperpay_flutter_plugin | clean-architecture | intl_phone_utils") },
  { id: "tools", title: "أدوات سطح المكتب والويب", en: "Desktop and web tools", names: rest("CopyPaste | WhatsApp Notification Saver | ardev.dev | Oxfile | QR Generator | ColorCraft | TypeBlaze | CalcPro | BrainQuiz | ResumeForge | TimerPro | PassGen | NumWords | CodeSnap | MarkFlow | Units Converter | AgeBlaze") },
  { id: "early", title: "البدايات", en: "Early work", names: rest("Discussion Boards | Django Blog | HTML Templates | Services Platform | To-do API | Portfolio 2023 | Al-Mashriqi Furniture") },
];
