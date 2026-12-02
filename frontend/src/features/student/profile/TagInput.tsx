"use client";

import { useState } from "react";
import { PlusIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface TagInputProps {
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  chipClassName?: string;
}

export function TagInput({
  items,
  onChange,
  placeholder = "Add item...",
  chipClassName,
}: TagInputProps) {
  const [draft, setDraft] = useState("");

  const addItem = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (!items.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
      onChange([...items, trimmed]);
    }
    setDraft("");
  };

  const removeItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className={cn(
              "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium",
              chipClassName ?? "border-border bg-muted/50 text-foreground"
            )}
          >
            <span>{item}</span>
            <button
              type="button"
              onClick={() => removeItem(idx)}
              aria-label={`Remove ${item}`}
              className="rounded-full p-0.5 hover:bg-foreground/10 transition-colors cursor-pointer"
            >
              <XIcon className="size-3" />
            </button>
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addItem();
            }
          }}
          placeholder={placeholder}
          className="h-8 rounded-lg text-xs"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addItem}
          className="h-8 shrink-0 gap-1 rounded-lg px-2.5 text-xs"
        >
          <PlusIcon className="size-3.5" />
          Add
        </Button>
      </div>
    </div>
  );
}
