import * as React from "react";

import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border border-gold-400/35 bg-gold-400/10 px-2.5 py-1 text-xs font-bold uppercase tracking-normal text-gold-300",
        className
      )}
      {...props}
    />
  );
}
