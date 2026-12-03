"use client";

import { useLang } from "@/components/Homepages/LanguageProvider";
import { Eyebrow, PageHero, RichText } from "@/components/Homepages/parts";
import Quote from "@/components/Homepages/Quote";
import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

// One service page: Dashboard → Website → Service pages → <service>
export default function ServiceDetail({ slug }: { slug: string }) {
  const { t } = useLang();
  const section = useSection(`service.${slug}`);
  const services = useSection("home.services");

  const features = section.items([]).filter((item) => item.title);
  const others = services
    .items([])
    .filter(
      (item) => item.url && item.title && item.url !== `/services/${slug}`,
    )
    .slice(0, 4);

  // used only when the website API cannot be reached
  const fallbackTitles: Record<string, string> = {
    "air-freight": "Air Cargo",
    "sea-freight": t("Sea Groupage", "Groupage Maritime"),
    "road-transport": t("Road Transport", "Transport Routier"),
    customs: t("Transit & Customs", "Transit – Douane"),
    logistics: t("Logistics", "Logistique"),
  };

  const title = section.text("title", fallbackTitles[slug] ?? slug);
  const image = section.text("imageUrl", "");

  return (
    <>
      <PageHero
        eyebrow={t("Our Services", "Nos Services")}
        title={title}
        text={section.text("subtitle", "")}
        image={image}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={section.text("buttonUrl", "/contact#quote")}
            className="inline-flex items-center gap-2 rounded-full bg-[#e3262e] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-red-900/20 transition hover:-translate-y-1 hover:bg-[#cc1f27]"
          >
            {section.text(
              "buttonText",
              t("Get a Quote", "Demander une cotation"),
            )}
            <ArrowRight size={16} />
          </Link>
        </div>
      </PageHero>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <Eyebrow>{title}</Eyebrow>
            {section.text("body") && (
              <RichText
                text={section.text("body")}
                className="[&_p]:text-lg [&_p]:leading-9"
              />
            )}

            {features.length > 0 && (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <div
                    key={`${feature.title}-${index}`}
                    className="flex gap-4 rounded-2xl border border-slate-100 bg-[#f3f8fc] p-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#2384c6] shadow-sm">
                      <WebsiteIcon
                        name={feature.icon}
                        fallback="CheckCircle2"
                        size={21}
                      />
                    </span>
                    <div>
                      <h3 className="font-bold text-[#123c68]">
                        {feature.title}
                      </h3>
                      {feature.text && (
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          {feature.text}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {others.length > 0 && (
            <aside className="h-fit rounded-3xl border border-slate-100 bg-[#f3f8fc] p-6 lg:sticky lg:top-28">
              <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
                {t("Other services", "Autres services")}
              </h2>
              <div className="space-y-2">
                {others.map((item) => (
                  <Link
                    key={item.url}
                    href={item.url as string}
                    className="group flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#2384c6] transition group-hover:bg-[#2384c6] group-hover:text-white">
                      <WebsiteIcon name={item.icon} size={20} />
                    </span>
                    <span className="flex-1 text-sm font-bold text-[#123c68]">
                      {item.title}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-300 transition group-hover:text-[#2384c6]"
                    />
                  </Link>
                ))}
              </div>
            </aside>
          )}
        </div>
      </section>

      <Quote />
    </>
  );
}
