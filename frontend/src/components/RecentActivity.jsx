import { Clock } from "lucide-react";

export function RecentActivity({ t }) {
  return (
    <section
      aria-labelledby="recent-activity-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-1">
        <h2
          id="recent-activity-heading"
          className="text-xl font-bold text-navy-900"
        >
          {t.activity.sectionTitle}
        </h2>
        <p className="text-sm text-slate-600">{t.activity.sectionSubtitle}</p>
      </div>

      <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-slate-200 text-navy-700 shadow-sm">
          <Clock className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-navy-900">
          {t.activity.emptyTitle}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          {t.activity.emptyDescription}
        </p>
      </div>
    </section>
  );
}
