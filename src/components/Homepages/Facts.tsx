"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { useLang } from "./LanguageProvider";

// Dashboard → Website → Home → Facts band  (shown as a spec sheet)
export default function Facts() {
  const { t } = useLang();
  const section = useSection("home.facts");

  const items = section
    .items([
      {
        icon: "Globe2",
        title: t("Worldwide network", "Réseau mondial"),
        text: t("Suppliers and partners", "Fournisseurs et partenaires"),
      },
      {
        icon: "Route",
        title: t("Sea, air and road", "Mer, air et route"),
        text: t("Sea · Air · Road, one contract", "Mer · Air · Route, un contrat"),
      },
      {
        icon: "FileCheck2",
        title: t("Customs in-house", "Douane en interne"),
        text: t("Import · Export", "Import · Export"),
      },
      {
        icon: "Clock",
        title: t("Mon - Sat", "Lun - Sam"),
        text: "9:00 - 17:00",
      },
    ])
    .slice(0, 4);

  if (section.hidden || !items.length) return null;

  const columns =
    items.length >= 4 ? "lg:grid-cols-4" : items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <section className="border-b border-[#0c0d10] bg-white">
      <div className={`mx-auto grid max-w-[1400px] grid-cols-1 sm:grid-cols-2 ${columns}`}>
        {items.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="group border-[#0c0d10]/15 px-5 py-9 max-sm:border-b sm:px-8 lg:border-l lg:px-10 lg:first:border-l-0"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a8d91]">
              <span>spec.{String(index + 1).padStart(2, "0")}</span>
              <WebsiteIcon
                name={item.icon}
                className="h-4 w-4 text-[#0c0d10] transition-colors group-hover:text-[#1a8fe3]"
                strokeWidth={1.6}
              />
            </div>
            <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight text-[#0c0d10] sm:text-[28px]">
              {item.value || item.title}
            </h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-[#6b6f76]">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
