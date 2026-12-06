interface Props {
  canAdd: boolean;
  onAdd: () => void;
}

export default function EmptyState({ canAdd, onAdd }: Props) {
  const circle =
    "grid size-[96px] flex-none place-items-center rounded-full border-2 border-dashed border-line text-[44px] font-light leading-none desk:size-[130px] desk:text-5xl";

  return (
    <div className="mt-8 flex flex-col items-center gap-5 text-center desk:mt-8 desk:flex-row desk:gap-9 desk:text-left">
      {canAdd ? (
        <button
          type="button"
          onClick={onAdd}
          aria-label="Add your first task"
          className={`${circle} text-ink transition-all duration-200 hover:scale-105 hover:border-coral hover:text-coral active:scale-95`}
        >
          +
        </button>
      ) : (
        <div className={`${circle} text-muted`} aria-hidden="true">
          +
        </div>
      )}

      <div className="min-w-0">
        <h2 className="text-[32px] font-semibold leading-none tracking-[-0.04em] desk:text-[56px]">
          Nothing planned yet
        </h2>
        <p className="mx-auto mt-3 max-w-[30ch] text-lg text-muted desk:mx-0 desk:mt-2.5 desk:max-w-none desk:text-2xl">
          {canAdd
            ? "Type a task below and press Enter."
            : "You have view-only access. Tasks added by your team will appear here."}
        </p>
      </div>
    </div>
  );
}