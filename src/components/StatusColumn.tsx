import { Role, Space, Status, STATUS_LABEL, Task } from "@/lib/types";
import { can } from "@/lib/permissions";
import TaskCard from "./TaskCard";

interface Props {
  status: Status;
  tasks: Task[];
  total: number;
  space: Space;
  role: Role;
  busyIds: string[];
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  hideEmpty?: boolean;
}

const COUNT_COLOR: Record<Status, string> = {
  todo: "text-ink",
  doing: "text-coral",
  done: "text-muted",
};

const BAR_COLOR: Record<Status, string> = {
  todo: "bg-ink",
  doing: "bg-coral",
  done: "bg-muted",
};

const DOT_STYLE: Record<Status, string> = {
  todo: "border-muted",
  doing: "border-coral border-r-transparent",
  done: "border-ink",
};

export default function StatusColumn({
  status,
  tasks,
  total,
  space,
  role,
  busyIds,
  onToggle,
  onEdit,
  onDelete,
  hideEmpty = false,
}: Props) {
  const share = total ? (tasks.length / total) * 100 : 0;

  return (
    <section aria-label={STATUS_LABEL[status]} className="min-w-0">
      <div
        className={`text-[56px] font-semibold leading-none tracking-[-0.04em] desk:text-[clamp(56px,7.2vw,88px)] ${COUNT_COLOR[status]}`}
      >
        {tasks.length}
      </div>

      <h2 className="mt-4 flex items-center gap-2.5 text-[18px] font-medium">
        <span
          className={`size-4 rounded-full border-2 ${DOT_STYLE[status]}`}
          aria-hidden="true"
        />
        {STATUS_LABEL[status]}
      </h2>

      <div className="mb-5 mt-4 h-0.5 bg-line" aria-hidden="true">
        <span
          className={`block h-full transition-[width] duration-[400ms] ${BAR_COLOR[status]}`}
          style={{ width: `${share}%` }}
        />
      </div>

      <div className="flex flex-col gap-3.5">
        {tasks.length === 0 ? (
          hideEmpty ? null : (
            <p className="px-0.5 py-2 text-[15px] text-muted">Nothing here</p>
          )
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              busy={busyIds.includes(task.id)}
              canEdit={can(space, role, "edit")}
              canComplete={can(space, role, "complete")}
              canDelete={can(space, role, "delete")}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  );
}