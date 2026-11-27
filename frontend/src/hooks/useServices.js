import { useCallback, useEffect, useState } from "react";
import { fetchApiInfo, fetchHealth, fetchServices } from "../services/api";

export function useServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [backendStatus, setBackendStatus] = useState("checking");
  const [voiceStatus, setVoiceStatus] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    setBackendStatus("checking");

    try {
      const [servicesData, healthData, apiInfoData] = await Promise.all([
        fetchServices(),
        fetchHealth().catch(() => null),
        fetchApiInfo().catch(() => null),
      ]);

      setServices(Array.isArray(servicesData?.services) ? servicesData.services : []);
      setBackendStatus(healthData?.status === "ok" ? "connected" : "offline");
      if (apiInfoData?.voice_status) {
        setVoiceStatus(apiInfoData.voice_status);
      }
    } catch (err) {
      setError(err.message || "Unable to connect to JanSahayak backend.");
      setBackendStatus("offline");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {
    services,
    loading,
    error,
    backendStatus,
    voiceStatus,
    reload: load,
  };
}
