export type Doctor = {
  slug: string;
  path: string;
  name: string;
  role: string;
  description: string;
};

export const doctors: Doctor[] = [
  {
    slug: "d-r-anita-radeva",
    path: "/d-r-anita-radeva",
    name: "д-р Анита Радева",
    role: "Ортодонт",
    description:
      "д-р Анита Радева е част от екипа на Breketi. Биографията и образованието се попълват.",
  },
  {
    slug: "d-r-miroslav-vasilev",
    path: "/d-r-miroslav-vasilev",
    name: "д-р Мирослав Василев",
    role: "Ортодонт",
    description:
      "д-р Мирослав Василев е част от екипа на Breketi. Биографията и образованието се попълват.",
  },
];

export function getDoctor(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug);
}
