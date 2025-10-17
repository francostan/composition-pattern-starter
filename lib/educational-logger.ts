type LogLevel = "info" | "success" | "pattern" | "tip" | "data";

interface LogOptions {
  component?: string;
  action?: string;
  data?: unknown;
  tip?: string;
}

class EducationalLogger {
  // ALWAYS enabled - this is an educational template!
  private enabled = true;

  private styles = {
    info: "color: #3b82f6; font-weight: bold",
    success: "color: #10b981; font-weight: bold",
    pattern: "color: #8b5cf6; font-weight: bold; font-size: 13px",
    tip: "color: #f59e0b; font-weight: bold",
    data: "color: #6b7280",
    muted: "color: #9ca3af",
    highlight: "color: #3b82f6; font-weight: bold",
  };

  private icons = {
    info: "ℹ️",
    success: "✅",
    pattern: "🧩",
    tip: "💡",
    data: "📦",
  };

  log(level: LogLevel, message: string, options?: LogOptions) {
    if (!this.enabled) return;

    const icon = this.icons[level];
    const style = this.styles[level];

    console.group(`%c${icon} ${message}`, style);

    if (options?.component) {
      console.log(
        `%c📍 Component: %c${options.component}`,
        this.styles.muted,
        this.styles.highlight,
      );
    }

    if (options?.action) {
      console.log(
        `%c⚡ Action: %c${options.action}`,
        this.styles.muted,
        "color: #10b981",
      );
    }

    if (options?.data) {
      console.log("%c📦 Data:", this.styles.muted);
      console.log(options.data);
    }

    if (options?.tip) {
      console.log(
        `%c💡 Tip: %c${options.tip}`,
        "color: #f59e0b; font-weight: bold",
        "color: #f59e0b",
      );
    }

    console.groupEnd();
  }

  patternInfo(component: string, blocks: string[]) {
    console.group(
      "%c🧩 Composition Pattern",
      "color: #8b5cf6; font-weight: bold; font-size: 14px",
    );
    console.log(
      `%c📍 Component: %c${component}`,
      this.styles.muted,
      this.styles.highlight,
    );
    console.log("%c🧱 LEGO Blocks:", this.styles.muted);
    for (const block of blocks) {
      console.log(`  %c• ${block}`, "color: #6b7280");
    }
    console.log(
      "%c💡 All blocks share context via Provider - no prop drilling!",
      "color: #f59e0b",
    );
    console.groupEnd();
  }

  stateChange(component: string, state: unknown, tip?: string) {
    console.group(
      "%c📦 State Updated",
      "color: #10b981; font-weight: bold; font-size: 13px",
    );
    console.log(
      `%c📍 Component: %c${component}`,
      this.styles.muted,
      this.styles.highlight,
    );
    console.log("%cNew state:", this.styles.muted);
    console.log(state);
    if (tip) {
      console.log(`%c💡 ${tip}`, "color: #f59e0b");
    }
    console.groupEnd();
  }

  actionTriggered(component: string, action: string, tip?: string) {
    console.group(
      "%c⚡ Action Triggered",
      "color: #3b82f6; font-weight: bold; font-size: 13px",
    );
    console.log(
      `%c📍 Component: %c${component}`,
      this.styles.muted,
      this.styles.highlight,
    );
    console.log(
      `%c🎯 Action: %c${action}`,
      this.styles.muted,
      "color: #10b981",
    );
    if (tip) {
      console.log(`%c💡 ${tip}`, "color: #f59e0b");
    }
    console.groupEnd();
  }

  welcomeMessage() {
    console.clear();
    console.log(
      "%c🧱 Composition Pattern Starter",
      "color: #8b5cf6; font-size: 24px; font-weight: bold; padding: 10px 0",
    );
    console.log(
      "%cWatch the console to learn how the pattern works!",
      "color: #6b7280; font-size: 14px",
    );
    console.log("");
    console.log(
      "%c💡 What to watch for:",
      "color: #f59e0b; font-weight: bold; font-size: 13px",
    );
    console.log(
      "%c  • Component mounting (LEGO blocks list)",
      "color: #6b7280",
    );
    console.log("%c  • State updates (what changed and why)", "color: #6b7280");
    console.log("%c  • Actions triggered (functions called)", "color: #6b7280");
    console.log("%c  • Tips on composition patterns", "color: #6b7280");
    console.log("");
    console.log(
      "%c🎯 Key concepts:",
      "color: #3b82f6; font-weight: bold; font-size: 13px",
    );
    console.log("%c  • Each component = small LEGO blocks", "color: #6b7280");
    console.log(
      "%c  • All blocks share context (state/actions/meta)",
      "color: #6b7280",
    );
    console.log(
      "%c  • No prop drilling - blocks access context directly",
      "color: #6b7280",
    );
    console.log(
      "%c  • React Compiler optimizes automatically",
      "color: #6b7280",
    );
    console.log("");
    console.log(
      "%c🔗 Resources:",
      "color: #8b5cf6; font-weight: bold; font-size: 13px",
    );
    console.log(
      "%c  • GitHub: github.com/francostan/composition-pattern-starter",
      "color: #6b7280",
    );
    console.log("%c  • Pattern Guide: /docs/Pattern.md", "color: #6b7280");
    console.log("%c  • Examples: /examples", "color: #6b7280");
    console.log("%c  • Comparison: /comparison", "color: #6b7280");
    console.log("");
    console.log(
      "%c⚡ React 19 Features:",
      "color: #61dafb; font-weight: bold; font-size: 13px",
    );
    console.log("%c  • useOptimistic() - Instant UI updates", "color: #6b7280");
    console.log(
      "%c  • useActionState() - Better form handling",
      "color: #6b7280",
    );
    console.log(
      "%c  • React Compiler - Auto-optimization enabled",
      "color: #6b7280",
    );
    console.log("");
    console.log(
      "%c👇 Interact with components below and watch what happens!",
      "color: #8b5cf6; font-size: 14px; font-weight: bold",
    );
    console.log("");
  }

  success(message: string, data?: unknown) {
    console.group(
      `%c✅ ${message}`,
      "color: #10b981; font-weight: bold; font-size: 13px",
    );
    if (data) {
      console.log("%cData:", this.styles.muted);
      console.log(data);
    }
    console.groupEnd();
  }

  // NEW: Server/Client boundary markers
  serverBoundary(component: string, operation: string, data?: unknown) {
    console.group(
      "%c🖥️ SERVER COMPONENT",
      "background: #10b981; color: white; padding: 2px 8px; border-radius: 3px; font-weight: bold",
    );
    console.log(`Component: ${component}`);
    console.log(`Operation: ${operation}`);
    if (data) console.log("Data:", data);
    console.groupEnd();
  }

  clientBoundary(component: string, operation: string) {
    console.log(
      "%c⚛️ CLIENT COMPONENT",
      "background: #3b82f6; color: white; padding: 2px 8px; border-radius: 3px",
      `${component} - ${operation}`,
    );
  }

  serverAction(action: string, data?: unknown) {
    console.group(
      "%c⚡ SERVER ACTION",
      "background: #8b5cf6; color: white; padding: 2px 8px; border-radius: 3px; font-weight: bold",
    );
    console.log(`Action: ${action}`);
    if (data) console.log("Input:", data);
    console.groupEnd();
  }



  optimisticUpdate(component: string, operation: string, tempData: unknown) {
    console.group(
      "%c⚡ OPTIMISTIC UPDATE",
      "background: #ec4899; color: white; padding: 2px 8px; border-radius: 3px; font-weight: bold",
    );
    console.log(`Component: ${component}`);
    console.log(`Operation: ${operation}`);
    console.log("Temporary data (will be replaced by server response):", tempData);
    console.groupEnd();
  }
}

export const logger = new EducationalLogger();
