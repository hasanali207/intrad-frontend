"use client";

import { homeFor } from "@/app/(WithdashBoardLayOut)/roleAccess";
import { useLang } from "@/components/Homepages/LanguageProvider";
import { setUser } from "@/Redux/Features/Auth/authSlice";
import { useAppDispatch } from "@/Redux/hook";
import { loginUser } from "@/services/auth";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Lock,
  Mail,
  PackageSearch,
  ShieldCheck,
  Ship,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

// ==========================================================
// CONSTANTS
// ==========================================================

const BRAND_NAME = "Intrad Cameroun";

// Photo of the left panel. Without it the panel stays brand blue.
const SIDE_IMAGE = "/images/Intrad-port.png";

// Only allow internal paths ("/something"), never "//evil.com" or "https://..."
const getSafeRedirect = (path: string | null) => {
  if (!path) return null;
  if (!path.startsWith("/") || path.startsWith("//")) return null;
  return path;
};

const inputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-[#f3f8fc] pl-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-sky-200 focus:border-[#2384c6] focus:bg-white focus:ring-4 focus:ring-sky-500/10 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass = "mb-2 block text-sm font-semibold text-[#123c68]";

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="relative">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full ${
            light
              ? "bg-white text-[#2384c6]"
              : "bg-gradient-to-br from-[#20a9e8] to-[#2384c6] text-white"
          }`}
        >
          <Ship size={24} strokeWidth={1.8} />
        </span>
        <span className="absolute -right-1 -top-1.5 text-lg font-bold leading-none text-[#e3262e]">
          ↗
        </span>
      </span>

      <span>
        <span
          className={`block text-[25px] font-extrabold leading-none tracking-tight ${
            light ? "text-white" : "text-[#e3262e]"
          }`}
        >
          Intrad
        </span>
        <span
          className={`mt-1 block text-[8px] font-semibold tracking-[1.5px] ${
            light ? "text-sky-100" : "text-slate-500"
          }`}
        >
          LOGISTICS &amp; PROCUREMENT
        </span>
      </span>
    </span>
  );
}

// ==========================================================
// COMPONENT
// ==========================================================

const LoginForm = () => {
  const { t } = useLang();

  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirect = getSafeRedirect(searchParams.get("redirectPath"));

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ==========================================================
  // INPUT CHANGE
  // ==========================================================

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================================
  // LOGIN
  // ==========================================================

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const res = await loginUser({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      if (!res?.success) {
        toast.error(
          res?.message ||
            t(
              "Login information is incorrect.",
              "Les informations de connexion sont incorrectes.",
            ),
        );
        return;
      }

      // ======================================================
      // BACKEND USER  (id, name, email, role, preferredLocale)
      // ======================================================

      const user = res?.data?.user;

      if (!user) {
        console.error("User missing from login response:", res);
        throw new Error(
          t(
            "User information not found.",
            "Informations utilisateur introuvables.",
          ),
        );
      }

      // ======================================================
      // REDUX USER
      // ======================================================

      dispatch(
        setUser({
          user: {
            id: user.id,
            username: user.email,
            name: user.name,
            email: user.email,
            role: user.role,
            preferredLocale: user.preferredLocale,
          },
          token: res.data.accessToken,
        }),
      );

      toast.success(t("Login successful", "Connexion réussie"));

      // ======================================================
      // REDIRECT
      // First page of the role (app/(WithdashBoardLayOut)/roleAccess.ts)
      // ======================================================

      if (redirect) {
        router.replace(redirect);
        return;
      }

      router.replace(homeFor(user.role));
    } catch (error: any) {
      console.error("LOGIN ERROR:", error);
      toast.error(
        error?.message ||
          t(
            "Login failed. Please try again.",
            "Échec de la connexion. Veuillez réessayer.",
          ),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // ==========================================================
  // UI
  // ==========================================================

  const features = [
    {
      icon: Truck,
      title: t("Shipments", "Expéditions"),
      subtitle: t("Book and follow cargo", "Réserver et suivre le fret"),
    },
    {
      icon: PackageSearch,
      title: t("Tracking", "Suivi"),
      subtitle: t("Status at every step", "Statut à chaque étape"),
    },
    {
      icon: FileText,
      title: t("Billing", "Facturation"),
      subtitle: t("Invoices and payments", "Factures et paiements"),
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f3f8fc] px-4 py-6 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-sky-100 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-sky-100/70 blur-[100px]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-3rem)] w-full max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        {/* LEFT — IMAGE & BRAND */}
        <section className="relative hidden min-h-[660px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1e5a96] via-[#2384c6] to-[#20a9e8] shadow-[0_30px_80px_rgba(35,132,198,0.3)] lg:block">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${SIDE_IMAGE}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1e4774]/85 via-[#2384c6]/70 to-[#20a9e8]/50" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border-[56px] border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 flex h-full min-h-[660px] flex-col justify-between p-10 xl:p-14">
            <Link href="/" aria-label="Intrad">
              <Logo light />
            </Link>

            <div className="max-w-lg">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#e3262e]" />
                Integrated Logistics Business
              </span>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-5xl">
                {t(
                  "Making logistics a strategic asset.",
                  "Faire de la logistique un atout stratégique.",
                )}
              </h1>

              <p className="mt-5 max-w-md text-base leading-7 text-sky-50/90">
                {t(
                  "Manage your shipments, tracking, deliveries and billing from one organized workspace.",
                  "Gérez vos expéditions, le suivi, les livraisons et la facturation depuis un seul espace.",
                )}
              </p>

              <div className="mt-9 grid grid-cols-3 gap-3">
                {features.map(({ icon: Icon, title, subtitle }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                    <p className="text-sm font-bold text-white">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-sky-50/85">
                      {subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-sm text-sky-50/80">
              © {new Date().getFullYear()} {BRAND_NAME}.{" "}
              {t("All rights reserved.", "Tous droits réservés.")}
            </p>
          </div>
        </section>

        {/* RIGHT — LOGIN FORM */}
        <section className="mx-auto w-full max-w-md lg:max-w-[460px]">
          <div className="mb-8 text-center">
            <Link
              href="/"
              aria-label="Intrad"
              className="mb-6 inline-flex lg:hidden"
            >
              <Logo />
            </Link>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2384c6]">
              {t("Welcome back", "Bon retour")}
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#123c68] sm:text-4xl">
              {t("Sign in to your account", "Connectez-vous à votre compte")}
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              {t(
                "Enter your credentials to access your dashboard.",
                "Saisissez vos identifiants pour accéder à votre tableau de bord.",
              )}
            </p>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-white bg-white shadow-[0_25px_70px_rgba(30,71,116,0.12)]">
            <div className="h-1.5 bg-gradient-to-r from-[#2384c6] via-[#20a9e8] to-[#e3262e]" />

            <div className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* EMAIL */}
                <div>
                  <label htmlFor="email" className={labelClass}>
                    {t("Email address", "Adresse e-mail")}
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      disabled={isSubmitting}
                      required
                      className={`${inputClass} pr-4`}
                    />
                  </div>
                </div>

                {/* PASSWORD */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-sm font-semibold text-[#123c68]"
                    >
                      {t("Password", "Mot de passe")}
                    </label>

                    <Link
                      href="/forgot-password"
                      className="text-xs font-semibold text-[#2384c6] transition hover:text-[#1e4774] hover:underline"
                    >
                      {t("Forgot password?", "Mot de passe oublié ?")}
                    </Link>
                  </div>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder={t(
                        "Enter your password",
                        "Saisissez votre mot de passe",
                      )}
                      autoComplete="current-password"
                      disabled={isSubmitting}
                      required
                      className={`${inputClass} pr-12`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      disabled={isSubmitting}
                      className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-sky-50 hover:text-[#2384c6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2384c6] disabled:opacity-50"
                      aria-label={
                        showPassword
                          ? t("Hide password", "Masquer le mot de passe")
                          : t("Show password", "Afficher le mot de passe")
                      }
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2384c6] to-[#20a9e8] px-4 text-sm font-bold text-white shadow-lg shadow-sky-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-500/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/30 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      {t("Signing in...", "Connexion en cours...")}
                    </>
                  ) : (
                    <>
                      {t("Login to Dashboard", "Accéder au tableau de bord")}
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#f3f8fc] p-4">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-[#2384c6]"
                />
                <p className="text-xs leading-5 text-slate-500">
                  {t(
                    "Your account is protected. Sign in only from a trusted device.",
                    "Votre compte est protégé. Connectez-vous uniquement depuis un appareil de confiance.",
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* BACK TO HOME */}
          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-500 transition hover:bg-white hover:text-[#2384c6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2384c6]"
            >
              <ArrowLeft size={17} />
              {t("Back to Home", "Retour à l'accueil")}
            </Link>
          </div>

          <p className="mt-4 text-center text-xs text-slate-400 lg:hidden">
            © {new Date().getFullYear()} {BRAND_NAME}
          </p>
        </section>
      </div>
    </div>
  );
};

export default LoginForm;
