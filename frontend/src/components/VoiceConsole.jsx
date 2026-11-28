
import { MicOff, Radio } from "lucide-react";

export function VoiceConsole({
  t,
  voiceStatus,
  voiceLanguage,
  setVoiceLanguage,
  voiceLanguages = [],
  voiceLanguagesLoading = false,
  voiceLanguagesError = null,
}) {
  function getLanguageStatus(language) {
    if (language.asr_available && language.tts_available) {
      return "ASR and TTS available";
    }

    if (language.asr_available) {
      return "ASR available";
    }

    if (language.tts_available) {
      return "TTS available";
    }

    return "Catalogue only";
  }

  return (
    <section
      aria-labelledby="voice-console-heading"
      className="rounded-2xl border border-civic-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-civic-200 bg-civic-50 px-3.5 py-1 text-xs font-semibold text-civic-700">
          <Radio className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.hero.voiceStatusBadge}</span>
        </div>

        <h2
          id="voice-console-heading"
          className="mt-4 text-lg font-semibold text-navy-900"
        >
          {t.hero.voiceTitle}
        </h2>

        <div className="mt-6 flex flex-col items-center">
          <button
            type="button"
            disabled
            aria-disabled="true"
            aria-describedby="voice-console-hint"
            className="group relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-civic-100 bg-navy-900 text-white shadow-md opacity-90 cursor-not-allowed"
          >
            <span
              className="absolute -inset-2 rounded-full border border-dashed border-civic-300"
              aria-hidden="true"
            />
            <MicOff className="h-9 w-9 text-civic-100" aria-hidden="true" />
            <span className="sr-only">{t.hero.voiceButtonLabel}</span>
          </button>

          <span className="mt-4 inline-flex items-center rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-navy-800">
            {t.hero.voiceButtonLabel}
          </span>
        </div>

        <div className="mt-6 w-full max-w-md text-left">
          <label
            htmlFor="jansahayak-voice-language"
            className="mb-2 block text-sm font-semibold text-navy-900"
          >
            Preferred voice language
          </label>

          <select
            id="jansahayak-voice-language"
            value={voiceLanguage}
            onChange={(event) => setVoiceLanguage(event.target.value)}
            disabled={voiceLanguagesLoading || voiceLanguages.length === 0}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-civic-500 focus:outline-none focus:ring-2 focus:ring-civic-100 disabled:cursor-not-allowed disabled:bg-slate-100"
          >
            {voiceLanguages.map((language) => (
              <option key={language.code} value={language.code}>
                {language.native_name} ({language.name}) —{" "}
                {getLanguageStatus(language)}
              </option>
            ))}
          </select>

          {voiceLanguagesLoading && (
            <p className="mt-2 text-xs text-slate-500" role="status">
              Loading language catalogue...
            </p>
          )}

          {voiceLanguagesError && (
            <p className="mt-2 text-xs text-amber-700" role="alert">
              Unable to load the language catalogue: {voiceLanguagesError}
            </p>
          )}

          {!voiceLanguagesLoading &&
            !voiceLanguagesError &&
            voiceLanguages.length > 0 && (
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                Languages listed here are part of the catalogue. Speech
                recognition and voice output are not necessarily available
                for every language.
              </p>
            )}
        </div>

        <p
          id="voice-console-hint"
          className="mt-4 max-w-md text-sm leading-relaxed text-slate-600"
        >
          {t.hero.voiceHint}
        </p>

        {voiceStatus && (
          <dl className="mt-4 grid w-full max-w-md grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-xs">
            <div>
              <dt className="font-medium text-slate-500">
                ASR / Speech Input
              </dt>
              <dd className="mt-0.5 font-semibold text-navy-900 capitalize">
                {voiceStatus.asr_provider || "unconfigured"}
              </dd>
            </div>

            <div>
              <dt className="font-medium text-slate-500">
                TTS / Voice Output
              </dt>
              <dd className="mt-0.5 font-semibold text-navy-900 capitalize">
                {voiceStatus.tts_provider || "unconfigured"}
              </dd>
            </div>
          </dl>
        )}

        <p className="mt-3 text-xs font-medium text-slate-500">
          {t.hero.voiceNote}
        </p>
      </div>
    </section>
  );
}
