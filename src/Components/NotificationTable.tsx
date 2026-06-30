import React from "react";
import { useNavigate } from "react-router-dom";
import type { Notification, Status } from "../types/notification";
import StatusBadge from "./StatusBadge";

interface NotificationTableProps {
  notifications: Notification[];
  onStatusChange: (id: number, status: Status) => void;
}

const NotificationTable: React.FC<NotificationTableProps> = ({
  notifications,
  onStatusChange,
}) => {
  const navigate = useNavigate();

  const headers = [
    "Title",
    "Priority",
    "Status",
    "Created By",
    "Assigned To",
    "Created At",
  ];

  const priorityClasses = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  if (!notifications.length) {
    return (
      <div className="rounded-lg bg-white p-10 text-center shadow">
        <h2 className="text-lg font-semibold text-gray-600">
          No Notifications Found
        </h2>
        <p className="mt-2 text-gray-500">
          Create a new notification to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          {/* Table Header */}
          <thead className="bg-slate-800 text-white">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  className="px-6 py-4 text-left text-sm font-semibold"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {notifications.map((notification) => (
              <tr
                key={notification.id}
                onClick={() => navigate(`/notification/${notification.id}`)}
                className="cursor-pointer border-b transition hover:bg-blue-50"
              >
                <td className="px-6 py-4">
                  <h3 className="font-semibold text-gray-800">
                    {notification.title}
                  </h3>

                  <p className="mt-1 max-w-xs truncate text-sm text-gray-500">
                    {notification.description}
                  </p>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      priorityClasses[notification.priority]
                    }`}
                  >
                    {notification.priority}
                  </span>
                </td>

                {/* Status */}
                <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                  <select
                    value={notification.status}
                    onChange={(e) =>
                      onStatusChange(notification.id, e.target.value as Status)
                    }
                    className="mb-2 w-full rounded-lg border border-gray-300 px-2 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Acknowledged">Acknowledged</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <StatusBadge status={notification.status} />
                </td>

                <td className="px-6 py-4">{notification.createdBy}</td>

                <td className="px-6 py-4">
                  {notification.assignedTo.join(", ")}
                </td>

                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(notification.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NotificationTable;
