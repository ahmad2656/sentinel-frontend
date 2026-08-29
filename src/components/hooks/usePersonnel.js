import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import {
  getAllPersonnel,
  createPersonnel,
  updatePersonnel,
  deletePersonnel,
  getCategoryDistribution,
} from "../../api/personnelApi";

const usePersonnel = () => {
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [distribution, setDistribution] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    rank: "",
    status: "",
    page: 1,
    limit: 10,
  });

  const fetchPersonnel = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getAllPersonnel(filters);
      setData(result.data.data);
      setPagination(result.data.pagination);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchDistribution = useCallback(async () => {
    try {
      const result = await getCategoryDistribution();
      setDistribution(result.data);
    } catch (error) {
      toast.error(error.message);
    }
  }, []);

  useEffect(() => {
    fetchPersonnel();
  }, [fetchPersonnel]);

  useEffect(() => {
    fetchDistribution();
  }, [fetchDistribution]);

  const addPersonnel = async (payload) => {
    try {
      await createPersonnel(payload);
      toast.success("Soldier added successfully");
      await fetchPersonnel();
      await fetchDistribution();
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  const editPersonnel = async (id, payload) => {
    try {
      await updatePersonnel(id, payload);
      toast.success("Soldier updated successfully");
      await fetchPersonnel();
      await fetchDistribution();
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  const removePersonnel = async (id) => {
    try {
      await deletePersonnel(id);
      toast.success("Soldier removed successfully");
      await fetchPersonnel();
      await fetchDistribution();
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  };

  const goToPage = (page) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  return {
    data,
    pagination,
    distribution,
    loading,
    filters,
    addPersonnel,
    editPersonnel,
    removePersonnel,
    updateFilters,
    goToPage,
    refetch: fetchPersonnel,
  };
};

export default usePersonnel;