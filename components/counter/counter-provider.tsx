"use client";

import { type ReactNode, useEffect, useState } from "react";
import { logger } from "@/lib/educational-logger";
import { CounterContext } from "./counter-context";
import { saveCountAction } from "@/lib/actions/counter";

interface CounterProviderProps {
  children: ReactNode;
  initialCount?: number;
  min?: number;
  max?: number;
}

export function CounterProvider({
  children,
  initialCount = 0,
  min = 0,
  max = 100,
}: CounterProviderProps) {
  // Simple state initialization from server prop
  const [count, setCount] = useState(initialCount);

  // Log component mount - show LEGO blocks
  useEffect(() => {
    logger.clientBoundary("Counter.Provider", "Initialized with server data");
    logger.patternInfo("Counter", [
      "Provider → Context provider with state management",
      "Display → Shows current count",
      "Increment → Increase count by 1",
      "Decrement → Decrease count by 1",
      "Reset → Reset to initial value",
    ]);
  }, []);

  // React Compiler optimizes these automatically - no useCallback needed!
  const increment = async () => {
    const newCount = Math.min(count + 1, max);
    setCount(newCount);

    logger.stateChange(
      "Counter",
      { count: newCount },
      `Incremented to ${newCount}. Persisting to server...`,
    );

    // Persist to server
    await saveCountAction(newCount);
  };

  const decrement = async () => {
    const newCount = Math.max(count - 1, min);
    setCount(newCount);

    logger.stateChange(
      "Counter",
      { count: newCount },
      `Decremented to ${newCount}. Persisting to server...`,
    );

    // Persist to server
    await saveCountAction(newCount);
  };

  const reset = async () => {
    setCount(initialCount);

    logger.actionTriggered(
      "Counter",
      "reset()",
      `Reset to initial value: ${initialCount}. Persisting to server...`,
    );

    // Persist to server
    await saveCountAction(initialCount);
  };

  return (
    <CounterContext.Provider
      value={{
        state: { count },
        actions: { increment, decrement, reset },
        meta: { min, max },
      }}
    >
      {children}
    </CounterContext.Provider>
  );
}
