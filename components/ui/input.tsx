import type * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full bg-transparent border border-gray-200 px-4 py-3 text-sm rounded-md",
        "placeholder:text-gray-400 text-gray-900",
        "focus:outline-none focus:border-gray-900 transition-colors",
        "disabled:opacity-40 disabled:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
