import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { useLanguage } from "./hooks/useLanguage";
import { useServices } from "./hooks/useServices";
import { DashboardPage } from "./pages/DashboardPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { ServicePlaceholderPage } from "./pages/ServicePlaceholderPage";

export default function App() {
  const { language, setLanguage, t, supportedLanguages } = useLanguage();
  const { services, loading, error, backendStatus, voiceStatus, reload } =
    useServices();

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Navbar
          t={t}
          language={language}
          setLanguage={setLanguage}
          supportedLanguages={supportedLanguages}
          backendStatus={backendStatus}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <Routes>
            <Route
              path="/"
              element={
                <DashboardPage
                  t={t}
                  services={services}
                  loading={loading}
                  error={error}
                  voiceStatus={voiceStatus}
                  onRetry={reload}
                />
              }
            />
            <Route
              path="/services/:slug"
              element={<ServicePlaceholderPage t={t} services={services} />}
            />
            <Route path="/privacy" element={<PrivacyPage t={t} />} />
            <Route
              path="*"
              element={
                <DashboardPage
                  t={t}
                  services={services}
                  loading={loading}
                  error={error}
                  voiceStatus={voiceStatus}
                  onRetry={reload}
                />
              }
            />
          </Routes>
        </main>

        <Footer t={t} />
      </div>
    </BrowserRouter>
  );
}
