export type Qualification = {
  period: string;
  title: string;
  detail?: string;
  topics?: string[];
};

export type Doctor = {
  slug: string;
  path: string;
  name: string;
  role: string;
  description: string;
  intro: string;
  image: string;
  imageAlt: string;
  philosophy: string;
  knowsAbout: string[];
  education: Qualification[];
};

const biomechanics: Qualification = {
  period: "2018–2019",
  title: "Master in Biomechanical Orthodontics — From Zero to Hero",
  detail: "д-р Хато Лойдл, Германия",
  topics: [
    "ноември 2018 — Digital diagnostics and treatment planning",
    "февруари 2019 — Materials and tools",
    "април 2019 — Treatment with labial techniques",
    "май 2019 — Treatment with lingual techniques",
  ],
};

const mazor2021: Qualification = {
  period: "декември 2021",
  title: "Orthodontic course",
  detail: "д-р Йоав Мазор, Израел",
  topics: [
    "Early treatment",
    "Impacted canine",
    "Class II and Class III — correct diagnosis and treatment approach",
  ],
};

export const doctors: Doctor[] = [
  {
    slug: "d-r-anita-radeva",
    path: "/d-r-anita-radeva",
    name: "д-р Анита Радева",
    role: "Ортодонт",
    description:
      "Ортодонт в Denta Art. Сертифицирана по Six Month Smiles и Invisalign, със следдипломна квалификация при проф. Йоав Мазор.",
    intro:
      "Ортодонт в Denta Art. Сертифицирана по Six Month Smiles (2009) и Invisalign (Лондон, 2024). Завършила е следдипломен курс по ортодонтия при проф. Йоав Мазор и обучение по биомеханика при д-р Хато Лойдл.",
    image: "/doctors/anita-radeva.jpg",
    imageAlt: "Портрет на д-р Анита Радева",
    philosophy:
      "Системата се избира след преглед. Six Month Smiles е за видимата усмивка. Invisalign е, когато искате да видите резултата на екрана преди началото.",
    knowsAbout: [
      "Orthodontics",
      "Six Month Smiles",
      "Invisalign",
      "Biomechanical orthodontics",
    ],
    education: [
      {
        period: "април 2009",
        title: "Six Month Smiles Certification Course",
        detail: "д-р Райън Суейн, САЩ · д-р Ануп Майни, Великобритания",
      },
      {
        period: "март 2012 – юни 2013",
        title: "Masters in Orthodontics",
        detail: "следдипломен курс, проф. Йоав Мазор, Израел",
      },
      {
        period: "септември 2015",
        title: "Class II Correction with Baxman Mini Telescope",
        detail: "проф. Мартин Баксман, Германия",
      },
      {
        period: "октомври 2017",
        title: "Dewimed Mini Screws",
        detail: "д-р Хато Лойдл, Германия",
      },
      {
        period: "февруари 2018",
        title: "Self-ligating Brackets — Labial and Lingual",
        detail: "д-р Хато Лойдл, Германия",
      },
      biomechanics,
      {
        period: "октомври 2019",
        title: "Orthodontic Class II correction",
        detail: "д-р Джони Барбур, Румъния",
      },
      {
        period: "април 2021",
        title: "Mini implants Advanced",
        detail: "д-р Йоав Мазор, Израел",
      },
      mazor2021,
      {
        period: "юни 2022",
        title: "Amalian, Dermafil, Botox and filler training",
        detail: "д-р Пресиан Кръстев, Франция",
      },
      {
        period: "септември 2023",
        title: "Allergan Botox Training",
      },
      {
        period: "май 2024",
        title: "Invisalign Certification Course Masterclass",
        detail: "Лондон",
      },
      {
        period: "октомври 2024",
        title: "Fillers and botulinum training",
        detail: "д-р Пресиан Кръстев",
      },
    ],
  },
  {
    slug: "d-r-miroslav-vasilev",
    path: "/d-r-miroslav-vasilev",
    name: "д-р Мирослав Василев",
    role: "Ортодонт",
    description:
      "Ортодонт в Denta Art. Работи ортодонтия и имплантология, с обучение по All-on-4 при д-р Пауло Мало.",
    intro:
      "Ортодонт в Denta Art. Обучавал се е по биомеханична ортодонтия при д-р Хато Лойдл и по имплантология, включително All-on-4 при д-р Пауло Мало.",
    image: "/doctors/miroslav-vasilev.jpg",
    imageAlt: "Портрет на д-р Мирослав Василев",
    philosophy:
      "Първо се оценяват захапката и целта на лечението. Когато случаят включва и импланти, планът ги събира в едно.",
    knowsAbout: ["Orthodontics", "Oral implantology", "All-on-4", "Biomechanical orthodontics"],
    education: [
      {
        period: "март 2013",
        title: "Alpha Bio Techniques in Oral Implantology",
      },
      {
        period: "септември 2015",
        title: "Class II Correction with Baxman Mini Telescope",
        detail: "проф. Мартин Баксман, Германия",
      },
      {
        period: "октомври 2017",
        title: "Dewimed Mini Screws",
        detail: "д-р Хато Лойдл, Германия",
      },
      biomechanics,
      {
        period: "април 2021",
        title: "Mini implants Advanced",
        detail: "д-р Йоав Мазор, Израел",
      },
      mazor2021,
      {
        period: "март 2022",
        title: "All-on-4, implant technique",
        detail: "д-р Пауло Мало, Португалия",
      },
    ],
  },
];

export function getDoctor(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug);
}
