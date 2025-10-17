"use client";

import { createContext, useContext } from "react";

export interface CounterState {
  count: number;
}

export interface CounterActions {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export interface CounterMeta {
  min: number;
  max: number;
}

export interface CounterContextValue {
  state: CounterState;
  actions: CounterActions;
  meta: CounterMeta;
}

export const CounterContext = createContext<CounterContextValue | undefined>(
  undefined,
);

export function useCounter(): CounterContextValue {
  const context = useContext(CounterContext);
  if (!context) {
    throw new Error("Counter.* components must be within Counter.Provider");
  }
  return context;
}
