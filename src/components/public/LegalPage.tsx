"use client";

import { useLang } from "@/components/Homepages/LanguageProvider";
import { RichText } from "@/components/Homepages/parts";
import { useSection, useWebsite } from "@/components/website/WebsiteProvider";

// Dashboard → Website → Legal → Privacy policy / Terms of service
export default function LegalPage({
  sectionKey,
}: {
  sectionKey: "legal.privacy" | "legal.terms";
}) {
  const { t } = useLang();
  const { settings } = useWebsite();
  const section = useSection(sectionKey);

  const fallbackTitle =
    sectionKey === "legal.privacy"
      ? t("Privacy policy", "Politique de confidentialité")
      : t("Terms of service", "Conditions d'utilisation");

  return (
    <section className="bg-[#f3f8fc] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <article className="mx-auto max-w-3xl rounded-3xl border border-white bg-white p-7 shadow-[0_10px_40px_rgba(30,71,116,0.08)] sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[3px] text-[#2384c6]">
          {settings.companyName || "Intrad Cameroun"}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#123c68] sm:text-4xl">
          {section.text("title", fallbackTitle)}
        </h1>
        <div className="my-8 h-px bg-slate-100" />
        <RichText
          text={section.text(
            "body",
            t(
              "This page will be completed soon.",
              "Cette page sera bientôt complétée.",
            ),
          )}
        />
        {settings.email && (
          <p className="mt-10 rounded-2xl bg-[#f3f8fc] p-5 text-sm text-slate-600">
            {t("Questions? Write to", "Une question ? Écrivez à")}{" "}
            <a
              href={`mailto:${settings.email}`}
              className="font-bold text-[#2384c6] hover:underline"
            >
              {settings.email}
            </a>
          </p>
        )}
      </article>
    </section>
  );
}
