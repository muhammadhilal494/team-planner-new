interface Props {
  canAdd: boolean;
  onAdd: () => void;
}

export default function EmptyState({ canAdd, onAdd }: Props) {
  const circle =
    "grid size-[88px] flex-none place-items-center rounded-full border-2 border-dashed border-line text-[40px] font-light leading-none desk:size-[130px] desk:text-5xl";

  return (
    <div className="mt-7 flex items-center gap-5 desk:mt-8 desk:gap-9">
      {canAdd ? (
        <button
          type="button"
          onClick={onAdd}
          aria-label="Add your first task"
          className={`${circle} text-ink transition-colors hover:border-coral hover:text-coral`}
        >
          +
        </button>
      ) : (
        <div className={`${circle} text-muted`} aria-hidden="true">
          +
        </div>
      )}

      <div className="min-w-0">
        <h2 className="text-[30px] font-semibold leading-none tracking-[-0.04em] desk:text-[56px]">
          Nothing planned yet
        </h2>
        <p className="mt-2.5 text-lg text-muted desk:text-2xl">
          {canAdd
            ? "Type a task below and press Enter."
            : "You have view-only access. Tasks added by your team will appear here."}
        </p>
      </div>
    </div>
  );
}