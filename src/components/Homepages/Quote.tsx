"use client";

import { useSection, useWebsite } from "@/components/website/WebsiteProvider";
import { sendOrQueue } from "@/lib/offline/outbox";
import { telLink } from "@/lib/website";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  CloudOff,
  Loader2,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  TriangleAlert,
} from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";
import { useLang } from "./LanguageProvider";
import { Eyebrow, Highlight } from "./parts";

// ========================================
// QUOTE REQUEST FORM ("Obtenez une cotation")
// Sends to POST /api/v1/quote-requests → Dashboard → Quote requests.
// Texts: Dashboard → Website → Home → Quote form
// Without internet the request is kept on the device and sent automatically later.
// ========================================

const fieldClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-[#f3f8fc] px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-sky-200 focus:border-[#2384c6] focus:bg-white focus:ring-4 focus:ring-sky-500/10";

const labelClass = "mb-2 block text-sm font-semibold text-[#123c68]";

const SERVICES = [
  { value: "SEA", label: ["Sea Groupage", "Groupage Maritime"] },
  { value: "AIR", label: ["Air Cargo", "Air Cargo"] },
  { value: "ROAD", label: ["Road Transport", "Transport Routier"] },
  { value: "CUSTOMS", label: ["Transit & Customs", "Transit – Douane"] },
  { value: "LOGISTICS", label: ["Logistics", "Logistique"] },
  { value: "PURCHASE", label: ["Purchasing Center", "Centrale d'Achat"] },
] as const;

type Result =
  { kind: "sent"; number: string | null } | { kind: "queued" } | null;

export default function Quote({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useLang();
  const { settings } = useWebsite();
  const section = useSection("home.quote");

  const [loading, setLoading] = useState(false);
  const [service, setService] = useState<string>("SEA");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result>(null);

  if (section.hidden) return null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) || "").trim();

    const phone = value("phone");

    if (!/^\+?\d{8,15}$/.test(phone.replace(/[\s().-]/g, ""))) {
      setError(
        t(
          "Please enter a valid phone number.",
          "Veuillez saisir un numéro de téléphone valide.",
        ),
      );
      return;
    }

    const body = {
      name: value("name"),
      companyName: value("companyName"),
      phone,
      email: value("email"),
      service,
      origin: value("origin"),
      destination: value("destination"),
      weightKg: value("weightKg"),
      details: value("details"),
      locale: lang === "en" ? "EN" : "FR",
      source: typeof window !== "undefined" ? window.location.pathname : "",
      website: value("website"), // honeypot
    };

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await sendOrQueue<{
        message?: string;
        data?: { quoteNumber?: string | null };
      }>({
        url: "/api/v1/quote-requests",
        method: "POST",
        body,
        label: `${t("Quote request", "Demande de cotation")} · ${body.name}`,
      });

      if (response.queued) {
        setResult({ kind: "queued" });
        form.reset();
        setService("SEA");
        return;
      }

      if (!response.ok) {
        setError(
          response.status === 429
            ? t(
                "Too many requests. Please wait a few minutes and try again.",
                "Trop de demandes. Patientez quelques minutes et réessayez.",
              )
            : response.data?.message ||
                t(
                  "We could not send your request. Please check the form and try again.",
                  "Nous n'avons pas pu envoyer votre demande. Vérifiez le formulaire et réessayez.",
                ),
        );
        return;
      }

      setResult({
        kind: "sent",
        number: response.data?.data?.quoteNumber ?? null,
      });
      form.reset();
      setService("SEA");
    } catch {
      setError(
        t(
          "We could not send your request. Please try again or contact us directly.",
          "Nous n'avons pas pu envoyer votre demande. Réessayez ou contactez-nous directement.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  const contactItems = [
    settings.phone && {
      icon: Phone,
      label: t("Phone", "Téléphone"),
      value: settings.phone,
      href: telLink(settings.phone),
    },
    settings.whatsapp && {
      icon: Phone,
      label: "WhatsApp",
      value: settings.whatsapp,
      href: telLink(settings.whatsapp),
    },
    settings.email && {
      icon: Mail,
      label: "Email",
      value: settings.email,
      href: `mailto:${settings.email}`,
    },
    settings.address && {
      icon: MapPin,
      label: t("Address", "Adresse"),
      value: settings.address,
      href: null,
    },
    {
      icon: Clock,
      label: t("Opening hours", "Horaires"),
      value:
        settings.businessHours ||
        t("Mon - Sat : 9:00 - 17:00", "Lun - Sam : 9:00 - 17:00"),
      href: null,
    },
  ].filter(Boolean) as {
    icon: typeof Phone;
    label: string;
    value: string;
    href: string | null | undefined;
  }[];

  return (
    <section
      id="quote"
      className="relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#eaf4fb] to-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl" />
      </div>

      <div
        className={`mx-auto grid max-w-[1400px] gap-10 lg:gap-16 ${
          compact ? "" : "lg:grid-cols-[0.8fr_1.2fr]"
        }`}
      >
        {!compact && (
          <div className="flex flex-col">
            <Eyebrow>
              {section.text(
                "subtitle",
                t("Get a Quote", "Obtenez une Cotation"),
              )}
            </Eyebrow>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#123c68] sm:text-5xl">
              <Highlight
                text={section.text(
                  "title",
                  t(
                    "Let's talk about *your shipment*",
                    "Parlons de *votre expédition*",
                  ),
                )}
              />
            </h2>

            <p className="mt-5 max-w-lg text-base leading-8 text-slate-500">
              {section.text(
                "body",
                t(
                  "Fill in the form and our team will get back to you with a quote.",
                  "Remplissez le formulaire et notre équipe vous recontacte avec une cotation.",
                ),
              )}
            </p>

            <div className="mt-8 space-y-3">
              {contactItems.map((item) => {
                const Icon = item.icon;

                const content = (
                  <div className="group flex items-center gap-4 rounded-2xl border border-white bg-white p-4 shadow-[0_6px_24px_rgba(30,71,116,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-[0_12px_32px_rgba(35,132,198,0.14)]">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#2384c6] transition-colors duration-300 group-hover:bg-[#2384c6] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-0.5 break-words text-sm font-bold text-[#123c68]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={`${item.label}-${item.value}`}
                    href={item.href}
                    className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2384c6]"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={`${item.label}-${item.value}`}>{content}</div>
                );
              })}
            </div>
          </div>
        )}

        <div className="relative overflow-hidden rounded-[28px] border border-white bg-white shadow-[0_25px_70px_rgba(30,71,116,0.12)]">
          <div className="h-1.5 bg-gradient-to-r from-[#2384c6] via-[#20a9e8] to-[#e3262e]" />

          <div className="p-6 sm:p-9 lg:p-10">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2384c6] to-[#20a9e8] text-white shadow-lg shadow-sky-500/30">
                <MessageSquareText className="h-6 w-6" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#123c68] sm:text-2xl">
                  {t(
                    "Tell us about your project",
                    "Parlez-nous de votre projet",
                  )}
                </h3>
                <p className="mt-0.5 text-sm text-slate-500">
                  {t(
                    "It only takes a minute. Free and without commitment.",
                    "Une minute suffit. Gratuit et sans engagement.",
                  )}
                </p>
              </div>
            </div>

            {result ? (
              <div
                role="status"
                className={`rounded-2xl border p-6 text-center ${
                  result.kind === "sent"
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-amber-200 bg-amber-50"
                }`}
              >
                <div
                  className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full ${
                    result.kind === "sent"
                      ? "bg-emerald-100 text-emerald-600"
                      : "bg-amber-100 text-amber-600"
                  }`}
                >
                  {result.kind === "sent" ? (
                    <CheckCircle2 size={28} />
                  ) : (
                    <CloudOff size={28} />
                  )}
                </div>

                <h4 className="text-lg font-bold text-[#123c68]">
                  {result.kind === "sent"
                    ? t(
                        "Thank you! Your request was sent.",
                        "Merci ! Votre demande a bien été envoyée.",
                      )
                    : t("You are offline", "Vous êtes hors ligne")}
                </h4>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
                  {result.kind === "sent"
                    ? t(
                        "Our team will contact you shortly.",
                        "Notre équipe vous recontacte très bientôt.",
                      )
                    : t(
                        "Your request is saved on this device and will be sent automatically as soon as you are back online.",
                        "Votre demande est enregistrée sur cet appareil et sera envoyée automatiquement dès le retour de la connexion.",
                      )}
                </p>

                {result.kind === "sent" && result.number && (
                  <p className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-[#2384c6] shadow-sm">
                    {t("Request number", "Numéro de demande")} : {result.number}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="mt-5 block w-full text-sm font-semibold text-[#2384c6] hover:underline"
                >
                  {t("Send another request", "Envoyer une autre demande")}
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="space-y-5"
                noValidate={false}
              >
                {/* honeypot: hidden from people, bots fill it */}
                <div
                  className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                  aria-hidden="true"
                >
                  <label>
                    Website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-name" className={labelClass}>
                      {t("Full name", "Nom complet")} *
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      placeholder={t("Your full name", "Votre nom complet")}
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={120}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-company" className={labelClass}>
                      {t("Company", "Entreprise")}
                    </label>
                    <input
                      id="quote-company"
                      name="companyName"
                      placeholder={t("Optional", "Facultatif")}
                      autoComplete="organization"
                      maxLength={150}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-phone" className={labelClass}>
                      {t("Phone / WhatsApp", "Téléphone / WhatsApp")} *
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      placeholder="+237 6XX XX XX XX"
                      autoComplete="tel"
                      required
                      maxLength={30}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-email" className={labelClass}>
                      {t("Email address", "Adresse e-mail")}
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      maxLength={150}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <p className={labelClass}>{t("Service", "Service")} *</p>
                  <div className="flex flex-wrap gap-2" role="radiogroup">
                    {SERVICES.map((item) => {
                      const active = service === item.value;

                      return (
                        <button
                          key={item.value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setService(item.value)}
                          className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                            active
                              ? "border-[#2384c6] bg-[#2384c6] text-white shadow-md shadow-sky-500/25"
                              : "border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-[#2384c6]"
                          }`}
                        >
                          {t(item.label[0], item.label[1])}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="quote-origin" className={labelClass}>
                      {t("From", "Départ")}
                    </label>
                    <input
                      id="quote-origin"
                      name="origin"
                      placeholder={t("e.g. Mumbai, India", "ex. Mumbai, Inde")}
                      maxLength={150}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-destination" className={labelClass}>
                      {t("To", "Arrivée")}
                    </label>
                    <input
                      id="quote-destination"
                      name="destination"
                      placeholder={t("e.g. Douala", "ex. Douala")}
                      maxLength={150}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-weight" className={labelClass}>
                      {t("Weight (kg)", "Poids (kg)")}
                    </label>
                    <input
                      id="quote-weight"
                      name="weightKg"
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      placeholder="500"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-details" className={labelClass}>
                    {t("Shipment details", "Détails de l'expédition")}
                  </label>
                  <textarea
                    id="quote-details"
                    name="details"
                    placeholder={t(
                      "Goods, quantity, preferred date...",
                      "Marchandises, quantité, date souhaitée...",
                    )}
                    rows={4}
                    maxLength={3000}
                    className={`${fieldClass} h-auto resize-y py-3 leading-7`}
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
                  >
                    <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e3262e] to-[#f0484f] py-4 text-base font-bold text-white shadow-lg shadow-red-500/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-red-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      {t("Sending request...", "Envoi en cours...")}
                    </>
                  ) : (
                    <>
                      {t("Send my request", "Envoyer ma demande")}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="text-center text-xs leading-5 text-slate-400">
                  * {t("Required fields", "Champs obligatoires")} ·{" "}
                  {t(
                    "Your details are only used to answer your request.",
                    "Vos données servent uniquement à répondre à votre demande.",
                  )}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
