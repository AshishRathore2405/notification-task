import React from "react";
import type { Priority, Status } from "../types/notification";

interface FilterBarProps {
  priority: Priority | "";
  status: Status | "";
  assigned: string;

  teammates: string[];

  onPriorityChange: (value: Priority | "") => void;
  onStatusChange: (value: Status | "") => void;
  onAssignedChange: (value: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  priority,
  status,
  assigned,
  teammates,
  onPriorityChange,
  onStatusChange,
  onAssignedChange,
}) => {
  return (
    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
      <select
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value as Priority | "")}
        className="rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
      >
        <option value="">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value as Status | "")}
        className="rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
      >
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Acknowledged">Acknowledged</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        value={assigned}
        onChange={(e) => onAssignedChange(e.target.value)}
        className="rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
      >
        <option value="">All Assignees</option>

        {teammates.map((member) => (
          <option key={member} value={member}>
            {member}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;
