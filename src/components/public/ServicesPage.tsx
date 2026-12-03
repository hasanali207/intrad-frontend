"use client";

import { useLang } from "@/components/Homepages/LanguageProvider";
import { PageHero } from "@/components/Homepages/parts";
import Products from "@/components/Homepages/Products";
import Process from "@/components/Homepages/Process";
import { useSection } from "@/components/website/WebsiteProvider";
import CtaBand from "./CtaBand";

// Dashboard → Website → Service pages → Services page intro (+ Home → Services grid)
export default function ServicesPage() {
  const { t } = useLang();
  const section = useSection("services.page");

  return (
    <>
      <PageHero
        eyebrow={section.text("subtitle", t("Our Services", "Nos Services"))}
        title={section.text(
          "title",
          t(
            "Complete *logistics solutions*",
            "Des solutions logistiques *complètes*",
          ),
        )}
        text={section.text(
          "body",
          t(
            "Air, sea, road, customs, warehousing and purchasing: choose the service that fits your goods.",
            "Air, mer, route, douane, entreposage et achats : choisissez le service adapté à votre marchandise.",
          ),
        )}
        image={section.text("imageUrl", "")}
      />
      <Products heading={false} />
      <Process />
      <CtaBand />
    </>
  );
}
