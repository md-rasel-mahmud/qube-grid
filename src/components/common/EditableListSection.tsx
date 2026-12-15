"use client";

import React from "react";
import { Empty, EmptyDescription, EmptyHeader } from "@/components/ui/empty";

interface EditableListSectionProps {
  title: string;
  description: string;
  action: React.ReactNode;
  isEmpty?: boolean;
  emptyMessage?: string;
  children: React.ReactNode;
}

/**
 * Reusable titled list container with header action slot and built-in Empty state,
 * shared across Navigation Items, Social Links, and Product Selection lists.
 */
export function EditableListSection({
  title,
  description,
  action,
  isEmpty = false,
  emptyMessage,
  children,
}: EditableListSectionProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-xs font-semibold text-foreground">{title}</h3>
          <p className="text-[11px] text-muted-foreground">{description}</p>
        </div>
        {action}
      </div>

      {isEmpty && emptyMessage ? (
        <Empty className="border py-6">
          <EmptyHeader>
            <EmptyDescription>{emptyMessage}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="flex flex-col gap-2">{children}</div>
      )}
    </div>
  );
}
