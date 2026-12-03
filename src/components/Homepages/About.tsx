"use client";

import { useSection, useWebsite } from "@/components/website/WebsiteProvider";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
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
      {
        title: t(
          "Air cargo, sea groupage and road transport",
          "Air cargo, groupage maritime et transport routier",
        ),
      },
      {
        title: t(
          "Transit and customs formalities",
          "Transit et formalités douanières",
        ),
      },
      {
        title: t(
          "Warehousing and stock management",
          "Entreposage et gestion des stocks",
        ),
      },
      {
        title: t(
          "Purchasing center for your sourcing in India",
          "Centrale d'achat pour vos approvisionnements en Inde",
        ),
      },
    ])
    .filter((point) => point.title);

  const image = section.text("imageUrl", "/images/sea-cargo.jpg");

  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-sky-50 blur-[100px]" />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <div className="group relative mx-auto w-full max-w-2xl lg:mx-0">
          <div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-[32px] border-l-[3px] border-t-[3px] border-[#20a9e8]/60 sm:-left-6 sm:-top-6" />
          <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-br-[32px] border-b-[3px] border-r-[3px] border-[#e3262e]/50 sm:-bottom-6 sm:-right-6" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2384c6] to-[#20a9e8] shadow-[0_25px_70px_rgba(16,65,110,0.18)]">
            {image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt={t(
                  "Containers at a sea port",
                  "Conteneurs dans un port maritime",
                )}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#1e4774]/55 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/40 bg-white/90 p-4 shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-auto sm:pr-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2384c6] to-[#20a9e8] text-white">
                <ShieldCheck className="h-6 w-6" />
              </div>

              <div>
                <p className="font-bold text-[#123c68]">
                  {t("Your logistics partner", "Votre partenaire logistique")}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:text-sm">
                  {t(
                    "From pickup to final delivery",
                    "De la prise en charge à la livraison",
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -right-3 top-8 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:-right-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#e3262e]">
              <Globe2 size={22} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#123c68]">
                {t("Africa – India", "Afrique – Inde")}
              </p>
              <p className="text-xs text-slate-500">
                {t("South-South", "Sud-Sud")}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-2xl">
          <Eyebrow>
            {section.text("subtitle", t("About COTEX", "À propos de COTEX"))}
          </Eyebrow>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#123c68] sm:text-5xl">
            <Highlight
              text={section.text(
                "title",
                t(
                  "Making logistics a *strategic and commercial asset*",
                  "Faire de la logistique un *atout stratégique et commercial*",
                ),
              )}
            />
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-500">
            {section.text(
              "body",
              t(
                "COTEX Cameroun is an integrated logistics business based in Douala. We connect Cameroon and India and take care of the whole chain, so you can focus on your trade.",
                "COTEX Cameroun est une entreprise de logistique intégrée basée à Douala. Nous relions le Cameroun et l'Inde et prenons en charge toute la chaîne, pour que vous puissiez vous concentrer sur votre commerce.",
              ),
            )}
          </p>

          {points.length > 0 && (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {points.map((point, index) => (
                <li
                  key={`${point.title}-${index}`}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-[#f3f8fc] p-4 text-sm font-semibold leading-6 text-[#123c68]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#20a9e8]" />
                  {point.title}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href={section.text("buttonUrl", "/about")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2384c6] to-[#20a9e8] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-sky-500/30 transition duration-300 hover:-translate-y-1"
            >
              {section.text(
                "buttonText",
                t("Discover COTEX", "Découvrir COTEX"),
              )}
              <ArrowRight size={16} />
            </Link>

            {settings.address && (
              <p className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <MapPin size={17} className="shrink-0 text-[#e3262e]" />
                {settings.address}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
