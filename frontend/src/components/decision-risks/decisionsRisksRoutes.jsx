// src/components/decision-risks/decisionsRisksRoutes.jsx
import React, { Suspense, lazy } from "react";
import { Navigate } from "react-router-dom";
import { ProtectedRoute } from "../../components/auth/ProtectedRoute";
import { LoadingSpinner, EmptyState } from "../../components/common";
import { useProjectStore } from "../../store/projectStore";
import DecisionRisksDashboard from "./DecisionRisksDashboard";
// Lazy load components
const DecisionList = lazy(() => import("./components/DecisionList"));
const RiskList = lazy(() => import("./components/RiskList"));
const DecisionStats = lazy(() => import("./components/DecisionStats"));

// Loading fallback
const LoadingFallback = () => (
  <div className="flex justify-center items-center min-h-[400px]">
    <LoadingSpinner size="lg" />
  </div>
);

// Wrapper component that resolves the active project from the project store
const withActiveProject = (ListComponent) => {
  const Wrapper = () => {
    const currentProject = useProjectStore((state) => state.currentProject);
    const projectId = currentProject?.id || currentProject?.project_id;

    return (
      <ProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          {projectId ? (
            <ListComponent projectId={projectId} />
          ) : (
            <EmptyState
              title="No project selected"
              description="Select or create a project to manage decisions and risks."
            />
          )}
        </div>
      </ProtectedRoute>
    );
  };
  return Wrapper;
};

const DecisionListWrapper = withActiveProject(DecisionList);
const RiskListWrapper = withActiveProject(RiskList);
const DecisionStatsWrapper = withActiveProject(DecisionStats);

const decisionsRisksRoutes = [
  {
    path: "/decisions-risks",
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <DecisionRisksDashboard />
      </Suspense>
    ),
  },
  {
    path: "/decisions",
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <DecisionListWrapper />
      </Suspense>
    ),
  },
  {
    path: "/risks",
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <RiskListWrapper />
      </Suspense>
    ),
  },
  {
    path: "/decisions/stats",
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <DecisionStatsWrapper />
      </Suspense>
    ),
  },
  {
    path: "/decisions/*",
    element: <Navigate to="/decisions-risks" replace />,
  },
  {
    path: "/risks/*",
    element: <Navigate to="/decisions-risks" replace />,
  },
];

export default decisionsRisksRoutes;
