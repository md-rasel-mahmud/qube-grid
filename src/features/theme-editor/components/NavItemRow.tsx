"use client";

import React from "react";
import { Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslation } from "@/lib/i18n/I18nContext";
import type { NavMenuItem } from "@/features/theme-editor/types/theme";

interface NavItemRowProps {
  item: NavMenuItem;
  onUpdate: (
    id: string,
    field: keyof Omit<NavMenuItem, "id">,
    value: string
  ) => void;
  onRemove: (id: string) => void;
}

/**
 * Editable row for a single storefront header navigation link.
 */
export function NavItemRow({ item, onUpdate, onRemove }: NavItemRowProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-2 rounded-lg border bg-muted/40 p-2">
      <Input
        type="text"
        value={item.label}
        aria-label={t("fields.header.labelPlaceholder")}
        onChange={(e) => onUpdate(item.id, "label", e.target.value)}
        placeholder={t("fields.header.labelPlaceholder")}
        className="h-8 text-xs"
      />
      <Input
        type="text"
        value={item.url}
        aria-label={t("fields.header.urlPlaceholder")}
        onChange={(e) => onUpdate(item.id, "url", e.target.value)}
        placeholder={t("fields.header.urlPlaceholder")}
        className="h-8 font-mono text-xs"
      />
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => onRemove(item.id)}
        aria-label={item.label}
      >
        <Trash2Icon />
      </Button>
    </div>
  );
}
