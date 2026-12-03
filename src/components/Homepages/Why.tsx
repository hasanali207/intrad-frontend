"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ShieldCheck } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// Dashboard → Website → Home → Our strengths
export default function Why() {
  const { t } = useLang();
  const section = useSection("home.strengths");

  const points = section
    .items([
      {
        icon: "Layers",
        title: t("One partner, whole chain", "Un partenaire, toute la chaîne"),
        text: t(
          "Purchase, transport, customs and storage handled by the same team.",
          "Achat, transport, douane et stockage gérés par la même équipe.",
        ),
      },
      {
        icon: "Handshake",
        title: t("India–Cameroon know-how", "Savoir-faire Inde–Cameroun"),
        text: t(
          "A South-South, win-win partnership built on both markets.",
          "Un partenariat Sud-Sud, gagnant-gagnant, ancré dans les deux marchés.",
        ),
      },
      {
        icon: "ShieldCheck",
        title: t("Customs without stress", "La douane sans stress"),
        text: t(
          "We take care of the formalities for your imports and exports.",
          "Nous prenons en charge les formalités de vos importations et exportations.",
        ),
      },
      {
        icon: "Workflow",
        title: t("Followed together", "Un suivi conjoint"),
        text: t(
          "We follow your operations with you, step by step, until delivery.",
          "Nous suivons vos opérations avec vous, étape par étape, jusqu'à la livraison.",
        ),
      },
    ])
    .filter((item) => item.title);

  if (section.hidden || !points.length) return null;

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white to-[#eaf4fb] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-sky-100/70 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(35,132,198,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(35,132,198,0.05)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <Eyebrow>
            {section.text("subtitle", t("Our strengths", "Nos atouts"))}
          </Eyebrow>

          <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#123c68] sm:text-5xl">
            <Highlight
              text={section.text(
                "title",
                t(
                  "Logistics that works *for your business*",
                  "Une logistique qui travaille *pour vos affaires*",
                ),
              )}
            />
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-500">
            {section.text(
              "body",
              t(
                "COTEX helps you optimize your supply chain so that every shipment supports your business.",
                "COTEX vous permet d'optimiser votre chaîne logistique afin que chaque expédition serve vos affaires.",
              ),
            )}
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-sky-100 bg-white py-2 pl-2 pr-5 text-sm font-semibold text-[#123c68] shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2384c6] to-[#20a9e8] text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            {t("A partner you can count on", "Un partenaire sur qui compter")}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {points.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className={`group relative overflow-hidden rounded-3xl border border-white bg-white p-7 shadow-[0_10px_40px_rgba(30,71,116,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(35,132,198,0.18)] ${
                index % 2 === 1 ? "sm:translate-y-8" : ""
              }`}
            >
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[#2384c6] transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-[#2384c6] group-hover:to-[#20a9e8] group-hover:text-white">
                  <WebsiteIcon
                    name={item.icon}
                    className="h-6 w-6"
                    strokeWidth={1.8}
                  />
                </div>

                <span className="text-4xl font-extrabold tracking-tight text-slate-100 transition-colors duration-500 group-hover:text-sky-100">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#123c68]">{item.title}</h3>
              {item.text && (
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.text}
                </p>
              )}

              <div className="mt-6 h-1 w-10 rounded-full bg-[#e3262e]/70 transition-all duration-500 group-hover:w-20 group-hover:bg-[#e3262e]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
