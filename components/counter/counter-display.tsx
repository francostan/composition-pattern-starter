"use client";

import { useCounter } from "./counter-context";

/**
 * CounterDisplay - Shows the current count
 * 
 * Re-render behavior:
 * - ✅ Re-renders when state.count changes (needs to display new value)
 * - Only destructures 'state' - selective re-rendering
 * - React Compiler optimizes this automatically
 */
export function CounterDisplay() {
  const { state } = useCounter(); // Only state - re-renders on count changes

  return (
    <div className="font-mono text-6xl tabular-nums text-gray-900 min-w-[120px] text-center">
      {state.count}
    </div>
  );
}
