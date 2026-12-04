"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// Dashboard → Website → Home → How it works  (shown as a Gantt chart)
export default function Process() {
  const { t } = useLang();
  const section = useSection("home.process");

  const steps = section
    .items([
      {
        icon: "ClipboardList",
        title: t("Brief", "Brief"),
        text: t("Products, origin, destination and date.", "Produits, origine, destination et date."),
      },
      {
        icon: "FileText",
        title: t("Pricing", "Tarification"),
        text: t("The right route and a clear price.", "Le bon itinéraire et un prix clair."),
      },
      {
        icon: "Ship",
        title: t("Execution", "Exécution"),
        text: t("Transport and customs handled for you.", "Transport et douane pris en charge pour vous."),
      },
      {
        icon: "PackageCheck",
        title: t("Handover", "Remise"),
        text: t("Live status until handover.", "Statut en direct jusqu'à la remise."),
      },
    ])
    .filter((item) => item.title);

  if (section.hidden || !steps.length) return null;

  const n = steps.length;

  return (
    <section className="border-b border-[#0c0d10] bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Eyebrow index="06">{section.text("subtitle", t("Workflow", "Flux de travail"))}</Eyebrow>
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-[#0c0d10] sm:text-6xl">
              <Highlight
                text={section.text("title", t("From request to *delivered*, in four stages", "De la demande à la *livraison*, en quatre étapes"))}
              />
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-[#3d4047] lg:justify-self-end">
            {section.text(
              "body",
              t("Each stage has an owner, a status and a timestamp.", "Chaque étape a un responsable, un statut et un horodatage."),
            )}
          </p>
        </div>

        {/* Gantt */}
        <div className="border border-[#0c0d10]">
          <div className="grid grid-cols-1 border-b border-[#0c0d10] font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a8d91] md:grid-cols-[minmax(260px,0.9fr)_1.6fr]">
            <span className="px-5 py-3">{t("Stage", "Étape")}</span>
            <span className="hidden border-l border-[#0c0d10] md:grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
              {steps.map((_, index) => (
                <span key={index} className="border-l border-[#0c0d10]/15 px-3 py-3 first:border-l-0">
                  T+{index}
                </span>
              ))}
            </span>
          </div>

          {steps.map((step, index) => (
            <div
              key={`${step.title}-${index}`}
              className="group grid grid-cols-1 border-b border-[#0c0d10]/15 last:border-b-0 md:grid-cols-[minmax(260px,0.9fr)_1.6fr]"
            >
              <div className="flex items-start gap-4 px-5 py-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#0c0d10] text-[#0c0d10] transition-colors group-hover:bg-[#0c0d10] group-hover:text-white">
                  <WebsiteIcon name={step.icon} className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#0c0d10]">{step.title}</h3>
                  {step.text && <p className="mt-1 text-sm leading-6 text-[#5a5e66]">{step.text}</p>}
                </div>
              </div>

              <div className="relative px-5 pb-5 md:border-l md:border-[#0c0d10] md:p-0">
                <div className="pointer-events-none absolute inset-0 hidden md:grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
                  {steps.map((_, col) => (
                    <span key={col} className="border-l border-dashed border-[#0c0d10]/10 first:border-l-0" />
                  ))}
                </div>
                <div className="relative flex h-full items-center md:px-3">
                  <div className="relative h-7 w-full">
                    <span
                      className="absolute top-0 flex h-7 items-center bg-[#0c0d10] px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors group-hover:bg-[#1a8fe3]"
                      style={{ left: `${(index / n) * 100}%`, width: `${100 / n}%` }}
                    >
                      <span className="truncate">0{index + 1}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid border border-[#0c0d10] md:grid-cols-[1fr_auto_auto]">
          <div className="px-6 py-6">
            <h3 className="text-2xl font-semibold tracking-tight text-[#0c0d10]">
              {t("Open your first trade request", "Ouvrez votre première demande")}
            </h3>
            <p className="mt-1 text-sm text-[#5a5e66]">
              {t("Describe your goods; we answer with a route and a price.", "Décrivez vos marchandises ; nous répondons avec un itinéraire et un prix.")}
            </p>
          </div>
          <Link
            href={section.text("buttonUrl", "/contact#quote")}
            className="group flex items-center justify-between gap-6 border-t border-[#0c0d10] bg-[#0c0d10] px-7 py-6 text-sm font-medium text-white transition hover:bg-[#1a8fe3] md:border-l md:border-t-0"
          >
            {section.text("buttonText", t("Start a request", "Lancer une demande"))}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/tracking"
            className="flex items-center justify-between gap-6 border-t border-[#0c0d10] px-7 py-6 text-sm font-medium text-[#0c0d10] transition hover:bg-[#f5f4f0] md:border-l md:border-t-0"
          >
            {t("Open tracking", "Ouvrir le suivi")}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
