"use client";

import React from "react";
import { ThemeEditorProvider } from "@/features/theme-editor/context/ThemeEditorContext";
import { DashboardWorkspace } from "./DashboardWorkspace";

/**
 * Entry shell that mounts the ThemeEditorProvider around the DashboardWorkspace.
 */
export function DashboardShell() {
  return (
    <ThemeEditorProvider>
      <DashboardWorkspace />
    </ThemeEditorProvider>
  );
}
