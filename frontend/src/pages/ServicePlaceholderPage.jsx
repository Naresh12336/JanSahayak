import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Info } from "lucide-react";
import { fetchServiceBySlug } from "../services/api";

export function ServicePlaceholderPage({ t, services }) {
  const { slug } = useParams();
  const cachedService = services.find((item) => item.slug === slug) || null;
  const [service, setService] = useState(cachedService);
  const [loading, setLoading] = useState(!cachedService);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (cachedService) {
      setService(cachedService);
      setLoading(false);
      setNotFound(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    fetchServiceBySlug(slug)
      .then((data) => {
        if (!cancelled) {
          setService(data);
          setNotFound(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setNotFound(true);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug, cachedService]);

  const localized = service ? t.services.items?.[service.slug] : null;
  const title = localized?.name || service?.name;
  const category = localized?.category || service?.category;
  const summary = localized?.summary || service?.summary;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-civic-700 hover:text-navy-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t.detail.backToDashboard}</span>
      </Link>

      {loading && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          {t.services.loading}
        </div>
      )}

      {!loading && notFound && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-xl font-bold text-navy-900">
            {t.detail.notFoundTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{t.detail.notFoundBody}</p>
        </div>
      )}

      {!loading && !notFound && service && (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-civic-700">
              {category}
            </span>
            <span className="inline-flex items-center rounded-full bg-civic-50 border border-civic-200 px-3 py-1 text-xs font-semibold text-civic-700">
              {t.services.placeholderBadge}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-bold text-navy-950 sm:text-3xl">
            {title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-slate-700">
            {summary}
          </p>

          <div
            role="note"
            className="mt-6 flex items-start gap-3 rounded-xl border border-civic-200 bg-civic-50/70 p-4"
          >
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-civic-700"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-sm font-semibold text-navy-900">
                {t.detail.foundationNoticeTitle}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {t.detail.foundationNoticeBody}
              </p>
            </div>
          </div>

          {Array.isArray(service.capabilities_planned) &&
            service.capabilities_planned.length > 0 && (
              <div className="mt-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  {t.detail.plannedCapabilities}
                </h2>
                <ul className="mt-3 space-y-2">
                  {service.capabilities_planned.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-civic-600"
                        aria-hidden="true"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          <dl className="mt-6 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-500">
                {t.detail.category}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">
                {category}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">
                {t.detail.supportedLanguages}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">
                English, हिन्दी (Hindi), मराठी (Marathi)
              </dd>
            </div>
          </dl>
        </article>
      )}
    </div>
  );
}
