"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight, PackageSearch } from "lucide-react";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// Dashboard → Website → Home → How it works
export default function Process() {
  const { t } = useLang();
  const section = useSection("home.process");

  const steps = section
    .items([
      {
        icon: "ClipboardList",
        title: t("Tell us what you need", "Décrivez votre besoin"),
        text: t(
          "Goods, origin, destination and the date you need them.",
          "Marchandises, origine, destination et date souhaitée.",
        ),
      },
      {
        icon: "FileText",
        title: t("Get your quote", "Recevez votre cotation"),
        text: t(
          "We propose the right mode and a clear price.",
          "Nous proposons le mode adapté et un prix clair.",
        ),
      },
      {
        icon: "Ship",
        title: t("We ship and clear", "Nous expédions et dédouanons"),
        text: t(
          "Transport, transit and customs are handled for you.",
          "Transport, transit et douane sont pris en charge pour vous.",
        ),
      },
      {
        icon: "PackageCheck",
        title: t("Delivered", "Livré"),
        text: t(
          "Follow your shipment online until it reaches you.",
          "Suivez votre expédition en ligne jusqu'à son arrivée.",
        ),
      },
    ])
    .filter((item) => item.title);

  if (section.hidden || !steps.length) return null;

  const columns =
    steps.length >= 5
      ? "lg:grid-cols-5"
      : steps.length === 4
        ? "lg:grid-cols-4"
        : steps.length === 3
          ? "lg:grid-cols-3"
          : "lg:grid-cols-2";
  const lineInset = `${50 / steps.length}%`;

  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-96 w-96 rounded-full bg-sky-50 blur-[100px]" />

      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          <Eyebrow center>
            {section.text("subtitle", t("How it works", "Comment ça marche"))}
          </Eyebrow>

          <h2 className="text-4xl font-bold tracking-tight text-[#123c68] sm:text-5xl">
            <Highlight
              text={section.text(
                "title",
                t(
                  "Shipping with COTEX is *simple*",
                  "Expédier avec COTEX, c'est *simple*",
                ),
              )}
            />
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-500">
            {section.text(
              "body",
              t(
                "From your first request to delivery, four clear steps.",
                "De votre première demande à la livraison, quatre étapes claires.",
              ),
            )}
          </p>
        </div>

        <ol
          className={`relative grid grid-cols-1 gap-6 sm:grid-cols-2 ${columns}`}
        >
          <div
            className="pointer-events-none absolute top-10 hidden border-t-2 border-dashed border-sky-200 lg:block"
            style={{ left: lineInset, right: lineInset }}
          />

          {steps.map((step, index) => (
            <li
              key={`${step.title}-${index}`}
              className="group relative flex flex-col items-center text-center"
            >
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-sky-50 to-sky-100 text-[#2384c6] shadow-[0_10px_30px_rgba(35,132,198,0.2)] transition-all duration-500 group-hover:scale-110 group-hover:from-[#2384c6] group-hover:to-[#20a9e8] group-hover:text-white">
                  <WebsiteIcon
                    name={step.icon}
                    className="h-8 w-8"
                    strokeWidth={1.7}
                  />
                </div>

                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#e3262e] text-xs font-bold text-white ring-4 ring-white">
                  {index + 1}
                </span>
              </div>

              <div className="mt-6 w-full flex-1 rounded-3xl border border-slate-100 bg-[#f3f8fc] p-6 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-sky-200 group-hover:bg-white group-hover:shadow-[0_20px_50px_rgba(35,132,198,0.15)]">
                <h3 className="text-lg font-bold leading-7 text-[#123c68]">
                  {step.title}
                </h3>
                {step.text && (
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    {step.text}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="relative mt-14 flex flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-[#2384c6] to-[#20a9e8] p-7 text-center shadow-[0_20px_50px_rgba(35,132,198,0.25)] sm:p-9 lg:flex-row lg:text-left">
          <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border-[32px] border-white/10" />

          <div className="relative">
            <h3 className="text-2xl font-bold text-white">
              {t("Ready to get started?", "Prêt à commencer ?")}
            </h3>
            <p className="mt-1 text-sm leading-6 text-sky-50">
              {t(
                "Tell us about your shipment and ask for a quote.",
                "Parlez-nous de votre expédition et demandez une cotation.",
              )}
            </p>
          </div>

          <div className="relative flex flex-wrap justify-center gap-3">
            <Link
              href={section.text("buttonUrl", "/contact#quote")}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#1e4774] shadow-lg transition duration-300 hover:-translate-y-1"
            >
              {section.text(
                "buttonText",
                t("Get a Quote", "Obtenez une Cotation"),
              )}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/tracking"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-7 py-4 text-sm font-bold text-white transition duration-300 hover:bg-white/20"
            >
              <PackageSearch className="h-4 w-4" />
              {t("Track a Shipment", "Suivre une expédition")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
