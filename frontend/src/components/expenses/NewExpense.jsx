import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../common";
import ProjectSelect from "../projects/ProjectSelect";
import ExpenseForm from "./ExpenseForm";

const NewExpense = () => {
  const navigate = useNavigate();
  const [projectId, setProjectId] = useState("");

  const handleSuccess = () => {
    navigate("/expenses");
  };

  const handleClose = () => {
    navigate("/expenses");
  };

  return (
    <div className="p-6">
      <div className="max-w-3xl mx-auto">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-neutral-900">
              New Expense
            </h1>

            <p className="mt-1 text-sm text-neutral-500">
              Create a new expense for one of your projects.
            </p>
          </div>

          <Button
            variant="ghost"
            type="button"
            onClick={() => navigate("/expenses")}
          >
            Back to Expenses
          </Button>
        </div>

        {/* Main card */}
        <div className="bg-white border border-neutral-200 rounded-lg shadow-sm p-6">
          {/* Project */}
          <div className="mb-6">
            <label
              htmlFor="project"
              className="block text-sm font-medium text-neutral-700 mb-2"
            >
              Project
            </label>

            <ProjectSelect
              value={projectId}
              onChange={setProjectId}
              placeholder="Select a project..."
              required
            />

            <p className="mt-1 text-xs text-neutral-500">
              The expense will be associated with this project.
            </p>
          </div>

          {/* Expense form */}
          {projectId ? (
            <ExpenseForm
              projectId={projectId}
              embedded={true}
              onClose={handleClose}
              onSuccess={handleSuccess}
            />
          ) : (
            <div className="py-10 text-center border border-dashed border-neutral-300 rounded-lg">
              <p className="text-sm text-neutral-500">
                Select a project to continue.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewExpense;
