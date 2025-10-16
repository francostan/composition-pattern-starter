"use client";

import { ArrowRight, Check, Code2, Layers, Zap } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="container mx-auto max-w-5xl px-6 py-20">
      {/* Hero Section */}
      <div className="text-center mb-32">
        <div className="inline-flex items-center gap-2 mb-8">
          <Badge variant="outline" className="font-normal">
            Next.js 15
          </Badge>
          <Badge variant="outline" className="font-normal">
            React 19
          </Badge>
          <Badge variant="outline" className="font-normal">
            TypeScript
          </Badge>
        </div>
        <h1 className="text-5xl font-semibold mb-8 tracking-tight leading-tight">
          Composition Pattern
          <br />
          <p className="text-xl font-light mb-8 tracking-tight leading-tight">
            (Fernando Rojo Talk's Based)
          </p>
        </h1>
        <p className="text-lg font-light text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Build flexible, composable React components with shared context like
          lego blocks.
          <br />
          No prop drilling, better organization, automatic optimization.
        </p>
        <div className="flex gap-3 justify-center">
          <Button asChild size="lg" className="transition-colors h-11 px-6">
            <Link href="/examples">
              View Examples <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="transition-colors h-11 px-6"
          >
            <Link href="/comparison">See Comparison</Link>
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-32">
        <div className="group space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/5 transition-colors group-hover:bg-primary/10">
              <Layers className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-normal">Composable</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Components compose flexibly. Mix and match sub-components to create
            exactly what you need.
          </p>
        </div>

        <div className="group space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/5 transition-colors group-hover:bg-primary/10">
              <Code2 className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-normal">Clean Architecture</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Clear separation: state for data, actions for functions, meta for
            refs and config.
          </p>
        </div>

        <div className="group space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/5 transition-colors group-hover:bg-primary/10">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-normal">Auto-Optimized</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            No manual useCallback or useMemo needed. Write clean code, compiler
            optimizes automatically.
          </p>
        </div>
      </div>

      {/* What's Included */}
      <div className="mb-32">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">What's Included</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to build production-ready components
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12 max-w-4xl mx-auto">
          <div className="space-y-6">
            <h3 className="font-semibold text-lg">Components & Patterns</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Check className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  4 Complete Example Components
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Check className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  Message Composer with attachments
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Check className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  Settings Dialog with form
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Check className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  Before/After comparisons
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="font-semibold text-lg">Tech Stack</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Check className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  17 shadcn/ui components installed
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Check className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  React Compiler configured
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Check className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" />
                <span className="leading-relaxed">TypeScript ready</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Check className="h-5 w-5 text-foreground/40 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  Vercel guidelines compliance
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Documentation */}
      <div className="border-t pt-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold mb-2">Documentation</h2>
          <p className="text-muted-foreground">
            Guides and references to get started
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="space-y-3 text-center">
            <h3 className="font-semibold">Pattern Guide</h3>
            <p className="text-sm text-muted-foreground">docs/Pattern.md</p>
            <p className="text-sm text-muted-foreground leading-relaxed pt-2">
              Complete guide to the composition pattern with examples
            </p>
          </div>

          <div className="space-y-3 text-center">
            <h3 className="font-semibold">Vercel Guidelines</h3>
            <p className="text-sm text-muted-foreground">docs/Rules.md</p>
            <p className="text-sm text-muted-foreground leading-relaxed pt-2">
              Best practices for accessibility and performance
            </p>
          </div>

          <div className="space-y-3 text-center">
            <h3 className="font-semibold">Component Templates</h3>
            <p className="text-sm text-muted-foreground">components/*/</p>
            <p className="text-sm text-muted-foreground leading-relaxed pt-2">
              Real implementations to copy and adapt
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
