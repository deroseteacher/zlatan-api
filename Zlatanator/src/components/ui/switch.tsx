"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  className?: string;
};

export function Switch({ checked, onCheckedChange, label, className }: SwitchProps) {
  return (
    <button
      aria-pressed={checked}
      className={cn(
        "flex h-11 items-center gap-3 rounded-md border border-border bg-secondary px-3 text-sm font-bold text-foreground transition hover:bg-accent",
        className
      )}
      onClick={() => onCheckedChange(!checked)}
      type="button"
    >
      <span
        className={cn(
          "relative h-6 w-11 rounded-full border transition",
          checked ? "border-gold-400 bg-gold-400" : "border-border bg-muted"
        )}
      >
        <span
          className={cn(
            "absolute top-1 size-4 rounded-full bg-black transition",
            checked ? "left-6" : "left-1 bg-muted-foreground"
          )}
        />
      </span>
      <span>{label}</span>
    </button>
  );
}
