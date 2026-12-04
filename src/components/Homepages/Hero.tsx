"use client";

import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection } from "@/components/website/WebsiteProvider";
import { ArrowRight, ArrowUpRight, CornerDownLeft, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useLang } from "./LanguageProvider";
import { GridBg, StatusDot } from "./parts";

// ========================================
// HERO ("Trade Terminal") + 3 MODULES
// Slides:  Dashboard → Website → Home → Hero slider
// Cards:   Dashboard → Website → Home → Cards under the slider
// A slide without a photo shows the built-in INTRAD illustration.
// ========================================

const SLIDE_TIME = 6000;
const FALLBACK_IMAGES = [
  "/intrad-globe.svg",
  "/intrad-dock.svg",
  "/intrad-flow.svg",
];

const TICKER = [
  "SHA → ABJ · FCL 40'",
  "IST → DKR · AIR",
  "ANR → LOS · LCL",
  "DXB → ACC · AIR",
  "NGB → LFW · FCL 20'",
  "RTM → COO · LCL",
];

export default function HeroSection() {
  const { t } = useLang();
  const router = useRouter();
  const hero = useSection("home.hero");
  const highlights = useSection("home.highlights");

  const slides = hero
    .items([
      {
        title: t("Trade without borders.", "Le commerce sans frontières."),
        text: t(
          "INTRAD sources, ships, clears and distributes your goods — one partner, one flow, full visibility.",
          "INTRAD source, expédie, dédouane et distribue vos marchandises — un partenaire, un flux, une visibilité totale.",
        ),
        imageUrl: "/intrad-globe.svg",
      },
      {
        title: t("Freight, handled.", "Le fret, maîtrisé."),
        text: t(
          "Sea, air and road shipments booked, followed and delivered on schedule.",
          "Expéditions maritimes, aériennes et routières réservées, suivies et livrées à temps.",
        ),
        imageUrl: "/intrad-dock.svg",
      },
      {
        title: t("Distribution, at scale.", "La distribution, à grande échelle."),
        text: t(
          "Warehousing, stock control and delivery to every point of sale.",
          "Entreposage, contrôle des stocks et livraison à chaque point de vente.",
        ),
        imageUrl: "/intrad-flow.svg",
      },
    ])
    .filter((slide) => slide.title);

  const cards = highlights.items([
    {
      icon: "Globe2",
      title: t("Global sourcing", "Sourcing mondial"),
      text: t(
        "We find, check and buy the products your market needs.",
        "Nous trouvons, vérifions et achetons les produits dont votre marché a besoin.",
      ),
      url: "/purchase",
    },
    {
      icon: "Ship",
      title: t("Freight & customs", "Fret & douane"),
      text: t(
        "Sea, air and road with clearance handled end to end.",
        "Mer, air et route avec un dédouanement géré de bout en bout.",
      ),
      url: "/services",
    },
    {
      icon: "Warehouse",
      title: t("Distribution", "Distribution"),
      text: t(
        "Storage, stock control and delivery to your customers.",
        "Stockage, contrôle des stocks et livraison à vos clients.",
      ),
      url: "/services/logistics",
    },
  ]);

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [number, setNumber] = useState("");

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

  const track = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = number.trim();
    router.push(value ? `/tracking?number=${encodeURIComponent(value)}` : "/tracking");
  };

  const rows = [
    { id: "SHP-2048", route: "SHA → ABJ", mode: t("Sea", "Mer"), status: t("Cleared", "Dédouané"), done: true },
    { id: "SHP-2051", route: "IST → DKR", mode: t("Air", "Air"), status: t("In transit", "En transit"), done: false },
    { id: "SHP-2063", route: "ANR → LOS", mode: t("Road", "Route"), status: t("Handover", "Remise"), done: true },
  ];

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#f5f4f0]">
      <GridBg />

      {!hero.hidden && slide && (
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          <div className="mx-auto max-w-[1400px] px-5 pt-12 sm:px-8 lg:px-10 lg:pt-16">
            {/* Meta line */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0c0d10] pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6b6f76]">
              <span className="flex items-center gap-2">
                <StatusDot />
                {hero.text("subtitle", "INTRAD · International Trade and Distribution")}
              </span>
              <span>
                {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>

            <div className="grid gap-10 pt-10 lg:grid-cols-[1fr_340px] lg:gap-16">
              <div>
                <h1
                  key={`title-${active}`}
                  className="animate-[heroIn_0.6s_ease-out] text-[44px] font-semibold leading-[0.95] tracking-[-0.045em] text-[#0c0d10] sm:text-7xl lg:text-[108px]"
                >
                  {slide.title}
                </h1>

                {slide.text && (
                  <p
                    key={`text-${active}`}
                    className="mt-8 max-w-2xl animate-[heroIn_0.8s_ease-out] text-lg leading-8 text-[#3d4047]"
                  >
                    {slide.text}
                  </p>
                )}
              </div>

              {/* Slide index + actions */}
              <div className="flex flex-col justify-end gap-6">
                {count > 1 && (
                  <ol className="border-t border-[#0c0d10]">
                    {slides.map((item, index) => (
                      <li key={`${item.title}-dot-${index}`}>
                        <button
                          type="button"
                          onClick={() => go(index)}
                          aria-label={`${t("Slide", "Diapositive")} ${index + 1}`}
                          aria-current={index === active}
                          className={`relative flex w-full items-center gap-3 overflow-hidden border-b border-[#0c0d10]/15 py-3 text-left text-sm transition ${
                            index === active ? "text-[#0c0d10]" : "text-[#8a8d91] hover:text-[#0c0d10]"
                          }`}
                        >
                          <span className="font-mono text-[11px]">{String(index + 1).padStart(2, "0")}</span>
                          <span className="truncate font-medium">{item.title}</span>
                          {index === active && (
                            <span
                              key={`bar-${active}-${paused}`}
                              className={`absolute bottom-0 left-0 h-[2px] bg-[#1a8fe3] ${
                                paused ? "w-full" : "animate-[heroBar_6s_linear_forwards]"
                              }`}
                            />
                          )}
                        </button>
                      </li>
                    ))}
                  </ol>
                )}

                <div className="flex flex-col gap-2">
                  <Link
                    href={hero.text("buttonUrl", "/contact")}
                    className="group flex items-center justify-between bg-[#0c0d10] px-5 py-4 text-sm font-medium text-white transition hover:bg-[#1a8fe3]"
                  >
                    {hero.text("buttonText", t("Talk to our team", "Parler à l'équipe"))}
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/tracking"
                    className="group flex items-center justify-between border border-[#0c0d10] px-5 py-4 text-sm font-medium text-[#0c0d10] transition hover:bg-white"
                  >
                    {t("Open tracking", "Ouvrir le suivi")}
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Quick tracking: command line */}
            <form
              onSubmit={track}
              className="mt-12 flex items-center gap-3 border border-[#0c0d10] bg-white px-4 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#1a8fe3]"
            >
              <span className="hidden font-mono text-sm text-[#1a8fe3] sm:block">intrad&gt; track</span>
              <Search size={17} className="text-[#8a8d91] sm:hidden" />
              <input
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder={t("tracking number…", "numéro de suivi…")}
                aria-label={t("Tracking number", "Numéro de suivi")}
                className="h-14 min-w-0 flex-1 bg-transparent font-mono text-sm text-[#0c0d10] outline-none placeholder:text-[#a9acb2]"
              />
              <button
                type="submit"
                className="flex h-9 items-center gap-2 border border-[#0c0d10] px-3 font-mono text-xs font-medium uppercase tracking-wider text-[#0c0d10] transition hover:bg-[#0c0d10] hover:text-white"
              >
                {t("Run", "Lancer")}
                <CornerDownLeft size={14} />
              </button>
            </form>

            {/* Terminal panel: image + live table */}
            <div className="mt-6 grid border border-[#0c0d10] bg-white lg:grid-cols-[1.15fr_1fr]">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-[#0c0d10] lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r">
                {slides.map((item, index) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={`${item.title}-${index}`}
                    src={item.imageUrl || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]}
                    alt=""
                    aria-hidden={index !== active}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                      index === active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
                <span className="absolute left-0 top-0 bg-[#0c0d10] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                  fig.{String(active + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center justify-between border-b border-[#0c0d10] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6b6f76]">
                  <span>{t("Shipments", "Expéditions")}</span>
                  <span className="flex items-center gap-1.5 text-[#1a8fe3]">
                    <StatusDot />
                    live
                  </span>
                </div>
                <div className="grid grid-cols-[1fr_1fr_0.7fr_1fr] border-b border-[#0c0d10]/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8a8d91]">
                  <span>ID</span>
                  <span>Route</span>
                  <span>Mode</span>
                  <span className="text-right">Status</span>
                </div>
                {rows.map((row) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-[1fr_1fr_0.7fr_1fr] items-center border-b border-[#0c0d10]/10 px-4 py-3.5 font-mono text-xs text-[#0c0d10]"
                  >
                    <span>{row.id}</span>
                    <span>{row.route}</span>
                    <span className="text-[#6b6f76]">{row.mode}</span>
                    <span className="flex justify-end">
                      <span
                        className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                          row.done ? "bg-[#0c0d10] text-white" : "bg-[#1a8fe3] text-white"
                        }`}
                      >
                        {row.status}
                      </span>
                    </span>
                  </div>
                ))}
                <div className="mt-auto grid grid-cols-3 divide-x divide-[#0c0d10]/15 border-t border-[#0c0d10]">
                  {[t("Sea", "Mer"), t("Air", "Air"), t("Road", "Route")].map((mode) => (
                    <span
                      key={mode}
                      className="py-3 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-[#0c0d10]"
                    >
                      {mode}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Route ticker */}
          <div className="mt-10 overflow-hidden border-y border-[#0c0d10] bg-[#0c0d10] py-3">
            <div className="flex w-max animate-[ticker_40s_linear_infinite] gap-12 font-mono text-xs uppercase tracking-[0.18em] text-white/80">
              {[...TICKER, ...TICKER].map((route, index) => (
                <span key={`${route}-${index}`} className="flex items-center gap-12">
                  {route}
                  <span className="text-[#1a8fe3]">■</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {showCards && (
        <div className="border-b border-[#0c0d10] bg-[#f5f4f0]">
          <div className="mx-auto grid max-w-[1400px] md:grid-cols-3">
            {cards.map((card, index) => (
              <Link
                key={`${card.title}-${index}`}
                href={card.url || "/services"}
                className="group relative flex flex-col border-[#0c0d10] px-5 py-10 transition-colors duration-300 hover:bg-white max-md:border-b max-md:last:border-b-0 sm:px-8 md:border-l md:first:border-l-0 lg:px-10"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[11px] text-[#8a8d91]">0{index + 1}</span>
                  <WebsiteIcon
                    name={card.icon}
                    size={26}
                    strokeWidth={1.4}
                    className="text-[#0c0d10] transition-colors group-hover:text-[#1a8fe3]"
                  />
                </div>

                <h2 className="mt-10 text-2xl font-semibold tracking-tight text-[#0c0d10]">{card.title}</h2>
                {card.text && <p className="mt-3 flex-1 text-sm leading-7 text-[#5a5e66]">{card.text}</p>}

                <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#0c0d10]">
                  {t("Open module", "Ouvrir le module")}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes heroIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes heroBar{from{width:0}to{width:100%}}
        @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @media (prefers-reduced-motion: reduce){.animate-\\[ticker_40s_linear_infinite\\]{animation:none}}
      `}</style>
    </section>
  );
}
