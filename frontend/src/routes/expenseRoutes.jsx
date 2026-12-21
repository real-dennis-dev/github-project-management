// src/routes/expenseRoutes.jsx

import React, { Suspense } from "react";
import { LoadingSpinner, EmptyState } from "../components/common";
import { useProjectStore } from "../store/projectStore";
const ExpensesDashboard = React.lazy(() =>
  import("../components/expenses/ExpensesDashboard")
);
const ExpenseList = React.lazy(() =>
  import("../components/expenses/ExpenseList")
);

const ExpenseSummary = React.lazy(() =>
  import("../components/expenses/ExpenseSummary")
);

const ExpenseCategories = React.lazy(() =>
  import("../components/expenses/ExpenseCategories")
);

const ExpenseMonthly = React.lazy(() =>
  import("../components/expenses/ExpenseMonthly")
);

const ExpenseStatistics = React.lazy(() =>
  import("../components/expenses/ExpenseStatistics")
);

const ExpenseExport = React.lazy(() =>
  import("../components/expenses/ExpenseExport")
);

const NewExpense = React.lazy(() =>
  import("../components/expenses/NewExpense")
);

const LoadingFallback = () => (
  <div className="flex justify-center items-center min-h-[400px]">
    <LoadingSpinner size="lg" />
  </div>
);

const withSuspense = (Component) => (
  <Suspense fallback={<LoadingFallback />}>
    <Component />
  </Suspense>
);

// Resolves the active project from the project store for project-scoped pages
const withActiveProject = (Component) => {
  const Wrapper = () => {
    const currentProject = useProjectStore((state) => state.currentProject);
    const projectId = currentProject?.id || currentProject?.project_id;

    return projectId ? (
      <Suspense fallback={<LoadingFallback />}>
        <Component projectId={projectId} />
      </Suspense>
    ) : (
      <EmptyState
        title="No project selected"
        description="Select or create a project to view expense insights."
      />
    );
  };
  return Wrapper;
};

const ExpenseSummaryPage = withActiveProject(ExpenseSummary);
const ExpenseCategoriesPage = withActiveProject(ExpenseCategories);
const ExpenseMonthlyPage = withActiveProject(ExpenseMonthly);
const ExpenseStatisticsPage = withActiveProject(ExpenseStatistics);

const expenseRoutes = [
  {
    path: "expenses",
    element: withSuspense(ExpensesDashboard),
  },
  {
    path: "expenses/new",
    element: withSuspense(NewExpense),
  },
  {
    path: "expenses/summary",
    element: <ExpenseSummaryPage />,
  },
  {
    path: "expenses/categories",
    element: <ExpenseCategoriesPage />,
  },
  {
    path: "expenses/monthly",
    element: <ExpenseMonthlyPage />,
  },
  {
    path: "expenses/statistics",
    element: <ExpenseStatisticsPage />,
  },
  {
    path: "expenses/export",
    element: withSuspense(ExpenseExport),
  },
];

export default expenseRoutes;
