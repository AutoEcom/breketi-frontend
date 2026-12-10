import { doctors, type Doctor } from "@/lib/doctors";
import { site } from "@/lib/site";

const dentaArt = {
  "@type": "Dentist",
  name: "Denta Art",
  url: "https://dentaart.com/",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Филип Кутев 14",
    addressLocality: "София",
    postalCode: "1407",
    addressCountry: "BG",
  },
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "Dentist", "MedicalClinic"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: "Breketi.bg",
  url: site.url,
  description: site.description,
  medicalSpecialty: "Orthodontics",
  availableLanguage: ["bg", "en"],
  parentOrganization: dentaArt,
  sameAs: ["https://dentaart.com/"],
  employee: doctors.map((doctor) => ({
    "@type": "Physician",
    "@id": `${site.url}${doctor.path}#physician`,
    name: doctor.name,
    url: `${site.url}${doctor.path}`,
  })),
  availableService: [
    {
      "@type": "MedicalProcedure",
      name: "Six Month Smiles",
      url: `${site.url}/six-month-smiles`,
    },
    {
      "@type": "MedicalProcedure",
      name: "Invisalign",
      url: `${site.url}/invisalign`,
    },
  ],
};

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "bg",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function doctorJsonLd(doctor: Doctor) {
  return {
    "@context": "https://schema.org",
    "@type": ["Physician", "Dentist"],
    "@id": `${site.url}${doctor.path}#physician`,
    name: doctor.name,
    url: `${site.url}${doctor.path}`,
    image: `${site.url}${doctor.image}`,
    description: doctor.description,
    jobTitle: doctor.role,
    medicalSpecialty: "Orthodontics",
    knowsLanguage: ["bg", "en"],
    knowsAbout: doctor.knowsAbout,
    hasCredential: doctor.education.map((item) => ({
      "@type": "EducationalOccupationalCredential",
      name: item.title,
      credentialCategory: "certification",
      ...(item.detail ? { description: item.detail } : {}),
    })),
    worksFor: { "@id": `${site.url}/#organization` },
    affiliation: { "@type": "Dentist", name: "Denta Art", url: "https://dentaart.com/" },
  };
}
