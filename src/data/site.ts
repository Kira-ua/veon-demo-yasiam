// Content of the homepage. Every line comes from veon/client.json (fact ids in comments); nothing invented.

export const PHONE_DISPLAY = "+38 (099) 558 55 77"; // company.contacts.phones
export const PHONE_HREF = "tel:+380995585577";
export const TELEGRAM = "https://t.me/+380995585577"; // socials.telegram (confirmed)
export const INSTAGRAM = "https://www.instagram.com/ya.syam.uz/"; // socials.instagram (confirmed)
export const FACEBOOK = "https://www.facebook.com/yasyamsyam/"; // socials.facebook (confirmed)
export const NOTE = "Розділ у розробці";

export type LocId = "petefi" | "bohomoltsia" | "korytnianska";
export type ProgId = "yasla" | "mini" | "povnyi" | "nulovyi";

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export interface Location {
  id: LocId;
  short: string;
  street: string;
  hours: { label: string; value: string }[];
  programs: ProgId[];
  map: string;
}

// company.contacts.addresses; colour code from the logo (concept §5)
export const LOCATIONS: Location[] = [
  {
    id: "petefi",
    short: "Петефі, 28",
    street: "пл. Петефі, 28",
    hours: [
      { label: "Садок", value: "9:00–18:00" },
      { label: "Міні садок", value: "9:00–13:00" },
    ],
    programs: ["mini", "povnyi", "yasla", "nulovyi"],
    map: maps("Ужгород, площа Петефі, 28"),
  },
  {
    id: "bohomoltsia",
    short: "Богомольця, 20",
    street: "вул. Богомольця, 20",
    hours: [{ label: "Садок", value: "9:00–18:00" }],
    programs: ["povnyi", "yasla", "nulovyi"],
    map: maps("Ужгород, вулиця Богомольця, 20"),
  },
  {
    id: "korytnianska",
    short: "Коритнянська, 8А",
    street: "вул. Коритнянська, 8А",
    hours: [{ label: "Садок", value: "9:00–18:00" }],
    programs: ["povnyi", "yasla", "nulovyi"],
    map: maps("Ужгород, вулиця Коритнянська, 8А"),
  },
];

export interface Program {
  id: ProgId;
  name: string;
  short: string;
  figure: string;
  figureNote: string;
  meals: string;
  where: LocId[];
  items: string[];
}

// products_services[0–3], W-F005
export const PROGRAMS: Program[] = [
  {
    id: "yasla",
    name: "Ясельна група",
    short: "Ясла",
    figure: "з 1,5 року",
    figureNote: "адаптація малюків",
    meals: "5-разове",
    where: ["petefi", "bohomoltsia", "korytnianska"],
    items: ["Ритуали догляду", "Медична сестра та тьютори", "Адаптація з 1,5 року"],
  },
  {
    id: "mini",
    name: "Міні садок",
    short: "Міні садок",
    figure: "9:00–13:00",
    figureNote: "неповний день",
    meals: "3-разове",
    where: ["petefi"],
    items: ["Сон і прогулянки", "Творчі майстерні", "Заняття зі спеціалістами", "Психологічний супровід"],
  },
  {
    id: "povnyi",
    name: "Садок повного дня",
    short: "Повний день",
    figure: "9:00–18:00",
    figureNote: "повний день",
    meals: "5-разове",
    where: ["petefi", "bohomoltsia", "korytnianska"],
    items: ["Профільні заняття і гуртки", "Відеоспостереження 24/7"],
  },
  {
    id: "nulovyi",
    name: "0 клас",
    short: "0 клас",
    figure: "9:30–18:00",
    figureNote: "перед школою",
    meals: "4-разове",
    where: ["petefi", "bohomoltsia", "korytnianska"],
    items: ["Поглиблена англійська", "Проєктне навчання", "Споріднена школа ЦО «My School», спільна сімейна знижка"],
  },
];

export const locById = (id: LocId): Location => LOCATIONS.find((l) => l.id === id)!;
export const progById = (id: ProgId): Program => PROGRAMS.find((p) => p.id === id)!;

// C-031: tariffs per month from the client's price list
export const TARIFFS = [
  { id: "friend", name: "Friend", term: "до 1 року разом", a: "18 500", b: "16 000" },
  { id: "old", name: "Old friend", term: "1–3 роки разом", a: "17 500", b: "15 000" },
  { id: "family", name: "Family", term: "понад 3 роки разом", a: "16 000", b: "14 000" },
];

// products_services[6]
export const DISCOUNTS = [
  "Діти військовослужбовців",
  "Двоє і більше дітей з однієї сім'ї (ПЗДО «Я Сям» та/або ЦО «My School»)",
  "Діти з інвалідністю",
  "Статус матері-одиначки",
];

// products_services[4], grouped (concept §5, block zaniattia)
export const ACTIVITIES = [
  { title: "Рух", items: ["Карате шидокан", "Сучасні танці"] },
  { title: "Мистецтво", items: ["Вокал і фортепіано", "Арт-мікс"] },
  { title: "Розвиток", items: ["Робототехніка", "Наукові заняття", "Шахи", "Англійська", "Логоритміка"] },
  { title: "Підготовка до школи", items: ["Підготовка до школи (2 роки)", "Експрес-підготовка"] },
  { title: "Вихідні", items: ["«Субота разом»", "Садок вихідного дня"] },
  { title: "Спеціалісти", items: ["Логопед", "Дефектолог", "Психолог"] },
];

export const NAV = [
  { href: "#programy", label: "Програми" },
  { href: "#lokatsii", label: "Локації" },
  { href: "#vartist", label: "Вартість" },
  { href: "#pro-nas", label: "Про нас" },
  { href: "#kontakty", label: "Контакти" },
];
