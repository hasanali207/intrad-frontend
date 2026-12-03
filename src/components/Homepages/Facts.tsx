"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { useLang } from "./LanguageProvider";

// Dashboard → Website → Home → Facts band
export default function Facts() {
  const { t } = useLang();
  const section = useSection("home.facts");

  const items = section
    .items([
      {
        icon: "Globe2",
        title: t("Africa ↔ India", "Afrique ↔ Inde"),
        text: t("South-South trade corridor", "Corridor commercial Sud-Sud"),
      },
      {
        icon: "Route",
        title: t("Air, sea and road", "Air, mer et route"),
        text: t(
          "One partner, every mode",
          "Un seul partenaire, tous les modes",
        ),
      },
      {
        icon: "FileCheck2",
        title: t("Customs handled", "Douane prise en charge"),
        text: t(
          "Ports and airports of Cameroon",
          "Ports et aéroports du Cameroun",
        ),
      },
      {
        icon: "Clock",
        title: t("Mon - Sat", "Lun - Sam"),
        text: "9:00 - 17:00, Akwa-Douala",
      },
    ])
    .slice(0, 4);

  if (section.hidden || !items.length) return null;

  const columns =
    items.length >= 4
      ? "lg:grid-cols-4"
      : items.length === 3
        ? "lg:grid-cols-3"
        : "lg:grid-cols-2";

  return (
    <section className="relative z-10 bg-[#f3f8fc] px-5 pb-16 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div
          className={`grid grid-cols-1 overflow-hidden rounded-3xl bg-gradient-to-r from-[#2384c6] to-[#20a9e8] shadow-[0_20px_50px_rgba(35,132,198,0.25)] sm:grid-cols-2 ${columns}`}
        >
          {items.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="group flex items-center gap-4 border-white/15 p-6 transition-colors duration-300 hover:bg-white/10 sm:p-7 lg:border-l lg:first:border-l-0"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25 transition-all duration-300 group-hover:bg-white group-hover:text-[#2384c6]">
                <WebsiteIcon
                  name={item.icon}
                  className="h-6 w-6"
                  strokeWidth={1.8}
                />
              </div>

              <div className="min-w-0">
                <h3 className="text-base font-bold leading-6 text-white sm:text-lg">
                  {item.value || item.title}
                </h3>
                <p className="mt-0.5 text-sm leading-6 text-sky-50/90">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
