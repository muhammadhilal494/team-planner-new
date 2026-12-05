"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { can } from "@/lib/permissions";
import {
  LimitError,
  createTask,
  deleteTask,
  listTasks,
  updateTask,
} from "@/lib/api";
import { MAX_TASKS, Role, Space, Status, Task, TaskInput } from "@/lib/types";

type LoadState = "loading" | "error" | "ready";

export interface ActionError {
  message: string;
  retry: () => void;
}

const msg = (e: unknown) =>
  e instanceof Error ? e.message : "Something went wrong.";

export function useTasks(space: Space, role: Role) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [state, setState] = useState<LoadState>("loading");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [busyIds, setBusyIds] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<ActionError | null>(null);
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  // Guards against stale responses when the user switches space quickly.
  const reqId = useRef(0);
  const spaceRef = useRef(space);
  spaceRef.current = space;

  const load = useCallback(async () => {
    const id = ++reqId.current;
    setState("loading");
    setLoadError(null);
    setTasks([]); // never show the other space's tasks while loading
    try {
      const data = await listTasks(space);
      if (id !== reqId.current) return;
      setTasks(data);
      setState("ready");
    } catch (e) {
      if (id !== reqId.current) return;
      setLoadError(msg(e));
      setState("error");
    }
  }, [space]);

  useEffect(() => {
    setActionError(null);
    setUpgradeOpen(false);
    load();
  }, [load]);

  const markBusy = (id: string, on: boolean) =>
    setBusyIds((ids) =>
      on ? [...ids, id] : ids.filter((x) => x !== id)
    );

  // ---------- Add ----------
  const add = useCallback(
    async (input: TaskInput): Promise<boolean> => {
      if (!can(space, role, "add")) return false;
      if (tasks.length >= MAX_TASKS) {
        setUpgradeOpen(true); // 6th task: no API call, show Upgrade
        return false;
      }
      const startedIn = space;
      setSaving(true);
      setActionError(null);
      try {
        const created = await createTask(space, input);
        if (spaceRef.current !== startedIn) return false;
        setTasks((prev) => [...prev, created]);
        return true;
      } catch (e) {
        if (spaceRef.current !== startedIn) return false;
        if (e instanceof LimitError) setUpgradeOpen(true);
        else setActionError({ message: msg(e), retry: () => void add(input) });
        return false;
      } finally {
        setSaving(false);
      }
    },
    [space, role, tasks.length]
  );

  // ---------- Edit ----------
  const edit = useCallback(
    async (id: string, patch: Partial<TaskInput>): Promise<boolean> => {
      if (!can(space, role, "edit")) return false;
      const startedIn = space;
      markBusy(id, true);
      setActionError(null);
      try {
        const updated = await updateTask(id, patch);
        if (spaceRef.current !== startedIn) return false;
        setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
        return true;
      } catch (e) {
        if (spaceRef.current !== startedIn) return false;
        setActionError({ message: msg(e), retry: () => void edit(id, patch) });
        return false;
      } finally {
        markBusy(id, false);
      }
    },
    [space, role]
  );

  // ---------- Complete (toggle Done <-> To Do) ----------
  const toggleComplete = useCallback(
    async (task: Task): Promise<boolean> => {
      if (!can(space, role, "complete")) return false;
      const next: Status = task.status === "done" ? "todo" : "done";
      const startedIn = space;
      markBusy(task.id, true);
      setActionError(null);
      try {
        const updated = await updateTask(task.id, { status: next });
        if (spaceRef.current !== startedIn) return false;
        setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
        return true;
      } catch (e) {
        if (spaceRef.current !== startedIn) return false;
        setActionError({
          message: msg(e),
          retry: () => void toggleComplete(task),
        });
        return false;
      } finally {
        markBusy(task.id, false);
      }
    },
    [space, role]
  );

  // ---------- Delete ----------
  const remove = useCallback(
    async (id: string): Promise<boolean> => {
      if (!can(space, role, "delete")) return false;
      const startedIn = space;
      markBusy(id, true);
      setActionError(null);
      try {
        await deleteTask(id);
        if (spaceRef.current !== startedIn) return false;
        setTasks((prev) => prev.filter((t) => t.id !== id));
        return true;
      } catch (e) {
        if (spaceRef.current !== startedIn) return false;
        setActionError({ message: msg(e), retry: () => void remove(id) });
        return false;
      } finally {
        markBusy(id, false);
      }
    },
    [space, role]
  );

  // ---------- Derived data ----------
  const byStatus = useMemo(
    () => ({
      todo: tasks.filter((t) => t.status === "todo"),
      doing: tasks.filter((t) => t.status === "doing"),
      done: tasks.filter((t) => t.status === "done"),
    }),
    [tasks]
  );

  const percentDone = tasks.length
    ? Math.round((byStatus.done.length / tasks.length) * 100)
    : 0;

  return {
    // data
    tasks,
    byStatus,
    percentDone,
    count: tasks.length,
    isFull: tasks.length >= MAX_TASKS,

    // load state
    isLoading: state === "loading",
    isError: state === "error",
    isEmpty: state === "ready" && tasks.length === 0,
    loadError,
    reload: load,

    // mutations
    add,
    edit,
    toggleComplete,
    remove,
    saving,
    busyIds,
    actionError,
    dismissError: () => setActionError(null),

    // upgrade modal
    upgradeOpen,
    openUpgrade: () => setUpgradeOpen(true),
    closeUpgrade: () => setUpgradeOpen(false),
  };
}