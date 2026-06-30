import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import StatusBadge from "../Components/StatusBadge";
import { useNotification } from "../context/NotificationContext";

const NotificationDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { notifications } = useNotification();

  const notification = notifications.find((item) => item.id === Number(id));

  if (!notification) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-xl bg-white p-8 shadow-lg text-center">
          <h2 className="text-2xl font-bold text-red-600">
            Notification Not Found
          </h2>

          <button
            onClick={() => navigate("/")}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-5xl px-4">
        {/* Header */}
        <div className="mb-6 flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow hover:bg-gray-100"
          >
            <FaArrowLeft />
            Back
          </button>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Notification Details
            </h1>

            <p className="text-gray-500">
              Complete information about the notification
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white shadow-lg">

          <div className="border-b p-8">
            <h2 className="text-3xl font-bold text-gray-800">
              {notification.title}
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              {notification.description}
            </p>
          </div>

          <div className="grid gap-6 p-8 md:grid-cols-2">
            <div className="rounded-xl border bg-gray-50 p-5">
              <p className="text-sm font-semibold text-gray-500">Priority</p>

              <p className="mt-2 text-lg font-semibold">
                {notification.priority}
              </p>
            </div>

            <div className="rounded-xl border bg-gray-50 p-5">
              <p className="text-sm font-semibold text-gray-500">Status</p>

              <div className="mt-2">
                <StatusBadge status={notification.status} />
              </div>
            </div>

            <div className="rounded-xl border bg-gray-50 p-5">
              <p className="text-sm font-semibold text-gray-500">Created By</p>

              <p className="mt-2">{notification.createdBy}</p>
            </div>

            <div className="rounded-xl border bg-gray-50 p-5">
              <p className="text-sm font-semibold text-gray-500">Created At</p>

              <p className="mt-2">
                {new Date(notification.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="rounded-xl border bg-gray-50 p-5 md:col-span-2">
              <p className="text-sm font-semibold text-gray-500">Due Date</p>

              <p className="mt-2">
                {notification.dueDate
                  ? new Date(notification.dueDate).toLocaleString()
                  : "No Due Date"}
              </p>
            </div>
          </div>

          <div className="border-t p-8">
            <h3 className="mb-4 text-xl font-semibold">
              Assigned Team Members
            </h3>

            <div className="flex flex-wrap gap-3">
              {notification.assignedTo.length > 0 ? (
                notification.assignedTo.map((member) => (
                  <span
                    key={member}
                    className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700"
                  >
                    {member}
                  </span>
                ))
              ) : (
                <span className="text-gray-500">No members assigned</span>
              )}
            </div>
          </div>

          <div className="border-t p-8">
            <h3 className="mb-4 text-xl font-semibold">Activity Timeline</h3>

            <div className="space-y-5">
              <div className="flex gap-3">
                <div className="mt-2 h-3 w-3 rounded-full bg-green-500"></div>

                <div>
                  <p className="font-medium">Notification Created</p>

                  <p className="text-sm text-gray-500">
                    {new Date(notification.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="mt-2 h-3 w-3 rounded-full bg-blue-500"></div>

                <div>
                  <p className="font-medium">Assigned to Team</p>

                  <p className="text-sm text-gray-500">
                    {notification.assignedTo.join(", ")}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="mt-2 h-3 w-3 rounded-full bg-orange-500"></div>

                <div>
                  <p className="font-medium">Current Status</p>

                  <StatusBadge status={notification.status} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationDetails;
