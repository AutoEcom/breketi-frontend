import { DoctorView } from "@/components/pages/DoctorView";
import { doctors } from "@/lib/doctors";
import { pageMeta } from "@/lib/seo";

const doctor = doctors[1];

export const metadata = pageMeta(doctor.name, doctor.description, doctor.path);

export default function MiroslavVasilevPage() {
  return <DoctorView doctor={doctor} />;
}
