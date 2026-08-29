import { useState, useEffect, useCallback } from "react";
import { getRecentActivities } from "../../api/activityLogApi";

const useActivityLog = () => {
  const [activities, setActivities] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const fetchActivities = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getRecentActivities({ page, limit: 15 });
      setActivities(result.data.data);
      setPagination(result.data.pagination);
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchActivities();
  }, [fetchActivities]);

  return {
    activities,
    pagination,
    loading,
    page,
    setPage,
    refetch: fetchActivities,
  };
};

export default useActivityLog;