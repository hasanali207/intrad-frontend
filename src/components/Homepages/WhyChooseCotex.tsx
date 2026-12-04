"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// Dashboard → Website → Home → Why choose INTRAD (vision & mission)
// (file name kept so the existing page imports keep working)
export default function WhyChooseIntrad() {
  const { t } = useLang();
  const section = useSection("home.vision");

  const blocks = section
    .items([
      {
        icon: "Target",
        title: t("North star", "Notre étoile polaire"),
        text: t(
          "To be the trusted bridge between producers and markets, making international trade simple for every business.",
          "Être le pont de confiance entre producteurs et marchés, et rendre le commerce international simple pour chaque entreprise.",
        ),
      },
      {
        icon: "TrendingUp",
        title: t("Daily mission", "Mission au quotidien"),
        text: t(
          "To source, move and distribute your goods with speed, transparency and fair costs.",
          "Sourcer, transporter et distribuer vos marchandises avec rapidité, transparence et des coûts justes.",
        ),
      },
    ])
    .filter((item) => item.title);

  if (section.hidden) return null;

  const image = section.text("imageUrl", "/intrad-flow.svg");

  return (
    <section className="border-b border-[#0c0d10] bg-[#f5f4f0]">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Eyebrow index="05">
              {section.text("subtitle", t("Direction", "Cap"))}
            </Eyebrow>
            <h2 className="text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-[#0c0d10] sm:text-7xl">
              <Highlight
                text={section.text(
                  "title",
                  t("Where INTRAD *is heading*", "Le *cap* d'INTRAD"),
                )}
              />
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-8 text-[#3d4047] lg:justify-self-end">
            {section.text(
              "body",
              t(
                "We combine trade know-how with modern tools, so your goods move faster and you always know where they are.",
                "Nous associons le savoir-faire commercial à des outils modernes : vos marchandises circulent plus vite et vous savez toujours où elles sont.",
              ),
            )}
          </p>
        </div>

        <div className="mt-14 grid border border-[#0c0d10] bg-white lg:grid-cols-[1.2fr_1fr]">
          {image && (
            <div className="border-b border-[#0c0d10] lg:border-b-0 lg:border-r">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={t(
                  "Warehouse, truck and air cargo operations",
                  "Opérations d'entrepôt, de camion et de fret aérien",
                )}
                loading="lazy"
                className="h-full min-h-[300px] w-full object-cover"
              />
            </div>
          )}

          <div className="flex flex-col">
            {blocks.map((block, index) => (
              <div
                key={`${block.title}-${index}`}
                className="flex-1 border-b border-[#0c0d10]/15 p-7 sm:p-9"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a8d91]">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <WebsiteIcon
                    name={block.icon}
                    size={18}
                    strokeWidth={1.5}
                    className="text-[#1a8fe3]"
                  />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#0c0d10]">
                  {block.title}
                </h3>
                {block.text && (
                  <p className="mt-3 text-[15px] leading-7 text-[#5a5e66]">
                    {block.text}
                  </p>
                )}
              </div>
            ))}

            <Link
              href={section.text("buttonUrl", "/about")}
              className="group flex items-center justify-between bg-[#0c0d10] px-7 py-5 text-sm font-medium text-white transition hover:bg-[#1a8fe3] sm:px-9"
            >
              {section.text(
                "buttonText",
                t("Company profile", "Profil de l'entreprise"),
              )}
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
