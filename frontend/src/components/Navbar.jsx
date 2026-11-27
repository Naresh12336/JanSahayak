import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logoUrl from "../assets/logo.svg";
import { LanguageSelector } from "./LanguageSelector";

export function Navbar({
  t,
  language,
  setLanguage,
  supportedLanguages,
  backendStatus,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const statusStyles = {
    connected: "bg-emerald-50 text-emerald-800 border-emerald-200",
    checking: "bg-slate-100 text-slate-700 border-slate-200",
    offline: "bg-amber-50 text-amber-900 border-amber-200",
  };

  const statusText = {
    connected: t.status.backendConnected,
    checking: t.status.backendChecking,
    offline: t.status.backendOffline,
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors px-3 py-2 rounded-md ${
      isActive
        ? "bg-civic-50 text-civic-700"
        : "text-slate-700 hover:text-navy-900 hover:bg-slate-100"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 focus-visible:rounded-lg"
          aria-label={`${t.brandName} — ${t.brandTagline}`}
        >
          <img
            src={logoUrl}
            alt="JanSahayak logo"
            className="h-10 w-10 shrink-0 rounded-xl shadow-sm"
          />
          <div>
            <span className="block text-lg font-bold tracking-tight text-navy-900">
              {t.brandName}
            </span>
            <span className="hidden sm:block text-xs font-medium text-slate-600">
              {t.brandTagline}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          <NavLink to="/" end className={navLinkClass}>
            {t.nav.dashboard}
          </NavLink>
          <a
            href="/#services"
            className="text-sm font-medium text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors px-3 py-2 rounded-md"
          >
            {t.nav.services}
          </a>
          <NavLink to="/privacy" className={navLinkClass}>
            {t.nav.privacy}
          </NavLink>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
              statusStyles[backendStatus] || statusStyles.checking
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                backendStatus === "connected"
                  ? "bg-emerald-600"
                  : backendStatus === "offline"
                    ? "bg-amber-600"
                    : "bg-slate-400 animate-pulse"
              }`}
              aria-hidden="true"
            />
            {statusText[backendStatus] || t.status.backendChecking}
          </span>

          <LanguageSelector
            language={language}
            onChange={setLanguage}
            supportedLanguages={supportedLanguages}
            label={t.nav.languageLabel}
          />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSelector
            language={language}
            onChange={setLanguage}
            supportedLanguages={supportedLanguages}
            label={t.nav.languageLabel}
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-navy-900 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              {t.nav.dashboard}
            </NavLink>
            <a
              href="/#services"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-navy-900 hover:bg-slate-100 px-3 py-2 rounded-md"
            >
              {t.nav.services}
            </a>
            <NavLink
              to="/privacy"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              {t.nav.privacy}
            </NavLink>
            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 px-3">
              <span>{statusText[backendStatus] || t.status.backendChecking}</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
