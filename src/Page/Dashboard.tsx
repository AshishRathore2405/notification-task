import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import NotificationTable from "../Components/NotificationTable";
import FilterBar from "../Components/FilterBar";
import SearchBar from "../Components/SearchBar";

import type { Notification, Priority, Status } from "../types/notification";

import { useNotification } from "../context/NotificationContext";

const teammates = ["Rahul", "Sneha", "Aman", "Riya"];

const Dashboard = () => {
  const navigate = useNavigate();

  const { notifications, updateStatus } = useNotification();

  const [selectedNotification, setSelectedNotification] =
    useState<Notification | null>(null);

  const [search, setSearch] = useState("");

  const [priorityFilter, setPriorityFilter] = useState<Priority | "">("");

  const [statusFilter, setStatusFilter] = useState<Status | "">("");

  const [assignedFilter, setAssignedFilter] = useState("");

  useEffect(() => {
    if (!selectedNotification) return;

    const updated = notifications.find(
      (item) => item.id === selectedNotification.id,
    );

    if (updated) {
      setSelectedNotification(updated);
    }
  }, [notifications, selectedNotification]);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      const matchesPriority =
        priorityFilter === "" || item.priority === priorityFilter;

      const matchesStatus = statusFilter === "" || item.status === statusFilter;

      const matchesAssigned =
        assignedFilter === "" || item.assignedTo.includes(assignedFilter);

      return (
        matchesSearch && matchesPriority && matchesStatus && matchesAssigned
      );
    });
  }, [notifications, search, priorityFilter, statusFilter, assignedFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-blue-50">
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="mb-8 rounded-2xl bg-white p-8 shadow-lg">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                Team Notification Center
              </h1>

              <p className="mt-2 text-gray-500">
                Create, assign and track notifications across your team.
              </p>
            </div>

            <button
              onClick={() => navigate("/create-notification")}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 hover:shadow-lg"
            >
              + Create Notification
            </button>
          </div>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-6 shadow-lg">
          <SearchBar value={search} onChange={setSearch} />

          <div className="mt-5">
            <FilterBar
              priority={priorityFilter}
              status={statusFilter}
              assigned={assignedFilter}
              teammates={teammates}
              onPriorityChange={setPriorityFilter}
              onStatusChange={setStatusFilter}
              onAssignedChange={setAssignedFilter}
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
          <NotificationTable
            notifications={filteredNotifications}
            onStatusChange={updateStatus}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
