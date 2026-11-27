import { MicOff, Radio } from "lucide-react";

export function VoiceConsole({ t, voiceStatus }) {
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

        <p
          id="voice-console-hint"
          className="mt-4 max-w-md text-sm leading-relaxed text-slate-600"
        >
          {t.hero.voiceHint}
        </p>

        {voiceStatus && (
          <dl className="mt-4 grid w-full max-w-md grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-xs">
            <div>
              <dt className="font-medium text-slate-500">ASR / Speech Input</dt>
              <dd className="mt-0.5 font-semibold text-navy-900 capitalize">
                {voiceStatus.asr_provider || "unconfigured"}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">TTS / Voice Output</dt>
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
