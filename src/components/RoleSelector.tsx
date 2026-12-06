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
    if (e.key === "ArrowRight" || e.key === "ArrowDown")
      next = (index + 1) % ROLES.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (index - 1 + ROLES.length) % ROLES.length;
    else return;
    e.preventDefault();
    onChange(ROLES[next].id);
  }

  return (
    <div className="flex w-full flex-col items-center gap-2 desk:w-auto desk:flex-row desk:gap-4">
      <div className="flex w-full items-center gap-3 desk:w-auto desk:gap-4">
        <span className="text-base text-muted desk:text-[17px]">Role</span>

        <div
          className="flex flex-1 gap-1 rounded-full bg-chip p-1.5 desk:inline-flex desk:flex-none"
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
                className={`flex-1 rounded-full px-3 py-2.5 text-[15px] font-medium transition-all duration-200 desk:flex-none desk:px-6 desk:text-base ${
                  active
                    ? "bg-surface text-ink shadow-[0_4px_12px_rgba(20,19,16,0.12)] ring-2 ring-coral"
                    : "text-muted hover:text-ink"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

      <span className="text-sm text-muted desk:text-[15px]" aria-live="polite">
        {current.hint}
      </span>
    </div>
  );
}