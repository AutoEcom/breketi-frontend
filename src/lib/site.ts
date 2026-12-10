import type { NavLink, QuizStep, Treatment, TrustItem } from "@/types";

export const site = {
  name: "Breketi",
  title: "Breketi — Six Month Smiles и Invisalign",
  description:
    "Six Month Smiles и Invisalign в Denta Art. д-р Анита Радева и д-р Мирослав Василев.",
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
  { value: "6 мес.", label: "Среден срок за видимата усмивка" },
  { value: "2 системи", label: "Брекети или алайнери" },
  { value: "План", label: "Виждате го преди началото" },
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
      { icon: "clock", text: "Средно около 6 месеца" },
      { icon: "spark", text: "Козметични брекети" },
      { icon: "wallet", text: "Ясна цена" },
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
      { icon: "feather", text: "Свалят се за хранене" },
      { icon: "sliders", text: "План преди началото" },
    ],
  },
];

export const quizSteps: QuizStep[] = [
  {
    index: "01",
    title: "Какво Ви пречи",
    text: "Срокът, видът на системата или ежедневието по време на лечението.",
  },
  {
    index: "02",
    title: "Коя система пасва",
    text: "Six Month Smiles, Invisalign или преглед и за двете.",
  },
  {
    index: "03",
    title: "Записване на час",
    text: "Идвате с ясна посока за консултацията в Denta Art.",
  },
];
