"use client";

import { useLang } from "@/components/Homepages/LanguageProvider";
import {
  Eyebrow,
  Highlight,
  PageHero,
  RichText,
} from "@/components/Homepages/parts";
import Process from "@/components/Homepages/Process";
import Quote from "@/components/Homepages/Quote";
import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight, BadgeCheck, Search, Ship, Wallet } from "lucide-react";
import Link from "next/link";

// Dashboard → Website → Purchasing center
export default function PurchasePage() {
  const { t } = useLang();
  const section = useSection("purchase.main");

  const categories = section
    .items([
      {
        icon: "Bath",
        title: t("Sanitary ware", "Sanitaires"),
        text: t(
          "Basins, toilets, taps and accessories.",
          "Lavabos, WC, robinetterie et accessoires.",
        ),
      },
      {
        icon: "LayoutGrid",
        title: t("Tiles", "Carreaux"),
        text: t(
          "Floor and wall tiles, stoneware and ceramic.",
          "Carrelage sol et mur, grès et céramique.",
        ),
      },
      {
        icon: "Shirt",
        title: "Textile",
        text: t(
          "Fabrics and textile products.",
          "Tissus et produits textiles.",
        ),
      },
      {
        icon: "Factory",
        title: t("Equipment", "Équipements"),
        text: t(
          "Machines and professional equipment.",
          "Machines et équipements professionnels.",
        ),
      },
    ])
    .filter((item) => item.title);

  const steps = [
    {
      icon: Search,
      title: t("Sourcing", "Recherche"),
      text: t(
        "We find reliable suppliers in India.",
        "Nous trouvons des fournisseurs fiables en Inde.",
      ),
    },
    {
      icon: Wallet,
      title: t("Negotiation", "Négociation"),
      text: t(
        "Best price and clear conditions.",
        "Meilleur prix et conditions claires.",
      ),
    },
    {
      icon: BadgeCheck,
      title: t("Quality control", "Contrôle qualité"),
      text: t(
        "Goods checked before loading.",
        "Marchandise vérifiée avant chargement.",
      ),
    },
    {
      icon: Ship,
      title: t("Shipping", "Expédition"),
      text: t(
        "Transport and customs to Cameroon.",
        "Transport et douane jusqu'au Cameroun.",
      ),
    },
  ];

  if (section.hidden) {
    return (
      <PageHero
        title={t("Purchasing Center", "Centrale d'Achat")}
        text={t("Coming soon.", "Bientôt disponible.")}
      />
    );
  }

  return (
    <>
      <PageHero
        eyebrow={section.text(
          "subtitle",
          t("Purchasing Center", "Centrale d'Achat"),
        )}
        title={section.text(
          "title",
          t(
            "Your purchases in India, *made simple*",
            "Vos achats en Inde, *simplement*",
          ),
        )}
        image={section.text("imageUrl", "")}
      >
        <Link
          href={section.text("buttonUrl", "/contact#quote")}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e3262e] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-red-900/20 transition hover:-translate-y-1 hover:bg-[#cc1f27]"
        >
          {section.text(
            "buttonText",
            t("Ask for a quote", "Demander une cotation"),
          )}
          <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl">
            <Eyebrow>
              {t("How we buy for you", "Comment nous achetons pour vous")}
            </Eyebrow>
            <RichText
              text={section.text(
                "body",
                t(
                  "We find the best suppliers, negotiate prices, check quality and ship your products to Cameroon.",
                  "Nous recherchons les meilleurs fournisseurs, négocions les prix, contrôlons la qualité et expédions vos produits jusqu'au Cameroun.",
                ),
              )}
              className="[&_p]:text-lg [&_p]:leading-9"
            />
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative rounded-3xl border border-slate-100 bg-[#f3f8fc] p-6"
                >
                  <span className="absolute right-5 top-4 text-4xl font-extrabold text-white">
                    {index + 1}
                  </span>
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#2384c6] shadow-sm">
                    <Icon size={22} />
                  </span>
                  <h3 className="relative mt-5 font-bold text-[#123c68]">
                    {step.title}
                  </h3>
                  <p className="relative mt-1 text-sm leading-6 text-slate-500">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="bg-[#f3f8fc] px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-12 max-w-2xl">
              <Eyebrow>{t("What we source", "Ce que nous achetons")}</Eyebrow>
              <h2 className="text-4xl font-bold tracking-tight text-[#123c68] sm:text-5xl">
                <Highlight
                  text={t("Product *categories*", "Catégories de *produits*")}
                />
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category, index) => (
                <div
                  key={`${category.title}-${index}`}
                  className="group overflow-hidden rounded-3xl border border-white bg-white shadow-[0_10px_40px_rgba(30,71,116,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(35,132,198,0.18)]"
                >
                  {category.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={category.imageUrl}
                      alt=""
                      loading="lazy"
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-32 items-center justify-center bg-gradient-to-br from-sky-50 to-sky-100 text-[#2384c6]">
                      <WebsiteIcon
                        name={category.icon}
                        size={44}
                        strokeWidth={1.5}
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#123c68]">
                      {category.title}
                    </h3>
                    {category.text && (
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {category.text}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Process />
      <Quote />
    </>
  );
}
