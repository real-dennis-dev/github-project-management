// src/components/journal/JournalNewEntrySelector.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../common";
import ProjectSelect from "../projects/ProjectSelect";
import { ArrowLeft } from "lucide-react";

const JournalNewEntrySelector = () => {
  const navigate = useNavigate();
  const [selectedProjectId, setSelectedProjectId] = useState("");

  const handleContinue = (e) => {
    e.preventDefault();
    if (!selectedProjectId) return;
    navigate(`/projects/${selectedProjectId}/journal/new`);
  };

  return (
    <div className="container mx-auto max-w-lg px-4 py-10">
      <div className="mb-6 flex items-center gap-3">
        <Link to="/projects">
          <Button variant="ghost" size="sm" className="p-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold">New Journal Entry</h1>
          <p className="text-sm text-neutral-500">
            First choose which project this entry belongs to
          </p>
        </div>
      </div>

      <form
        onSubmit={handleContinue}
        className="space-y-6 rounded-lg border border-neutral-300 bg-neutral-200 p-6"
      >
        <div>
          <label className="mb-1.5 block text-sm font-medium">Project</label>
          <ProjectSelect
            value={selectedProjectId}
            onChange={setSelectedProjectId}
            required
          />
        </div>

        <Button type="submit" disabled={!selectedProjectId} className="w-full">
          Continue to entry form
        </Button>
      </form>
    </div>
  );
};

export default JournalNewEntrySelector;
