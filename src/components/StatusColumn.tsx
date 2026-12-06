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
  hideEmpty?: boolean;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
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

const EMPTY_TEXT: Record<Status, string> = {
  todo: "Nothing to do",
  doing: "Nothing in progress",
  done: "Nothing done yet",
};

export default function StatusColumn({
  status,
  tasks,
  total,
  space,
  role,
  busyIds,
  hideEmpty = false,
  onToggle,
  onEdit,
  onDelete,
}: Props) {
  const share = total ? (tasks.length / total) * 100 : 0;

  return (
    <section aria-label={STATUS_LABEL[status]} className="min-w-0">
      {/* Mobile: number and label on one row. Desktop: number above label. */}
      <div className="flex items-center gap-4 desk:block">
        <div
          className={`font-mono text-[48px] font-semibold leading-none desk:text-[clamp(64px,9vw,104px)] ${COUNT_COLOR[status]}`}
        >
          {tasks.length}
        </div>

        <h2 className="flex items-center gap-2.5 text-[19px] font-medium desk:mt-5">
          <span
            className={`size-4 rounded-full border-2 ${DOT_STYLE[status]}`}
            aria-hidden="true"
          />
          {STATUS_LABEL[status]}
        </h2>
      </div>

      <div className="mb-4 mt-3 h-0.5 rounded-full bg-line desk:mb-5 desk:mt-4" aria-hidden="true">
        <span
          className={`block h-full rounded-full transition-[width] duration-500 ${BAR_COLOR[status]}`}
          style={{ width: `${share}%` }}
        />
      </div>

      <div className="flex flex-col gap-3 desk:gap-3.5">
        {tasks.length === 0 ? (
          hideEmpty ? null : (
            <p className="rounded-[20px] border-2 border-dashed border-line px-4 py-6 text-center text-[17px] text-muted desk:py-8 desk:text-[19px]">
              {EMPTY_TEXT[status]}
            </p>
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