"use client";

import { useEffect, useRef, useState } from "react";
import ActionToast from "@/components/ActionToast";
import AddTaskBar from "@/components/AddTaskBar";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LoadingState from "@/components/LoadingState";
import RoleSelector from "@/components/RoleSelector";
import SpaceSwitch from "@/components/SpaceSwitch";
import StatusColumn from "@/components/StatusColumn";
import TaskModal from "@/components/TaskModal";
import UpgradeModal from "@/components/UpgradeModal";
import SettingsModal from "@/components/SettingsModal";
import { useTasks } from "@/hooks/useTasks";
import { todayISO } from "@/lib/dates";
import { countBySpace } from "@/lib/api";
import { can } from "@/lib/permissions";
import { Role, Space, Status, Task } from "@/lib/types";

const COLUMNS: Status[] = ["todo", "doing", "done"];

export default function Home() {
  const [space, setSpace] = useState<Space>("personal");
  const [role, setRole] = useState<Role>("owner");
  const effectiveRole: Role = space === "personal" ? "owner" : role;

    const {
    byStatus, count, percentDone,
    isLoading, isError, isEmpty, loadError, reload,
    add, edit, toggleComplete, remove,
    saving, busyIds, actionError, dismissError,
    upgradeOpen, openUpgrade, closeUpgrade, isFull, tasks,
  } = useTasks(space, effectiveRole);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [counts, setCounts] = useState<Record<Space, number>>({
    personal: 0,
    team: 0,
  });

  const canAdd = can(space, effectiveRole, "add");

  // Edit uses busyIds, add uses `saving`. Merge them for the modal.
  const modalSaving =
    saving || (editing !== null && busyIds.includes(editing.id));

  function openAdd() {
    dismissError();
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(task: Task) {
    dismissError();
    setEditing(task);
    setModalOpen(true);
  }

    // Task typed in the bar: today's date, To Do, Medium
  function quickAdd(title: string) {
    void add({
      title,
      dueDate: todayISO(),
      status: "todo",
      priority: "medium",
    });
  }

  function focusQuickAdd() {
    document.getElementById("quick-add-input")?.focus();
  }

    const [name, setName] = useState("Alex");
  const [settingsOpen, setSettingsOpen] = useState(false);

  // load the saved name after mount (avoids a hydration mismatch)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("team-planner:name");
      if (saved) setName(saved);
    } catch {}
  }, []);

  function saveName(next: string) {
    setName(next);
    try {
      localStorage.setItem("team-planner:name", next);
    } catch {}
  }

  // Badge counts for both spaces, read from storage
  useEffect(() => {
    setCounts(countBySpace());
  }, [tasks, space]);

  // 6th task: close the task modal so only Upgrade is visible
  useEffect(() => {
    if (upgradeOpen) setModalOpen(false);
  }, [upgradeOpen]);

  // A Retry inside the modal can't return a result to it,
  // so close the modal when a save finishes without an error.
  const wasSaving = useRef(false);
  useEffect(() => {
    if (wasSaving.current && !modalSaving && !actionError) {
      setModalOpen(false);
    }
    wasSaving.current = modalSaving;
  }, [modalSaving, actionError]);

    return (
    <div className="mx-auto max-w-[1240px] px-4 pb-[140px] pt-4 desk:px-6 desk:pb-[150px] desk:pt-6">
            <Header
        count={count}
        userInitial={name.charAt(0).toUpperCase()}
        onAvatarClick={() => setSettingsOpen(true)}
      />

      <main>
        <Hero
           name={name}
          space={space}
          done={byStatus.done.length}
          doing={byStatus.doing.length}
          total={count}
        />

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 desk:mt-9">
          <SpaceSwitch space={space} counts={counts} onChange={setSpace} />
          {space === "team" && <RoleSelector role={role} onChange={setRole} />}
          <p className="w-full text-[17px] text-muted desk:ml-auto desk:w-auto">
            Total Tasks <strong className="ml-1 text-ink">{count}</strong>
          </p>
        </div>

                {isLoading && <LoadingState />}

        {isError && <ErrorState message={loadError ?? ""} onRetry={reload} />}

        {!isLoading && !isError && (
          <>
            <div className="mt-6 grid grid-cols-1 gap-9 desk:mt-7 desk:grid-cols-3 desk:gap-10">
              {COLUMNS.map((s) => (
                <StatusColumn
                  key={s}
                  status={s}
                  tasks={byStatus[s]}
                  total={count}
                  space={space}
                  role={effectiveRole}
                  busyIds={busyIds}
                  hideEmpty={isEmpty}
                  onToggle={toggleComplete}
                  onEdit={openEdit}
                  onDelete={remove}
                />
              ))}
            </div>

            {isEmpty && <EmptyState canAdd={canAdd} onAdd={focusQuickAdd} />}
          </>
        )}
      </main>

            <AddTaskBar
        visible={canAdd}
        isFull={isFull}
        saving={saving}
        onAdd={quickAdd}
        onUpgrade={openUpgrade}
      />

            <TaskModal
        open={modalOpen}
        task={editing}
        saving={modalSaving}
        error={actionError}
        canDelete={can(space, effectiveRole, "delete")}
        onSubmit={(input) =>
          editing ? edit(editing.id, input) : Promise.resolve(false)
        }
        onDelete={remove}
        onClose={() => setModalOpen(false)}
        onDismissError={dismissError}
      />

      <UpgradeModal open={upgradeOpen} space={space} onClose={closeUpgrade} />

            <SettingsModal
        open={settingsOpen}
        name={name}
        count={count}
        onSave={saveName}
        onUpgrade={openUpgrade}
        onClose={() => setSettingsOpen(false)}
      />

      <ActionToast
        error={modalOpen ? null : actionError}
        onDismiss={dismissError}
      />
    </div>
  );
}