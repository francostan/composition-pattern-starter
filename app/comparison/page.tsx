import Link from "next/link";

export default function ComparisonPage() {
  return (
    <main className="min-h-screen px-12 py-24 max-w-6xl mx-auto">
      <Link
        href="/"
        className="inline-block text-sm text-gray-400 hover:text-gray-900 mb-24 transition-colors"
      >
        ← Home
      </Link>

      <h1 className="mb-6">
        Pattern Comparison
      </h1>
      <p className="text-intro text-gray-600 mb-48 max-w-2xl">
        Understanding how composition patterns simplify component architecture
      </p>

      {/* Tripartite Structure */}
      <section className="mb-48">
        <h2 className="text-4xl font-light mb-12">The Tripartite Structure</h2>
        
        <p className="text-gray-600 leading-[1.8] mb-12 max-w-3xl">
          All our patterns organize context value into three distinct parts. This structure
          enables clear organization, selective consumption, and advanced optimizations.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-gray-400 mb-6">
              Traditional (Flat Structure)
            </h3>
            <pre className="bg-gray-50 border border-gray-100 p-8 overflow-x-auto font-mono text-xs">
              <code className="text-gray-900 leading-relaxed">{`const value = {
  count,
  setCount,
  inputRef,
  isValid,
  submit,
  formRef,
  maxLength,
  min,
  max,
  // Everything mixed together!
  // Hard to know what changes
  // Hard to optimize
}`}</code>
            </pre>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-4">
              Tripartite (Organized Structure)
            </h3>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
              <code className="text-neutral-800 leading-relaxed">{`const value = {
  state: {
    // Mutable data
    count: 0,
    isValid: true
  },
  actions: {
    // Functions (compiler-stable)
    setCount: () => {},
    submit: () => {}
  },
  meta: {
    // Constants & refs (stable)
    inputRef,
    formRef,
    maxLength,
    min,
    max
  }
}`}</code>
            </pre>
          </div>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 mb-8">
          <h4 className="font-medium mb-3">Why This Structure Matters:</h4>
          <ul className="space-y-2 text-sm text-neutral-700">
            <li>🎯 <strong>Clear organization</strong> — Know exactly where everything belongs</li>
            <li>🎯 <strong>Selective consumption</strong> — Components take only what they need</li>
            <li>🎯 <strong>Optimization</strong> — Enables advanced patterns like split contexts</li>
            <li>🎯 <strong>Self-documenting</strong> — Structure reveals intent at a glance</li>
          </ul>
        </div>
      </section>

      {/* Counter Pattern */}
      <section className="mb-48">
        <h2 className="text-4xl font-light mb-6">Counter</h2>

        <div className="mb-12 space-y-6">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-3">
              The Problem
            </h3>
            <p className="text-neutral-700 leading-relaxed">
              Traditional approach forces all logic into a single component. If
              you want to reuse just the buttons or just the display, you
              can't—they're tightly coupled. Every piece of state must be passed
              as props.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-3">
              The Solution
            </h3>
            <p className="text-neutral-700 leading-relaxed">
              Composition splits functionality into independent blocks. Each
              block connects directly to shared state through context. No props
              needed. Use only what you need.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-3">
              How It Works
            </h3>
            <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6">
              <pre className="text-xs font-mono text-neutral-700 leading-relaxed">
                {`1. Provider creates React Context
   └─ Holds state: { count: 0 }

2. Display component
   └─ useContext(CounterContext)
   └─ Reads: count
   └─ Renders: <div>{count}</div>

3. Increment button
   └─ useContext(CounterContext)
   └─ Calls: setCount(count + 1)

4. All blocks see same state
   └─ Context automatically syncs
   └─ No props drilling needed`}
              </pre>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-4">
              Traditional Approach
            </h3>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
              <code className="text-neutral-800 leading-relaxed">{`function Counter() {
  const [count, setCount] = useState(0);
  
  // Everything in one place
  // Hard to split up
  // Can't reuse parts
  
  return (
    <div>
      <div>Count: {count}</div>
      <button onClick={() => 
        setCount(count - 1)
      }>
        -
      </button>
      <button onClick={() => 
        setCount(count + 1)
      }>
        +
      </button>
      <button onClick={() => 
        setCount(0)
      }>
        Reset
      </button>
    </div>
  );
}`}</code>
            </pre>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-4">
              Composition Pattern
            </h3>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
              <code className="text-neutral-800 leading-relaxed">{`<Counter.Provider>
  <Counter.Display />
  <Counter.Decrement />
  <Counter.Increment />
  <Counter.Reset />
</Counter.Provider>

// Each block is separate file
// Mix and match freely
// Reuse anywhere

// Want only display + increment?
<Counter.Provider>
  <Counter.Display />
  <Counter.Increment />
</Counter.Provider>

// Context handles everything
// No props needed`}</code>
            </pre>
          </div>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6">
          <p className="text-sm text-neutral-700">
            <strong className="font-medium">Key Insight:</strong> Context
            eliminates prop drilling. Every block connects directly to shared
            state. Add, remove, or rearrange blocks freely.
          </p>
        </div>
      </section>

      {/* Settings Dialog Pattern */}
      <section className="mb-48">
        <h2 className="text-4xl font-light mb-6">Settings Dialog</h2>

        <div className="mb-12 space-y-6">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-3">
              The Problem
            </h3>
            <p className="text-neutral-700 leading-relaxed">
              Traditional dialogs require 10+ props: isOpen, onClose, title,
              tabs, content, onSave, etc. Every piece must be threaded through.
              Adding new features means updating the props interface.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-3">
              The Solution
            </h3>
            <p className="text-neutral-700 leading-relaxed">
              Composition treats dialog parts as LEGO blocks. The Provider
              manages state. Each block (Trigger, Header, Content, Footer)
              connects independently via context.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-3">
              How It Works
            </h3>
            <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6">
              <pre className="text-xs font-mono text-neutral-700 leading-relaxed">
                {`1. Provider creates context
   └─ State: { isOpen: false, setIsOpen, values, etc }

2. Trigger component
   └─ useContext(SettingsContext)
   └─ onClick: setIsOpen(true)

3. Dialog component
   └─ useContext(SettingsContext)
   └─ Reads: isOpen
   └─ Renders when isOpen === true

4. SaveButton component
   └─ useContext(SettingsContext)
   └─ Calls: handleSave(), setIsOpen(false)

5. All blocks share same context
   └─ No props between them
   └─ Independent yet coordinated`}
              </pre>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-4">
              Traditional Approach
            </h3>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
              <code className="text-neutral-800 leading-relaxed">{`function SettingsDialog({ 
  isOpen,
  onClose,
  title,
  description,
  tabs,
  activeTab,
  onTabChange,
  onSave,
  onReset,
  values,
  onChange,
  // ... 10+ more props
}) {
  // Props drilling nightmare
  // Hard to extend
  // Tightly coupled
  
  return (
    <Dialog 
      open={isOpen} 
      onOpenChange={onClose}
    >
      <DialogContent>
        <DialogTitle>
          {title}
        </DialogTitle>
        <Tabs 
          value={activeTab}
          onValueChange={onTabChange}
        >
          {tabs.map(tab => ...)}
        </Tabs>
        <Button onClick={onSave}>
          Save
        </Button>
      </DialogContent>
    </Dialog>
  );
}`}</code>
            </pre>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-4">
              Composition Pattern
            </h3>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
              <code className="text-neutral-800 leading-relaxed">{`<Settings.Provider>
  <Settings.Dialog>
    <Settings.Trigger>
      <Button>Settings</Button>
    </Settings.Trigger>
    
    <Settings.Header 
      title="Settings"
      description="Preferences"
    />
    
    <Settings.Content>
      {/* Your form */}
    </Settings.Content>
    
    <Settings.Footer>
      <Settings.ResetButton />
      <Settings.SaveButton />
    </Settings.Footer>
  </Settings.Dialog>
</Settings.Provider>

// No props between blocks
// Context manages everything
// Easy to customize
// Add/remove blocks freely`}</code>
            </pre>
          </div>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6">
          <p className="text-sm text-neutral-700">
            <strong className="font-medium">Key Insight:</strong> Complex UIs
            become simple. No props interface to maintain. Each block is
            independent yet coordinated through context.
          </p>
        </div>
      </section>

      {/* Data Table Pattern */}
      <section className="mb-48">
        <h2 className="text-4xl font-light mb-6">Data Table</h2>

        <div className="mb-12 space-y-6">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-3">
              The Problem
            </h3>
            <p className="text-neutral-700 leading-relaxed">
              Traditional tables need 20+ props for features: sorting,
              filtering, pagination, selection. You get all features or none.
              Can't pick and choose. Configuration objects become massive.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-3">
              The Solution
            </h3>
            <p className="text-neutral-700 leading-relaxed">
              Composition makes every feature optional. Want just sorting? Use
              only SortButton. Need pagination? Add Pagination component.
              Context handles the complex state management.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-3">
              How It Works
            </h3>
            <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6">
              <pre className="text-xs font-mono text-neutral-700 leading-relaxed">
                {`1. Provider creates context
   └─ State: {
       data: [...],
       sortField: null,
       sortOrder: 'asc',
       filterValue: '',
       currentPage: 1,
       selectedRows: Set()
     }

2. Search component
   └─ useContext(DataTableContext)
   └─ Updates: filterValue
   └─ Provider auto-filters data

3. SortButton component
   └─ useContext(DataTableContext)
   └─ Updates: sortField, sortOrder
   └─ Provider auto-sorts data

4. Pagination component
   └─ useContext(DataTableContext)
   └─ Reads: currentPage, totalPages
   └─ Updates: currentPage

5. Content component
   └─ useContext(DataTableContext)
   └─ Reads: paginatedData (computed)
   └─ Renders rows automatically

All blocks independent
State managed centrally
Features are optional`}
              </pre>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-4">
              Traditional Approach
            </h3>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
              <code className="text-neutral-800 leading-relaxed">{`<DataTable
  data={users}
  columns={[
    { key: 'name', sortable: true },
    { key: 'email', sortable: true },
  ]}
  sortable={true}
  filterable={true}
  searchable={true}
  paginated={true}
  pageSize={10}
  selectable={true}
  onSort={handleSort}
  onFilter={handleFilter}
  onSearch={handleSearch}
  onPageChange={handlePage}
  onSelect={handleSelect}
  sortField="name"
  sortOrder="asc"
  searchValue=""
  filterValue=""
  currentPage={1}
  selectedRows={[]}
  // ... 20+ props
/>

// All features bundled
// Can't pick and choose
// Configuration nightmare`}</code>
            </pre>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-4">
              Composition Pattern
            </h3>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
              <code className="text-neutral-800 leading-relaxed">{`<DataTable.Provider data={users}>
  {/* Use only what you need */}
  
  <DataTable.Search />
  
  <DataTable.Table>
    <DataTable.Header>
      <DataTable.SortButton field="name">
        Name
      </DataTable.SortButton>
      <DataTable.SortButton field="email">
        Email
      </DataTable.SortButton>
    </DataTable.Header>
    
    <DataTable.Body>
      <DataTable.Content>
        {(row) => (
          <>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.email}</TableCell>
          </>
        )}
      </DataTable.Content>
    </DataTable.Body>
  </DataTable.Table>
  
  <DataTable.Pagination />
</DataTable.Provider>

// Pick exactly what you need
// No props between blocks
// Context does the heavy lifting`}</code>
            </pre>
          </div>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6">
          <p className="text-sm text-neutral-700">
            <strong className="font-medium">Key Insight:</strong> Features
            become optional building blocks. Context manages complex state. Use
            Provider.state for computed values (filtered, sorted, paginated
            data).
          </p>
        </div>
      </section>

      {/* Why This Works */}
      <section className="mb-32">
        <h2 className="text-4xl font-light mb-12">Why This Works</h2>

        <div className="space-y-16">
          <div>
            <h3 className="text-2xl font-light mb-4">React Context + Hooks</h3>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Context provides a way to pass data through the component tree
              without having to pass props manually at every level.
            </p>
            <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6">
              <pre className="text-xs font-mono text-neutral-700">
                {`const MyContext = createContext();

function Provider({ children }) {
  const [state, setState] = useState(initialState);
  return (
    <MyContext.Provider value={{ state, setState }}>
      {children}
    </MyContext.Provider>
  );
}

function AnyChildComponent() {
  const { state, setState } = useContext(MyContext);
  // Access state directly, no props needed
}`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-light mb-4">No Props Drilling</h3>
            <p className="text-neutral-700 leading-relaxed">
              Traditional: Parent → Child → GrandChild → GreatGrandChild
              (passing props through every level)
              <br />
              Composition: Any component can access context directly, no matter
              how deep.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-light mb-4">Automatic Optimization</h3>
            <p className="text-neutral-700 leading-relaxed">
              React 19's compiler automatically optimizes context subscriptions.
              Components only re-render when their specific context values
              change. No manual memo() needed.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-light mb-4">
              Better Code Organization
            </h3>
            <p className="text-neutral-700 leading-relaxed">
              Each block lives in its own file. Easy to find, test, and
              maintain. Components stay small and focused. No massive
              configuration objects.
            </p>
          </div>
        </div>
      </section>

      {/* React Compiler Optimization */}
      <section className="mb-32">
        <h2 className="text-3xl font-light mb-12">React Compiler Optimization</h2>

        <p className="text-neutral-700 leading-relaxed mb-8">
          React 19's compiler automatically optimizes your code. No more manual memoization!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-4">
              Traditional (Manual Optimization)
            </h3>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
              <code className="text-neutral-800 leading-relaxed">{`// Manual memoization everywhere
const increment = useCallback(() => {
  setCount(c => c + 1)
}, [])

const value = useMemo(() => ({
  state: { count },
  actions: { increment }
}), [count, increment])

const Component = memo(() => {
  // Component logic
})`}</code>
            </pre>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-neutral-500 mb-4">
              With Compiler (Automatic)
            </h3>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
              <code className="text-neutral-800 leading-relaxed">{`// Compiler handles optimization
const increment = () => {
  setCount(c => c + 1)  // Stable!
}

const value = {
  state: { count },
  actions: { increment }  // Optimized!
}

const Component = () => {
  // Compiler memoizes automatically
}`}</code>
            </pre>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-sm p-6 mb-8">
          <h4 className="font-medium text-blue-900 mb-3">Selective Re-rendering</h4>
          <p className="text-sm text-blue-800 mb-4">
            Components only re-render based on what they destructure from context:
          </p>
          <div className="space-y-2 text-sm text-blue-800 font-mono">
            <div>const {"{ state }"} = useCounter() // ✅ Re-renders when state changes</div>
            <div>const {"{ actions }"} = useCounter() // ✅ Never re-renders (actions stable)</div>
            <div>const {"{ state, meta }"} = useCounter() // ✅ Re-renders on state OR meta</div>
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-sm p-6">
          <p className="text-sm text-purple-900">
            <strong>See it in action:</strong> Visit{" "}
            <Link href="/re-render-demo" className="underline font-medium">
              /re-render-demo
            </Link>
            {" "}for live visualization of selective re-rendering!
          </p>
        </div>
      </section>

      {/* Split Contexts Pattern */}
      <section className="mb-32">
        <h2 className="text-3xl font-light mb-12">Advanced: Split Contexts</h2>

        <div className="mb-8">
          <h3 className="text-xl font-normal mb-4">The Problem with Single Context</h3>
          <p className="text-neutral-700 leading-relaxed mb-4">
            Even with React Compiler, when everything is in one context object, the object reference 
            changes on every render, causing ALL consumers to re-render:
          </p>
          <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
            <code className="text-neutral-800 leading-relaxed">{`<Context.Provider value={{ state, actions, meta }}>
  {/* New object on every render → all consumers re-render */}
</Context.Provider>`}</code>
          </pre>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-normal mb-4">The Solution: Separate Contexts</h3>
          <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 overflow-x-auto text-sm">
            <code className="text-neutral-800 leading-relaxed">{`<StateContext.Provider value={count}>         {/* Changes */}
  <ActionsContext.Provider value={actions}>   {/* Stable! */}
    <MetaContext.Provider value={meta}>       {/* Stable! */}
      {children}
    </MetaContext.Provider>
  </ActionsContext.Provider>
</StateContext.Provider>

// Components subscribe selectively
const { reset } = useCounterActions()  // Only ActionsContext
// → NEVER re-renders when count changes!`}</code>
          </pre>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-orange-50 border border-orange-200 rounded-sm p-6">
            <h4 className="font-medium text-orange-900 mb-3">Single Context</h4>
            <ul className="space-y-2 text-sm text-orange-800">
              <li>✅ Simpler to implement</li>
              <li>✅ Good for 95% of cases</li>
              <li>❌ ALL consumers re-render</li>
              <li>✅ Compiler makes re-renders cheap</li>
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-sm p-6">
            <h4 className="font-medium text-green-900 mb-3">Split Contexts</h4>
            <ul className="space-y-2 text-sm text-green-800">
              <li>✅ True selective re-rendering</li>
              <li>✅ Components only re-render when needed</li>
              <li>❌ More complex to implement</li>
              <li>✅ Use for expensive components</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 bg-purple-50 border border-purple-200 rounded-sm p-6">
          <p className="text-sm text-purple-900">
            <strong>Compare them live:</strong> Visit{" "}
            <Link href="/re-render-demo" className="underline font-medium">
              /re-render-demo
            </Link>
            {" "}to see side-by-side comparison with render count badges!
          </p>
        </div>
      </section>

      <section id="architecture" className="scroll-mt-16">
        <h2 className="text-3xl font-light mb-12">
          Server vs Client Components
        </h2>

        <div className="space-y-12">
          <div>
            <h3 className="text-xl font-normal mb-4">The Architecture</h3>
            <p className="text-sm text-neutral-700 leading-relaxed mb-6">
              Next.js 15 uses React Server Components by default. This means
              components render on the server unless you add 'use client'.
              Understanding when to use each is critical for performance.
            </p>

            <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-8 font-mono text-xs space-y-4">
              <div>
                <div className="text-neutral-500 mb-2">
                  // Server Component (default)
                </div>
                <div className="text-neutral-900">
                  {"export default async function Page() {"}
                </div>
                <div className="text-neutral-900 ml-4">
                  {"  const data = await getUsers() // Direct data access"}
                </div>
                <div className="text-neutral-900 ml-4">
                  {"  return <Counter.Provider data={data} />"}
                </div>
                <div className="text-neutral-900">{"}"}</div>
              </div>

              <div>
                <div className="text-neutral-500 mb-2">
                  // Client Component (interactive)
                </div>
                <div className="text-neutral-900">{"'use client'"}</div>
                <div className="text-neutral-900">
                  {"export function Counter.Provider() {"}
                </div>
                <div className="text-neutral-900 ml-4">
                  {"  const [count, setCount] = useState(0)"}
                </div>
                <div className="text-neutral-900 ml-4">
                  {"  return <Context.Provider />"}
                </div>
                <div className="text-neutral-900">{"}"}</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-normal mb-4">
              When to Use Server Components
            </h3>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>• Fetching data from database or API</li>
              <li>• Accessing backend resources securely</li>
              <li>
                • Keeping sensitive information on server (API keys, tokens)
              </li>
              <li>
                • Large dependencies that don't need client-side execution
              </li>
              <li>• Static content rendering</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-normal mb-4">
              When to Use Client Components
            </h3>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>• Adding interactivity (onClick, onChange, onSubmit)</li>
              <li>
                • Using state and effects (useState, useReducer, useEffect)
              </li>
              <li>• Using browser APIs (localStorage, window, document)</li>
              <li>• Using custom hooks that depend on state or effects</li>
              <li>• Using Context for state management</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-normal mb-4">
              Composition Pattern with RSC
            </h3>
            <p className="text-sm text-neutral-700 leading-relaxed mb-4">
              The composition pattern works perfectly with React Server
              Components. Pages fetch data on the server, then pass it to client
              components for interactivity:
            </p>

            <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-8 font-mono text-xs space-y-6">
              <div>
                <div className="text-neutral-500 mb-2">
                  Server Page → Fetches Data
                </div>
                <div className="text-neutral-900">
                  {"export default async function CounterPage() {"}
                </div>
                <div className="text-neutral-900 ml-4">
                  {"  const initial = await getInitialCount() // Server-only"}
                </div>
                <div className="text-neutral-900 ml-4">
                  {"  return <Counter.Provider initial={initial} />"}
                </div>
                <div className="text-neutral-900">{"}"}</div>
              </div>

              <div>
                <div className="text-neutral-500 mb-2">
                  Client Provider → Manages State
                </div>
                <div className="text-neutral-900">{"'use client'"}</div>
                <div className="text-neutral-900">
                  {"export function CounterProvider({ initial }) {"}
                </div>
                <div className="text-neutral-900 ml-4">
                  {"  const [count, setCount] = useState(initial)"}
                </div>
                <div className="text-neutral-900 ml-4">
                  {"  return <Context.Provider />"}
                </div>
                <div className="text-neutral-900">{"}"}</div>
              </div>

              <div>
                <div className="text-neutral-500 mb-2">
                  Consumer Components → Use Context
                </div>
                <div className="text-neutral-900">
                  {"export function CounterDisplay() {"}
                </div>
                <div className="text-neutral-900 ml-4">
                  {
                    "  const { count } = useCounter() // Inherits client boundary"
                  }
                </div>
                <div className="text-neutral-900 ml-4">
                  {"  return <div>{count}</div>"}
                </div>
                <div className="text-neutral-900">{"}"}</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-normal mb-4">RSC Boundary Rules</h3>
            <p className="text-sm text-neutral-700 leading-relaxed mb-4">
              Understanding what can and can't cross the Server/Client boundary is critical:
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-green-50 border border-green-200 rounded-sm p-6">
                <h4 className="font-medium text-green-900 mb-3">✅ Can Pass</h4>
                <ul className="space-y-1 text-sm text-green-800">
                  <li>• Primitive values (string, number, boolean)</li>
                  <li>• Plain objects and arrays</li>
                  <li>• Serializable data</li>
                  <li>• React elements</li>
                </ul>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-sm p-6">
                <h4 className="font-medium text-red-900 mb-3">❌ Cannot Pass</h4>
                <ul className="space-y-1 text-sm text-red-800">
                  <li>• Functions (including render props!)</li>
                  <li>• Class instances</li>
                  <li>• Event handlers from server</li>
                  <li>• Symbols</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium mb-2">❌ Problem: Render Props</h4>
                <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 font-mono text-xs">
                  <code className="text-neutral-800">{`// app/page.tsx (Server Component)
export default async function Page() {
  const users = await getUsers()
  
  return (
    <DataTable.Provider data={users}>
      <DataTable.Content>
        {(row) => <TableCell>{row.name}</TableCell>}  // ❌ Function!
      </DataTable.Content>
    </DataTable.Provider>
  )
}`}</code>
                </pre>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">✅ Solution: Client Wrapper</h4>
                <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 font-mono text-xs">
                  <code className="text-neutral-800">{`// app/page.tsx (Server Component)
export default async function Page() {
  const users = await getUsers()
  return <DataTableClient users={users} />  // ✅ Data only
}

// app/data-table-client.tsx (Client Component)
"use client"
export function DataTableClient({ users }) {
  return (
    <DataTable.Provider data={users}>
      <DataTable.Content>
        {(row) => <TableCell>{row.name}</TableCell>}  // ✅ In client!
      </DataTable.Content>
    </DataTable.Provider>
  )
}`}</code>
                </pre>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-sm p-6">
                <h4 className="font-medium text-blue-900 mb-2">Standard Pattern</h4>
                <div className="text-sm text-blue-800 font-mono space-y-1">
                  <div>Server Component (page.tsx)</div>
                  <div className="ml-4">↓ fetches data (await getUsers())</div>
                  <div className="ml-4">↓ passes as props</div>
                  <div>Client Provider ("use client")</div>
                  <div className="ml-4">↓ useState(initialData)</div>
                  <div className="ml-4">↓ exposes via context</div>
                  <div>LEGO Blocks (consume context)</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-normal mb-4">Server Actions Integration</h3>
            <p className="text-sm text-neutral-700 leading-relaxed mb-4">
              Composition patterns work seamlessly with Server Actions. Two main approaches:
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium mb-2">Method 1: Form Action (Recommended)</h4>
                <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 font-mono text-xs">
                  <code className="text-neutral-800">{`// Provider exposes formAction
const value = {
  state,
  actions: { 
    submit,
    formAction  // From useActionState
  },
  meta
}

// Component uses form
<form action={actions.formAction}>
  <input name="content" value={state.input} />
  <button type="submit">Send</button>
</form>`}</code>
                </pre>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Method 2: Custom Handler</h4>
                <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 font-mono text-xs">
                  <code className="text-neutral-800">{`// Provider exposes custom submit
const value = {
  state,
  actions: {
    submit: async () => {
      await onSubmit(state.input)
    }
  },
  meta
}

// Component uses onClick
<button onClick={actions.submit}>Send</button>`}</code>
                </pre>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Hybrid Approach</h4>
                <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 font-mono text-xs">
                  <code className="text-neutral-800">{`// Support both patterns
if (actions.formAction) {
  return (
    <form action={actions.formAction}>
      <button type="submit">Send</button>
    </form>
  )
}
return <button onClick={actions.submit}>Send</button>`}</code>
                </pre>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-normal mb-4">Data Fetching Patterns</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium mb-2">
                  ✅ Correct: Server Components fetch directly
                </h4>
                <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 font-mono text-xs">
                  <div className="text-neutral-900">// app/page.tsx</div>
                  <div className="text-neutral-900">
                    const users = await getUsers() // Direct lib/data access
                  </div>
                  <div className="text-neutral-900">
                    return {"<Counter.Provider initialCount={count} />"}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">
                  ❌ Wrong: Server Components calling own API
                </h4>
                <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-6 font-mono text-xs">
                  <div className="text-neutral-900">// app/page.tsx</div>
                  <div className="text-neutral-900">
                    // DON'T: Unnecessary HTTP overhead
                  </div>
                  <div className="text-neutral-900">
                    const res = await fetch('http://localhost:3000/api/users')
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-sm p-6">
                <p className="text-sm text-yellow-900">
                  <strong>Note:</strong> Server Components can directly import and call functions from lib/data or lib/db. 
                  This is faster and more efficient than creating API routes for internal data access.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-normal mb-4">Performance Benefits</h3>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>
                • <strong>Zero JavaScript</strong> for server components (see
                /counter: 0 B)
              </li>
              <li>
                • <strong>Faster initial page load</strong> — HTML rendered on
                server
              </li>
              <li>
                • <strong>Better SEO</strong> — Content available immediately
              </li>
              <li>
                • <strong>Automatic code splitting</strong> — Only client
                components in bundle
              </li>
              <li>
                • <strong>Streaming</strong> — Progressive rendering with
                Suspense
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
