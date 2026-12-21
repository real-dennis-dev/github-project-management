import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useProgressTimelineStore } from "../store/progressTimelineStore";
import progressService from "../services/progressService";

export const useProgressTimeline = (initialParams = {}) => {
  const queryClient = useQueryClient();
  const store = useProgressTimelineStore();
  const [params, setParams] = useState(initialParams);

  const PT_KEYS = {
    stats: (queryParams) => ["progressTimeline", "stats", queryParams],
  };

  // Call useQuery directly at the top level of the custom hook
  const statsQuery = useQuery({
    queryKey: PT_KEYS.stats(params),
    queryFn: () => progressService.getGlobalStats(params),
    enabled: true,
  });

  // Sync query results to the Zustand store (the dashboard component reads
  // globalStats/projects/chartData/meta from the store). The service resolves
  // to the API envelope { success, data: { globalStats, projects, chartData, meta } }.
  useEffect(() => {
    const response = statsQuery.data;
    if (response?.success && response.data) {
      store.setStats(response.data);
    }
  }, [statsQuery.data]);

  useEffect(() => {
    if (statsQuery.isError && statsQuery.error) {
      store.setError(
        statsQuery.error?.response?.data?.message ||
          statsQuery.error.message ||
          "Failed to fetch progress timeline stats"
      );
    }
  }, [statsQuery.isError, statsQuery.error]);

  const fetchStats = (newParams = {}) => {
    store.clearError();
    setParams(newParams);
  };

  const refetch = () => {
    store.clearError();
    return queryClient.invalidateQueries({ queryKey: ["progressTimeline"] });
  };

  return {
    // Data & Query state
    statsData: statsQuery.data,
    isFetching: statsQuery.isFetching,
    isLoading: statsQuery.isLoading,
    error: statsQuery.error?.message || store.error,

    // Store state
    globalStats: store.globalStats,
    projects: store.projects,
    chartData: store.chartData,
    meta: store.meta,
    pagination: store.pagination,
    filters: store.filters,

    // Actions
    fetchStats,
    refetch,
    clearError: store.clearError,
    reset: store.reset,
    setFilters: store.setFilters,
  };
};

export default useProgressTimeline;
