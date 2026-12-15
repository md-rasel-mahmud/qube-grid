"use client";

import { useEffect } from "react";

interface UseEditorShortcutsOptions {
  onUndo: () => void;
  onRedo: () => void;
}

/**
 * Registers global Undo (Cmd/Ctrl+Z) and Redo (Cmd/Ctrl+Shift+Z / Ctrl+Y)
 * shortcuts while deferring to native text editing inside text inputs and textareas.
 */
export function useEditorShortcuts({
  onUndo,
  onRedo,
}: UseEditorShortcutsOptions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "TEXTAREA" ||
          (target.tagName === "INPUT" &&
            !["color", "checkbox", "range"].includes(
              (target as HTMLInputElement).type
            )))
      ) {
        return;
      }

      const isMod = event.metaKey || event.ctrlKey;
      if (!isMod) return;

      const key = event.key.toLowerCase();
      if (key === "z" && !event.shiftKey) {
        event.preventDefault();
        onUndo();
      } else if ((key === "z" && event.shiftKey) || key === "y") {
        event.preventDefault();
        onRedo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onUndo, onRedo]);
}
