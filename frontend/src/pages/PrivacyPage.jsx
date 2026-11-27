import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PrivacyNotice } from "../components/PrivacyNotice";

export function PrivacyPage({ t }) {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-civic-700 hover:text-navy-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t.detail.backToDashboard}</span>
      </Link>

      <PrivacyNotice t={t} showReadMore={false} />
    </div>
  );
}
