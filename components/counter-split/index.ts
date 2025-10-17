export { CounterProvider } from "./counter-provider";
export {
  CounterDisplay,
  CounterIncrement,
  CounterDecrement,
  CounterReset,
} from "./counter-components";
export {
  useCounterState,
  useCounterActions,
  useCounterMeta,
} from "./counter-context";

import { CounterProvider } from "./counter-provider";
import {
  CounterDisplay,
  CounterIncrement,
  CounterDecrement,
  CounterReset,
} from "./counter-components";

export const CounterSplit = {
  Provider: CounterProvider,
  Display: CounterDisplay,
  Increment: CounterIncrement,
  Decrement: CounterDecrement,
  Reset: CounterReset,
};
