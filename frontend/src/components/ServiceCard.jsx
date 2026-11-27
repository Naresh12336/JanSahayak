import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarClock,
  FileCheck2,
  FileText,
  FolderCheck,
  Landmark,
  MessageSquareWarning,
} from "lucide-react";

const ICON_MAP = {
  "government-application-assistant": FileText,
  "civic-grievance-assistant": MessageSquareWarning,
  "record-and-transaction-verification": FileCheck2,
  "scheme-discovery-and-registration": Landmark,
  "identity-and-document-manager": FolderCheck,
  "government-obligations-and-benefits-tracker": CalendarClock,
};

export function ServiceCard({ service, t }) {
  const Icon = ICON_MAP[service.slug] || FileText;
  const localized = t.services.items?.[service.slug];
  const title = localized?.name || service.name;
  const category = localized?.category || service.category;
  const summary = localized?.summary || service.summary;

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-civic-500 hover:shadow-md focus-visible:ring-2 focus-visible:ring-civic-600"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-civic-50 text-navy-900 border border-civic-100 group-hover:bg-navy-900 group-hover:text-white transition-colors">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {t.services.placeholderBadge}
          </span>
        </div>

        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-civic-700">
          {category}
        </p>

        <h3 className="mt-1.5 text-lg font-bold text-navy-900 group-hover:text-civic-700 transition-colors">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">{summary}</p>
      </div>

      <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-civic-700">
        <span>{t.services.openPlaceholder}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
