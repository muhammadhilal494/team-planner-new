export type Space = "personal" | "team";
export type Status = "todo" | "doing" | "done";
export type Priority = "low" | "medium" | "high";
export type Role = "owner" | "member" | "guest";

export interface Task {
  id: string;
  title: string;
  dueDate: string | null; // "YYYY-MM-DD"
  status: Status;
  priority: Priority;
  space: Space;
  createdAt: number;
}

export type TaskInput = Pick<Task, "title" | "dueDate" | "status" | "priority">;

export const MAX_TASKS = 5;

export const STATUS_LABEL: Record<Status, string> = {
  todo: "To Do",
  doing: "Doing",
  done: "Done",
};

export const PRIORITY_LABEL: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};