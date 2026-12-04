"use client";

import { useSection, useWebsite } from "@/components/website/WebsiteProvider";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// Dashboard → Website → Home → About (home page)
export default function About() {
  const { t } = useLang();
  const { settings } = useWebsite();
  const section = useSection("home.about");

  if (section.hidden) return null;

  const points = section
    .items([
      { title: t("Product sourcing and purchasing", "Sourcing et achat de produits") },
      { title: t("Sea, air and road freight", "Fret maritime, aérien et routier") },
      { title: t("Customs and trade formalities", "Douane et formalités commerciales") },
      { title: t("Warehousing and distribution", "Entreposage et distribution") },
    ])
    .filter((point) => point.title);

  const image = section.text("imageUrl", "/intrad-globe.svg");

  return (
    <section className="border-b border-[#0c0d10] bg-[#f5f4f0]">
      <div className="mx-auto grid max-w-[1400px] lg:grid-cols-[320px_1fr]">
        {/* Sticky label column */}
        <aside className="border-[#0c0d10] px-5 pt-16 sm:px-8 lg:border-r lg:px-10 lg:py-24">
          <div className="lg:sticky lg:top-28">
            <Eyebrow index="01">{section.text("subtitle", t("Company", "Entreprise"))}</Eyebrow>
            {settings.address && (
              <p className="flex items-start gap-2 font-mono text-xs leading-6 text-[#6b6f76]">
                <MapPin size={14} className="mt-1 shrink-0 text-[#1a8fe3]" />
                {settings.address}
              </p>
            )}
          </div>
        </aside>

        <div className="px-5 pb-16 pt-6 sm:px-8 lg:px-16 lg:py-24">
          <h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-[#0c0d10] sm:text-6xl">
            <Highlight
              text={section.text(
                "title",
                t(
                  "We connect *markets*, not just ports",
                  "Nous relions des *marchés*, pas seulement des ports",
                ),
              )}
            />
          </h2>

          <div className="mt-10 grid gap-10 xl:grid-cols-[1fr_1fr]">
            <p className="text-lg leading-8 text-[#3d4047]">
              {section.text(
                "body",
                t(
                  "INTRAD connects producers and buyers across borders. We source your products, move them by sea, air or road, clear them through customs and deliver them to your market.",
                  "INTRAD relie producteurs et acheteurs au-delà des frontières. Nous sourçons vos produits, les transportons par mer, air ou route, les dédouanons et les livrons sur votre marché.",
                ),
              )}
            </p>

            {points.length > 0 && (
              <ul className="border-t border-[#0c0d10]">
                {points.map((point, index) => (
                  <li
                    key={`${point.title}-${index}`}
                    className="flex items-center gap-5 border-b border-[#0c0d10]/15 py-4 text-[15px] font-medium text-[#0c0d10]"
                  >
                    <span className="font-mono text-[11px] text-[#1a8fe3]">{String(index + 1).padStart(2, "0")}</span>
                    {point.title}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {image && (
            <div className="mt-14 border border-[#0c0d10] bg-white p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={t("INTRAD trade network", "Réseau commercial INTRAD")}
                loading="lazy"
                className="aspect-[21/9] w-full object-cover"
              />
            </div>
          )}

          <Link
            href={section.text("buttonUrl", "/about")}
            className="group mt-10 inline-flex items-center gap-3 bg-[#0c0d10] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#1a8fe3]"
          >
            {section.text("buttonText", t("Read the company profile", "Lire le profil"))}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
