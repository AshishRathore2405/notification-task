export type Priority = "High" | "Medium" | "Low";

export type Status =
  | "Pending"
  | "Acknowledged"
  | "In Progress"
  | "Completed";

export interface Notification {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  createdBy: string;
  assignedTo: string[];
  createdAt: string;
  dueDate?: string;
}