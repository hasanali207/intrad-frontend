"use client";

import LangSwitch from "@/components/Homepages/LangSwitch";
import { useLang } from "@/components/Homepages/LanguageProvider";
import WebsiteIcon from "@/components/website/WebsiteIcon";
import { useSection, useWebsite } from "@/components/website/WebsiteProvider";
import { telLink } from "@/lib/website";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  LogIn,
  Mail,
  MapPin,
  Menu,
  PackageSearch,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BrandLogo from "./BrandLogo";

// ========================================
// NAVBAR
// Phones, email, address, hours: Dashboard → Website → Brand & Contact
// Services in the menu: Dashboard → Website → Home → Services grid
// ========================================

type Label = [en: string, fr: string];
type NavItem = { href: string; label: Label; services?: boolean };

const QUOTE_LINK = "/contact#quote";
const TRACK_LINK = "/tracking";
const LOGIN_LINK = "/login";

// used only when the website API cannot be reached
const FALLBACK_SERVICES = [
  {
    url: "/services/air-freight",
    icon: "Plane",
    title: ["Air Cargo", "Air Cargo"],
    text: [
      "Fast air freight for urgent goods",
      "Fret aérien rapide pour vos envois urgents",
    ],
  },
  {
    url: "/services/sea-freight",
    icon: "Ship",
    title: ["Sea Groupage", "Groupage Maritime"],
    text: [
      "Shared containers, Africa and India",
      "Conteneurs partagés, Afrique et Inde",
    ],
  },
  {
    url: "/services/road-transport",
    icon: "Truck",
    title: ["Road Transport", "Transport Routier"],
    text: [
      "Inland delivery to your door",
      "Livraison terrestre jusqu'à votre porte",
    ],
  },
  {
    url: "/services/customs",
    icon: "FileCheck2",
    title: ["Transit & Customs", "Transit – Douane"],
    text: [
      "Clearance at ports and airports",
      "Dédouanement aux ports et aéroports",
    ],
  },
  {
    url: "/services/logistics",
    icon: "Boxes",
    title: ["Logistics", "Logistique"],
    text: [
      "Warehousing and stock management",
      "Entreposage et gestion des stocks",
    ],
  },
] as const;

const NAVIGATION: NavItem[] = [
  { href: "/", label: ["Home", "Accueil"] },
  { href: "/about", label: ["About Intrad", "À propos de Intrad"] },
  {
    href: "/services",
    label: ["Our Services", "Nos Services"],
    services: true,
  },
  { href: "/purchase", label: ["Purchasing Center", "Centrale d'Achat"] },
  { href: "/contact", label: ["Contact Us", "Contactez-nous"] },
];

const isActive = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);

export default function NavBar() {
  const { t } = useLang();
  const { settings } = useWebsite();
  const servicesSection = useSection("home.services");
  const pathname = usePathname() ?? "/";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);

  const phones = [settings.phone, settings.whatsapp].filter(
    Boolean,
  ) as string[];
  const hours =
    settings.businessHours ||
    t("Mon - Sat : 9:00 - 17:00", "Lun - Sam : 9:00 - 17:00");

  // services menu: the cards from the dashboard (only the ones with a link)
  const services = servicesSection
    .items(
      FALLBACK_SERVICES.map((item) => ({
        url: item.url,
        icon: item.icon,
        title: t(...(item.title as unknown as Label)),
        text: t(...(item.text as unknown as Label)),
      })),
    )
    .filter((item) => item.url && item.title);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node))
        setServicesOpen(false);
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <>
      {/* ==============================
          TOP CONTACT BAR (scrolls away)
      ============================== */}

      <div className="relative z-40 bg-gradient-to-r from-[#143a63] via-[#1e4774] to-[#2384c6] text-white print:hidden">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-10">
          <div className="flex min-w-0 items-center gap-x-5">
            {phones.map((phone, index) => (
              <a
                key={phone}
                href={telLink(phone)}
                className={`shrink-0 items-center gap-1.5 font-medium transition hover:text-sky-200 ${
                  index === 0 ? "flex" : "hidden sm:flex"
                }`}
              >
                <Phone size={13} />
                {phone}
              </a>
            ))}

            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                className="hidden items-center gap-1.5 transition hover:text-sky-200 md:flex"
              >
                <Mail size={13} />
                {settings.email}
              </a>
            )}

            {settings.address && (
              <span className="hidden min-w-0 items-center gap-1.5 text-white/85 xl:flex">
                <MapPin size={13} className="shrink-0" />
                <span className="truncate">{settings.address}</span>
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <span className="hidden items-center gap-1.5 text-white/85 lg:flex">
              <Clock size={13} />
              {hours}
            </span>

            <LangSwitch dark />
          </div>
        </div>
      </div>

      {/* ==============================
          MAIN HEADER (stays on top)
      ============================== */}

      <header
        className={`sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md transition-shadow duration-300 print:hidden ${
          scrolled
            ? "border-transparent shadow-[0_8px_30px_rgba(15,40,80,0.10)]"
            : "border-slate-100"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 xl:px-10 ${
            scrolled ? "h-16" : "h-[76px]"
          }`}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label={settings.companyName || "Intrad"}
          >
            <BrandLogo />
          </Link>

          {/* Desktop navigation */}

          <nav
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
            aria-label="Main"
          >
            {NAVIGATION.map((item) => {
              const active = isActive(pathname, item.href);

              const linkClass = `relative flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-2 text-[13px] font-semibold transition xl:px-3 2xl:px-4 ${
                active
                  ? "bg-sky-50 text-[#2384c6]"
                  : "text-[#1e4774] hover:bg-slate-50 hover:text-[#2384c6]"
              }`;

              if (!item.services || !services.length) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={linkClass}
                  >
                    {t(...item.label)}
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  ref={servicesRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    onFocus={() => setServicesOpen(true)}
                    className={linkClass}
                  >
                    {t(...item.label)}
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </Link>

                  <div
                    className={`absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                      servicesOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_24px_60px_rgba(15,40,80,0.18)]">
                      <div className="grid grid-cols-2 gap-1 p-3">
                        {services.map((service) => (
                          <Link
                            key={service.url}
                            href={service.url as string}
                            className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-sky-50"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#2384c6] transition group-hover:bg-[#2384c6] group-hover:text-white">
                              <WebsiteIcon name={service.icon} size={19} />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-bold text-[#1e4774]">
                                {service.title}
                              </span>
                              {service.text && (
                                <span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-slate-500">
                                  {service.text}
                                </span>
                              )}
                            </span>
                          </Link>
                        ))}
                      </div>

                      <Link
                        href={QUOTE_LINK}
                        className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#1e4774] to-[#2384c6] px-5 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
                      >
                        {t(
                          "Not sure which service fits? Ask for a free quote.",
                          "Vous hésitez ? Demandez une cotation gratuite.",
                        )}
                        <ArrowRight size={16} className="shrink-0" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Actions */}

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={TRACK_LINK}
              title={t("Track a shipment", "Suivre une expédition")}
              className="hidden h-11 items-center gap-2 rounded-full border border-slate-200 px-3.5 text-[13px] font-semibold text-[#1e4774] transition hover:border-[#2384c6] hover:bg-sky-50 hover:text-[#2384c6] xl:inline-flex"
            >
              <PackageSearch size={16} />
              <span className="hidden 2xl:inline">{t("Track", "Suivi")}</span>
            </Link>

            <Link
              href={LOGIN_LINK}
              title={t("Login", "Connexion")}
              className="hidden h-11 items-center gap-2 rounded-full border border-[#2384c6] px-3.5 text-[13px] font-bold text-[#2384c6] transition hover:bg-[#2384c6] hover:text-white sm:inline-flex min-[1400px]:px-5"
            >
              <LogIn size={16} />
              <span className="lg:hidden min-[1400px]:inline">
                {t("Login", "Connexion")}
              </span>
            </Link>

            <Link
              href={QUOTE_LINK}
              className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#e3262e] to-[#f0484f] px-5 text-[13px] font-bold text-white shadow-lg shadow-red-500/25 transition hover:-translate-y-0.5 hover:shadow-red-500/40 sm:inline-flex"
            >
              <span className="min-[1400px]:hidden">
                {t("Quote", "Cotation")}
              </span>
              <span className="hidden min-[1400px]:inline">
                {t("Get a Quote", "Obtenez une Cotation")}
              </span>
              <ArrowRight size={15} className="hidden xl:block" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-[#1e4774] transition hover:bg-slate-50 lg:hidden"
              aria-label={t("Toggle navigation", "Ouvrir le menu")}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ==============================
            MOBILE NAVIGATION
        ============================== */}

        {mobileOpen && (
          <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-100 bg-white shadow-xl lg:hidden">
            <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              {NAVIGATION.map((item) => {
                const active = isActive(pathname, item.href);

                const rowClass = `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                  active
                    ? "bg-sky-50 text-[#2384c6]"
                    : "text-[#1e4774] hover:bg-slate-50"
                }`;

                if (!item.services || !services.length) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={rowClass}
                    >
                      {t(...item.label)}
                    </Link>
                  );
                }

                return (
                  <div key={item.href}>
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={`${rowClass} w-full text-left`}
                    >
                      {t(...item.label)}
                      <ChevronDown
                        size={17}
                        className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-sky-100 pl-3">
                        <Link
                          href="/services"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-xl px-3 py-2.5 text-sm font-bold text-[#2384c6]"
                        >
                          {t("All services", "Tous les services")}
                        </Link>

                        {services.map((service) => (
                          <Link
                            key={service.url}
                            href={service.url as string}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-sky-50 hover:text-[#2384c6]"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#2384c6]">
                              <WebsiteIcon name={service.icon} size={17} />
                            </span>
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
                <Link
                  href={TRACK_LINK}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-slate-200 text-sm font-semibold text-[#1e4774]"
                >
                  <PackageSearch size={16} />
                  {t("Track", "Suivi")}
                </Link>

                <Link
                  href={QUOTE_LINK}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e3262e] to-[#f0484f] text-sm font-bold text-white"
                >
                  {t("Get a Quote", "Cotation")}
                  <ArrowRight size={15} />
                </Link>
              </div>

              <Link
                href={LOGIN_LINK}
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full border border-[#2384c6] text-sm font-bold text-[#2384c6] transition hover:bg-[#2384c6] hover:text-white"
              >
                <LogIn size={16} />
                {t("Login", "Connexion")}
              </Link>

              <div className="mt-3 space-y-2.5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                {settings.email && (
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2.5"
                  >
                    <Mail size={15} className="shrink-0 text-[#2384c6]" />
                    {settings.email}
                  </a>
                )}
                {settings.address && (
                  <p className="flex items-center gap-2.5">
                    <MapPin size={15} className="shrink-0 text-[#2384c6]" />
                    {settings.address}
                  </p>
                )}
                <p className="flex items-center gap-2.5">
                  <Clock size={15} className="shrink-0 text-[#2384c6]" />
                  {hours}
                </p>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
