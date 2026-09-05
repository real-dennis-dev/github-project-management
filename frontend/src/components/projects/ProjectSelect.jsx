// src/components/common/ProjectSelect.jsx
import React from "react";
import { useProjects } from "../../hooks/useProjects";
import { LoadingSpinner } from "./"; // adjust path

const ProjectSelect = ({
  value,
  onChange,
  placeholder = "Select a project...",
  className = "",
  required = true,
  disabled = false,
}) => {
  const { projectNames, isProjectNamesLoading } = useProjects();

  if (isProjectNamesLoading) {
    return (
      <div className="flex items-center gap-2 text-sm text-neutral-500">
        <LoadingSpinner size="sm" />
        Loading projects...
      </div>
    );
  }

  return (
    <select
      value={value || ""}
      onChange={(e) => onChange(e.target.value || null)}
      required={required}
      disabled={disabled}
      className={`w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm
        focus:outline-none focus:ring-2 focus:ring-primary-500
        dark:bg-neutral-100 dark:border-neutral-400 ${className}`}
    >
      <option value="">{placeholder}</option>
      {(projectNames || []).map((p) => (
        <option key={p.id} value={p.id}>
          {p.name}
        </option>
      ))}
    </select>
  );
};

export default ProjectSelect;
