"use client";

import React from "react";
import { Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/lib/i18n/I18nContext";
import type { SocialLink, SocialPlatform } from "@/features/theme-editor/types/theme";

interface PlatformOption {
  value: SocialPlatform;
  label: string;
}

interface SocialLinkRowProps {
  link: SocialLink;
  platformOptions: PlatformOption[];
  onUpdate: (
    id: string,
    field: keyof Omit<SocialLink, "id">,
    value: string
  ) => void;
  onRemove: (id: string) => void;
}

/**
 * Editable row for a single footer social media profile link.
 */
export function SocialLinkRow({
  link,
  platformOptions,
  onUpdate,
  onRemove,
}: SocialLinkRowProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-2 rounded-lg border bg-muted/40 p-2">
      <Select
        items={platformOptions}
        value={link.platform}
        onValueChange={(val) => {
          if (val) onUpdate(link.id, "platform", val);
        }}
      >
        <SelectTrigger
          aria-label={t("fields.footer.socialLinksTitle")}
          size="sm"
          className="w-28 shrink-0"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          <SelectGroup>
            {platformOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Input
        type="url"
        value={link.url}
        aria-label={t(`socialPlatforms.${link.platform}`)}
        onChange={(e) => onUpdate(link.id, "url", e.target.value)}
        placeholder="https://..."
        className="h-8 min-w-0 flex-1 font-mono text-xs"
      />

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => onRemove(link.id)}
        aria-label={t(`socialPlatforms.${link.platform}`)}
      >
        <Trash2Icon />
      </Button>
    </div>
  );
}
