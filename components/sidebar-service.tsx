import { Button } from "./ui/button";
import { usePathname } from "next/navigation";

const services = [
  { name: "Asthma", href: "/services/asthma-treatment-in-kharghar-navi-mumbai" },
  { name: "COPD", href: "/services/copd-treatment-in-kharghar-navi-mumbai" },
  { name: "Tuberculosis TB", href: "/services/tuberculosis-treatment-in-kharghar-navi-mumbai" },
  { name: "Interstitial Lung Disease", href: "/services/interstitial-lung-disease-treatment-in-kharghar-in-navi-mumbai" },
  { name: "Pleural Effusion", href: "/services/pleural-effusion-treatment-in-kharghar-in-navi-mumbai" },
  { name: "Obstructive Sleep Apnea In Adult", href: "/services/obstructive-sleep-apnea-in-adult-treatment-in-kharghar-in-navi-mumbai" },
  { name: "Swine Flu", href: "/services/swine-flue-test-in-kharghar-in-navi-mumbai" },
  { name: "Pulmonary Function Test", href: "/services/pulmonary-function-test-treatment-in-kharghar-in-navi-mumbai" },
  { name: "Pulse Oximeter", href: "/services/pulse-oximeter-treatment-in-kharghar-navi-mumbai" },
  { name: "Bipap/CPAP/Oxygen Therapy", href: "/services/bipap-cpap-oxygen-therapy-in-kharghar-navi-mumbai" },
  { name: "Polysomnography", href: "/services/polysomnography-treatment-in-kharghar-in-navi-mumbai" },
  { name: "6MWT", href: "/services/6mwt-treatment-in-kharghar-in-navi-mumbai" },
  { name: "Sputum Test", href: "/services/sputum-test-in-kharghar-in-navi-mumbai" },
  { name: "Chest X Ray", href: "/services/chest-x-ray-in-kharghar-in-navi-mumbai" },
  { name: "Vaccination", href: "/services/vaccination-in-kharghar-in-navi-mumbai" },
  { name: "Peakflow Metry", href: "/services/peakflow-metry-in-kharghar-in-navi-mumbai" },
];

function normalize(path: string) {
  return path.replace(/\/$/, "");
}

export function SidebarServices() {
  const pathname = usePathname();
  return (
    <>
      {services.map((service) => (
        <Button
          key={service.name}
          variant="outline"
          className={`w-full justify-start mb-2${
            normalize(pathname) === normalize(service.href)
              ? " bg-yellow-500 text-black border-black"
              : ""
          }`}
          onClick={() => window.location.href = service.href}
        >
          {service.name}
        </Button>
      ))}
    </>
  );
}