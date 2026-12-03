"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  PackageSearch,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "./LanguageProvider";

// ========================================
// HERO SLIDER + 3 CARDS
// Slides:  Dashboard → Website → Home → Hero slider
// Cards:   Dashboard → Website → Home → Cards under the slider
// Without a photo a slide shows the blue brand background.
// ========================================

const SLIDE_TIME = 6000;

export default function HeroSection() {
  const { t } = useLang();
  const hero = useSection("home.hero");
  const highlights = useSection("home.highlights");

  const slides = hero
    .items([
      {
        title: t("India & Cameroon", "L'Inde & Le Cameroun"),
        text: t(
          "For SOUTH-SOUTH cooperation and a WIN-WIN partnership",
          "Pour une coopération SUD-SUD et GAGNANT-GAGNANT",
        ),
        imageUrl: "/images/hero-textile.jpg",
      },
      {
        title: t("Sanitary Ware & Tiles", "Sanitaires & Carreaux"),
        text: t(
          "High quality at exceptional prices",
          "De la haute qualité à des prix exceptionnels",
        ),
      },
      {
        title: t("Sea Freight", "Transport Maritime"),
        text: t(
          "The link between Africa and India",
          "Le trait d'union entre l'Afrique et l'Inde",
        ),
        imageUrl: "/images/sea-cargo.jpg",
      },
      {
        title: t("Road Transport", "Transport Terrestre"),
        text: t(
          "A new road to distribution",
          "Une nouvelle voie vers la distribution",
        ),
      },
      {
        title: t("Warehousing", "Entreposage"),
        text: t(
          "For efficient stock management",
          "Pour une gestion efficace de vos stocks",
        ),
      },
    ])
    .filter((slide) => slide.title);

  const cards = highlights.items([
    {
      icon: "Ship",
      title: t("Sea Groupage", "Groupage Maritime"),
      text: t(
        "Share a container and pay only for the space you use.",
        "Partagez un conteneur et ne payez que l'espace utilisé.",
      ),
      url: "/services/sea-freight",
    },
    {
      icon: "Plane",
      title: t("Air Cargo", "Air Cargo"),
      text: t(
        "The fastest way to move urgent and high-value goods.",
        "La voie la plus rapide pour vos envois urgents ou de valeur.",
      ),
      url: "/services/air-freight",
    },
    {
      icon: "ShoppingCart",
      title: t("Purchasing Center", "Centrale d'Achat"),
      text: t(
        "We source, buy and ship your products from India.",
        "Nous sourçons, achetons et expédions vos produits depuis l'Inde.",
      ),
      url: "/purchase",
    },
  ]);

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = slides.length;
  const active = count ? current % count : 0;

  const go = (index: number) => count && setCurrent((index + count) % count);

  useEffect(() => {
    if (paused || count < 2) return;

    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const timer = setInterval(
      () => setCurrent((prev) => (prev + 1) % count),
      SLIDE_TIME,
    );
    return () => clearInterval(timer);
  }, [paused, count]);

  if (hero.hidden && (highlights.hidden || !cards.length)) return null;

  const slide = slides[active];
  const showCards = !highlights.hidden && cards.length > 0;

  return (
    <section className="relative w-full bg-[#f3f8fc]">
      {!hero.hidden && slide && (
        <div
          className={`relative h-[600px] overflow-hidden bg-gradient-to-br from-[#1e5a96] via-[#2384c6] to-[#20a9e8] sm:h-[640px]`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          {/* Photos (cross-fade) */}
          {slides.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              aria-hidden={index !== active}
              className={`absolute inset-0 bg-cover bg-center transition-all duration-[1400ms] ease-out ${
                index === active
                  ? "scale-100 opacity-100"
                  : "scale-105 opacity-0"
              }`}
              style={
                item.imageUrl
                  ? { backgroundImage: `url('${item.imageUrl}')` }
                  : undefined
              }
            />
          ))}

          {/* Blue brand overlay (keeps the text readable without going black) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1e4774]/85 via-[#2384c6]/60 to-[#20a9e8]/30" />
          <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full border-[60px] border-white/[0.06]" />
          <div className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          {/* Text */}
          <div
            className={`relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-center px-5 sm:px-8 lg:px-10 ${
              showCards ? "pb-40" : "pb-10"
            }`}
          >
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e3262e]" />
                {hero.text(
                  "subtitle",
                  "COTEX Cameroun · Integrated Logistics Business",
                )}
              </p>

              <h1
                key={`title-${active}`}
                className="mt-6 animate-[heroIn_0.8s_ease-out] text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
              >
                {slide.title}
              </h1>

              {slide.text && (
                <p
                  key={`text-${active}`}
                  className="mt-5 max-w-xl animate-[heroIn_1s_ease-out] text-base font-medium leading-7 text-white/90 sm:text-xl"
                >
                  {slide.text}
                </p>
              )}

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href={hero.text("buttonUrl", "/contact")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e3262e] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-red-900/20 transition duration-300 hover:-translate-y-1 hover:bg-[#cc1f27]"
                >
                  {hero.text("buttonText", t("Contact Us", "Contactez-nous"))}
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/tracking"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#1e4774]"
                >
                  <PackageSearch size={17} />
                  {t("Track a Shipment", "Suivre une expédition")}
                </Link>
              </div>
            </div>
          </div>

          {count > 1 && (
            <>
              <div
                className={`absolute right-5 z-20 hidden gap-2 sm:right-8 md:flex lg:right-10 ${
                  showCards ? "bottom-48" : "bottom-10"
                }`}
              >
                <button
                  type="button"
                  onClick={() => go(active - 1)}
                  aria-label={t("Previous slide", "Diapositive précédente")}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-[#1e4774]"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => go(active + 1)}
                  aria-label={t("Next slide", "Diapositive suivante")}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-[#1e4774]"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div
                className={`absolute left-5 z-20 flex items-center gap-2 sm:left-8 lg:left-10 ${
                  showCards ? "bottom-48" : "bottom-10"
                }`}
              >
                {slides.map((item, index) => (
                  <button
                    key={`${item.title}-dot-${index}`}
                    type="button"
                    onClick={() => go(index)}
                    aria-label={`${t("Slide", "Diapositive")} ${index + 1}`}
                    aria-current={index === active}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      index === active
                        ? "w-10 bg-white"
                        : "w-4 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {showCards && (
        <div
          className={`relative z-20 mx-auto max-w-[1400px] px-5 pb-16 sm:px-8 lg:px-10 ${
            hero.hidden ? "pt-16" : "-mt-36"
          }`}
        >
          <div className="grid gap-5 md:grid-cols-3">
            {cards.map((card, index) => (
              <Link
                key={`${card.title}-${index}`}
                href={card.url || "/services"}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white bg-white p-7 shadow-[0_20px_60px_rgba(30,71,116,0.14)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_rgba(35,132,198,0.25)] sm:p-8"
              >
                <span className="absolute right-6 top-5 text-5xl font-extrabold text-slate-100 transition-colors duration-500 group-hover:text-sky-100">
                  0{index + 1}
                </span>

                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100 text-[#2384c6] transition-all duration-500 group-hover:from-[#2384c6] group-hover:to-[#20a9e8] group-hover:text-white">
                  <WebsiteIcon name={card.icon} size={30} strokeWidth={1.7} />
                </div>

                <h2 className="relative mt-6 text-xl font-bold text-[#123c68]">
                  {card.title}
                </h2>
                {card.text && (
                  <p className="relative mt-2 flex-1 text-sm leading-7 text-slate-500">
                    {card.text}
                  </p>
                )}

                <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2384c6] transition-all duration-300 group-hover:gap-4">
                  {t("Learn More", "En savoir plus")}
                  <ArrowRight size={17} />
                </span>

                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#2384c6] to-[#20a9e8] transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>
        </div>
      )}

      <style>{`@keyframes heroIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </section>
  );
}
