"use client";

import { Button } from "@/components/ui/button";
import { Minus, Plus, RotateCcw } from "lucide-react";
import {
  useCounterState,
  useCounterActions,
  useCounterMeta,
} from "./counter-context";

/**
 * CounterDisplay
 * Subscribes to: StateContext only
 * Re-renders: When count changes ✅
 */
export function CounterDisplay() {
  const count = useCounterState(); // Only subscribes to state

  return (
    <div className="text-4xl font-bold tabular-nums text-center min-w-[80px]">
      {count}
    </div>
  );
}

/**
 * CounterIncrement
 * Subscribes to: StateContext + ActionsContext + MetaContext
 * Re-renders: When count changes (needs to check max limit) ✅
 */
export function CounterIncrement() {
  const count = useCounterState(); // Needs state for validation
  const { increment } = useCounterActions();
  const { max } = useCounterMeta();
  
  const isMaxed = count >= max;

  return (
    <Button
      onClick={increment}
      disabled={isMaxed}
      size="lg"
      className="h-12 w-12 p-0"
      title={isMaxed ? `Maximum: ${max}` : "Increment"}
    >
      <Plus className="h-5 w-5" />
    </Button>
  );
}

/**
 * CounterDecrement
 * Subscribes to: StateContext + ActionsContext + MetaContext
 * Re-renders: When count changes (needs to check min limit) ✅
 */
export function CounterDecrement() {
  const count = useCounterState(); // Needs state for validation
  const { decrement } = useCounterActions();
  const { min } = useCounterMeta();
  
  const isMinned = count <= min;

  return (
    <Button
      onClick={decrement}
      disabled={isMinned}
      size="lg"
      className="h-12 w-12 p-0"
      title={isMinned ? `Minimum: ${min}` : "Decrement"}
    >
      <Minus className="h-5 w-5" />
    </Button>
  );
}

/**
 * CounterReset
 * Subscribes to: ActionsContext ONLY
 * Re-renders: NEVER ❌ (actions are stable!)
 * 
 * This is the key demonstration:
 * Even when count changes rapidly, this button NEVER re-renders
 * because it only subscribes to ActionsContext, which never changes.
 */
export function CounterReset() {
  const { reset } = useCounterActions(); // Only subscribes to actions!

  return (
    <Button onClick={reset} variant="outline" size="lg" title="Reset">
      <RotateCcw className="mr-2 h-4 w-4" />
      Reset
    </Button>
  );
}
