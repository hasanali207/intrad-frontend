import ExpertiseSection from "@/components/Homepages/ExpertSection";
import Facts from "@/components/Homepages/Facts";
import Why from "@/components/Homepages/Why";
import WhyChooseIntrad from "@/components/Homepages/WhyChooseIntrad";
import AboutPage from "@/components/public/AboutPage";
import CtaBand from "@/components/public/CtaBand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Intrad Cameroun, entreprise de logistique intégrée à Douala : transport, transit, douane, entreposage et achats entre l'Afrique et l'Inde.",
};

export default function Page() {
  return (
    <>
      <AboutPage />
      <div className="bg-[#f3f8fc] pt-16">
        <Facts />
      </div>
      <WhyChooseIntrad />
      <ExpertiseSection />
      <Why />
      <CtaBand />
    </>
  );
}
