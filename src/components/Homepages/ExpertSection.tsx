"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowUpRight, MoveRight, ShieldCheck, Ship } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// Dashboard → Website → Home → Our expertise
export default function ExpertiseSection() {
  const { t } = useLang();
  const section = useSection("home.expertise");
  const [active, setActive] = useState(0);

  const features = section
    .items([
      {
        icon: "Settings",
        title: t("Optimization", "L'optimisation"),
        value: t(
          "Logistics designed for your performance",
          "Une logistique pensée pour votre performance",
        ),
        text: t(
          "Based on your available resources, we do everything necessary to successfully manage your international transactions.",
          "En fonction de vos ressources disponibles, nous faisons ce qu'il faut pour mener à bien vos transactions avec l'international.",
        ),
      },
      {
        icon: "Clock",
        title: t("Tracking", "Le Suivi"),
        value: t("Visibility at every stage", "Une visibilité à chaque étape"),
        text: t(
          "Track your logistics operations with a transparent approach. We support you from pickup through to delivery.",
          "Suivez vos opérations logistiques avec une approche transparente. Nous vous accompagnons de la prise en charge jusqu'à la livraison.",
        ),
      },
      {
        icon: "Gauge",
        title: t("Flexibility", "La Flexibilité"),
        value: t(
          "Solutions tailored to your needs",
          "Des solutions adaptées à vos besoins",
        ),
        text: t(
          "Every business is different. We adapt our transport and sourcing solutions to your specific requirements.",
          "Chaque entreprise est différente. Nous adaptons nos solutions de transport et d'approvisionnement à vos contraintes.",
        ),
      },
    ])
    .filter((item) => item.title);

  if (section.hidden) return null;

  const current = features[Math.min(active, Math.max(features.length - 1, 0))];
  const image = section.text("imageUrl", "/images/cotex-ship.png");

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-50/70 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div>
          <Eyebrow>
            {section.text("subtitle", t("Our Expertise", "Notre Expertise"))}
          </Eyebrow>

          <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#123c68] sm:text-5xl lg:text-[56px]">
            <Highlight
              text={section.text(
                "title",
                t("Explore our *Expertise*", "Explorez notre *Savoir-Faire*"),
              )}
            />
          </h2>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-500">
            {section.text(
              "body",
              t(
                "COTEX supports your international operations with efficient, flexible logistics solutions tailored to your needs.",
                "COTEX vous accompagne dans vos opérations internationales grâce à des solutions logistiques performantes, flexibles et adaptées à vos besoins.",
              ),
            )}
          </p>

          <div className="mt-10 space-y-3">
            {features.map((feature, index) => {
              const isActive = index === active;

              return (
                <button
                  key={`${feature.title}-${index}`}
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`group relative flex w-full items-start gap-5 rounded-2xl p-4 text-left transition-all duration-300 ${
                    isActive ? "bg-blue-50/80" : "hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-5 h-10 w-[3px] rounded-full transition-all ${
                      isActive ? "bg-[#20a5e8]" : "bg-transparent"
                    }`}
                  />

                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isActive
                        ? "border-[#20a5e8] bg-white text-[#20a5e8] shadow-sm"
                        : "border-slate-200 bg-white text-slate-400"
                    }`}
                  >
                    <WebsiteIcon
                      name={feature.icon}
                      size={25}
                      strokeWidth={1.7}
                    />
                  </div>

                  <div className="flex-1">
                    <h3
                      className={`text-lg font-bold transition ${isActive ? "text-[#123c68]" : "text-slate-500"}`}
                    >
                      {feature.title}
                    </h3>
                    {feature.text && (
                      <p
                        className={`mt-1 text-sm leading-6 text-slate-500 transition-all duration-300 ${
                          isActive
                            ? "max-h-24 opacity-100"
                            : "max-h-0 overflow-hidden opacity-0"
                        }`}
                      >
                        {feature.text}
                      </p>
                    )}
                  </div>

                  <ArrowUpRight
                    size={20}
                    className={`mt-1 transition-all ${
                      isActive
                        ? "translate-x-0 text-[#20a5e8] opacity-100"
                        : "-translate-x-2 text-slate-300 opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <Link
            href={section.text("buttonUrl", "/about")}
            className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#2384c6] transition-all hover:gap-5"
          >
            {section.text("buttonText", t("Discover COTEX", "Découvrir COTEX"))}
            <MoveRight size={18} />
          </Link>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2384c6] to-[#20a9e8] shadow-[0_25px_70px_rgba(16,65,110,0.15)]">
            {image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt={t(
                  "COTEX international maritime logistics",
                  "Logistique maritime internationale COTEX",
                )}
                loading="lazy"
                className="h-[380px] w-full object-cover sm:h-[480px] lg:h-[560px]"
              />
            )}
            {!image && <div className="h-[380px] sm:h-[480px] lg:h-[560px]" />}

            <div className="absolute inset-0 bg-gradient-to-t from-[#1e4774]/60 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex items-end justify-between gap-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[2px] text-blue-200">
                    {t("COTEX Cameroon", "COTEX Cameroun")}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                    {current?.value || current?.title}
                  </h3>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md">
                  <ShieldCheck size={24} />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -left-4 top-8 flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:-left-8 sm:p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2384c6]">
              <Ship size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#123c68]">
                {t("Global Solutions", "Solutions Globales")}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {t("Transport & Logistics", "Transport & Logistique")}
              </p>
            </div>
          </div>

          <div className="absolute -right-5 -top-5 -z-10 h-28 w-28 rounded-full border-[18px] border-blue-50" />
        </div>
      </div>
    </section>
  );
}
