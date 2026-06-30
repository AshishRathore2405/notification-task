import { useState } from "react";
import type { Notification, Priority } from "../types/notification";

interface NotificationFormProps {
  teammates: string[];
  createdBy: string;
  onSubmit: (notification: Notification) => void;
  onClose: () => void;
}

interface FormErrors {
  title?: string;
  description?: string;
  assignedTo?: string;
  dueDate?: string;
}

const NotificationForm = ({
  teammates,
  createdBy,
  onSubmit,
  onClose,
}: NotificationFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [assignedTo, setAssignedTo] = useState<string[]>([]);
  const [dueDate, setDueDate] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});

  const handleCheckboxChange = (member: string) => {
    setAssignedTo((prev) =>
      prev.includes(member)
        ? prev.filter((item) => item !== member)
        : [...prev, member],
    );
  };

  const validate = () => {
    const newErrors: FormErrors = {};

    if (!title.trim()) {
      newErrors.title = "Title is required.";
    } else if (title.trim().length < 5) {
      newErrors.title = "Minimum 5 characters required.";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required.";
    } else if (description.trim().length < 10) {
      newErrors.description = "Description should be at least 10 characters.";
    }

    if (assignedTo.length === 0) {
      newErrors.assignedTo = "Select at least one teammate.";
    }

    if (dueDate) {
      const selectedDate = new Date(dueDate);
      const today = new Date();

      if (selectedDate < today) {
        newErrors.dueDate = "Due date cannot be in the past.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    const notification: Notification = {
      id: Date.now(),
      title,
      description,
      priority,
      status: "Pending",
      createdBy,
      assignedTo,
      createdAt: new Date().toISOString(),
      dueDate: dueDate || undefined,
    };

    onSubmit(notification);

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setAssignedTo([]);
    setDueDate("");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-8">
      <div>
        <label className="mb-2 block font-medium">Title</label>

        <input
          type="text"
          value={title}
          placeholder="Enter notification title"
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-lg border px-4 py-3 focus:border-blue-500 focus:outline-none"
        />

        {errors.title && (
          <p className="mt-1 text-sm text-red-500">{errors.title}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-medium">Description</label>

        <textarea
          rows={5}
          value={description}
          placeholder="Enter description"
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-lg border px-4 py-3 focus:border-blue-500 focus:outline-none"
        />

        {errors.description && (
          <p className="mt-1 text-sm text-red-500">{errors.description}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-medium">Priority</label>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="w-full rounded-lg border px-4 py-3"
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <div>
        <label className="mb-3 block font-medium">Assign To</label>

        <div className="grid grid-cols-2 gap-3">
          {teammates.map((member) => (
            <label
              key={member}
              className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 hover:bg-gray-50"
            >
              <input
                type="checkbox"
                checked={assignedTo.includes(member)}
                onChange={() => handleCheckboxChange(member)}
              />

              {member}
            </label>
          ))}
        </div>

        {errors.assignedTo && (
          <p className="mt-2 text-sm text-red-500">{errors.assignedTo}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="dueDate"
          className="mb-2 block text-sm font-semibold text-gray-700"
        >
          Due Date
        </label>

        <input
          id="dueDate"
          type="date"
          value={dueDate}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => setDueDate(e.target.value)}
          className={`w-full rounded-lg border px-4 py-3 transition-all focus:outline-none ${
            errors.dueDate
              ? "border-red-500 focus:border-red-500"
              : "border-gray-300 focus:border-blue-500"
          }`}
        />

        <p className="mt-1 text-xs text-gray-500">
          Select an optional due date for this notification.
        </p>

        {errors.dueDate && (
          <p className="mt-1 text-sm font-medium text-red-500">
            {errors.dueDate}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border px-6 py-3 hover:bg-gray-100"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Create Notification
        </button>
      </div>
    </form>
  );
};

export default NotificationForm;
