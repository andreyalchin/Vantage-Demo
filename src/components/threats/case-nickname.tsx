"use client";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function CaseNickname() {
  const [nickname, setNickname] = useState("");
  const [draft, setDraft] = useState("");
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <form
        className="flex items-center gap-1.5"
        onSubmit={(e) => {
          e.preventDefault();
          setNickname(draft.trim());
          setEditing(false);
        }}
      >
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="e.g. The skincare ad"
          className="w-40 rounded-md border border-control-border bg-control-bg px-2 py-1 text-xs text-ink outline-none focus-visible:border-border-focus"
        />
        <button type="submit" className="text-xs font-medium text-brand">
          Save
        </button>
        <button
          type="button"
          onClick={() => {
            setDraft(nickname);
            setEditing(false);
          }}
          className="text-xs text-ink-tertiary"
        >
          Cancel
        </button>
      </form>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setDraft(nickname);
        setEditing(true);
      }}
      className={cn(
        "inline-flex items-center gap-1 text-xs",
        nickname ? "text-ink-secondary" : "text-ink-muted hover:text-ink-tertiary",
      )}
    >
      {nickname ? (
        <>
          <Pencil size={11} />
          aka &ldquo;{nickname}&rdquo;
        </>
      ) : (
        <>
          <Plus size={11} />
          Add a nickname
        </>
      )}
    </button>
  );
}
