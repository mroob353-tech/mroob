export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  location: string;
  description: string;
  emoji: string;
  seller: string;
  phone: string;
  createdAt: string;
  condition: "new" | "used";
  status: "active" | "reported";
}

export interface Category {
  name: string;
  emoji: string;
  count: number;
}

export const QATAR_REGIONS = [
  "الدوحة",
  "الريان",
  "الوكرة",
  "الخور",
  "مسيعيد",
  "أم صلال",
  "الشمال",
  "الضعاين",
  "لوسيل",
  "الشيحانية",
];

export const CATEGORIES: Category[] = [
  { name: "قوارب وسفن", emoji: "🚢", count: 84 },
  { name: "أدوات الصيد", emoji: "🎣", count: 213 },
  { name: "معدات الغوص", emoji: "🤿", count: 67 },
  { name: "محركات", emoji: "⚙️", count: 95 },
  { name: "إلكترونيات بحرية", emoji: "📡", count: 48 },
  { name: "معدات السلامة", emoji: "🛟", count: 121 },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "قارب صيد ألومنيوم 18 قدم — هيكل متين",
    price: 18500,
    category: "قوارب وسفن",
    location: "الدوحة",
    description:
      "قارب صيد ألومنيوم 18 قدم بحالة ممتازة، هيكل قوي مقاوم للصدأ، مناسب لصيد أعماق الخليج.",
    emoji: "🛶",
    seller: "ناصر الرميحي",
    phone: "+97450000001",
    createdAt: "2026-06-15",
    condition: "used",
    status: "active",
  },
  {
    id: "2",
    title: "طراد ماكلين 24 قدم — فل كامل مع مقصورة",
    price: 145000,
    category: "قوارب وسفن",
    location: "الوكرة",
    description:
      "طراد ماكلين 24 قدم مع مقصورة كاملة، محرك مدمج، نظام تكييف، GPS ورادار بحري، بحالة ممتازة.",
    emoji: "⛵",
    seller: "خليفة العامري",
    phone: "+97450000002",
    createdAt: "2026-06-14",
    condition: "used",
    status: "active",
  },
  {
    id: "3",
    title: "محرك ياماها 150 حصان — أوتبورد 2023",
    price: 32000,
    category: "محركات",
    location: "الدوحة",
    description:
      "محرك ياماها خارجي 150 حصان موديل 2023، استخدام موسم واحد فقط، صيانة وكيل محدثة.",
    emoji: "⚙️",
    seller: "راشد المناعي",
    phone: "+97450000003",
    createdAt: "2026-06-13",
    condition: "used",
    status: "reported",
  },
  {
    id: "4",
    title: "محرك سوزوكي 40 حصان — أوتبورد",
    price: 9800,
    category: "محركات",
    location: "الخور",
    description:
      "محرك سوزوكي 40 حصان بحالة جيدة، مناسب لقوارب الصيد المتوسطة، اقتصادي في الوقود.",
    emoji: "⚙️",
    seller: "علي الكواري",
    phone: "+97450000004",
    createdAt: "2026-06-12",
    condition: "used",
    status: "active",
  },
  {
    id: "5",
    title: "جهاز GPS بحري Garmin GPSMAP 923 — 9 بوصة",
    price: 4200,
    category: "إلكترونيات بحرية",
    location: "الدوحة",
    description:
      "Garmin GPSMAP 923 شاشة 9 بوصة تعمل باللمس، خرائط خليجية محدثة، رادار متوافق، بحالة ممتازة.",
    emoji: "📡",
    seller: "فهد الدوسري",
    phone: "+97450000005",
    createdAt: "2026-06-11",
    condition: "used",
    status: "active",
  },
  {
    id: "6",
    title: "طقم صنارات شيمانو احترافي — 5 صنارات",
    price: 1200,
    category: "أدوات الصيد",
    location: "الريان",
    description:
      "طقم صنارات Shimano احترافي 5 قطع أحجام مختلفة، مع بكرات كاربون، مناسب للصيد العميق.",
    emoji: "🎣",
    seller: "محمد السيد",
    phone: "+97450000006",
    createdAt: "2026-06-10",
    condition: "used",
    status: "active",
  },
  {
    id: "7",
    title: "بدلة غوص ScubaPro — مقاس L",
    price: 2800,
    category: "معدات الغوص",
    location: "الدوحة",
    description:
      "بدلة غوص ScubaPro نيوبرين 5 مم مقاس L، بحالة ممتازة، استُخدمت موسمين فقط.",
    emoji: "🤿",
    seller: "سعد البلوشي",
    phone: "+97450000007",
    createdAt: "2026-06-09",
    condition: "used",
    status: "reported",
  },
  {
    id: "8",
    title: "طقم غوص كامل — خوذة + أسطوانة + سترة",
    price: 5500,
    category: "معدات الغوص",
    location: "الوكرة",
    description:
      "طقم غوص كامل: خوذة Aqualung + أسطوانة 12 لتر + سترة BCD متوسطة، جميع المكونات بحالة جيدة.",
    emoji: "🤿",
    seller: "عبدالرحمن القحطاني",
    phone: "+97450000008",
    createdAt: "2026-06-08",
    condition: "used",
    status: "active",
  },
  {
    id: "9",
    title: "طوف نجاة بحري معتمد — 6 أشخاص",
    price: 3600,
    category: "معدات السلامة",
    location: "مسيعيد",
    description:
      "طوف نجاة بحري معتمد SOLAS لـ 6 أشخاص، تاريخ الصلاحية 2028، مع حقيبة البقاء الكاملة.",
    emoji: "🛟",
    seller: "يوسف الهاجري",
    phone: "+97450000009",
    createdAt: "2026-06-07",
    condition: "new",
    status: "active",
  },
  {
    id: "10",
    title: "سترات نجاة — 4 قطع — مقاسات مختلفة",
    price: 480,
    category: "معدات السلامة",
    location: "الدوحة",
    description:
      "4 سترات نجاة معتمدة ISO مقاسات مختلفة للبالغين، بحالة ممتازة، لم تُستخدم في حالة طوارئ.",
    emoji: "🦺",
    seller: "نواف الشمري",
    phone: "+97450000010",
    createdAt: "2026-06-06",
    condition: "new",
    status: "active",
  },
  {
    id: "11",
    title: "رادار بحري Furuno FR-8255 — 25 ميل",
    price: 7800,
    category: "إلكترونيات بحرية",
    location: "الخور",
    description:
      "رادار Furuno FR-8255 مدى 25 ميل بحري، شاشة 10.4 بوصة ملونة، مثالي للملاحة الليلية.",
    emoji: "📡",
    seller: "حمد العجمي",
    phone: "+97450000011",
    createdAt: "2026-06-05",
    condition: "used",
    status: "active",
  },
  {
    id: "12",
    title: "قارب مطاطي Zodiac 3.8م — مع محرك 15 حصان",
    price: 14000,
    category: "قوارب وسفن",
    location: "الريان",
    description:
      "قارب مطاطي Zodiac 3.8 متر مع محرك Tohatsu 15 حصان، مناسب للصيد الساحلي والترفيه.",
    emoji: "🚣",
    seller: "سلطان المري",
    phone: "+97450000012",
    createdAt: "2026-06-04",
    condition: "used",
    status: "active",
  },
  {
    id: "13",
    title: "شبكة صيد احترافية — 100 متر — نايلون",
    price: 650,
    category: "أدوات الصيد",
    location: "الشمال",
    description:
      "شبكة صيد نايلون 100 متر فتحة شبكة 5 سم، مناسبة لصيد الكنعد والهامور، جديدة.",
    emoji: "🕸️",
    seller: "جاسم الصياد",
    phone: "+97450000013",
    createdAt: "2026-06-03",
    condition: "new",
    status: "active",
  },
  {
    id: "14",
    title: "جهاز لاسلكي بحري VHF — Icom IC-M330GE",
    price: 1100,
    category: "إلكترونيات بحرية",
    location: "الدوحة",
    description:
      "جهاز لاسلكي بحري Icom IC-M330GE مع GPS مدمج ونظام DSC، مقاوم للماء IPX7.",
    emoji: "📻",
    seller: "طارق البنعلي",
    phone: "+97450000014",
    createdAt: "2026-06-02",
    condition: "used",
    status: "active",
  },
  {
    id: "15",
    title: "مرساة بحرية — 15 كيلوجرام — فولاذ مجلفن",
    price: 320,
    category: "أدوات الصيد",
    location: "الوكرة",
    description:
      "مرساة فولاذ مجلفن 15 كيلوجرام نوع دانفورث، مع 20 متر سلسلة ثقيلة.",
    emoji: "⚓",
    seller: "مبارك الخليفي",
    phone: "+97450000015",
    createdAt: "2026-06-01",
    condition: "used",
    status: "reported",
  },
  {
    id: "16",
    title: "صندوق أسماك معزول 150 لتر — Igloo",
    price: 450,
    category: "أدوات الصيد",
    location: "الضعاين",
    description:
      "صندوق أسماك Igloo 150 لتر عازل حرارة ممتاز، يحافظ على الجليد 5 أيام، مع عجلات.",
    emoji: "📦",
    seller: "وليد الحمدان",
    phone: "+97450000016",
    createdAt: "2026-05-30",
    condition: "used",
    status: "active",
  },
  {
    id: "17",
    title: "طواري صيد Carbon — 7 قدم — Shimano",
    price: 380,
    category: "أدوات الصيد",
    location: "الدوحة",
    description:
      "طاري صيد Shimano كربون 7 قدم خفيف الوزن، مناسب للقنبر والزبيدي، مع بكرة 4000.",
    emoji: "🎣",
    seller: "أحمد الفيلكاوي",
    phone: "+97450000017",
    createdAt: "2026-05-29",
    condition: "used",
    status: "active",
  },
  {
    id: "18",
    title: "مضخة هواء غوص محمولة — Coltri MCH-6",
    price: 6200,
    category: "معدات الغوص",
    location: "الدوحة",
    description:
      "مضخة هواء غوص Coltri MCH-6 محمولة، تملأ أسطوانة 12 لتر في 15 دقيقة، صيانة حديثة.",
    emoji: "💨",
    seller: "خالد الغانم",
    phone: "+97450000018",
    createdAt: "2026-05-28",
    condition: "used",
    status: "active",
  },
  {
    id: "19",
    title: "مروحة قارب ثلاثية الريش — 17 بوصة — ياماها",
    price: 890,
    category: "محركات",
    location: "مسيعيد",
    description:
      "مروحة ياماها ثلاثية الريش 17 بوصة × 21 خطوة، ألومنيوم أصلي، مناسبة لمحركات 90-150 حصان.",
    emoji: "🌀",
    seller: "بدر الزياني",
    phone: "+97450000019",
    createdAt: "2026-05-27",
    condition: "used",
    status: "active",
  },
  {
    id: "20",
    title: "إشارة إنقاذ بحرية EPIRB — ACR GlobalFix",
    price: 1600,
    category: "معدات السلامة",
    location: "الدوحة",
    description:
      "جهاز إشارة إنقاذ ACR GlobalFix V4 EPIRB مسجل، يرسل إشارة للأقمار الاصطناعية فور الطوارئ.",
    emoji: "🆘",
    seller: "سيف الجابر",
    phone: "+97450000020",
    createdAt: "2026-05-26",
    condition: "new",
    status: "active",
  },
];
