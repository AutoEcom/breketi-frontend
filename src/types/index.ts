export type NavLink = {
  href: string;
  label: string;
};

export type TrustItem = {
  value: string;
  label: string;
};

export type TreatmentIcon = "clock" | "spark" | "wallet" | "eye" | "feather" | "sliders";

export type TreatmentLogo = {
  src?: string;
  alt: string;
  mark: string;
};

export type TreatmentBenefit = {
  icon: TreatmentIcon;
  text: string;
};

export type Treatment = {
  id: string;
  href: string;
  title: string;
  subtitle: string;
  badge: string;
  logo: TreatmentLogo;
  benefits: TreatmentBenefit[];
};

export type QuizStep = {
  index: string;
  title: string;
  text: string;
};
