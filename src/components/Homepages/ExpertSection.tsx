"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// Dashboard → Website → Home → Our expertise  (horizontal tabs + detail view)
export default function ExpertiseSection() {
  const { t } = useLang();
  const section = useSection("home.expertise");
  const [active, setActive] = useState(0);

  const features = section
    .items([
      {
        icon: "Settings",
        title: t("Route engineering", "Ingénierie des routes"),
        value: t("Routes and costs designed for your margin", "Des routes et des coûts pensés pour votre marge"),
        text: t(
          "We compare suppliers, modes and routes to find the best balance between time and cost.",
          "Nous comparons fournisseurs, modes et itinéraires pour trouver le meilleur équilibre entre délai et coût.",
        ),
      },
      {
        icon: "Clock",
        title: t("Tracking", "Le Suivi"),
        value: t("A status for every event", "Un statut pour chaque événement"),
        text: t(
          "Every order and shipment has a status you can follow online, from purchase to delivery.",
          "Chaque commande et expédition a un statut que vous suivez en ligne, de l'achat à la livraison.",
        ),
      },
      {
        icon: "Gauge",
        title: t("Flexibility", "La Flexibilité"),
        value: t("Solutions tailored to your volumes", "Des solutions adaptées à vos volumes"),
        text: t(
          "From a single pallet to full containers, we adapt to the size and pace of your business.",
          "D'une seule palette à des conteneurs complets, nous nous adaptons à la taille et au rythme de votre activité.",
        ),
      },
    ])
    .filter((item) => item.title);

  if (section.hidden) return null;

  const current = features[Math.min(active, Math.max(features.length - 1, 0))];
  const image = section.text("imageUrl", "/intrad-lanes.svg");

  return (
    <section className="border-b border-[#0c0d10] bg-[#f5f4f0] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Eyebrow index="04">{section.text("subtitle", t("Capabilities", "Capacités"))}</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-[#0c0d10] sm:text-6xl">
              <Highlight text={section.text("title", t("How we *think* about trade", "Notre *façon* de penser le commerce"))} />
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-8 text-[#3d4047] lg:justify-self-end">
            {section.text(
              "body",
              t(
                "INTRAD supports your international operations with efficient, flexible trade and logistics solutions.",
                "INTRAD accompagne vos opérations internationales avec des solutions commerciales et logistiques efficaces et flexibles.",
              ),
            )}
          </p>
        </div>

        <div className="mt-14 border border-[#0c0d10] bg-white">
          {/* Tab bar */}
          <div className="flex overflow-x-auto border-b border-[#0c0d10]" role="tablist">
            {features.map((feature, index) => {
              const isActive = index === active;
              return (
                <button
                  key={`${feature.title}-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-pressed={isActive}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`relative flex min-w-[180px] flex-1 items-center gap-3 border-r border-[#0c0d10] px-5 py-4 text-left text-sm font-medium transition last:border-r-0 ${
                    isActive ? "bg-[#0c0d10] text-white" : "text-[#0c0d10] hover:bg-[#f5f4f0]"
                  }`}
                >
                  <WebsiteIcon name={feature.icon} size={17} strokeWidth={1.6} className={isActive ? "text-[#5fb4f0]" : "text-[#8a8d91]"} />
                  <span className="font-mono text-[10px] opacity-50">0{index + 1}</span>
                  {feature.title}
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            <div key={active} className="flex animate-[expIn_0.4s_ease-out] flex-col justify-between gap-10 p-7 sm:p-10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1a8fe3]">
                  INTRAD / {current?.title}
                </p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#0c0d10] sm:text-4xl">
                  {current?.value || current?.title}
                </h3>
                {current?.text && <p className="mt-5 max-w-md text-base leading-8 text-[#5a5e66]">{current.text}</p>}
              </div>

              <Link
                href={section.text("buttonUrl", "/about")}
                className="group inline-flex w-fit items-center gap-3 border-b border-[#0c0d10] pb-1 text-sm font-medium text-[#0c0d10] transition hover:border-[#1a8fe3] hover:text-[#1a8fe3]"
              >
                {section.text("buttonText", t("Read the company profile", "Lire le profil"))}
                <MoveRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="border-t border-[#0c0d10] lg:border-l lg:border-t-0">
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={image}
                  alt={t("INTRAD international freight", "Fret international INTRAD")}
                  loading="lazy"
                  className="h-[320px] w-full object-cover sm:h-[420px]"
                />
              ) : (
                <div className="h-[320px] bg-[#f5f4f0] sm:h-[420px]" />
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes expIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </section>
  );
}
