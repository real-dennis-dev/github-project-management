// src/hooks/useExpenses.js
import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useExpenseStore } from "../store/expenseStore";
import expenseService from "../services/ExpenseService";
import {
  createExpenseSchema,
  updateExpenseSchema,
  expenseFiltersSchema,
  validateForm,
} from "../utils/expenseValidation";

export const useExpenses = () => {
  const queryClient = useQueryClient();
  const store = useExpenseStore();

  // Tracks the query most recently requested via the `getX` wrapper methods.
  // The actual useQuery calls live at the top level of this hook (React Query
  // hooks must never be called inside callbacks or effects), so the wrappers
  // below simply activate the matching query.
  const [active, setActive] = useState({
    type: null,
    projectId: null,
    expenseId: null,
    params: {},
  });

  // Query Keys
  const EXPENSE_KEYS = {
    all: ["expenses"],
    list: (projectId, params) => ["expenses", "list", projectId, params],
    detail: (id) => ["expenses", "detail", id],
    summary: (projectId, params) => ["expenses", "summary", projectId, params],
    categories: (projectId, params) => [
      "expenses",
      "categories",
      projectId,
      params,
    ],
    monthly: (projectId, params) => ["expenses", "monthly", projectId, params],
    statistics: (projectId) => ["expenses", "statistics", projectId],
    total: (projectId, params) => ["expenses", "total", projectId, params],
  };

  // ============ Queries (defined unconditionally at hook top level) ============

  const listParams = expenseFiltersSchema.cast(active.params || {});

  // Get expenses query
  const expensesQuery = useQuery({
    queryKey: EXPENSE_KEYS.list(active.projectId || "", listParams),
    queryFn: () => expenseService.getExpenses(active.projectId, listParams),
    enabled: active.type === "list" && !!active.projectId,
  });

  // Get single expense query
  const expenseQuery = useQuery({
    queryKey: EXPENSE_KEYS.detail(active.expenseId || ""),
    queryFn: () => expenseService.getExpense(active.expenseId),
    enabled: active.type === "detail" && !!active.expenseId,
  });

  // Get summary query
  const summaryQuery = useQuery({
    queryKey: EXPENSE_KEYS.summary(active.projectId || "", active.params || {}),
    queryFn: () =>
      expenseService.getSummary(active.projectId, active.params || {}),
    enabled: active.type === "summary" && !!active.projectId,
  });

  // Get categories query
  const categoriesQuery = useQuery({
    queryKey: EXPENSE_KEYS.categories(
      active.projectId || "",
      active.params || {}
    ),
    queryFn: () =>
      expenseService.getCategories(active.projectId, active.params || {}),
    enabled: active.type === "categories" && !!active.projectId,
  });

  // Get monthly query
  const monthlyQuery = useQuery({
    queryKey: EXPENSE_KEYS.monthly(active.projectId || "", active.params || {}),
    queryFn: () =>
      expenseService.getMonthly(active.projectId, active.params || {}),
    enabled: active.type === "monthly" && !!active.projectId,
  });

  // Get statistics query
  const statisticsQuery = useQuery({
    queryKey: EXPENSE_KEYS.statistics(active.projectId || ""),
    queryFn: () => expenseService.getStatistics(active.projectId),
    enabled: active.type === "statistics" && !!active.projectId,
  });

  // Get total query
  const totalQuery = useQuery({
    queryKey: EXPENSE_KEYS.total(active.projectId || "", active.params || {}),
    queryFn: () => expenseService.getTotal(active.projectId, active.params || {}),
    enabled: active.type === "total" && !!active.projectId,
  });

  // ============ Query -> Store sync (React Query v5 removed onSuccess/onError) ============

  useEffect(() => {
    const response = expensesQuery.data;
    if (response?.success) {
      store.setExpenses(response.data, response.meta);
      if (response.meta?.statistics) {
        store.setStatistics(response.meta.statistics);
      }
    }
  }, [expensesQuery.data]);

  useEffect(() => {
    if (expensesQuery.isError && expensesQuery.error) {
      store.setError(
        expensesQuery.error?.response?.data?.message ||
          expensesQuery.error.message ||
          "Failed to fetch expenses"
      );
    }
  }, [expensesQuery.isError, expensesQuery.error]);

  useEffect(() => {
    const response = expenseQuery.data;
    if (response?.success) {
      store.setCurrentExpense(response.data);
    }
  }, [expenseQuery.data]);

  useEffect(() => {
    if (expenseQuery.isError && expenseQuery.error) {
      store.setError(
        expenseQuery.error?.response?.data?.message ||
          expenseQuery.error.message ||
          "Failed to fetch expense"
      );
    }
  }, [expenseQuery.isError, expenseQuery.error]);

  useEffect(() => {
    const response = summaryQuery.data;
    if (response?.success) {
      store.setSummary(response.data);
    }
  }, [summaryQuery.data]);

  useEffect(() => {
    if (summaryQuery.isError && summaryQuery.error) {
      store.setError(
        summaryQuery.error?.response?.data?.message ||
          summaryQuery.error.message ||
          "Failed to fetch summary"
      );
    }
  }, [summaryQuery.isError, summaryQuery.error]);

  useEffect(() => {
    const response = categoriesQuery.data;
    if (response?.success) {
      store.setCategories(response.data);
    }
  }, [categoriesQuery.data]);

  useEffect(() => {
    if (categoriesQuery.isError && categoriesQuery.error) {
      store.setError(
        categoriesQuery.error?.response?.data?.message ||
          categoriesQuery.error.message ||
          "Failed to fetch categories"
      );
    }
  }, [categoriesQuery.isError, categoriesQuery.error]);

  useEffect(() => {
    const response = monthlyQuery.data;
    if (response?.success) {
      store.setMonthlyData(response.data);
    }
  }, [monthlyQuery.data]);

  useEffect(() => {
    if (monthlyQuery.isError && monthlyQuery.error) {
      store.setError(
        monthlyQuery.error?.response?.data?.message ||
          monthlyQuery.error.message ||
          "Failed to fetch monthly data"
      );
    }
  }, [monthlyQuery.isError, monthlyQuery.error]);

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
    if (totalQuery.isError && totalQuery.error) {
      store.setError(
        totalQuery.error?.response?.data?.message ||
          totalQuery.error.message ||
          "Failed to fetch total"
      );
    }
  }, [totalQuery.isError, totalQuery.error]);

  // ============ Mutations ============

  // Create expense mutation
  const createExpenseMutation = useMutation({
    mutationFn: ({ projectId, data }) => {
      return validateForm(createExpenseSchema, data).then((validation) => {
        if (!validation.isValid) {
          throw new Error(JSON.stringify(validation.errors));
        }
        return expenseService.createExpense(projectId, data);
      });
    },
    onSuccess: (response) => {
      if (response.success) {
        store.addExpense(response.data);
        queryClient.invalidateQueries({
          queryKey: ["expenses"],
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
      store.setError(message || "Failed to create expense");
    },
  });

  // Update expense mutation
  const updateExpenseMutation = useMutation({
    mutationFn: ({ expenseId, data }) => {
      return validateForm(updateExpenseSchema, data).then((validation) => {
        if (!validation.isValid) {
          throw new Error(JSON.stringify(validation.errors));
        }
        return expenseService.updateExpense(expenseId, data);
      });
    },
    onSuccess: (response) => {
      if (response.success) {
        store.updateExpense(response.data);
        queryClient.invalidateQueries({
          queryKey: ["expenses"],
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
      store.setError(message || "Failed to update expense");
    },
  });

  // Delete expense mutation
  const deleteExpenseMutation = useMutation({
    mutationFn: (expenseId) => {
      return expenseService.deleteExpense(expenseId);
    },
    onSuccess: (response) => {
      if (response.success) {
        store.removeExpense(response.data?.id);
        queryClient.invalidateQueries({
          queryKey: ["expenses"],
        });
      }
    },
    onError: (error) => {
      store.setError(error.message || "Failed to delete expense");
    },
  });

  // ============ API Methods ============

  // These are plain (non-hook) methods that activate the matching top-level
  // query above; results are synced to the store by the effects above.

  const getExpenses = (projectId, params = {}) => {
    store.clearError();
    setActive({ type: "list", projectId, expenseId: null, params });
  };

  const getExpense = (expenseId) => {
    store.clearError();
    setActive({ type: "detail", projectId: null, expenseId, params: {} });
  };

  const getSummary = (projectId, params = {}) => {
    store.clearError();
    setActive({ type: "summary", projectId, expenseId: null, params });
  };

  const getCategories = (projectId, params = {}) => {
    store.clearError();
    setActive({ type: "categories", projectId, expenseId: null, params });
  };

  const getMonthly = (projectId, params = {}) => {
    store.clearError();
    setActive({ type: "monthly", projectId, expenseId: null, params });
  };

  const getStatistics = (projectId) => {
    store.clearError();
    setActive({ type: "statistics", projectId, expenseId: null, params: {} });
  };

  const getTotal = (projectId, params = {}) => {
    store.clearError();
    setActive({ type: "total", projectId, expenseId: null, params });
  };

  const createExpense = async (projectId, data) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await createExpenseMutation.mutateAsync({
        projectId,
        data,
      });
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  const updateExpense = async (expenseId, data) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await updateExpenseMutation.mutateAsync({
        expenseId,
        data,
      });
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  const deleteExpense = async (expenseId) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await deleteExpenseMutation.mutateAsync(expenseId);
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  const exportExpenses = async (projectId, params = {}) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await expenseService.exportExpenses(projectId, params);
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  // ============ Store Actions ============

  const clearError = () => store.clearError();
  const clearExpenses = () => store.clearExpenses();
  const reset = () => store.reset();
  const setFilters = (filters) => store.setFilters(filters);
  const resetFilters = () => store.resetFilters();

  return {
    // State from store
    expenses: store.expenses,
    currentExpense: store.currentExpense,
    summary: store.summary,
    categories: store.categories,
    monthlyData: store.monthlyData,
    statistics: store.statistics,
    isLoading: store.isLoading,
    error: store.error,
    pagination: store.pagination,
    filters: store.filters,

    // Query loading states
    isExpensesLoading: expensesQuery.isLoading,
    isExpenseLoading: expenseQuery.isLoading,
    isSummaryLoading: summaryQuery.isLoading,
    isCategoriesLoading: categoriesQuery.isLoading,
    isMonthlyLoading: monthlyQuery.isLoading,
    isStatisticsLoading: statisticsQuery.isLoading,
    isTotalLoading: totalQuery.isLoading,

    // Mutation loading states
    isCreating: createExpenseMutation.isPending,
    isUpdating: updateExpenseMutation.isPending,
    isDeleting: deleteExpenseMutation.isPending,

    // Query methods
    getExpenses,
    getExpense,
    getSummary,
    getCategories,
    getMonthly,
    getStatistics,
    getTotal,

    // Mutation methods
    createExpense,
    updateExpense,
    deleteExpense,
    exportExpenses,

    // Store actions
    clearError,
    clearExpenses,
    reset,
    setFilters,
    resetFilters,
  };
};

export default useExpenses;
