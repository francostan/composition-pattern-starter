"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Counter } from "@/components/counter";
import { CounterSplit } from "@/components/counter-split";
import { Badge } from "@/components/ui/badge";
import { useCounter } from "@/components/counter/counter-context";
import {
  useCounterState,
  useCounterActions,
  useCounterMeta,
} from "@/components/counter-split/counter-context";

// Single Context Version (all re-render)
function SingleContextDisplay() {
  const { state } = useCounter();
  const renders = useRef(0);
  renders.current++;

  return (
    <div className="relative">
      <Badge
        variant="secondary"
        className="absolute -top-3 -right-3 bg-blue-500 text-white"
      >
        {renders.current}
      </Badge>
      <div className="text-4xl font-bold tabular-nums text-center min-w-[80px] p-4 border-2 border-blue-200 rounded">
        {state.count}
      </div>
    </div>
  );
}

function SingleContextReset() {
  const { actions } = useCounter();
  const renders = useRef(0);
  renders.current++;

  return (
    <div className="relative">
      <Badge
        variant="secondary"
        className="absolute -top-3 -right-3 bg-orange-500 text-white z-10"
      >
        {renders.current}
      </Badge>
      <button
        onClick={actions.reset}
        className="px-4 h-12 rounded-md border-2 border-orange-200 bg-white hover:bg-orange-50 text-sm font-medium"
      >
        Reset
      </button>
    </div>
  );
}

// Split Context Version (selective re-render)
function SplitContextDisplay() {
  const count = useCounterState();
  const renders = useRef(0);
  renders.current++;

  return (
    <div className="relative">
      <Badge
        variant="secondary"
        className="absolute -top-3 -right-3 bg-blue-500 text-white"
      >
        {renders.current}
      </Badge>
      <div className="text-4xl font-bold tabular-nums text-center min-w-[80px] p-4 border-2 border-blue-200 rounded">
        {count}
      </div>
    </div>
  );
}

function SplitContextReset() {
  const { reset } = useCounterActions();
  const renders = useRef(0);
  renders.current++;

  return (
    <div className="relative">
      <Badge
        variant="secondary"
        className="absolute -top-3 -right-3 bg-green-500 text-white z-10"
      >
        {renders.current}
      </Badge>
      <button
        onClick={reset}
        className="px-4 h-12 rounded-md border-2 border-green-200 bg-white hover:bg-green-50 text-sm font-medium"
      >
        Reset
      </button>
    </div>
  );
}

export default function ReRenderDemoPage() {
  const [keySingle, setKeySingle] = useState(0);
  const [keySplit, setKeySplit] = useState(0);

  return (
    <main className="min-h-screen px-8 py-16 max-w-6xl mx-auto">
      <Link
        href="/"
        className="inline-block text-sm text-neutral-500 hover:text-neutral-900 mb-16 hover:underline"
      >
        ← Home
      </Link>

      <h1 className="text-6xl font-light tracking-tight mb-4">
        Re-render Optimization Demo
      </h1>
      <p className="text-sm text-neutral-500 mb-6">
        Advanced - React Compiler Showcase
      </p>

      <p className="text-lg text-neutral-700 mb-24 leading-relaxed">
        Side-by-side comparison of single context vs. split contexts. Watch the
        render count badges to see the difference!
      </p>

      <section className="mb-24">
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">
          Live Comparison
        </h2>

        <div className="mb-6 p-6 bg-yellow-50 border border-yellow-200 rounded-sm">
          <p className="text-sm text-yellow-900 mb-2">
            <strong>⚠️ Important Discovery:</strong> With a single context containing all values,
            ALL consumers re-render when ANY value changes - even if they only use stable parts like actions.
          </p>
          <p className="text-sm text-yellow-800">
            <strong>Solution:</strong> Split contexts allow components to subscribe to exactly what they need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Single Context Version */}
          <div>
            <h3 className="text-sm font-medium mb-4 text-orange-700">
              ❌ Single Context (Current Pattern)
            </h3>
            <div className="border border-orange-300 rounded-sm p-8 bg-white">
              <Counter.Provider key={keySingle} initialCount={5} min={0} max={10}>
                <div className="space-y-6">
                  <div className="flex justify-center">
                    <SingleContextDisplay />
                  </div>
                  <div className="flex justify-center gap-3">
                    <Counter.Increment />
                    <Counter.Decrement />
                  </div>
                  <div className="flex justify-center">
                    <SingleContextReset />
                  </div>
                </div>
              </Counter.Provider>
            </div>
            <div className="mt-4 space-y-2 text-xs text-neutral-600">
              <p>• Display: Re-renders ✅ (uses state)</p>
              <p>• Buttons: Re-renders ✅ (uses state for validation)</p>
              <p className="font-bold text-orange-700">
                • Reset: Re-renders ❌ (only uses actions, but context value changes!)
              </p>
            </div>
            <button
              onClick={() => setKeySingle((k) => k + 1)}
              className="mt-4 px-3 py-1.5 text-xs border border-neutral-300 rounded-md hover:bg-neutral-50"
            >
              Reset Demo
            </button>
          </div>

          {/* Split Context Version */}
          <div>
            <h3 className="text-sm font-medium mb-4 text-green-700">
              ✅ Split Contexts (Optimized Pattern)
            </h3>
            <div className="border border-green-300 rounded-sm p-8 bg-white">
              <CounterSplit.Provider key={keySplit} initialCount={5} min={0} max={10}>
                <div className="space-y-6">
                  <div className="flex justify-center">
                    <SplitContextDisplay />
                  </div>
                  <div className="flex justify-center gap-3">
                    <CounterSplit.Increment />
                    <CounterSplit.Decrement />
                  </div>
                  <div className="flex justify-center">
                    <SplitContextReset />
                  </div>
                </div>
              </CounterSplit.Provider>
            </div>
            <div className="mt-4 space-y-2 text-xs text-neutral-600">
              <p>• Display: Re-renders ✅ (subscribes to StateContext)</p>
              <p>• Buttons: Re-renders ✅ (subscribe to StateContext for validation)</p>
              <p className="font-bold text-green-700">
                • Reset: NEVER re-renders ✅ (only subscribes to ActionsContext!)
              </p>
            </div>
            <button
              onClick={() => setKeySplit((k) => k + 1)}
              className="mt-4 px-3 py-1.5 text-xs border border-neutral-300 rounded-md hover:bg-neutral-50"
            >
              Reset Demo
            </button>
          </div>
        </div>

        <div className="p-6 bg-blue-50 border border-blue-200 rounded-sm">
          <p className="text-sm text-blue-900">
            <strong>Try it:</strong> Click + or - rapidly and watch the render count badges. 
            Notice how the Reset button on the RIGHT never increments!
          </p>
        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">
          Why This Happens
        </h2>

        <div className="space-y-6">
          <div className="border border-orange-200 bg-orange-50 rounded-sm p-6">
            <h3 className="font-medium text-orange-900 mb-3">
              Problem with Single Context
            </h3>
            <pre className="bg-white p-4 rounded text-xs font-mono overflow-x-auto text-neutral-800">
{`// Single context with all values
<CounterContext.Provider 
  value={{
    state: { count },        // Changes frequently ⚠️
    actions: { increment },  // Stable (never changes)
    meta: { min, max }       // Stable (never changes)
  }}
>

// Even though 'actions' never change, the OBJECT changes!
// Every render creates NEW object → ALL consumers re-render`}</pre>
            <p className="mt-3 text-sm text-orange-800">
              The context value is a new object on every render, even though actions and meta are stable.
              This forces ALL consumers to re-render, even the Reset button that only uses actions.
            </p>
          </div>

          <div className="border border-green-200 bg-green-50 rounded-sm p-6">
            <h3 className="font-medium text-green-900 mb-3">
              Solution: Split Contexts
            </h3>
            <pre className="bg-white p-4 rounded text-xs font-mono overflow-x-auto text-neutral-800">
{`// Three separate contexts
<StateContext.Provider value={count}>          {/* Changes often */}
  <ActionsContext.Provider value={actions}>    {/* Never changes */}
    <MetaContext.Provider value={meta}>        {/* Never changes */}
      {children}
    </MetaContext.Provider>
  </ActionsContext.Provider>
</StateContext.Provider>

// Now components subscribe to specific contexts!
const { reset } = useCounterActions()  // Only ActionsContext
// → NEVER re-renders because ActionsContext value never changes!`}</pre>
            <p className="mt-3 text-sm text-green-800">
              With split contexts, actions and meta are memoized once and never change.
              Components subscribing only to ActionsContext truly never re-render!
            </p>
          </div>
        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">
          Implementation Details
        </h2>

        <div className="space-y-6">
          <div className="border-l-4 border-blue-500 pl-6 py-2">
            <h3 className="font-medium mb-2">1. Split Context Provider</h3>
            <pre className="bg-neutral-50 p-4 rounded text-xs font-mono overflow-x-auto">
{`function CounterProvider({ children, initialCount = 0, min = 0, max = 100 }) {
  const [count, setCount] = useState(initialCount)
  
  // Memoize actions - stable reference
  const actions = useMemo(() => ({
    increment: () => setCount(c => Math.min(c + 1, max)),
    decrement: () => setCount(c => Math.max(c - 1, min)),
    reset: () => setCount(initialCount)
  }), [min, max, initialCount])  // Stable dependencies
  
  // Memoize meta - stable reference  
  const meta = useMemo(() => ({ min, max }), [min, max])
  
  // Three separate providers
  return (
    <StateContext.Provider value={count}>
      <ActionsContext.Provider value={actions}>
        <MetaContext.Provider value={meta}>
          {children}
        </MetaContext.Provider>
      </ActionsContext.Provider>
    </StateContext.Provider>
  )
}`}
            </pre>
          </div>

          <div className="border-l-4 border-green-500 pl-6 py-2">
            <h3 className="font-medium mb-2">2. Selective Subscription</h3>
            <pre className="bg-neutral-50 p-4 rounded text-xs font-mono overflow-x-auto">
{`// Display subscribes to state only
function Display() {
  const count = useCounterState()  // Only StateContext
  return <div>{count}</div>
}

// Reset subscribes to actions only  
function Reset() {
  const { reset } = useCounterActions()  // Only ActionsContext
  return <button onClick={reset}>Reset</button>
  // This component NEVER re-renders when count changes!
}`}
            </pre>
          </div>

          <div className="border-l-4 border-purple-500 pl-6 py-2">
            <h3 className="font-medium mb-2">3. Tradeoff: When to Use</h3>
            <p className="text-sm text-neutral-700 mb-2">
              <strong>Single Context (Simpler):</strong> Good for most cases. React Compiler
              makes re-renders cheap anyway.
            </p>
            <p className="text-sm text-neutral-700">
              <strong>Split Contexts (Optimized):</strong> Use when you have expensive
              components that only need actions/meta and shouldn't re-render on state changes.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xs uppercase tracking-wide text-neutral-500 mb-6">
          Key Takeaways
        </h2>

        <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 space-y-4">
          <p className="text-sm text-neutral-700">
            🎯 <strong>Single context limitation:</strong> When the context value is an object,
            ALL consumers re-render when ANY part changes, even if they only use stable parts.
          </p>
          <p className="text-sm text-neutral-700">
            🎯 <strong>Split contexts solution:</strong> Separate contexts for state/actions/meta
            allow true selective subscriptions.
          </p>
          <p className="text-sm text-neutral-700">
            🎯 <strong>Tripartite structure enables this:</strong> Organizing as state/actions/meta
            makes it obvious how to split contexts.
          </p>
          <p className="text-sm text-neutral-700">
            🎯 <strong>When to split:</strong> Most apps are fine with single context. Split
            when you have expensive components that shouldn't re-render.
          </p>
          <p className="text-sm text-neutral-700">
            🎯 <strong>React Compiler still helps:</strong> Even with single context, compiler
            makes re-renders cheaper by memoizing component output.
          </p>
        </div>
      </section>
    </main>
  );
}
