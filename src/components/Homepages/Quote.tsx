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
// QUOTE REQUEST FORM ("Get a quote")
// Sends to POST /api/v1/quote-requests → Dashboard → Quote requests.
// Texts: Dashboard → Website → Home → Quote form
// Without internet the request is kept on the device and sent automatically later.
// ========================================

const fieldClass =
  "h-12 w-full border border-[#0c0d10]/25 bg-white px-4 text-sm text-[#0c0d10] outline-none transition placeholder:text-[#a9acb2] hover:border-[#0c0d10] focus:border-[#0c0d10] focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-[#1a8fe3]";

const labelClass =
  "mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#6b6f76]";

// values are sent to the backend as-is: keep them
const SERVICES = [
  { value: "SEA", label: ["Sea Freight", "Fret Maritime"] },
  { value: "AIR", label: ["Air Freight", "Fret Aérien"] },
  { value: "ROAD", label: ["Inland Haulage", "Transport Terrestre"] },
  { value: "CUSTOMS", label: ["Customs Brokerage", "Courtage en douane"] },
  { value: "LOGISTICS", label: ["Warehousing", "Entreposage & distribution"] },
  { value: "PURCHASE", label: ["Sourcing", "Sourcing & Achats"] },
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
      label: t("Office hours", "Heures de bureau"),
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
      className="scroll-mt-24 border-b border-[#0c0d10] bg-[#f5f4f0] px-5 py-20 sm:px-8 sm:py-28 lg:px-10"
    >
      <div className={`mx-auto grid max-w-[1400px] gap-12 lg:gap-16 ${compact ? "" : "lg:grid-cols-[0.75fr_1.25fr]"}`}>
        {!compact && (
          <div className="flex flex-col">
            <Eyebrow index="07">{section.text("subtitle", t("Start a request", "Lancer une demande"))}</Eyebrow>

            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-[#0c0d10] sm:text-6xl">
              <Highlight
                text={section.text("title", t("Open a *trade request*", "Ouvrir une *demande commerciale*"))}
              />
            </h2>

            <p className="mt-6 max-w-md text-lg leading-8 text-[#3d4047]">
              {section.text(
                "body",
                t("Describe the shipment below. A trade specialist replies with a route and a price.", "Décrivez l'expédition ci-dessous. Un spécialiste répond avec un itinéraire et un prix."),
              )}
            </p>

            <dl className="mt-10 border-t border-[#0c0d10]">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="group grid grid-cols-[110px_1fr_auto] items-center gap-4 border-b border-[#0c0d10]/15 py-4 transition-colors hover:bg-white">
                    <dt className="pl-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8a8d91]">{item.label}</dt>
                    <dd className="break-words text-sm font-medium text-[#0c0d10]">{item.value}</dd>
                    <Icon className="mr-1 h-4 w-4 text-[#8a8d91] transition-colors group-hover:text-[#1a8fe3]" />
                  </div>
                );

                return item.href ? (
                  <a
                    key={`${item.label}-${item.value}`}
                    href={item.href}
                    className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1a8fe3]"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={`${item.label}-${item.value}`}>{content}</div>
                );
              })}
            </dl>
          </div>
        )}

        <div className="relative border border-[#0c0d10] bg-white">
          <div className="flex items-center justify-between border-b border-[#0c0d10] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6b6f76]">
            <span className="flex items-center gap-2">
              <MessageSquareText className="h-3.5 w-3.5 text-[#1a8fe3]" />
              {t("New quote request", "Nouvelle demande de cotation")}
            </span>
            <span className="hidden sm:inline">{t("Free · no commitment", "Gratuit · sans engagement")}</span>
          </div>

          <div className="p-6 sm:p-9">
            {result ? (
              <div
                role="status"
                className={`border p-7 text-center ${
                  result.kind === "sent" ? "border-[#0c0d10] bg-[#f5f4f0]" : "border-amber-400 bg-amber-50"
                }`}
              >
                <div
                  className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center ${
                    result.kind === "sent" ? "bg-[#0c0d10] text-white" : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {result.kind === "sent" ? <CheckCircle2 size={26} /> : <CloudOff size={26} />}
                </div>

                <h4 className="text-xl font-semibold text-[#0c0d10]">
                  {result.kind === "sent"
                    ? t("Request received.", "Demande reçue.")
                    : t("Offline — request queued", "Hors ligne — demande en file")}
                </h4>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#5a5e66]">
                  {result.kind === "sent"
                    ? t("A trade specialist will reply soon.", "Un spécialiste vous répondra bientôt.")
                    : t(
                        "Your request is saved on this device and will be sent automatically as soon as you are back online.",
                        "Votre demande est enregistrée sur cet appareil et sera envoyée automatiquement dès le retour de la connexion.",
                      )}
                </p>

                {result.kind === "sent" && result.number && (
                  <p className="mt-5 inline-flex border border-[#0c0d10] bg-white px-4 py-2 font-mono text-sm text-[#0c0d10]">
                    {t("Reference", "Référence")} : {result.number}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="mt-5 block w-full font-mono text-xs uppercase tracking-[0.14em] text-[#1a8fe3] hover:underline"
                >
                  {t("New request", "Nouvelle demande")}
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6" noValidate={false}>
                {/* honeypot: hidden from people, bots fill it */}
                <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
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
                      placeholder={t("First and last name", "Prénom et nom")}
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
                      {t("Phone (WhatsApp OK)", "Téléphone (WhatsApp OK)")} *
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      placeholder="+000 000 000 000"
                      autoComplete="tel"
                      required
                      maxLength={30}
                      className={`${fieldClass} font-mono`}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-email" className={labelClass}>
                      {t("Work email", "E-mail professionnel")}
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
                  <div className="grid grid-cols-2 border-l border-t border-[#0c0d10] sm:grid-cols-3" role="radiogroup">
                    {SERVICES.map((item) => {
                      const active = service === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setService(item.value)}
                          className={`flex items-center gap-2.5 border-b border-r border-[#0c0d10] px-3.5 py-3 text-left text-sm font-medium transition ${
                            active ? "bg-[#0c0d10] text-white" : "text-[#0c0d10] hover:bg-[#f5f4f0]"
                          }`}
                        >
                          <span
                            className={`h-3 w-3 shrink-0 border ${active ? "border-[#5fb4f0] bg-[#1a8fe3]" : "border-[#0c0d10]/40"}`}
                          />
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
                      placeholder={t("e.g. Ningbo, CN", "ex. Ningbo, CN")}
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
                      placeholder={t("e.g. your city", "ex. votre ville")}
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
                      className={`${fieldClass} font-mono`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-details" className={labelClass}>
                    {t("Goods & quantities", "Marchandises & quantités")}
                  </label>
                  <textarea
                    id="quote-details"
                    name="details"
                    placeholder={t("Products, quantity, preferred date...", "Produits, quantité, date souhaitée...")}
                    rows={4}
                    maxLength={3000}
                    className="w-full resize-y border border-[#0c0d10]/25 bg-white px-4 py-3 text-sm leading-7 text-[#0c0d10] outline-none transition placeholder:text-[#a9acb2] hover:border-[#0c0d10] focus:border-[#0c0d10] focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-[#1a8fe3]"
                  />
                </div>

                {error && (
                  <p role="alert" className="flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-sm leading-6 text-red-700">
                    <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-between bg-[#0c0d10] px-6 py-4 text-base font-medium text-white transition hover:bg-[#1a8fe3] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      {t("Submitting...", "Envoi...")}
                    </span>
                  ) : (
                    <>
                      {t("Submit request", "Soumettre la demande")}
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <p className="font-mono text-[10px] uppercase leading-5 tracking-[0.12em] text-[#8a8d91]">
                  * {t("Mandatory", "Obligatoire")} ·{" "}
                  {t("Data used only to process this request.", "Données utilisées uniquement pour cette demande.")}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
