import { Metadata } from "next"
import VaccinationClient from "./Vaccination"

export const metadata: Metadata = {
  title: "Best Vaccination Services in Kharghar, Navi Mumbai",
  description: "Get reliable Vaccination Services in Kharghar & Navi Mumbai for all age groups. Know Vaccination Services cost and book safe, expert care near you.",
  keywords: [
    "Vaccination Services in Kharghar",
    "Vaccination Services in Navi Mumbai",
    "Vaccination Services cost"
  ]
}

export default function VaccinationPage() {
  return <VaccinationClient />;
}
