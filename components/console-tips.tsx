"use client";

import { useEffect, useState } from "react";

export function ConsoleTips() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Auto-hide after 8 seconds
    const timer = setTimeout(() => setShow(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 bg-primary text-primary-foreground p-4 rounded-lg shadow-lg animate-in slide-in-from-bottom-5 max-w-sm z-50">
      <div className="flex items-start gap-3">
        <span className="text-2xl">🧑‍💻</span>
        <div className="flex-1">
          <p className="font-semibold mb-1">Open DevTools Console!</p>
          <p className="text-sm opacity-90 mb-2">
            Watch educational logs as you interact with the examples
          </p>
          <div className="flex items-center gap-2">
            <kbd className="text-xs bg-primary-foreground/20 px-2 py-1 rounded font-mono">
              F12
            </kbd>
            <span className="text-xs opacity-75">or</span>
            <kbd className="text-xs bg-primary-foreground/20 px-2 py-1 rounded font-mono">
              Cmd+Opt+J
            </kbd>
          </div>
          <button
            type="button"
            onClick={() => setShow(false)}
            className="mt-3 text-xs opacity-75 hover:opacity-100 underline"
          >
            Got it ✓
          </button>
        </div>
      </div>
    </div>
  );
}
