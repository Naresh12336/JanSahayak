import { AlertCircle, RefreshCw } from "lucide-react";
import { HeroWelcome } from "../components/HeroWelcome";
import { PrivacyNotice } from "../components/PrivacyNotice";
import { RecentActivity } from "../components/RecentActivity";
import { ServiceCard } from "../components/ServiceCard";

export function DashboardPage({
  t,
  services,
  loading,
  error,
  voiceStatus,
  onRetry,
  voiceLanguage,
  setVoiceLanguage,
  voiceLanguages,
  voiceLanguagesLoading,
  voiceLanguagesError,
}) {
  return (
    <div className="space-y-10">
      <HeroWelcome
        t={t}
        voiceStatus={voiceStatus}
        voiceLanguage={voiceLanguage}
        setVoiceLanguage={setVoiceLanguage}
        voiceLanguages={voiceLanguages}
        voiceLanguagesLoading={voiceLanguagesLoading}
        voiceLanguagesError={voiceLanguagesError}
      />

      <section id="services" aria-labelledby="services-heading">
        <div className="mb-6 flex flex-col gap-1">
          <h2
            id="services-heading"
            className="text-2xl font-bold tracking-tight text-navy-950"
          >
            {t.services.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {t.services.sectionSubtitle}
          </p>
        </div>

        {loading && (
          <div
            role="status"
            className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm font-medium text-slate-600"
          >
            {t.services.loading}
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-semibold text-amber-950">
                  {t.services.errorTitle}
                </h3>
                <p className="mt-1 text-sm text-amber-900">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800 transition-colors"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>{t.services.retry}</span>
            </button>
          </div>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} t={t} />
            ))}
          </div>
        )}
      </section>

      <RecentActivity t={t} />

      <PrivacyNotice t={t} />
    </div>
  );
}
