"use client";

import { createContext, useContext } from "react";

/**
 * Split Context Pattern
 * 
 * Instead of one context with { state, actions, meta },
 * we split into THREE separate contexts:
 * 
 * - StateContext: Changes frequently (count)
 * - ActionsContext: Never changes (stable functions)
 * - MetaContext: Never changes (constants)
 * 
 * Benefits:
 * - Components subscribing to ActionsContext NEVER re-render
 * - True selective optimization
 * - Demonstrates tripartite structure advantage
 */

// State context - changes frequently
export const CounterStateContext = createContext<number | undefined>(undefined);

// Actions context - stable, never changes
export interface CounterActions {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const CounterActionsContext = createContext<CounterActions | undefined>(
  undefined
);

// Meta context - stable, never changes
export interface CounterMeta {
  min: number;
  max: number;
}

export const CounterMetaContext = createContext<CounterMeta | undefined>(
  undefined
);

// Hooks for consuming individual contexts
export function useCounterState(): number {
  const state = useContext(CounterStateContext);
  if (state === undefined) {
    throw new Error("useCounterState must be within Counter.Provider");
  }
  return state;
}

export function useCounterActions(): CounterActions {
  const actions = useContext(CounterActionsContext);
  if (!actions) {
    throw new Error("useCounterActions must be within Counter.Provider");
  }
  return actions;
}

export function useCounterMeta(): CounterMeta {
  const meta = useContext(CounterMetaContext);
  if (!meta) {
    throw new Error("useCounterMeta must be within Counter.Provider");
  }
  return meta;
}
