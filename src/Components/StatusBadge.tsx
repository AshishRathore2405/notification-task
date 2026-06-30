import React from "react";
import type { Status } from "../types/notification";

interface StatusBadgeProps {
  status: Status;
}

const statusStyles: Record<Status, string> = {
  Pending: "bg-yellow-100 text-yellow-800",
  Acknowledged: "bg-blue-100 text-blue-800",
  "In Progress": "bg-orange-100 text-orange-800",
  Completed: "bg-green-100 text-green-800",
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
