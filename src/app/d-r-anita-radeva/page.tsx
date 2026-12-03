import { DoctorView } from "@/components/pages/DoctorView";
import { doctors } from "@/lib/doctors";
import { pageMeta } from "@/lib/seo";

const doctor = doctors[0];

export const metadata = pageMeta(doctor.name, doctor.description, doctor.path);

export default function AnitaRadevaPage() {
  return <DoctorView doctor={doctor} />;
}
