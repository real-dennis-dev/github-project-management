// src/hooks/useAIDashboard.js
import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAIDashboardStore } from "../store/aiDashboardStore";
import aiService from "../services/aiService";

export const useAIDashboard = (params = {}) => {
  const queryClient = useQueryClient();
  const store = useAIDashboardStore();

  const AI_DASHBOARD_KEYS = {
    stats: (keyParams) => ["aiDashboard", "stats", keyParams],
  };

  // ============ Query (defined unconditionally at hook top level) ============

  const statsQuery = useQuery({
    queryKey: AI_DASHBOARD_KEYS.stats(params),
    // Service resolves to the API envelope: { success, message, data }
    queryFn: () => aiService.getDashboardStats(params),
    enabled: true,
    staleTime: 1000 * 60, // 1 minute
  });

  // ============ Query -> Store sync (React Query v5 removed onSuccess/onError) ============
  // Unwrap the envelope's `data` object: { stats, activities, pagination, filters }

  useEffect(() => {
    const response = statsQuery.data;
    const data = response?.data;
    if (response?.success && data) {
      store.setStats(data);
      if (data.activities) {
        store.setActivities(data.activities || [], data.pagination || {});
      }
    }
  }, [statsQuery.data]);

  useEffect(() => {
    if (statsQuery.isError && statsQuery.error) {
      store.setError(
        statsQuery.error?.response?.data?.message ||
          statsQuery.error.message ||
          "Failed to fetch AI dashboard statistics"
      );
    }
  }, [statsQuery.isError, statsQuery.error]);

  // ============ API Methods ============

  const refetch = () => {
    store.clearError();
    queryClient.invalidateQueries({ queryKey: ["aiDashboard"] });
    return statsQuery.refetch();
  };

  // ============ Store Actions ============

  const clearError = () => store.clearError();
  const reset = () => store.reset();
  const setFilters = (filters) => store.setFilters(filters);

  return {
    // State from store
    stats: store.stats,
    activities: store.activities,
    pagination: store.pagination,
    isLoading: statsQuery.isLoading,
    isFetching: statsQuery.isFetching,
    error: store.error,
    filters: store.filters,

    // Query
    refetch,

    // Store actions
    clearError,
    reset,
    setFilters,
  };
};

export default useAIDashboard;
