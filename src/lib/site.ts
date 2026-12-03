import type { NavLink, QuizStep, Treatment, TrustItem } from "@/types";

export const site = {
  name: "Breketi",
  title: "Breketi — Премиум ортодонтия",
  description:
    "Six Month Smiles и Invisalign в спокойна клиника. Дискретни лечения с ясен план и много въздух около усмивката.",
  url: "https://breketi.bg",
} as const;

export const treatmentLinks: NavLink[] = [
  { href: "/six-month-smiles", label: "Six Month Smiles" },
  { href: "/invisalign", label: "Invisalign" },
];

export const primaryNav: NavLink[] = [
  { href: "/", label: "Начало" },
  { href: "/proces", label: "Процес" },
  { href: "/prices", label: "Цени" },
  { href: "/za-nas", label: "За нас" },
  { href: "/kontakti", label: "Контакти" },
];

export const secondaryNav: NavLink[] = [
  { href: "/sravnenie", label: "Сравнение" },
  { href: "/rezultati", label: "Резултати" },
  { href: "/blog", label: "Блог" },
  { href: "/quiz", label: "Тест" },
];

export const trustItems: TrustItem[] = [
  { value: "6 мес.", label: "Често стига за видима промяна" },
  { value: "2 пътя", label: "Брекети или алайнери" },
  { value: "План", label: "Виждаш го преди да започнеш" },
];

export const treatments: Treatment[] = [
  {
    id: "six-month-smiles",
    href: "/six-month-smiles",
    title: "Six Month Smiles",
    subtitle: "Бързо • Козметично • Достъпно",
    badge: "Средно 6 месеца",
    logo: {
      alt: "Six Month Smiles",
      mark: "SMS",
    },
    benefits: [
      { icon: "clock", text: "Ясен кратък срок" },
      { icon: "spark", text: "Дискретна естетика" },
      { icon: "wallet", text: "Спокоен бюджет" },
    ],
  },
  {
    id: "invisalign",
    href: "/invisalign",
    title: "Invisalign",
    subtitle: "Невидими • Комфорт • Пълен контрол",
    badge: "Дигитален план",
    logo: {
      alt: "Invisalign",
      mark: "in",
    },
    benefits: [
      { icon: "eye", text: "Почти невидими" },
      { icon: "feather", text: "Мек ежедневен комфорт" },
      { icon: "sliders", text: "Пълен контрол върху плана" },
    ],
  },
];

export const quizSteps: QuizStep[] = [
  {
    index: "01",
    title: "Какво те спира",
    text: "Срок, естетика или усещането в ежедневието.",
  },
  {
    index: "02",
    title: "Кой път ти пасва",
    text: "Дискретни брекети, алайнери или разговор и за двете.",
  },
  {
    index: "03",
    title: "Час без догадки",
    text: "Идваш с посока, не с отворен въпрос.",
  },
];
