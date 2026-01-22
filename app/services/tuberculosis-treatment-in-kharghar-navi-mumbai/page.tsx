import { Metadata } from "next"
import TuberculosisClient from "./Tuberculosis"

export const metadata: Metadata = {
  title: "Tuberculosis Treatment In Kharghar, Navi Mumbai",
  description: "Get reliable Tuberculosis treatment in Kharghar, Navi Mumbai with expert TB diagnosis, affordable treatment cost, and trusted care at our center.",
  keywords: [
    "Tuberculosis Treatment In Kharghar",
    "TB Diagnosis And Treatment",
    "Tuberculosis Treatment Cost",
    "Affordable TB Treatment Center"
  ]
}

export default function TuberculosisPage() {
  return <TuberculosisClient />;
}
