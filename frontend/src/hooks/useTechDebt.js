// src/hooks/useTechDebt.js
import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTechDebtStore } from "../store/techDebtStore";
import techDebtService from "../services/techDebtService";
import {
  techDebtCreateSchema,
  techDebtUpdateSchema,
  techDebtStatusSchema,
  techDebtFilterSchema,
  validateForm,
} from "../utils/techDebtValidation";

export const useTechDebt = () => {
  const queryClient = useQueryClient();
  const store = useTechDebtStore();

  // Tracks the query most recently requested via the `getX` wrapper methods.
  // The actual useQuery calls live at the top level of this hook (React Query
  // hooks must never be called inside callbacks or effects), so the wrappers
  // below simply activate the matching query.
  const [active, setActive] = useState({
    type: null,
    projectId: null,
    itemId: null,
    params: {},
  });

  // Query Keys
  const TD_KEYS = {
    items: (projectId, params) => ["techDebt", "items", projectId, params],
    item: (id) => ["techDebt", "item", id],
    overview: (projectId) => ["techDebt", "overview", projectId],
    score: (projectId) => ["techDebt", "score", projectId],
    statistics: (projectId) => ["techDebt", "statistics", projectId],
    suggestions: (projectId) => ["techDebt", "suggestions", projectId],
    globalStats: (params) => ["techDebt", "globalStats", params],
  };

  // ============ Queries (defined unconditionally at hook top level) ============

  const itemParams = techDebtFilterSchema.cast(active.params || {});
  const globalStatsParams = { page: 1, limit: 20, ...(active.params || {}) };

  // Get tech debt items query
  const itemsQuery = useQuery({
    queryKey: TD_KEYS.items(active.projectId || "", itemParams),
    queryFn: () => techDebtService.getItems(active.projectId, itemParams),
    enabled: active.type === "items" && !!active.projectId,
  });

  // Get single tech debt item query
  const itemQuery = useQuery({
    queryKey: TD_KEYS.item(active.itemId || ""),
    queryFn: () => techDebtService.getItem(active.itemId),
    enabled: active.type === "item" && !!active.itemId,
  });

  // Get overview query
  const overviewQuery = useQuery({
    queryKey: TD_KEYS.overview(active.projectId || ""),
    queryFn: () => techDebtService.getOverview(active.projectId),
    enabled: active.type === "overview" && !!active.projectId,
  });

  // Get score query
  const scoreQuery = useQuery({
    queryKey: TD_KEYS.score(active.projectId || ""),
    queryFn: () => techDebtService.getScore(active.projectId),
    enabled: active.type === "score" && !!active.projectId,
  });

  // Get statistics query
  const statisticsQuery = useQuery({
    queryKey: TD_KEYS.statistics(active.projectId || ""),
    queryFn: () => techDebtService.getStatistics(active.projectId),
    enabled: active.type === "statistics" && !!active.projectId,
  });

  // Get refactoring suggestions query
  const suggestionsQuery = useQuery({
    queryKey: TD_KEYS.suggestions(active.projectId || ""),
    queryFn: () => techDebtService.getRefactoringSuggestions(active.projectId),
    enabled: active.type === "suggestions" && !!active.projectId,
  });

  // Get global stats query (across all projects)
  const globalStatsQuery = useQuery({
    queryKey: TD_KEYS.globalStats(globalStatsParams),
    queryFn: () => techDebtService.getGlobalStats(globalStatsParams),
    enabled: active.type === "globalStats",
  });

  // ============ Query -> Store sync (React Query v5 removed onSuccess/onError) ============

  useEffect(() => {
    const response = itemsQuery.data;
    if (response?.success) {
      store.setItems(response.data, response.meta);
      store.setPagination({
        page: itemParams.page || 1,
        limit: itemParams.limit || 20,
      });
    }
  }, [itemsQuery.data]);

  useEffect(() => {
    if (itemsQuery.isError && itemsQuery.error) {
      store.setError(
        itemsQuery.error?.response?.data?.message ||
          itemsQuery.error.message ||
          "Failed to fetch tech debt items"
      );
    }
  }, [itemsQuery.isError, itemsQuery.error]);

  useEffect(() => {
    const response = itemQuery.data;
    if (response?.success) {
      store.setCurrentItem(response.data);
    }
  }, [itemQuery.data]);

  useEffect(() => {
    if (itemQuery.isError && itemQuery.error) {
      store.setError(
        itemQuery.error?.response?.data?.message ||
          itemQuery.error.message ||
          "Failed to fetch tech debt item"
      );
    }
  }, [itemQuery.isError, itemQuery.error]);

  useEffect(() => {
    const response = overviewQuery.data;
    if (response?.success) {
      store.setOverview(response.data);
    }
  }, [overviewQuery.data]);

  useEffect(() => {
    if (overviewQuery.isError && overviewQuery.error) {
      store.setError(
        overviewQuery.error?.response?.data?.message ||
          overviewQuery.error.message ||
          "Failed to fetch overview"
      );
    }
  }, [overviewQuery.isError, overviewQuery.error]);

  useEffect(() => {
    const response = scoreQuery.data;
    if (response?.success) {
      store.setScore(response.data);
    }
  }, [scoreQuery.data]);

  useEffect(() => {
    if (scoreQuery.isError && scoreQuery.error) {
      store.setError(
        scoreQuery.error?.response?.data?.message ||
          scoreQuery.error.message ||
          "Failed to fetch score"
      );
    }
  }, [scoreQuery.isError, scoreQuery.error]);

  useEffect(() => {
    const response = statisticsQuery.data;
    if (response?.success) {
      store.setStatistics(response.data);
    }
  }, [statisticsQuery.data]);

  useEffect(() => {
    if (statisticsQuery.isError && statisticsQuery.error) {
      store.setError(
        statisticsQuery.error?.response?.data?.message ||
          statisticsQuery.error.message ||
          "Failed to fetch statistics"
      );
    }
  }, [statisticsQuery.isError, statisticsQuery.error]);

  useEffect(() => {
    const response = suggestionsQuery.data;
    if (response?.success) {
      store.setSuggestions(response.data);
    }
  }, [suggestionsQuery.data]);

  useEffect(() => {
    if (suggestionsQuery.isError && suggestionsQuery.error) {
      store.setError(
        suggestionsQuery.error?.response?.data?.message ||
          suggestionsQuery.error.message ||
          "Failed to fetch suggestions"
      );
    }
  }, [suggestionsQuery.isError, suggestionsQuery.error]);

  useEffect(() => {
    const response = globalStatsQuery.data;
    if (response?.success) {
      store.setGlobalStats(response.data);
      // Update pagination if needed (backend exposes `totalPages`)
      if (response.data?.latest?.pagination) {
        store.setPagination({
          page: response.data.latest.pagination.page || globalStatsParams.page,
          limit:
            response.data.latest.pagination.limit || globalStatsParams.limit,
          total: response.data.latest.pagination.total || 0,
          pages: response.data.latest.pagination.totalPages || 0,
        });
      }
    }
  }, [globalStatsQuery.data]);

  useEffect(() => {
    if (globalStatsQuery.isError && globalStatsQuery.error) {
      store.setError(
        globalStatsQuery.error?.response?.data?.message ||
          globalStatsQuery.error.message ||
          "Failed to fetch global statistics"
      );
    }
  }, [globalStatsQuery.isError, globalStatsQuery.error]);

  // ============ Mutations ============

  // Create tech debt item mutation
  const createItemMutation = useMutation({
    mutationFn: ({ projectId, data }) => {
      return validateForm(techDebtCreateSchema, data).then((validation) => {
        if (!validation.isValid) {
          throw new Error(JSON.stringify(validation.errors));
        }
        return techDebtService.createItem(projectId, data);
      });
    },
    onSuccess: (response) => {
      if (response.success) {
        store.addItem(response.data);
        queryClient.invalidateQueries({ queryKey: ["techDebt", "items"] });
        queryClient.invalidateQueries({ queryKey: ["techDebt", "overview"] });
        queryClient.invalidateQueries({ queryKey: ["techDebt", "score"] });
        queryClient.invalidateQueries({ queryKey: ["techDebt", "statistics"] });
        queryClient.invalidateQueries({
          queryKey: ["techDebt", "globalStats"],
        });
      }
    },
    onError: (error) => {
      let message = error.message;
      try {
        const errors = JSON.parse(error.message);
        message = Object.values(errors).join(", ");
      } catch {
        // Use error message as is
      }
      store.setError(message || "Failed to create tech debt item");
    },
  });

  // Update tech debt item mutation
  const updateItemMutation = useMutation({
    mutationFn: ({ id, data }) => {
      return validateForm(techDebtUpdateSchema, data).then((validation) => {
        if (!validation.isValid) {
          throw new Error(JSON.stringify(validation.errors));
        }
        return techDebtService.updateItem(id, data);
      });
    },
    onSuccess: (response) => {
      if (response.success) {
        store.updateItem(response.data.id, response.data);
        queryClient.invalidateQueries({ queryKey: ["techDebt", "items"] });
        queryClient.invalidateQueries({
          queryKey: ["techDebt", "item", response.data.id],
        });
        queryClient.invalidateQueries({ queryKey: ["techDebt", "overview"] });
        queryClient.invalidateQueries({ queryKey: ["techDebt", "score"] });
        queryClient.invalidateQueries({ queryKey: ["techDebt", "statistics"] });
        queryClient.invalidateQueries({
          queryKey: ["techDebt", "globalStats"],
        });
      }
    },
    onError: (error) => {
      let message = error.message;
      try {
        const errors = JSON.parse(error.message);
        message = Object.values(errors).join(", ");
      } catch {
        // Use error message as is
      }
      store.setError(message || "Failed to update tech debt item");
    },
  });

  // Update status mutation
  const updateStatusMutation = useMutation({
    mutationFn: ({ id, data }) => {
      return validateForm(techDebtStatusSchema, data).then((validation) => {
        if (!validation.isValid) {
          throw new Error(JSON.stringify(validation.errors));
        }
        return techDebtService.updateStatus(id, data);
      });
    },
    onSuccess: (response) => {
      if (response.success) {
        store.updateItem(response.data.id, response.data);
        queryClient.invalidateQueries({ queryKey: ["techDebt", "items"] });
        queryClient.invalidateQueries({
          queryKey: ["techDebt", "item", response.data.id],
        });
        queryClient.invalidateQueries({ queryKey: ["techDebt", "overview"] });
        queryClient.invalidateQueries({ queryKey: ["techDebt", "score"] });
        queryClient.invalidateQueries({ queryKey: ["techDebt", "statistics"] });
        queryClient.invalidateQueries({
          queryKey: ["techDebt", "globalStats"],
        });
      }
    },
    onError: (error) => {
      store.setError(error.message || "Failed to update status");
    },
  });

  // Delete tech debt item mutation
  const deleteItemMutation = useMutation({
    mutationFn: (id) => techDebtService.deleteItem(id),
    onSuccess: (_, id) => {
      store.removeItem(id);
      queryClient.invalidateQueries({ queryKey: ["techDebt", "items"] });
      queryClient.invalidateQueries({ queryKey: ["techDebt", "overview"] });
      queryClient.invalidateQueries({ queryKey: ["techDebt", "score"] });
      queryClient.invalidateQueries({ queryKey: ["techDebt", "statistics"] });
      queryClient.invalidateQueries({ queryKey: ["techDebt", "globalStats"] });
    },
    onError: (error) => {
      store.setError(error.message || "Failed to delete tech debt item");
    },
  });

  // ============ API Methods ============

  // These are plain (non-hook) methods that activate the matching top-level
  // query above; results are synced to the store by the effects above.

  const getItems = (projectId, params = {}) => {
    store.clearError();
    setActive({ type: "items", projectId, itemId: null, params });
  };

  const getItem = (id) => {
    store.clearError();
    setActive({ type: "item", projectId: null, itemId: id, params: {} });
  };

  const getOverview = (projectId) => {
    store.clearError();
    setActive({ type: "overview", projectId, itemId: null, params: {} });
  };

  const getScore = (projectId) => {
    store.clearError();
    setActive({ type: "score", projectId, itemId: null, params: {} });
  };

  const getStatistics = (projectId) => {
    store.clearError();
    setActive({ type: "statistics", projectId, itemId: null, params: {} });
  };

  const getSuggestions = (projectId) => {
    store.clearError();
    setActive({ type: "suggestions", projectId, itemId: null, params: {} });
  };

  // Get global stats
  const getGlobalStats = (params = {}) => {
    store.clearError();
    setActive({ type: "globalStats", projectId: null, itemId: null, params });
  };

  const createItem = async (projectId, data) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await createItemMutation.mutateAsync({ projectId, data });
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  const updateItem = async (id, data) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await updateItemMutation.mutateAsync({ id, data });
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  const updateStatus = async (id, data) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await updateStatusMutation.mutateAsync({ id, data });
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  const deleteItem = async (id) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await deleteItemMutation.mutateAsync(id);
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  // ============ Store Actions ============

  const clearError = () => store.clearError();
  const clearTechDebt = () => store.clearTechDebt();
  const reset = () => store.reset();
  const setFilters = (filters) => store.setFilters(filters);

  return {
    // State from store
    items: store.items,
    currentItem: store.currentItem,
    overview: store.overview,
    score: store.score,
    statistics: store.statistics,
    globalStats: store.globalStats,
    suggestions: store.suggestions,
    isLoading: store.isLoading,
    error: store.error,
    pagination: store.pagination,
    filters: store.filters,

    // Query loading states
    isItemsLoading: itemsQuery.isLoading,
    isItemLoading: itemQuery.isLoading,
    isOverviewLoading: overviewQuery.isLoading,
    isScoreLoading: scoreQuery.isLoading,
    isStatisticsLoading: statisticsQuery.isLoading,
    isSuggestionsLoading: suggestionsQuery.isLoading,
    isGlobalStatsLoading: globalStatsQuery.isLoading,

    // Mutation loading states
    isCreating: createItemMutation.isPending,
    isUpdating: updateItemMutation.isPending,
    isUpdatingStatus: updateStatusMutation.isPending,
    isDeleting: deleteItemMutation.isPending,

    // Query methods
    getItems,
    getItem,
    getOverview,
    getScore,
    getStatistics,
    getSuggestions,
    getGlobalStats,

    // Mutation methods
    createItem,
    updateItem,
    updateStatus,
    deleteItem,

    // Store actions
    clearError,
    clearTechDebt,
    reset,
    setFilters,
  };
};

export default useTechDebt;
