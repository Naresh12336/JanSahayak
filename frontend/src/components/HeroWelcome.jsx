
import { VoiceConsole } from "./VoiceConsole";

export function HeroWelcome({
  t,
  voiceStatus,
  voiceLanguage,
  setVoiceLanguage,
  voiceLanguages,
  voiceLanguagesLoading,
  voiceLanguagesError,
}) {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-civic-50/50 to-slate-100 p-6 shadow-sm sm:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center rounded-full bg-navy-900 px-3.5 py-1 text-xs font-semibold tracking-wide text-white">
            {t.hero.badge}
          </div>

          <h1
            id="welcome-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl lg:leading-tight"
          >
            {t.hero.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            {t.hero.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-navy-800">
            <span className="rounded-md border border-slate-200 bg-white px-3 py-1.5">
              {voiceLanguagesLoading
                ? "Loading language catalogue..."
                : `${voiceLanguages.length} languages in catalogue`}
            </span>

            <span className="rounded-md border border-slate-200 bg-white px-3 py-1.5">
              English · हिन्दी · मराठी interface
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <VoiceConsole
            t={t}
            voiceStatus={voiceStatus}
            voiceLanguage={voiceLanguage}
            setVoiceLanguage={setVoiceLanguage}
            voiceLanguages={voiceLanguages}
            voiceLanguagesLoading={voiceLanguagesLoading}
            voiceLanguagesError={voiceLanguagesError}
          />
        </div>
      </div>
    </section>
  );
}
