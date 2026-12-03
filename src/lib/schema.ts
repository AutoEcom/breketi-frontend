import { site } from "@/lib/site";
import type { Doctor } from "@/lib/doctors";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalClinic"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: "Breketi.bg",
  url: site.url,
  description: site.description,
  medicalSpecialty: "Orthodontics",
  knowsLanguage: "bg",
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

export function doctorJsonLd(doctor: Doctor) {
  return {
    "@context": "https://schema.org",
    "@type": ["Physician", "Dentist"],
    name: doctor.name,
    url: `${site.url}${doctor.path}`,
    description: doctor.description,
    medicalSpecialty: "Orthodontics",
    worksFor: { "@id": `${site.url}/#organization` },
  };
}
