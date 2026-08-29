import { useState, useEffect, useCallback } from "react";
import { getInsights } from "../../api/insightsApi";

const useInsights = () => {
  const [summary, setSummary] = useState("");
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchInsights = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getInsights();
      setSummary(result.data.summary);
      setStats(result.data.stats);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInsights();
  }, [fetchInsights]);

  return {
    summary,
    stats,
    loading,
    error,
    refetch: fetchInsights,
  };
};

export default useInsights;