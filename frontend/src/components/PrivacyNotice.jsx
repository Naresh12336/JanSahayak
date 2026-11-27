import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export function PrivacyNotice({ t, showReadMore = true }) {
  return (
    <section
      aria-labelledby="privacy-heading"
      className="rounded-2xl border border-navy-900/10 bg-navy-950 p-6 text-white shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-civic-600/25 text-civic-200 border border-civic-500/30">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="privacy-heading" className="text-xl font-bold text-white">
              {t.privacy.sectionTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              {t.privacy.sectionSubtitle}
            </p>
          </div>
        </div>

        {showReadMore && (
          <Link
            to="/privacy"
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20 transition-colors"
          >
            {t.privacy.readMore}
          </Link>
        )}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {t.privacy.points.map((point) => (
          <div
            key={point.title}
            className="rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <h3 className="text-sm font-semibold text-civic-100">
              {point.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {point.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
