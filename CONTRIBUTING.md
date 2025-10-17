# Contributing to Composition Pattern Starter

Thank you for your interest in contributing! This project aims to be the go-to educational resource for learning Fernando Rojo's composition pattern.

## Table of Contents
- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Adding a New Pattern](#adding-a-new-pattern)
- [Pattern Checklist](#pattern-checklist)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Pull Request Process](#pull-request-process)
- [Style Guide](#style-guide)

---

## Code of Conduct

Be respectful, inclusive, and constructive. We're all here to learn and build together.

---

## Getting Started

```bash
# Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/composition-pattern-starter.git
cd composition-pattern-starter

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:3000
```

---

## Adding a New Pattern

### 1. Create Component Directory

```bash
mkdir -p components/my-pattern
```

### 2. Follow the Structure

Every pattern should have these files:

```
components/my-pattern/
├── my-pattern-context.tsx      # Types, Context, and useMyPattern hook
├── my-pattern-provider.tsx     # State management with educational logging
├── my-pattern-part1.tsx        # Individual LEGO blocks
├── my-pattern-part2.tsx        # More blocks...
└── index.ts                    # Dot notation exports
```

### 3. Context File Template

```typescript
// my-pattern-context.tsx
"use client";

import { createContext, useContext } from "react";

export interface MyPatternState {
  // Your state properties
}

export interface MyPatternActions {
  // Your action functions
}

export interface MyPatternMeta {
  // Refs, config, non-reactive data
}

export interface MyPatternContextValue {
  state: MyPatternState;
  actions: MyPatternActions;
  meta: MyPatternMeta;
}

export const MyPatternContext = createContext<MyPatternContextValue | undefined>(
  undefined
);

export function useMyPattern(): MyPatternContextValue {
  const context = useContext(MyPatternContext);
  if (!context) {
    throw new Error("MyPattern.* components must be within MyPattern.Provider");
  }
  return context;
}
```

### 4. Provider File Template

```typescript
// my-pattern-provider.tsx
"use client";

import { type ReactNode, useEffect, useState } from "react";
import { MyPatternContext } from "./my-pattern-context";
import { logger } from "@/lib/educational-logger";

interface MyPatternProviderProps {
  children: ReactNode;
  // Your props
}

export function MyPatternProvider({
  children,
  // Your props
}: MyPatternProviderProps) {
  const [state, setState] = useState(/* initial state */);

  // Log component mount - educational feature
  useEffect(() => {
    logger.patternInfo("MyPattern", [
      "Provider → Context provider",
      "Part1 → Description",
      "Part2 → Description",
      // List all your LEGO blocks
    ]);
  }, []);

  // Your actions with logging
  const myAction = () => {
    logger.actionTriggered("MyPattern", "myAction()", "Explain what this does");
    // Action logic
  };

  return (
    <MyPatternContext.Provider
      value={{
        state: { /* your state */ },
        actions: { myAction },
        meta: { /* your meta */ },
      }}
    >
      {children}
    </MyPatternContext.Provider>
  );
}
```

### 5. Component File Template

```typescript
// my-pattern-part.tsx
"use client";

import { useMyPattern } from "./my-pattern-context";

export function MyPatternPart() {
  const { state, actions, meta } = useMyPattern();
  
  return (
    <div>
      {/* Your component JSX */}
    </div>
  );
}
```

### 6. Index File Template

```typescript
// index.ts
export { useMyPattern } from "./my-pattern-context";
export { MyPatternProvider } from "./my-pattern-provider";
export { MyPatternPart1, MyPatternPart2 } from "./my-pattern-parts";

import { MyPatternProvider } from "./my-pattern-provider";
import { MyPatternPart1, MyPatternPart2 } from "./my-pattern-parts";

export const MyPattern = {
  Provider: MyPatternProvider,
  Part1: MyPatternPart1,
  Part2: MyPatternPart2,
};
```

### 7. Add Example to `/app/examples/page.tsx`

Add a new tab showing your pattern in action with multiple configurations.

### 8. Add Comparison (Optional)

Add before/after comparison in `/app/comparison/page.tsx`.

---

## Pattern Checklist

Before submitting, ensure your pattern has:

- [ ] **State/Actions/Meta Organization**
  - `state` - Component data
  - `actions` - Functions that modify state
  - `meta` - Refs, config, non-reactive data

- [ ] **TypeScript Types**
  - All interfaces exported from context file
  - No `any` types (use `unknown` if needed)
  - Proper generics where applicable

- [ ] **Dot Notation Exports**
  - `export const MyPattern = { Provider, Part1, Part2 }`
  - Named exports also available for tree-shaking

- [ ] **Educational Console Logging**
  - Mount logging with `logger.patternInfo()`
  - Action logging with `logger.actionTriggered()`
  - State change logging with `logger.stateChange()`

- [ ] **Example Usage**
  - Added to `/app/examples/` page
  - Shows multiple configurations
  - Demonstrates flexibility

- [ ] **Documentation**
  - Clear component descriptions
  - JSDoc comments on public APIs
  - README mention (if major pattern)

- [ ] **Code Quality**
  - Passes `npm run lint`
  - Passes `npm run build`
  - No console errors

- [ ] **Accessibility**
  - Keyboard navigation works
  - ARIA attributes where needed
  - Focus management

---

## Project Structure

```
composition-starter/
├── app/
│   ├── page.tsx                  # Homepage
│   ├── examples/page.tsx         # Live examples
│   ├── comparison/page.tsx       # Before/after comparisons
│   └── layout.tsx                # Root layout
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   ├── counter/                  # 🟢 Beginner pattern
│   ├── composer/                 # 🟡 Intermediate pattern
│   ├── settings-dialog/          # 🟡 Intermediate pattern
│   └── [your-pattern]/           # Your contribution!
├── hooks/                        # Custom React hooks
├── types/                        # Shared TypeScript types
├── lib/
│   ├── educational-logger.ts     # Console logging utility
│   └── utils.ts                  # Helper functions
├── docs/
│   ├── Pattern.md                # Composition guide
│   └── Rules.md                  # UX guidelines
└── public/                       # Static assets
```

---

## Development Workflow

### 1. Create a Branch

```bash
git checkout -b feature/my-pattern
```

### 2. Make Changes

Follow the templates above and implement your pattern.

### 3. Test Locally

```bash
# Lint
npm run lint

# Build
npm run build

# Test in browser
npm run dev
```

### 4. Commit

```bash
git add .
git commit -m "Add MyPattern component

- Implements state/actions/meta pattern
- Includes educational logging
- Adds examples to /examples page
- 5 composable blocks included"
```

### 5. Push and Create PR

```bash
git push origin feature/my-pattern
```

Then create a Pull Request on GitHub.

---

## Pull Request Process

1. **Fill out the PR template** with:
   - What pattern you added
   - What problem it solves
   - Example usage
   - Screenshots/GIFs if UI changes

2. **Ensure CI passes**:
   - Linting
   - Type checking
   - Build succeeds

3. **Request review** from maintainers

4. **Address feedback** if any

5. **Celebrate!** 🎉 Your pattern will help developers learn!

---

## Style Guide

### TypeScript

```typescript
// ✅ Good
interface UserState {
  name: string;
  age: number;
}

// ❌ Bad
interface UserState {
  name: any;
  age: any;
}
```

### Component Organization

```typescript
// ✅ Good - State/Actions/Meta
const value = {
  state: { count: 0 },
  actions: { increment },
  meta: { max: 100 },
};

// ❌ Bad - Everything mixed
const value = {
  count: 0,
  increment,
  max: 100,
};
```

### Naming

```typescript
// ✅ Good - Clear, descriptive
<Counter.Increment />
<Settings.TextField />

// ❌ Bad - Vague
<Counter.Button1 />
<Settings.Input />
```

### Props

```typescript
// ✅ Good - Minimal props, use context
<Counter.Provider initialCount={0} min={0} max={10}>
  <Counter.Display />
</Counter.Provider>

// ❌ Bad - Prop drilling
<CounterDisplay count={count} />
```

### File Organization

```typescript
// ✅ Good - One component per file
// counter-display.tsx
export function CounterDisplay() { }

// counter-buttons.tsx
export function CounterIncrement() { }
export function CounterDecrement() { }

// ❌ Bad - Everything in one file
// counter.tsx
export function CounterDisplay() { }
export function CounterIncrement() { }
export function CounterDecrement() { }
// ... 500 more lines
```

---

## Pattern Difficulty Levels

When adding a pattern, indicate its difficulty:

- **🟢 Beginner** - Simple state, few components (Counter)
- **🟡 Intermediate** - Multiple pieces, some complexity (Composer, Settings)
- **🔴 Advanced** - Complex state management, many interactions (DataTable, Wizard)

---

## Questions?

- **Issues**: [GitHub Issues](https://github.com/francostan/composition-pattern-starter/issues)
- **Discussions**: [GitHub Discussions](https://github.com/francostan/composition-pattern-starter/discussions)
- **Author**: [@francostan](https://github.com/francostan)

---

## Recognition

All contributors will be:
- Listed in the README
- Credited in release notes
- Part of the learning journey for thousands of developers!

Thank you for contributing! 🚀
