import { MAX_TASKS, Space, Task, TaskInput } from "./types";

const KEY = "team-planner:tasks";
const DELAY_MS = 1000;
const FAIL_RATE = 0.2;

export class LimitError extends Error {
  constructor() {
    super("Task limit reached");
    this.name = "LimitError";
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function simulateNetwork() {
  await sleep(DELAY_MS);
  if (Math.random() < FAIL_RATE) {
    throw new Error("Network error. Something went wrong.");
  }
}

function readAll(): Task[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return (JSON.parse(raw) as Task[]).map((t) => ({
      ...t,
      priority: t.priority ?? "medium",
    }));
  } catch {
    return [];
  }
}

function writeAll(tasks: Task[]) {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

export async function listTasks(space: Space): Promise<Task[]> {
  await simulateNetwork();
  return readAll()
    .filter((t) => t.space === space) // tasks never mix between spaces
    .sort((a, b) => a.createdAt - b.createdAt);
}

export async function createTask(space: Space, input: TaskInput): Promise<Task> {
  await simulateNetwork();
  const all = readAll();
  if (all.filter((t) => t.space === space).length >= MAX_TASKS) {
    throw new LimitError();
  }
  const task: Task = {
    id: crypto.randomUUID(),
    space,
    createdAt: Date.now(),
    ...input,
  };
  writeAll([...all, task]);
  return task;
}

export async function updateTask(
  id: string,
  patch: Partial<TaskInput>
): Promise<Task> {
  await simulateNetwork();
  const all = readAll();
  const idx = all.findIndex((t) => t.id === id);
  if (idx === -1) throw new Error("Task not found");
  const updated = { ...all[idx], ...patch };
  all[idx] = updated;
  writeAll(all);
  return updated;
}

export async function deleteTask(id: string): Promise<void> {
  await simulateNetwork();
  writeAll(readAll().filter((t) => t.id !== id));
}

// Sync read for the badges. Not part of the "fake API", so no delay or failures.
export function countBySpace(): Record<Space, number> {
  const all = readAll();
  return {
    personal: all.filter((t) => t.space === "personal").length,
    team: all.filter((t) => t.space === "team").length,
  };
}