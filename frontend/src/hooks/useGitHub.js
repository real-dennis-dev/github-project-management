// src/hooks/useGithub.js
import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useGithubStore } from "../store/githubStore";
import githubService from "../services/GitHubService";
import {
  connectRepositorySchema,
  webhookSetupSchema,
  commitFilterSchema,
  pullRequestFilterSchema,
  issueFilterSchema,
  syncRequestSchema,
  validateForm,
} from "../utils/githubValidation";

export const useGithub = () => {
  const queryClient = useQueryClient();
  const store = useGithubStore();

  // Tracks the query most recently requested via the `getX` wrapper methods.
  // The actual useQuery calls live at the top level of this hook (React Query
  // hooks must never be called inside callbacks or effects), so the wrappers
  // below simply activate the matching query.
  const [active, setActive] = useState({
    type: null,
    projectId: null,
    repositoryId: null,
    params: {},
  });

  // Query Keys
  const GITHUB_KEYS = {
    repositories: (projectId) => ["github", "repositories", projectId],
    commits: (repositoryId, params) => [
      "github",
      "commits",
      repositoryId,
      params,
    ],
    branches: (repositoryId) => ["github", "branches", repositoryId],
    pullRequests: (repositoryId, params) => [
      "github",
      "pullRequests",
      repositoryId,
      params,
    ],
    issues: (repositoryId, params) => [
      "github",
      "issues",
      repositoryId,
      params,
    ],
    stats: (repositoryId) => ["github", "stats", repositoryId],
  };

  // ============ Queries (defined unconditionally at hook top level) ============

  const commitParams = commitFilterSchema.cast(active.params || {});
  const pullRequestParams = pullRequestFilterSchema.cast(active.params || {});
  const issueParams = issueFilterSchema.cast(active.params || {});

  // Get repositories query
  const repositoriesQuery = useQuery({
    queryKey: GITHUB_KEYS.repositories(active.projectId || ""),
    queryFn: () => githubService.getRepositories(active.projectId),
    enabled: active.type === "repositories" && !!active.projectId,
  });

  // Get commits query
  const commitsQuery = useQuery({
    queryKey: GITHUB_KEYS.commits(active.repositoryId || "", commitParams),
    queryFn: () =>
      githubService.getCommits(active.repositoryId, commitParams),
    enabled: active.type === "commits" && !!active.repositoryId,
  });

  // Get branches query
  const branchesQuery = useQuery({
    queryKey: GITHUB_KEYS.branches(active.repositoryId || ""),
    queryFn: () => githubService.getBranches(active.repositoryId),
    enabled: active.type === "branches" && !!active.repositoryId,
  });

  // Get pull requests query
  const pullRequestsQuery = useQuery({
    queryKey: GITHUB_KEYS.pullRequests(
      active.repositoryId || "",
      pullRequestParams
    ),
    queryFn: () =>
      githubService.getPullRequests(active.repositoryId, pullRequestParams),
    enabled: active.type === "pullRequests" && !!active.repositoryId,
  });

  // Get issues query
  const issuesQuery = useQuery({
    queryKey: GITHUB_KEYS.issues(active.repositoryId || "", issueParams),
    queryFn: () => githubService.getIssues(active.repositoryId, issueParams),
    enabled: active.type === "issues" && !!active.repositoryId,
  });

  // Get repository stats query
  const repositoryStatsQuery = useQuery({
    queryKey: GITHUB_KEYS.stats(active.repositoryId || ""),
    queryFn: () => githubService.getRepositoryStats(active.repositoryId),
    enabled: active.type === "stats" && !!active.repositoryId,
  });

  // ============ Query -> Store sync (React Query v5 removed onSuccess/onError) ============

  useEffect(() => {
    const response = repositoriesQuery.data;
    if (response?.success) {
      store.setRepositories(response.data);
    }
  }, [repositoriesQuery.data]);

  useEffect(() => {
    if (repositoriesQuery.isError && repositoriesQuery.error) {
      store.setError(
        repositoriesQuery.error?.response?.data?.message ||
          repositoriesQuery.error.message ||
          "Failed to fetch repositories"
      );
    }
  }, [repositoriesQuery.isError, repositoriesQuery.error]);

  useEffect(() => {
    const response = commitsQuery.data;
    if (response?.success) {
      store.setCommits(response.data, response.pagination);
    }
  }, [commitsQuery.data]);

  useEffect(() => {
    if (commitsQuery.isError && commitsQuery.error) {
      store.setError(
        commitsQuery.error?.response?.data?.message ||
          commitsQuery.error.message ||
          "Failed to fetch commits"
      );
    }
  }, [commitsQuery.isError, commitsQuery.error]);

  useEffect(() => {
    const response = branchesQuery.data;
    if (response?.success) {
      store.setBranches(response.data);
    }
  }, [branchesQuery.data]);

  useEffect(() => {
    if (branchesQuery.isError && branchesQuery.error) {
      store.setError(
        branchesQuery.error?.response?.data?.message ||
          branchesQuery.error.message ||
          "Failed to fetch branches"
      );
    }
  }, [branchesQuery.isError, branchesQuery.error]);

  useEffect(() => {
    const response = pullRequestsQuery.data;
    if (response?.success) {
      store.setPullRequests(response.data, response.pagination);
    }
  }, [pullRequestsQuery.data]);

  useEffect(() => {
    if (pullRequestsQuery.isError && pullRequestsQuery.error) {
      store.setError(
        pullRequestsQuery.error?.response?.data?.message ||
          pullRequestsQuery.error.message ||
          "Failed to fetch pull requests"
      );
    }
  }, [pullRequestsQuery.isError, pullRequestsQuery.error]);

  useEffect(() => {
    const response = issuesQuery.data;
    if (response?.success) {
      store.setIssues(response.data, response.pagination);
    }
  }, [issuesQuery.data]);

  useEffect(() => {
    if (issuesQuery.isError && issuesQuery.error) {
      store.setError(
        issuesQuery.error?.response?.data?.message ||
          issuesQuery.error.message ||
          "Failed to fetch issues"
      );
    }
  }, [issuesQuery.isError, issuesQuery.error]);

  useEffect(() => {
    const response = repositoryStatsQuery.data;
    if (response?.success) {
      store.setRepositoryStats(response.data);
    }
  }, [repositoryStatsQuery.data]);

  useEffect(() => {
    if (repositoryStatsQuery.isError && repositoryStatsQuery.error) {
      store.setError(
        repositoryStatsQuery.error?.response?.data?.message ||
          repositoryStatsQuery.error.message ||
          "Failed to fetch repository stats"
      );
    }
  }, [repositoryStatsQuery.isError, repositoryStatsQuery.error]);

  // ============ Mutations ============

  // Connect repository mutation
  const connectRepositoryMutation = useMutation({
    mutationFn: ({ projectId, data }) => {
      return validateForm(connectRepositorySchema, data).then((validation) => {
        if (!validation.isValid) {
          throw new Error(JSON.stringify(validation.errors));
        }
        return githubService.connectRepository(projectId, data);
      });
    },
    onSuccess: (response) => {
      if (response.success) {
        store.addRepository(response.data);
        queryClient.invalidateQueries({
          queryKey: ["github", "repositories"],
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
      store.setError(message || "Failed to connect repository");
    },
  });

  // Disconnect repository mutation
  const disconnectRepositoryMutation = useMutation({
    mutationFn: (repositoryId) => {
      return githubService.disconnectRepository(repositoryId);
    },
    onSuccess: (response) => {
      if (response.success) {
        store.removeRepository(repositoryId);
        queryClient.invalidateQueries({
          queryKey: ["github", "repositories"],
        });
      }
    },
    onError: (error) => {
      store.setError(error.message || "Failed to disconnect repository");
    },
  });

  // Sync repository mutation
  const syncRepositoryMutation = useMutation({
    mutationFn: ({ repositoryId, data = {} }) => {
      return validateForm(syncRequestSchema, data).then((validation) => {
        if (!validation.isValid) {
          throw new Error(JSON.stringify(validation.errors));
        }
        return githubService.syncRepository(repositoryId, data);
      });
    },
    onSuccess: (response, variables) => {
      if (response.success) {
        store.setSyncStatus({
          isSyncing: false,
          lastSyncedAt: response.data?.lastSyncedAt || new Date().toISOString(),
        });
        // Invalidate all related queries
        queryClient.invalidateQueries({
          queryKey: ["github", "commits", variables.repositoryId],
        });
        queryClient.invalidateQueries({
          queryKey: ["github", "branches", variables.repositoryId],
        });
        queryClient.invalidateQueries({
          queryKey: ["github", "pullRequests", variables.repositoryId],
        });
        queryClient.invalidateQueries({
          queryKey: ["github", "issues", variables.repositoryId],
        });
        queryClient.invalidateQueries({
          queryKey: ["github", "stats", variables.repositoryId],
        });
        store.updateRepository(variables.repositoryId, {
          last_synced_at:
            response.data?.lastSyncedAt || new Date().toISOString(),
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
      store.setSyncStatus({ isSyncing: false });
      store.setError(message || "Failed to sync repository");
    },
  });

  // Setup webhook mutation
  const setupWebhookMutation = useMutation({
    mutationFn: ({ repositoryId, data }) => {
      return validateForm(webhookSetupSchema, data).then((validation) => {
        if (!validation.isValid) {
          throw new Error(JSON.stringify(validation.errors));
        }
        return githubService.setupWebhook(repositoryId, data);
      });
    },
    onSuccess: (response) => {
      if (response.success) {
        store.setWebhookConfig(response.data);
        store.setError(null);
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
      store.setError(message || "Failed to setup webhook");
    },
  });

  // ============ API Methods ============

  // These are plain (non-hook) methods that activate the matching top-level
  // query above; results are synced to the store by the effects above.

  const getRepositories = (projectId) => {
    store.clearError();
    setActive({ type: "repositories", projectId, repositoryId: null, params: {} });
  };

  const getCommits = (repositoryId, params = {}) => {
    store.clearError();
    setActive({ type: "commits", projectId: null, repositoryId, params });
  };

  const getBranches = (repositoryId) => {
    store.clearError();
    setActive({ type: "branches", projectId: null, repositoryId, params: {} });
  };

  const getPullRequests = (repositoryId, params = {}) => {
    store.clearError();
    setActive({ type: "pullRequests", projectId: null, repositoryId, params });
  };

  const getIssues = (repositoryId, params = {}) => {
    store.clearError();
    setActive({ type: "issues", projectId: null, repositoryId, params });
  };

  const getRepositoryStats = (repositoryId) => {
    store.clearError();
    setActive({ type: "stats", projectId: null, repositoryId, params: {} });
  };

  const connectRepository = async (projectId, data) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await connectRepositoryMutation.mutateAsync({
        projectId,
        data,
      });
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  const disconnectRepository = async (repositoryId) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await disconnectRepositoryMutation.mutateAsync(
        repositoryId
      );
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  const syncRepository = async (repositoryId, data = {}) => {
    store.clearError();
    store.setSyncStatus({ isSyncing: true });
    try {
      const result = await syncRepositoryMutation.mutateAsync({
        repositoryId,
        data,
      });
      return result;
    } finally {
      store.setSyncStatus({ isSyncing: false });
    }
  };

  const setupWebhook = async (repositoryId, data) => {
    store.clearError();
    store.setLoading(true);
    try {
      const result = await setupWebhookMutation.mutateAsync({
        repositoryId,
        data,
      });
      return result;
    } finally {
      store.setLoading(false);
    }
  };

  // ============ Store Actions ============

  const clearError = () => store.clearError();
  const clearGithub = () => store.clearGithub();
  const reset = () => store.reset();
  const setFilters = (filters) => store.setFilters(filters);
  const setPagination = (pagination) => store.setPagination(pagination);

  return {
    // State from store
    repositories: store.repositories,
    currentRepository: store.currentRepository,
    commits: store.commits,
    branches: store.branches,
    pullRequests: store.pullRequests,
    issues: store.issues,
    repositoryStats: store.repositoryStats,
    webhookConfig: store.webhookConfig,
    isLoading: store.isLoading,
    error: store.error,
    pagination: store.pagination,
    filters: store.filters,
    syncStatus: store.syncStatus,

    // Query loading states
    isRepositoriesLoading: repositoriesQuery.isLoading,
    isCommitsLoading: commitsQuery.isLoading,
    isBranchesLoading: branchesQuery.isLoading,
    isPullRequestsLoading: pullRequestsQuery.isLoading,
    isIssuesLoading: issuesQuery.isLoading,
    isStatsLoading: repositoryStatsQuery.isLoading,

    // Mutation loading states
    isConnecting: connectRepositoryMutation.isPending,
    isDisconnecting: disconnectRepositoryMutation.isPending,
    isSyncing: syncRepositoryMutation.isPending,
    isSettingWebhook: setupWebhookMutation.isPending,

    // Query methods
    getRepositories,
    getCommits,
    getBranches,
    getPullRequests,
    getIssues,
    getRepositoryStats,

    // Mutation methods
    connectRepository,
    disconnectRepository,
    syncRepository,
    setupWebhook,

    // Store actions
    clearError,
    clearGithub,
    reset,
    setFilters,
    setPagination,
  };
};

export default useGithub;
