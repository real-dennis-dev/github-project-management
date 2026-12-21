// src/components/DashboardHome.jsx

import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWallet,
  faCode,
  faBook,
  faBug,
  faRocket,
  faArrowUp,
  faArrowDown,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import {
  Button,
  LoadingSpinner,
  ProgressBar,
  EmptyState,
  Alert,
} from "../common";
import useGitHubDashboard from "../../hooks/useGithubDashboard";
import useExpensesDashboard from "../../hooks/useExpensesDashboard";
import useAllTechDebt from "../../hooks/useAllTechDebt";
import useProgressTimeline from "../../hooks/useProgressTimeline";

const formatRelativeTime = (date) => {
  if (!date) return "";
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(date).toLocaleDateString();
};

const DashboardHome = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Real, owner-scoped dashboard endpoints from each module
  const { stats: githubStats, isLoading: githubLoading } =
    useGithubDashboard();
  const { dashboard: expenseDashboard, isLoading: expensesLoading } =
    useExpensesDashboard();
  const { stats: techDebtStats, isLoading: techDebtLoading } =
    useAllTechDebt();
  const { statsData: progressData, isLoading: progressLoading } =
    useProgressTimeline();

  const isLoading =
    githubLoading || expensesLoading || techDebtLoading || progressLoading;

  const isError =
    githubStats === null &&
    expenseDashboard === null &&
    techDebtStats === null &&
    progressData === null;

  // Backend envelope: { success, message, data:{ summary, projects, activity } }
  // The dashboard hook already unwraps to the inner data object.
  const gh =
    githubStats?.summary
      ? githubStats
      : githubStats?.data?.summary
      ? githubStats.data
      : null;
  const ghSummary = gh?.summary;
  const expenses = expenseDashboard?.statistics ? expenseDashboard : null;
  const techDebt = techDebtStats?.stats ? techDebtStats : null;
  const progress = progressData?.data?.globalStats ? progressData.data : null;

  const overallProgress = Math.round(
    progress?.globalStats?.overallAverageProgress ?? 0
  );
  const techDebtScore = Math.round(techDebt?.stats?.score ?? 0);
  const expenseChange = Math.round(
    expenses?.statistics?.monthly_change_percentage ?? 0
  );

  const statCards = [
    {
      title: "Total Projects",
      value: ghSummary?.projects ?? 0,
      icon: faRocket,
      color: "text-primary-500",
      bgColor: "bg-primary-500/10",
    },
    {
      title: "Total Expenses",
      value: expenses?.statistics?.formatted_total || "$0.00",
      icon: faWallet,
      color: "text-success",
      bgColor: "bg-success/10",
      change: expenseChange,
      suffix: "%",
    },
    {
      title: "Total Commits",
      value: ghSummary?.commits ?? 0,
      icon: faCode,
      color: "text-info",
      bgColor: "bg-info/10",
      detail: `+${ghSummary?.totalAdditions ?? 0} / -${
        ghSummary?.totalDeletions ?? 0
      }`,
    },
    {
      title: "Open Issues",
      value: ghSummary?.openIssues ?? 0,
      icon: faBug,
      color: "text-error",
      bgColor: "bg-error/10",
      detail: `${ghSummary?.issues ?? 0} total`,
    },
  ];

  const quickActions = [
    {
      title: "Add Expense",
      icon: faWallet,
      path: "/expenses/new",
      color: "text-success",
    },
    {
      title: "GitHub",
      icon: faCode,
      path: "/github",
      color: "text-info",
    },
    {
      title: "Create Journal",
      icon: faBook,
      path: "/journal/new",
      color: "text-warning",
    },
    {
      title: "New Project",
      icon: faRocket,
      path: "/projects/new",
      color: "text-primary-500",
    },
  ];

  // Real activity feed: GitHub activity + latest expenses
  const recentActivity = [
    ...(gh?.activity || []).slice(0, 5).map((item, index) => ({
      id: `gh-${item.id ?? index}`,
      type: item.type,
      title:
        item.type === "commit"
          ? item.data?.message || "Commit"
          : item.data?.title || "Activity",
      description: [item.project?.name, item.repository?.name]
        .filter(Boolean)
        .join(" · "),
      time: formatRelativeTime(item.timestamp),
    })),
    ...(expenses?.latestExpenses || []).slice(0, 3).map((expense, index) => ({
      id: `exp-${expense.id ?? index}`,
      type: "expense",
      title: expense.description || expense.category_label || "Expense",
      description: `${expense.formatted_total || ""}${
        expense.project_name ? ` · ${expense.project_name}` : ""
      }`,
      time: formatRelativeTime(expense.expense_date || expense.created_at),
    })),
  ].slice(0, 6);

  const handleRetry = () => {
    queryClient.invalidateQueries();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="error" title="Unable to load dashboard data">
        Some dashboard modules could not be reached. Please try again.
        <div className="mt-3">
          <Button variant="outline" size="sm" onClick={handleRetry}>
            Retry
          </Button>
        </div>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">
            Welcome back, {user?.name?.split(" ")[0] || "User"}
          </h1>
          <p className="text-neutral-500">
            Here's what's happening with your projects today.
          </p>
        </div>
        <Link to="/projects/new">
          <Button variant="primary" size="sm">
            <FontAwesomeIcon icon={faPlus} className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="bg-neutral-200 border border-neutral-300 rounded-lg p-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-500">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-neutral-900 mt-1">
                  {stat.value}
                </p>
                {typeof stat.change === "number" && (
                  <div className="flex items-center gap-1 mt-2">
                    <span
                      className={`text-xs font-medium ${
                        stat.change >= 0 ? "text-success" : "text-error"
                      }`}
                    >
                      {stat.change >= 0 ? "+" : ""}
                      {stat.change}
                      {stat.suffix || ""}
                    </span>
                    <FontAwesomeIcon
                      icon={stat.change >= 0 ? faArrowUp : faArrowDown}
                      className={`w-3 h-3 ${
                        stat.change >= 0 ? "text-success" : "text-error"
                      }`}
                    />
                    <span className="text-xs text-neutral-500">
                      vs last month
                    </span>
                  </div>
                )}
                {stat.detail && (
                  <p className="text-xs text-neutral-400 mt-2">{stat.detail}</p>
                )}
              </div>
              <div
                className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center flex-shrink-0`}
              >
                <FontAwesomeIcon
                  icon={stat.icon}
                  className={`w-6 h-6 ${stat.color}`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-neutral-200 border border-neutral-300 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.path}
              className="flex flex-col items-center gap-2 p-4 rounded-lg border border-neutral-300 hover:border-primary-500 hover:bg-primary-500/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-neutral-100 group-hover:bg-primary-500/10 flex items-center justify-center transition-colors">
                <FontAwesomeIcon
                  icon={action.icon}
                  className={`w-6 h-6 ${action.color} group-hover:scale-110 transition-transform`}
                />
              </div>
              <span className="text-sm font-medium text-neutral-700 text-center">
                {action.title}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity & Project Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-neutral-200 border border-neutral-300 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-900">
              Recent Activity
            </h2>
            <Link
              to="/github"
              className="text-sm text-primary-500 hover:text-primary-400 font-medium"
            >
              View All
            </Link>
          </div>
          {recentActivity.length === 0 ? (
            <EmptyState
              title="No recent activity"
              description="Connect a repository or add an expense to see activity here."
            />
          ) : (
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-neutral-100 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon
                      icon={
                        activity.type === "expense"
                          ? faWallet
                          : activity.type === "pull_request"
                          ? faCode
                          : activity.type === "commit"
                          ? faCode
                          : activity.type === "issue"
                          ? faBug
                          : faBook
                      }
                      className="w-4 h-4 text-primary-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-900 truncate">
                      {activity.title}
                    </p>
                    <p className="text-sm text-neutral-500 truncate">
                      {activity.description}
                    </p>
                  </div>
                  <span className="text-xs text-neutral-400 flex-shrink-0">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Project Health */}
        <div className="bg-neutral-200 border border-neutral-300 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">
            Project Health
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-neutral-600">Overall Progress</span>
                <span className="font-medium text-neutral-900">
                  {overallProgress}%
                </span>
              </div>
              <ProgressBar
                value={overallProgress}
                max={100}
                variant="primary"
                size="md"
              />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-neutral-600">Tech Debt Health</span>
                <span className="font-medium text-neutral-900">
                  {techDebtScore}
                </span>
              </div>
              <ProgressBar
                value={techDebtScore}
                max={100}
                variant={techDebtScore >= 70 ? "success" : "warning"}
                size="md"
              />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-neutral-600">Spending Trend</span>
                <span
                  className={`font-medium ${
                    expenseChange >= 0 ? "text-error" : "text-success"
                  }`}
                >
                  {expenseChange >= 0 ? "+" : ""}
                  {expenseChange}% MoM
                </span>
              </div>
              <ProgressBar
                value={Math.min(Math.abs(expenseChange), 100)}
                max={100}
                variant={expenseChange >= 0 ? "error" : "success"}
                size="md"
              />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-neutral-300">
            <Link
              to="/progress-timeline"
              className="text-sm text-primary-500 hover:text-primary-400 font-medium"
            >
              View full progress →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
