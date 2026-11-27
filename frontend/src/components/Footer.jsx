import { Link } from "react-router-dom";

export function Footer({ t }) {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>{t.footer.note}</p>
        <div className="flex items-center gap-4">
          <Link
            to="/privacy"
            className="font-medium text-navy-800 hover:text-civic-700"
          >
            {t.footer.privacyLink}
          </Link>
        </div>
      </div>
    </footer>
  );
}
