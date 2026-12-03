"use client";

import { useLang } from "@/components/Homepages/LanguageProvider";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight, PackageSearch } from "lucide-react";
import Link from "next/link";

// Dashboard → Website → About & Contact → Call to action band
export default function CtaBand() {
  const { t } = useLang();
  const section = useSection("cta.quote");

  if (section.hidden) return null;

  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-[#2384c6] to-[#20a9e8] p-8 text-center shadow-[0_20px_50px_rgba(35,132,198,0.25)] sm:p-10 lg:flex-row lg:text-left">
        <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border-[32px] border-white/10" />

        <div className="relative">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {section.text(
              "title",
              t("Ready to get started?", "Prêt à commencer ?"),
            )}
          </h2>
          <p className="mt-2 text-sm leading-6 text-sky-50 sm:text-base">
            {section.text(
              "subtitle",
              t(
                "Tell us about your shipment and ask for a quote.",
                "Parlez-nous de votre expédition et demandez une cotation.",
              ),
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
    </section>
  );
}
