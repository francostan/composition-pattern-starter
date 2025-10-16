"use client";

import { ArrowLeft, Check, X } from "lucide-react";
import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ComparisonPage() {
  const beforeCode = `// Traditional approach - prop drilling nightmare
interface MessageInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  maxLength: number
  isSubmitting: boolean
  attachments: File[]
  onAddAttachment: (file: File) => void
  onRemoveAttachment: (index: number) => void
}

function MessageInput({
  value,
  onChange,
  onSubmit,
  maxLength,
  isSubmitting,
  attachments,
  onAddAttachment,
  onRemoveAttachment,
}: MessageInputProps) {
  return (
    <div>
      <CharacterCount current={value.length} max={maxLength} />
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={isSubmitting}
        maxLength={maxLength}
      />
      <AttachmentList
        attachments={attachments}
        onRemove={onRemoveAttachment}
      />
      <AttachButton onAdd={onAddAttachment} />
      <SendButton onClick={onSubmit} disabled={isSubmitting} />
    </div>
  )
}

// Every child component needs props passed down
function CharacterCount({ current, max }: { current: number; max: number }) {
  return <span>{current} / {max}</span>
}

function SendButton({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
  return <button onClick={onClick} disabled={disabled}>Send</button>
}`;

  const afterCode = `// Composition pattern - clean and flexible
export const Composer = {
  Provider: ComposerProvider,
  Frame: ComposerFrame,
  Header: ComposerHeader,
  Input: ComposerInput,
  Footer: ComposerFooter,
  AttachButton: ComposerAttachButton,
  Attachments: ComposerAttachments,
  SendButton: ComposerSendButton,
}

// Usage - compose what you need
<Composer.Provider onSubmit={handleSubmit}>
  <Composer.Frame>
    <Composer.Header />
    <Composer.Input placeholder="Type a message…" />
    <Composer.Attachments />
    <Composer.Footer>
      <Composer.AttachButton />
      <Composer.SendButton />
    </Composer.Footer>
  </Composer.Frame>
</Composer.Provider>

// Each component gets what it needs from context
function ComposerHeader() {
  const { state, meta } = useComposer()
  return <span>{state.input.length} / {meta.maxLength}</span>
}

function ComposerSendButton() {
  const { state, actions } = useComposer()
  return (
    <button onClick={actions.submit} disabled={state.isSubmitting}>
      Send
    </button>
  )
}`;

  const contextCode = `// Context organized as state/actions/meta
const value = {
  state: {
    input: "",
    attachments: [],
    isSubmitting: false,
  },
  actions: {
    update: (updater) => { /* ... */ },
    submit: async () => { /* ... */ },
    addAttachment: (file) => { /* ... */ },
    removeAttachment: (index) => { /* ... */ },
  },
  meta: {
    inputRef: useRef<HTMLTextAreaElement>(null),
    maxLength: 5000,
    allowedFileTypes: ["image/*", "application/pdf"],
  },
}

// React Compiler optimizes automatically
// No useCallback, useMemo, or React.memo needed!`;

  return (
    <main className="container mx-auto max-w-6xl px-6 py-12">
      <Button asChild variant="ghost" className="mb-8">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
        </Link>
      </Button>

      <div className="mb-16 space-y-4">
        <h1 className="text-6xl font-bold tracking-tight">Before vs After</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          See how the composition pattern eliminates prop drilling and creates
          cleaner, more maintainable code.
        </p>
      </div>

      <Tabs defaultValue="comparison" className="space-y-8">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
          <TabsTrigger value="comparison">Composer</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="lego">LEGO Blocks</TabsTrigger>
          <TabsTrigger value="context">Context</TabsTrigger>
          <TabsTrigger value="benefits">Benefits</TabsTrigger>
        </TabsList>

        <TabsContent value="comparison" className="space-y-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <X className="h-5 w-5 text-destructive" />
                  <CardTitle>Before: Prop Drilling</CardTitle>
                </div>
                <CardDescription>
                  Every prop passed down through multiple levels. Hard to
                  maintain and refactor.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CodeBlock code={beforeCode} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Check className="h-5 w-5 text-green-600" />
                  <CardTitle>After: Composition Pattern</CardTitle>
                </div>
                <CardDescription>
                  Components compose flexibly. Each gets what it needs from
                  context. Clean and maintainable.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CodeBlock code={afterCode} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                Settings Dialog Evolution
              </h2>
              <p className="text-muted-foreground">
                From monolithic component to true LEGO blocks
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <X className="h-5 w-5 text-destructive" />
                    <CardTitle>Before: Monolithic</CardTitle>
                  </div>
                  <CardDescription>
                    Everything hardcoded, no flexibility
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// Old approach - everything in one component
<Settings.Content />

// Inside: ALL fields are hardcoded
function SettingsContent() {
  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Settings</DialogTitle>
        <DialogDescription>...</DialogDescription>
      </DialogHeader>
      
      {/* Hardcoded username field */}
      <Input id="username" ... />
      
      {/* Hardcoded email field */}
      <Input id="email" ... />
      
      {/* Hardcoded toggles */}
      <Switch id="notifications" ... />
      <Switch id="darkMode" ... />
      
      {/* Hardcoded buttons */}
      <Button>Reset</Button>
      <Button>Save</Button>
    </DialogContent>
  )
}

// ❌ Can't customize layout
// ❌ Can't add/remove fields
// ❌ Can't reuse parts
// ❌ Locked into one design`}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Check className="h-5 w-5 text-green-600" />
                    <CardTitle>After: LEGO Blocks</CardTitle>
                  </div>
                  <CardDescription>
                    Compose freely, use what you need
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// New approach - compose what you need
<Settings.Content>
  <Settings.Header 
    title="Settings" 
    description="..." 
  />
  
  <Settings.Body>
    <Settings.Section title="Account">
      <Settings.TextField name="username" label="Username" />
      <Settings.TextField name="email" label="Email" />
    </Settings.Section>
    
    <Settings.Section title="Preferences">
      <Settings.Toggle name="notifications" label="..." />
      <Settings.Toggle name="darkMode" label="..." />
    </Settings.Section>
  </Settings.Body>
  
  <Settings.Footer>
    <Settings.ResetButton />
    <Settings.SaveButton />
  </Settings.Footer>
</Settings.Content>

// ✅ Full control over layout
// ✅ Add/remove any field
// ✅ Reuse individual pieces
// ✅ Build anything you want`}
                  />
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Three Different Uses, Same Components</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2 p-4 border rounded">
                    <h4 className="font-semibold text-sm">
                      Full Settings Dialog
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      All fields, sections, dialog wrapper
                    </p>
                    <div className="bg-muted/30 p-3 rounded text-xs font-mono">
                      {"<Settings.Dialog>"}
                      <br />
                      {"  <Settings.Content>"}
                      <br />
                      {"    <Settings.Header />"}
                      <br />
                      {"    <Settings.Body>..."}
                      <br />
                      {"    <Settings.Footer />"}
                      <br />
                      {"  </Settings.Content>"}
                      <br />
                      {"</Settings.Dialog>"}
                    </div>
                  </div>

                  <div className="space-y-2 p-4 border rounded">
                    <h4 className="font-semibold text-sm">Profile Editor</h4>
                    <p className="text-xs text-muted-foreground">
                      Just 2 fields, custom button
                    </p>
                    <div className="bg-muted/30 p-3 rounded text-xs font-mono">
                      {"<Settings.Content>"}
                      <br />
                      {"  <Settings.Body>"}
                      <br />
                      {'    <TextField name="name" />'}
                      <br />
                      {'    <TextField name="bio" />'}
                      <br />
                      {"  </Settings.Body>"}
                      <br />
                      {"  <Footer>"}
                      <br />
                      {"    <SaveButton>Update</...>"}
                    </div>
                  </div>

                  <div className="space-y-2 p-4 border rounded">
                    <h4 className="font-semibold text-sm">
                      Inline Preferences
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      No dialog, just toggles
                    </p>
                    <div className="bg-muted/30 p-3 rounded text-xs font-mono">
                      {"<Settings.Body>"}
                      <br />
                      {'  <Toggle name="email" />'}
                      <br />
                      {'  <Toggle name="push" />'}
                      <br />
                      {'  <Toggle name="digest" />'}
                      <br />
                      {"</Settings.Body>"}
                      <br />
                      {"<SaveButton />"}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="lego" className="space-y-8">
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-3">The LEGO Philosophy</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Build anything by combining small, focused components. Each
                piece does one thing well.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">How LEGO Blocks Work</CardTitle>
                <CardDescription>
                  Small components that connect through shared context
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center space-y-3">
                    <div className="text-4xl">🧱</div>
                    <h3 className="font-semibold">Small & Focused</h3>
                    <p className="text-sm text-muted-foreground">
                      Each component has one clear purpose
                    </p>
                  </div>
                  <div className="text-center space-y-3">
                    <div className="text-4xl">🔗</div>
                    <h3 className="font-semibold">Connected</h3>
                    <p className="text-sm text-muted-foreground">
                      Share state through context, not props
                    </p>
                  </div>
                  <div className="text-center space-y-3">
                    <div className="text-4xl">♻️</div>
                    <h3 className="font-semibold">Reusable</h3>
                    <p className="text-sm text-muted-foreground">
                      Use the same blocks in different combinations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Example: Build a Todo App</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// Start with Provider (the base)
<Todo.Provider>
  
  {/* Add input block */}
  <Todo.Input placeholder="Add task..." />
  
  {/* Add list block */}
  <Todo.List>
    <Todo.Item />
  </Todo.List>
  
  {/* Add footer block */}
  <Todo.Footer>
    <Todo.ClearButton />
    <Todo.Counter />
  </Todo.Footer>
  
</Todo.Provider>

// Each piece is independent
// Remove any block, add new ones
// Rearrange however you want`}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Example: Build a Search</CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeBlock
                    code={`// Same pattern, different purpose
<Search.Provider>
  
  {/* Input block */}
  <Search.Input />
  
  {/* Optional: Filters block */}
  <Search.Filters>
    <Search.Filter name="category" />
    <Search.Filter name="date" />
  </Search.Filters>
  
  {/* Results block */}
  <Search.Results>
    <Search.Result />
  </Search.Results>
  
  {/* Pagination block */}
  <Search.Pagination />
  
</Search.Provider>

// Build exactly what you need
// Nothing more, nothing less`}
                  />
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">
                  The Power of Composition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">
                      Traditional Approach
                    </h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>→ One large component with all features</p>
                      <p>→ Props for every possible configuration</p>
                      <p>→ Hard to add new features</p>
                      <p>→ Difficult to maintain</p>
                      <p>→ Can't reuse parts</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">LEGO Approach</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>✓ Small components, each with one job</p>
                      <p>✓ No prop drilling, context connects them</p>
                      <p>✓ Add features by adding blocks</p>
                      <p>✓ Easy to understand and change</p>
                      <p>✓ Reuse any piece anywhere</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="context" className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Context Organization</CardTitle>
              <CardDescription>
                The secret to clean composition: organize your context into
                three clear sections.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <CodeBlock code={contextCode} title="Organized Context Pattern" />

              <div className="grid md:grid-cols-3 gap-4 pt-4">
                <div className="space-y-2">
                  <h3 className="font-semibold">State</h3>
                  <p className="text-sm text-muted-foreground">
                    All component data. Updated via actions.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">Actions</h3>
                  <p className="text-sm text-muted-foreground">
                    Functions that modify state or trigger effects.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">Meta</h3>
                  <p className="text-sm text-muted-foreground">
                    Refs, configuration, and non-state data.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benefits" className="space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Flexibility</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  Compose exactly what you need. Add, remove, or rearrange
                  components without changing parent logic.
                </p>
                <div className="bg-muted/30 p-4 rounded border text-sm font-mono">
                  {"<Composer.Frame>"}
                  <br />
                  {"  <Composer.Input />"}
                  <br />
                  {"  {/* Add new components here */}"}
                  <br />
                  {"  <Composer.SendButton />"}
                  <br />
                  {"</Composer.Frame>"}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>No Prop Drilling</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  Components access context directly. No passing props through
                  multiple levels.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Less boilerplate code</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Easier refactoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Better type inference</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Clear Organization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  State, actions, and meta are clearly separated. Easy to
                  understand and maintain.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Predictable structure</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Self-documenting code</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Easier onboarding</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Auto-Optimized</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">
                  React Compiler handles optimization. No manual useCallback or
                  useMemo needed.
                </p>
                <div className="space-y-2 text-sm">
                  <Badge variant="outline" className="mr-2">
                    No useCallback
                  </Badge>
                  <Badge variant="outline" className="mr-2">
                    No useMemo
                  </Badge>
                  <Badge variant="outline">No React.memo</Badge>
                  <p className="pt-2 text-muted-foreground">
                    Write clean code, compiler optimizes automatically.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Separator className="my-16" />

      <div className="text-center space-y-6">
        <h2 className="text-3xl font-bold">Ready to try it?</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore live examples and see the pattern in action.
        </p>
        <Button asChild size="lg">
          <Link href="/examples">View Live Examples</Link>
        </Button>
      </div>
    </main>
  );
}
