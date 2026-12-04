"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { useLang } from "./LanguageProvider";
import { Eyebrow, GridBg, Highlight } from "./parts";

// Dashboard → Website → Home → Our strengths  (shown as a settings panel with switches)
export default function Why() {
  const { t } = useLang();
  const section = useSection("home.strengths");

  const points = section
    .items([
      {
        icon: "Layers",
        title: t("Single point of contact", "Interlocuteur unique"),
        text: t(
          "Purchasing, transport, customs and distribution handled by one team.",
          "Achat, transport, douane et distribution gérés par une seule équipe.",
        ),
      },
      {
        icon: "Globe2",
        title: t("International reach", "Une portée internationale"),
        text: t(
          "Suppliers, carriers and agents in the main trade hubs.",
          "Fournisseurs, transporteurs et agents dans les grands pôles commerciaux.",
        ),
      },
      {
        icon: "ShieldCheck",
        title: t("Compliance first", "La conformité d'abord"),
        text: t(
          "Clean documents and customs formalities, without surprises.",
          "Des documents propres et des formalités douanières sans surprise.",
        ),
      },
      {
        icon: "Eye",
        title: t("Full visibility", "Une visibilité totale"),
        text: t(
          "Follow every order and shipment online, step by step.",
          "Suivez chaque commande et expédition en ligne, étape par étape.",
        ),
      },
    ])
    .filter((item) => item.title);

  if (section.hidden || !points.length) return null;

  return (
    <section className="relative isolate overflow-hidden border-b border-[#0c0d10] bg-[#0c0d10] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <GridBg dark />

      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow index="03" light>
            {section.text("subtitle", t("Guarantees", "Garanties"))}
          </Eyebrow>
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl">
            <Highlight
              text={section.text("title", t("What we *never compromise* on", "Ce sur quoi nous ne *transigeons jamais*"))}
              className="text-[#5fb4f0]"
            />
          </h2>
          <p className="mt-8 max-w-md text-lg leading-8 text-[#a9acb2]">
            {section.text(
              "body",
              t(
                "INTRAD gives your supply chain the structure of good software: clear steps, clean data and no lost shipments.",
                "INTRAD donne à votre chaîne d'approvisionnement la structure d'un bon logiciel : des étapes claires, des données propres et aucune expédition perdue.",
              ),
            )}
          </p>
        </div>

        <div className="border border-white/15">
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
            <span>settings / {t("guarantees", "garanties")}</span>
            <span className="text-[#5fb4f0]">
              {points.length}/{points.length} {t("enabled", "actives")}
            </span>
          </div>

          {points.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="group flex items-start gap-5 border-b border-white/10 px-5 py-6 transition-colors last:border-b-0 hover:bg-white/[0.04] sm:px-6"
            >
              <WebsiteIcon name={item.icon} className="mt-1 h-5 w-5 shrink-0 text-white/60" strokeWidth={1.5} />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                {item.text && <p className="mt-1.5 text-sm leading-7 text-[#a9acb2]">{item.text}</p>}
              </div>
              <span
                role="img"
                aria-label={t("Enabled", "Activé")}
                className="mt-1 flex h-6 w-11 shrink-0 items-center justify-end bg-[#1a8fe3] p-1"
              >
                <span className="h-4 w-4 bg-white" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
