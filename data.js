/* ============================================================
   MAERO — общие данные сайта
   Поменяйте контакты здесь — они подставятся везде.
   ============================================================ */
const MAERO = {
  whatsapp: "77474972559",          // номер WhatsApp без "+" и пробелов
  phoneLabel: "+7 747 497 25 59",
};

/* Цветовые темы превью/демо-приглашений */
const THEMES = [
  { name: "Ivory Gold",   bg: "linear-gradient(160deg,#fbf6ec,#efe2c8)", ink: "#4a3b22", accent: "#b8913f", orn: "arch" },
  { name: "Emerald",      bg: "linear-gradient(160deg,#0f3b33,#174f44)", ink: "#f3ead6", accent: "#d8b56a", orn: "kazakh" },
  { name: "Blush",        bg: "linear-gradient(160deg,#fbeeee,#f1d4d6)", ink: "#5a3238", accent: "#c27a86", orn: "floral" },
  { name: "Midnight",     bg: "linear-gradient(160deg,#121a33,#1f2b52)", ink: "#eef0ff", accent: "#c9b27a", orn: "stars" },
  { name: "Sage",         bg: "linear-gradient(160deg,#eef1e7,#d6dfc7)", ink: "#33402a", accent: "#7d8f5f", orn: "floral" },
  { name: "Burgundy",     bg: "linear-gradient(160deg,#4a1420,#6b1f2f)", ink: "#f8e9df", accent: "#e1b77e", orn: "kazakh" },
  { name: "Pearl",        bg: "linear-gradient(160deg,#f6f6f8,#e3e4ea)", ink: "#2d2f3a", accent: "#8b8fa6", orn: "arch" },
  { name: "Terracotta",   bg: "linear-gradient(160deg,#f6e5d8,#e7c2a6)", ink: "#5b3420", accent: "#b9643a", orn: "geo" },
  { name: "Sky",          bg: "linear-gradient(160deg,#e9f3fb,#c9e0f2)", ink: "#1f3a52", accent: "#4f86b4", orn: "stars" },
  { name: "Lavender",     bg: "linear-gradient(160deg,#f2eefa,#dcd2f0)", ink: "#3c2f5c", accent: "#8a74c0", orn: "floral" },
  { name: "Noir",         bg: "linear-gradient(160deg,#111,#262626)",    ink: "#f2efe8", accent: "#cfae6b", orn: "geo" },
  { name: "Turquoise",    bg: "linear-gradient(160deg,#e3f5f3,#bfe6e1)", ink: "#174640", accent: "#2b8f84", orn: "kazakh" },
];

/* Категории. Цены — вдвое выше исходных (7000→14000, 8000→16000, 9000→18000) */
const CATEGORIES = [
  { id: "uilenu",   kz: "Үйлену той", ru: "Свадьба",          count: 36, names: ["Қаныш", "Құндыз"], hosts: "Бейбіт – Жамиля",
    text: "Ұлымыздың үйлену тойына арналған ақ дастарханымыздың қадірменді қонағы болуға шақырамыз!" },
  { id: "uzatu",    kz: "Қыз ұзату",  ru: "Проводы невесты", count: 14, names: ["Аружан"], hosts: "Ерлан – Гүлнар",
    text: "Аяулы қызымыз Аружанның ұзату тойына арналған салтанатты кешімізге шақырамыз!" },
  { id: "mereytoi", kz: "Мерейтой",   ru: "Юбилей",           count: 12, names: ["Сәуле"], hosts: "Балалары мен немерелері",
    text: "Анамыз Сәуленің 60 жасқа толу мерейтойына арналған ақ дастарханымызға шақырамыз!" },
  { id: "sundet",   kz: "Сүндет той", ru: "Сундет той",       count: 10, names: ["Әлихан"], hosts: "Нұрлан – Айгерім",
    text: "Ұлымыз Әлиханның сүндет тойына арналған қуанышымызды бөлісуге шақырамыз!" },
  { id: "balalar",  kz: "Балалар",    ru: "Детские праздники", count: 12, names: ["Айлин"], hosts: "Ата-анасы",
    text: "Қызымыз Айлиннің 1 жасқа толуына арналған тұсаукесер тойына шақырамыз!" },
];

const PRICE_TIERS = [14000, 16000, 16000, 14000, 16000, 18000, 14000, 16000];

/* Детерминированно собираем список дизайнов */
function buildDesigns() {
  const list = [];
  let seed = 0;
  CATEGORIES.forEach((cat, ci) => {
    for (let n = cat.count; n >= 1; n--) {
      const theme = THEMES[(n * 5 + ci * 3) % THEMES.length];
      const price = PRICE_TIERS[(n + ci * 2) % PRICE_TIERS.length];
      list.push({
        id: `${cat.id}-${n}`,
        cat: cat.id,
        num: n,
        theme,
        themeIndex: THEMES.indexOf(theme),
        price,
        isNew: n > cat.count - 3,
        popular: (n + ci) % 7 === 0,
        order: seed++,
      });
    }
  });
  return list;
}
const DESIGNS = buildDesigns();

const fmtPrice = (p) => p.toLocaleString("ru-RU").replace(/ /g, " ") + " ₸";

/* SVG-орнаменты (оригинальные, рисуются кодом) */
function ornamentSVG(type, color) {
  const c = color;
  switch (type) {
    case "arch":
      return `<svg viewBox="0 0 200 300" fill="none" stroke="${c}" stroke-width="1.2">
        <path d="M20 290V110a80 80 0 0 1 160 0v180"/><path d="M32 290V114a68 68 0 0 1 136 0v176" opacity=".5"/>
        <circle cx="100" cy="40" r="4" fill="${c}"/><path d="M80 52q20-18 40 0" /></svg>`;
    case "kazakh":
      return `<svg viewBox="0 0 200 300" fill="none" stroke="${c}" stroke-width="1.4">
        ${[40, 260].map(y => `<g transform="translate(100 ${y})">
          <path d="M0 0c-14-18-38-14-38 4 0 12 14 16 20 8M0 0c14-18 38-14 38 4 0 12-14 16-20 8"/>
          <path d="M0 0v-14M-6 -20q6 -8 12 0"/></g>`).join("")}
        <rect x="14" y="14" width="172" height="272" rx="6" opacity=".55"/>
        <rect x="22" y="22" width="156" height="256" rx="4" opacity=".3"/></svg>`;
    case "floral":
      return `<svg viewBox="0 0 200 300" fill="none" stroke="${c}" stroke-width="1.1">
        ${[[30, 30, 0], [170, 270, 180]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">
          <path d="M0 0c20 4 34 18 38 40M0 0c4 20 18 34 40 38"/>
          <ellipse cx="22" cy="10" rx="9" ry="4" transform="rotate(30 22 10)"/>
          <ellipse cx="10" cy="22" rx="9" ry="4" transform="rotate(60 10 22)"/>
          <circle cx="0" cy="0" r="5" fill="${c}" opacity=".5"/></g>`).join("")}</svg>`;
    case "stars":
      return `<svg viewBox="0 0 200 300" fill="${c}">
        ${[[30, 40, 3], [160, 30, 2], [176, 90, 1.5], [24, 120, 1.5], [150, 250, 3], [40, 266, 2], [100, 20, 1.2], [180, 200, 1.2]]
          .map(([x, y, r]) => `<path transform="translate(${x} ${y}) scale(${r})" d="M0-4L1 -1 4 0 1 1 0 4-1 1-4 0-1-1z"/>`).join("")}
        <circle cx="100" cy="270" r="14" fill="none" stroke="${c}" opacity=".6"/></svg>`;
    case "geo":
    default:
      return `<svg viewBox="0 0 200 300" fill="none" stroke="${c}" stroke-width="1">
        <path d="M100 12l20 20-20 20-20-20z"/><path d="M100 248l20 20-20 20-20-20z"/>
        <path d="M12 60v180M188 60v180" opacity=".35"/><rect x="10" y="10" width="180" height="280" opacity=".4"/></svg>`;
  }
}
