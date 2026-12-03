"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// "Our services" grid. Dashboard → Website → Home → Services grid
// `heading={false}` = only the cards (used on /services, which has its own header)
export default function Products({ heading = true }: { heading?: boolean }) {
  const { t } = useLang();
  const section = useSection("home.services");

  const services = section
    .items([
      {
        icon: "Plane",
        title: t("Air Cargo", "Air Cargo"),
        text: t(
          "Air freight for urgent or high-value shipments, airport to door.",
          "Fret aérien pour vos envois urgents ou de valeur, de l'aéroport à votre porte.",
        ),
        url: "/services/air-freight",
      },
      {
        icon: "Ship",
        title: t("Sea Groupage", "Groupage Maritime"),
        text: t(
          "Shared containers between India and Africa at a controlled cost.",
          "Des conteneurs partagés entre l'Inde et l'Afrique, à coût maîtrisé.",
        ),
        url: "/services/sea-freight",
      },
      {
        icon: "Truck",
        title: t("Road Transport", "Transport Routier"),
        text: t(
          "Inland transport and distribution after arrival.",
          "Transport terrestre et distribution après l'arrivée.",
        ),
        url: "/services/road-transport",
      },
      {
        icon: "FileCheck2",
        title: t("Transit & Customs", "Transit – Douane"),
        text: t(
          "Import and export formalities at the ports and airports of Cameroon.",
          "Formalités d'import et d'export aux ports et aéroports du Cameroun.",
        ),
        url: "/services/customs",
      },
      {
        icon: "Boxes",
        title: t("Logistics", "Logistique"),
        text: t(
          "Warehousing and efficient management of your stock.",
          "Entreposage et gestion efficace de vos stocks.",
        ),
        url: "/services/logistics",
      },
      {
        icon: "ShoppingCart",
        title: t("Purchasing Center", "Centrale d'Achat"),
        text: t(
          "Sourcing and purchasing in India: sanitary ware, tiles and more.",
          "Sourcing et achats en Inde : sanitaires, carreaux et bien plus.",
        ),
        url: "/purchase",
      },
    ])
    .filter((item) => item.title);

  if ((heading && section.hidden) || !services.length) return null;

  return (
    <section
      id="services"
      className={`relative overflow-hidden bg-[#f3f8fc] px-5 sm:px-8 lg:px-10 ${
        heading ? "py-20 sm:py-24" : "py-16 sm:py-20"
      }`}
    >
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-white blur-3xl" />

      <div className="relative mx-auto max-w-[1400px]">
        {heading && (
          <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Eyebrow>
                {section.text("subtitle", t("Our Services", "Nos Services"))}
              </Eyebrow>

              <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#123c68] sm:text-5xl">
                <Highlight
                  text={section.text(
                    "title",
                    t(
                      "Everything your cargo needs, *in one place*",
                      "Tout ce qu'il faut à votre fret, *au même endroit*",
                    ),
                  )}
                />
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#2384c6] px-6 py-3.5 text-sm font-bold text-[#2384c6] transition duration-300 hover:bg-[#2384c6] hover:text-white"
            >
              {t("All services", "Tous les services")}
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Link
              key={`${service.title}-${index}`}
              href={service.url || "/contact#quote"}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-sky-200 hover:shadow-[0_25px_60px_rgba(35,132,198,0.18)] sm:p-8"
            >
              <div className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-br from-[#2384c6] to-[#20a9e8] transition-transform duration-500 group-hover:scale-y-100" />

              {service.imageUrl && (
                <div className="relative -mx-7 -mt-7 mb-7 h-44 overflow-hidden sm:-mx-8 sm:-mt-8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.imageUrl}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="relative flex items-start justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-[#2384c6] transition-colors duration-500 group-hover:bg-white/20 group-hover:text-white">
                  <WebsiteIcon
                    name={service.icon}
                    size={30}
                    strokeWidth={1.7}
                  />
                </div>

                <span className="text-sm font-bold tracking-widest text-slate-300 transition-colors duration-500 group-hover:text-white/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative mt-7 text-xl font-bold text-[#123c68] transition-colors duration-500 group-hover:text-white">
                {service.title}
              </h3>

              {service.text && (
                <p className="relative mt-3 flex-1 text-sm leading-7 text-slate-500 transition-colors duration-500 group-hover:text-sky-50">
                  {service.text}
                </p>
              )}

              <span className="relative mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#2384c6] transition-colors duration-500 group-hover:text-white">
                {t("Learn More", "En savoir plus")}
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
