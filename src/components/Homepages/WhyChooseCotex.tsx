"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// Dashboard → Website → Home → Why choose COTEX (vision & mission)
export default function WhyChooseCotex() {
  const { t } = useLang();
  const section = useSection("home.vision");

  const blocks = section
    .items([
      {
        icon: "Globe2",
        title: t("Our Vision", "Notre Vision"),
        text: t(
          "We work tirelessly to become the undisputed leader in logistics across Africa.",
          "Nous travaillons d'arrache-pied afin de devenir le Leader incontesté de la Logistique en Afrique.",
        ),
      },
      {
        icon: "TrendingUp",
        title: t("Our Mission", "Notre Mission"),
        text: t(
          "We help you achieve fast and sustainable savings while improving your purchasing performance.",
          "Nous vous aidons à réaliser des économies rapides et durables, tout en améliorant votre performance en matière d'achat.",
        ),
      },
    ])
    .filter((item) => item.title);

  if (section.hidden) return null;

  const image = section.text("imageUrl", "/images/cotex-port.png");

  return (
    <section className="relative overflow-hidden bg-[#f3f8fc]">
      <div className="grid lg:grid-cols-2">
        <div className="group relative min-h-[420px] overflow-hidden bg-gradient-to-br from-[#2384c6] to-[#20a9e8] lg:min-h-[680px]">
          {image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={t(
                "International shipping port and logistics operations",
                "Port maritime international et opérations logistiques",
              )}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#1e4774]/55 via-transparent to-transparent" />

          <div className="absolute bottom-8 left-8 flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-white backdrop-blur-lg">
            <ShieldCheck size={20} />
            <span className="text-sm font-medium">
              {t("Your logistics partner", "Votre partenaire logistique")}
            </span>
          </div>
        </div>

        <div className="relative flex items-center bg-[#f3f8fc] px-6 py-16 sm:px-12 lg:px-16 xl:px-24">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-blue-50/70 blur-[100px]" />

          <div className="relative z-10 max-w-xl">
            <Eyebrow>
              {section.text("subtitle", t("Why COTEX", "Pourquoi COTEX"))}
            </Eyebrow>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#123c68] sm:text-5xl">
              <Highlight
                text={section.text(
                  "title",
                  t("Why Choose *COTEX*", "Pourquoi Choisir *COTEX*"),
                )}
              />
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500">
              {section.text(
                "body",
                t(
                  "COTEX helps you optimize your logistics chain to support your business operations.",
                  "COTEX vous permet d'optimiser votre chaîne logistique dans le cadre de vos affaires.",
                ),
              )}
            </p>

            <div className="my-9 h-px w-full bg-sky-100" />

            <div className="grid gap-6 sm:grid-cols-2">
              {blocks.map((block, index) => (
                <div
                  key={`${block.title}-${index}`}
                  className="group rounded-3xl border border-white bg-white p-6 shadow-[0_10px_40px_rgba(30,71,116,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(35,132,198,0.16)]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#20a5e8] transition-all duration-300 group-hover:bg-[#20a5e8] group-hover:text-white">
                    <WebsiteIcon name={block.icon} size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-[#123c68]">
                    {block.title}
                  </h3>
                  {block.text && (
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {block.text}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <Link
              href={section.text("buttonUrl", "/about")}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2384c6] to-[#20a9e8] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-sky-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              {section.text("buttonText", t("Discover more", "En savoir plus"))}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
