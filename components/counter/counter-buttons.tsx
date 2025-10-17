"use client";

import { Minus, Plus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCounter } from "./counter-context";

/**
 * CounterIncrement - Button to increase count
 * 
 * Re-render behavior:
 * - ✅ Re-renders when state.count changes (needs to check max limit)
 * - Uses state for disabled validation (count >= max)
 * - Actions are stable (never cause re-renders)
 * - Meta is stable (never changes)
 */
export function CounterIncrement() {
  const { state, actions, meta } = useCounter(); // State needed for max validation
  const isMaxed = state.count >= meta.max;

  return (
    <Button
      onClick={actions.increment}
      disabled={isMaxed}
      variant="outline"
      size="icon"
      className="size-12 rounded-full"
      title={isMaxed ? `Max: ${meta.max}` : "Increment"}
    >
      <Plus className="h-5 w-5" />
    </Button>
  );
}

/**
 * CounterDecrement - Button to decrease count
 * 
 * Re-render behavior:
 * - ✅ Re-renders when state.count changes (needs to check min limit)
 * - Uses state for disabled validation (count <= min)
 * - Actions are stable (never cause re-renders)
 * - Meta is stable (never changes)
 */
export function CounterDecrement() {
  const { state, actions, meta } = useCounter(); // State needed for min validation
  const isMinned = state.count <= meta.min;

  return (
    <Button
      onClick={actions.decrement}
      disabled={isMinned}
      variant="outline"
      size="icon"
      className="size-12 rounded-full"
      title={isMinned ? `Min: ${meta.min}` : "Decrement"}
    >
      <Minus className="h-5 w-5" />
    </Button>
  );
}

/**
 * CounterReset - Button to reset count to initial value
 * 
 * Re-render behavior:
 * - ❌ NEVER re-renders (only uses actions)
 * - Actions are compiler-stable
 * - Perfect example of selective optimization
 * - Even when count changes rapidly, this button doesn't re-render
 */
export function CounterReset() {
  const { actions } = useCounter(); // Only actions - NEVER re-renders!

  return (
    <Button onClick={actions.reset} variant="ghost" className="text-sm" title="Reset">
      Reset
    </Button>
  );
}
