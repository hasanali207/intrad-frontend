"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// "Our services" — shown as a software list view (one row per service).
// Dashboard → Website → Home → Services grid
// `heading={false}` = only the list (used on /services, which has its own header)
export default function Products({ heading = true }: { heading?: boolean }) {
  const { t } = useLang();
  const section = useSection("home.services");

  const services = section
    .items([
      {
        icon: "Ship",
        title: t("Sea Freight", "Fret Maritime"),
        text: t(
          "FCL and LCL shipping between the main ports of the world.",
          "Expéditions FCL et LCL entre les principaux ports du monde.",
        ),
        url: "/services/sea-freight",
      },
      {
        icon: "Plane",
        title: t("Air Freight", "Fret Aérien"),
        text: t(
          "Fast air cargo for urgent and high-value goods.",
          "Fret aérien rapide pour vos marchandises urgentes ou de valeur.",
        ),
        url: "/services/air-freight",
      },
      {
        icon: "Truck",
        title: t("Inland Haulage", "Transport Terrestre"),
        text: t("Inland transport and delivery to your door.", "Transport terrestre et livraison jusqu'à votre porte."),
        url: "/services/road-transport",
      },
      {
        icon: "FileCheck2",
        title: t("Customs Brokerage", "Courtage en Douane"),
        text: t("Import and export formalities handled for you.", "Formalités d'import et d'export prises en charge pour vous."),
        url: "/services/customs",
      },
      {
        icon: "Warehouse",
        title: t("Warehousing & Distribution", "Entreposage & Distribution"),
        text: t(
          "Storage, stock management and distribution to your customers.",
          "Stockage, gestion des stocks et distribution à vos clients.",
        ),
        url: "/services/logistics",
      },
      {
        icon: "ShoppingCart",
        title: t("Sourcing & Purchasing", "Sourcing & Achats"),
        text: t(
          "We find suppliers, negotiate and buy the products you need.",
          "Nous trouvons les fournisseurs, négocions et achetons vos produits.",
        ),
        url: "/purchase",
      },
    ])
    .filter((item) => item.title);

  if ((heading && section.hidden) || !services.length) return null;

  return (
    <section
      id="services"
      className={`border-b border-[#0c0d10] bg-white px-5 sm:px-8 lg:px-10 ${heading ? "py-20 sm:py-28" : "py-14 sm:py-20"}`}
    >
      <div className="mx-auto max-w-[1400px]">
        {heading && (
          <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <Eyebrow index="02">{section.text("subtitle", t("Modules", "Modules"))}</Eyebrow>
              <h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-[#0c0d10] sm:text-6xl">
                <Highlight
                  text={section.text(
                    "title",
                    t("Six modules. *One supply chain.*", "Six modules. *Une seule chaîne.*"),
                  )}
                />
              </h2>
            </div>

            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-3 border border-[#0c0d10] px-5 py-3.5 text-sm font-medium text-[#0c0d10] transition hover:bg-[#0c0d10] hover:text-white"
            >
              {t("View all modules", "Voir tous les modules")}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}

        <div className="border-t border-[#0c0d10]">
          {/* column header */}
          <div className="hidden grid-cols-[70px_1.1fr_1.6fr_220px_40px] gap-6 border-b border-[#0c0d10]/15 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a8d91] md:grid">
            <span>#</span>
            <span>{t("Service", "Service")}</span>
            <span>{t("Description", "Description")}</span>
            <span>{t("Path", "Chemin")}</span>
            <span />
          </div>

          {services.map((service, index) => (
            <Link
              key={`${service.title}-${index}`}
              href={service.url || "/contact#quote"}
              className="group relative grid grid-cols-[48px_1fr_28px] items-center gap-x-4 gap-y-2 border-b border-[#0c0d10]/15 py-6 transition-colors duration-300 hover:bg-[#0c0d10] md:grid-cols-[70px_1.1fr_1.6fr_220px_40px] md:gap-6 md:py-7"
            >
              <span className="pl-1 font-mono text-xs text-[#8a8d91] transition-colors group-hover:text-[#5fb4f0] md:pl-3">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="flex items-center gap-4">
                {service.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={service.imageUrl}
                    alt=""
                    loading="lazy"
                    className="hidden h-12 w-16 shrink-0 border border-[#0c0d10]/20 object-cover sm:block"
                  />
                ) : (
                  <WebsiteIcon
                    name={service.icon}
                    size={22}
                    strokeWidth={1.4}
                    className="hidden shrink-0 text-[#0c0d10] transition-colors group-hover:text-white sm:block"
                  />
                )}
                <span className="text-xl font-semibold tracking-tight text-[#0c0d10] transition-colors group-hover:text-white sm:text-2xl">
                  {service.title}
                </span>
              </span>

              <span className="col-span-3 col-start-2 text-sm leading-7 text-[#5a5e66] transition-colors group-hover:text-white/70 md:col-span-1 md:col-start-auto">
                {service.text}
              </span>

              <span className="hidden font-mono text-xs text-[#8a8d91] transition-colors group-hover:text-[#5fb4f0] md:block">
                {service.url || "/contact#quote"}
              </span>

              <ArrowUpRight
                size={20}
                className="col-start-3 row-start-1 text-[#0c0d10] transition-all group-hover:rotate-45 group-hover:text-white md:col-start-auto md:row-start-auto"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
