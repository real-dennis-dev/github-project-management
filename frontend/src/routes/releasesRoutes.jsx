// src/routes/releasesRoutes.jsx
import React from "react";
import { useParams } from "react-router-dom";

// Direct imports
import ReleasesDashboard from "../components/releases/ReleasesDashboard";
import ReleaseList from "../components/releases/ReleaseList";
import ReleaseForm from "../components/releases/ReleaseForm";
import ReleaseDetail from "../components/releases/ReleaseDetail";
import ReleaseStats from "../components/releases/ReleaseStats";
import MilestoneList from "../components/releases/MilestoneList";
import MilestoneForm from "../components/releases/MilestoneForm";
import MilestoneDetail from "../components/releases/MilestoneDetail";
import MilestoneStats from "../components/releases/MilestoneStats";
import BulkUpdateProgress from "../components/releases/BulkUpdateProgress";

// Reads :projectId from the route and passes it to project-scoped pages
const withProjectId = (Component) => {
  const Wrapper = () => {
    const { projectId } = useParams();
    return <Component projectId={projectId} />;
  };
  return Wrapper;
};

const ReleaseListPage = withProjectId(ReleaseList);
const ReleaseStatsPage = withProjectId(ReleaseStats);
const MilestoneListPage = withProjectId(MilestoneList);
const MilestoneStatsPage = withProjectId(MilestoneStats);
const BulkUpdateProgressPage = withProjectId(BulkUpdateProgress);

const releasesRoutes = [
  // Top-level dashboard
  {
    path: "/releases-milestones",
    element: <ReleasesDashboard />,
  },

  // ========== Project-scoped routes ==========
  {
    path: "projects/:projectId/releases",
    element: <ReleaseListPage />,
  },
  {
    path: "projects/:projectId/releases/create",
    element: <ReleaseForm />,
  },
  {
    path: "projects/:projectId/releases/stats",
    element: <ReleaseStatsPage />,
  },

  {
    path: "projects/:projectId/milestones",
    element: <MilestoneListPage />,
  },
  {
    path: "projects/:projectId/milestones/create",
    element: <MilestoneForm />,
  },
  {
    path: "projects/:projectId/milestones/stats",
    element: <MilestoneStatsPage />,
  },
  {
    path: "projects/:projectId/milestones/bulk-update",
    element: <BulkUpdateProgressPage />,
  },

  // ========== By ID routes ==========
  {
    path: "releases/:id",
    element: <ReleaseDetail />,
  },
  {
    path: "releases/:id/edit",
    element: <ReleaseForm editMode={true} />,
  },
  {
    path: "milestones/:id",
    element: <MilestoneDetail />,
  },
  {
    path: "milestones/:id/edit",
    element: <MilestoneForm editMode={true} />,
  },
];

export default releasesRoutes;
