// src/hooks/useGithubDashboard.js
import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useGithubDashboardStore } from "../store/githubDashboardStore";
import githubService from "../services/GitHubService";

export const useGithubDashboard = (params = {}) => {
  const queryClient = useQueryClient();
  const store = useGithubDashboardStore();

  const { page = 1, limit = 20 } = params;
  const queryParams = { page, limit };

  const GITHUB_DASHBOARD_KEYS = {
    stats: (keyParams) => ["githubDashboard", "stats", keyParams],
  };

  // ============ Query (defined unconditionally at hook top level) ============

  const statsQuery = useQuery({
    queryKey: GITHUB_DASHBOARD_KEYS.stats(queryParams),
    queryFn: () => githubService.getDashboardStats(queryParams),
    enabled: true,
  });

  // ============ Query -> Store sync (React Query v5 removed onSuccess/onError) ============

  useEffect(() => {
    const response = statsQuery.data;
    if (response?.success) {
      store.setStats(response.data);
      if (response.data?.activity) {
        store.setActivity(
          response.data.activity || [],
          response.data.pagination || {}
        );
      }
    }
  }, [statsQuery.data]);

  useEffect(() => {
    if (statsQuery.isError && statsQuery.error) {
      store.setError(
        statsQuery.error?.response?.data?.message ||
          statsQuery.error.message ||
          "Failed to fetch GitHub dashboard statistics"
      );
    }
  }, [statsQuery.isError, statsQuery.error]);

  // ============ API Methods ============

  const refetch = () => {
    store.clearError();
    queryClient.invalidateQueries({ queryKey: ["githubDashboard"] });
    return statsQuery.refetch();
  };

  // ============ Store Actions ============

  const clearError = () => store.clearError();
  const reset = () => store.reset();
  const setFilters = (filters) => store.setFilters(filters);

  return {
    // State from store
    stats: store.stats,
    activity: store.activity,
    pagination: store.pagination,
    isLoading: statsQuery.isLoading,
    isFetching: statsQuery.isFetching,
    error: store.error,
    generatedAt: store.generatedAt,
    filters: store.filters,

    // Query
    refetch,

    // Store actions
    clearError,
    reset,
    setFilters,
  };
};

export default useGithubDashboard;
