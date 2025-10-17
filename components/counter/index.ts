export {
  CounterDecrement,
  CounterIncrement,
  CounterReset,
} from "./counter-buttons";
export { useCounter } from "./counter-context";
export { CounterDisplay } from "./counter-display";
export { CounterProvider } from "./counter-provider";

import {
  CounterDecrement,
  CounterIncrement,
  CounterReset,
} from "./counter-buttons";
import { CounterDisplay } from "./counter-display";
import { CounterProvider } from "./counter-provider";

export const Counter = {
  Provider: CounterProvider,
  Display: CounterDisplay,
  Increment: CounterIncrement,
  Decrement: CounterDecrement,
  Reset: CounterReset,
};
