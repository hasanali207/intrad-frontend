"use client";

import { useLang } from "@/components/Homepages/LanguageProvider";
import { Eyebrow, PageHero, RichText } from "@/components/Homepages/parts";
import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";

// Dashboard → Website → About → About page
export default function AboutPage() {
  const { t } = useLang();
  const section = useSection("about.main");

  const values = section
    .items([
      {
        icon: "ShieldCheck",
        title: t("Reliability", "Fiabilité"),
        text: t(
          "Commitments kept, on every shipment.",
          "Des engagements tenus, à chaque expédition.",
        ),
      },
      {
        icon: "Handshake",
        title: t("Partnership", "Partenariat"),
        text: t(
          "A win-win South-South cooperation.",
          "Une coopération Sud-Sud gagnant-gagnant.",
        ),
      },
      {
        icon: "Eye",
        title: t("Transparency", "Transparence"),
        text: t(
          "Clear follow-up of your operations, step by step.",
          "Un suivi clair de vos opérations, étape par étape.",
        ),
      },
    ])
    .filter((item) => item.title);

  const image = section.text("imageUrl", "/images/Intrad-port.png");

  return (
    <>
      <PageHero
        eyebrow={section.text(
          "subtitle",
          t("About Intrad", "À propos de Intrad"),
        )}
        title={section.text("title", "Integrated Logistics Business")}
        image={image}
      />

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Eyebrow>{t("Who we are", "Qui sommes-nous")}</Eyebrow>
            <RichText
              text={section.text(
                "body",
                t(
                  "Intrad Cameroun supports importers, distributors and companies in their trade between Africa and India. Purchasing, transport, transit, customs and warehousing: we manage the whole supply chain with one goal, making your logistics a strategic and commercial asset.",
                  "Intrad Cameroun accompagne les importateurs, distributeurs et entreprises dans leurs échanges entre l'Afrique et l'Inde. Achat, transport, transit, douane et entreposage : nous gérons toute la chaîne logistique avec un seul objectif, faire de votre logistique un atout stratégique et commercial.",
                ),
              )}
              className="[&_p]:text-lg [&_p]:leading-9"
            />
          </div>

          {image && (
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2384c6] to-[#20a9e8] shadow-[0_25px_70px_rgba(16,65,110,0.18)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e4774]/40 to-transparent" />
            </div>
          )}
        </div>

        {values.length > 0 && (
          <div className="mx-auto mt-20 grid max-w-[1400px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <div
                key={`${value.title}-${index}`}
                className="group rounded-3xl border border-slate-100 bg-[#f3f8fc] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-sky-200 hover:bg-white hover:shadow-[0_20px_50px_rgba(35,132,198,0.15)]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#2384c6] shadow-sm transition-colors group-hover:bg-[#2384c6] group-hover:text-white">
                  <WebsiteIcon name={value.icon} size={26} strokeWidth={1.8} />
                </div>
                <h3 className="text-xl font-bold text-[#123c68]">
                  {value.title}
                </h3>
                {value.text && (
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    {value.text}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
