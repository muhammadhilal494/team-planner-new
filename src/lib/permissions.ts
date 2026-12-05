import { Role, Space } from "./types";

export type Action = "add" | "edit" | "complete" | "delete";

// Personal space: you are always the owner.
// Team space: Owner = everything, Member = everything except delete, Guest = view only.
export function can(space: Space, role: Role, action: Action): boolean {
  if (space === "personal") return true;
  if (role === "owner") return true;
  if (role === "member") return action !== "delete";
  return false; // guest
}