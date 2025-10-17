import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center font-mono text-xs uppercase tracking-wider border transition-opacity rounded-md [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent text-gray-600 border-gray-300 px-3 py-1",
        secondary: "bg-gray-50 text-gray-600 border-gray-200 px-3 py-1",
        outline: "bg-transparent text-gray-900 border-gray-900 px-3 py-1",
        destructive: "bg-transparent text-gray-900 border-gray-900 px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
