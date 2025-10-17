"use client";

import { type ReactNode, useMemo, useState } from "react";
import {
  CounterStateContext,
  CounterActionsContext,
  CounterMetaContext,
  type CounterActions,
  type CounterMeta,
} from "./counter-context";

interface CounterProviderProps {
  children: ReactNode;
  initialCount?: number;
  min?: number;
  max?: number;
}

/**
 * Split Context Provider
 * 
 * This version uses THREE separate context providers instead of one.
 * Result: Components can subscribe to exactly what they need:
 * 
 * - Subscribe to state → re-render when count changes
 * - Subscribe to actions → NEVER re-render (actions are stable)
 * - Subscribe to meta → NEVER re-render (constants are stable)
 * 
 * This is TRUE selective optimization!
 */
export function CounterProvider({
  children,
  initialCount = 0,
  min = 0,
  max = 100,
}: CounterProviderProps) {
  const [count, setCount] = useState(initialCount);

  // Actions are memoized with stable dependencies
  // They never change, so ActionsContext consumers never re-render
  const actions: CounterActions = useMemo(
    () => ({
      increment: () => setCount((c) => Math.min(c + 1, max)),
      decrement: () => setCount((c) => Math.max(c - 1, min)),
      reset: () => setCount(initialCount),
    }),
    [min, max, initialCount] // Stable dependencies
  );

  // Meta is memoized - never changes
  const meta: CounterMeta = useMemo(
    () => ({ min, max }),
    [min, max]
  );

  return (
    <CounterStateContext.Provider value={count}>
      <CounterActionsContext.Provider value={actions}>
        <CounterMetaContext.Provider value={meta}>
          {children}
        </CounterMetaContext.Provider>
      </CounterActionsContext.Provider>
    </CounterStateContext.Provider>
  );
}
