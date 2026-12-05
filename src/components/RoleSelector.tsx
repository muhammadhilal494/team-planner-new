"use client";

import { KeyboardEvent } from "react";
import { Role } from "@/lib/types";

interface Props {
  role: Role;
  onChange: (role: Role) => void;
}

const ROLES: { id: Role; label: string; hint: string }[] = [
  { id: "owner", label: "Owner", hint: "Can add, edit and delete tasks" },
  { id: "member", label: "Member", hint: "Can add and edit tasks" },
  { id: "guest", label: "Guest", hint: "View only" },
];

export default function RoleSelector({ role, onChange }: Props) {
  const index = ROLES.findIndex((r) => r.id === role);
  const current = ROLES[index];

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % ROLES.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (index - 1 + ROLES.length) % ROLES.length;
    else return;
    e.preventDefault();
    onChange(ROLES[next].id);
  }

  return (
    <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 desk:w-auto">
      <span className="text-[17px] text-muted">Role</span>

      <div
        className="inline-flex gap-1 rounded-full bg-chip p-1.5"
        role="radiogroup"
        aria-label="Test as role"
        onKeyDown={onKeyDown}
      >
        {ROLES.map((r) => {
          const active = r.id === role;
          return (
            <button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(r.id)}
              className={`rounded-full px-4 py-2.5 text-base font-medium transition-colors desk:px-6 ${
                active
                  ? "bg-surface text-ink shadow-sm ring-1 ring-line"
                  : "text-muted"
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      <span className="text-[15px] text-muted" aria-live="polite">
        {current.hint}
      </span>
    </div>
  );
}