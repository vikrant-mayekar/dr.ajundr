import { Metadata } from "next"
import SwineFluTest from "./SwineFlueTest"

export const metadata: Metadata = {
  title: "Swine Flu (H1N1 Influenza) Test in Navi Mumbai",
  description: "Accurate Swine Flu test & treatment in Navi Mumbai & Kharghar. Trusted diagnostics, quick results & expert care. Book your test today!",
  keywords: "Swine Flu Test Treatment, Best Swine Flu Test, Swine Flu Test In Navi Mumbai, Swine Flu Test In Kharghar, Swine Flu Test In Navi Mumbai",
}

export default function SwineFluPage() {
  return <SwineFluTest />;
}
