"use client";

import React from "react";
import { LockIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";

interface PreviewBrowserChromeProps {
  isMobile: boolean;
  storeUrl: string;
}

/**
 * Simulated browser / mobile status bar rendered at the top of the live preview frame.
 */
export function PreviewBrowserChrome({
  isMobile,
  storeUrl,
}: PreviewBrowserChromeProps) {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-between border-b bg-muted/50 px-3.5",
        isMobile ? "h-9" : "h-10"
      )}
    >
      {isMobile ? (
        <div className="flex w-full items-center justify-between text-[11px] font-medium text-muted-foreground">
          <span>{t("preview.mobileTime")}</span>
          <div className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-[10px] text-muted-foreground">
            <LockIcon className="size-2.5" />
            <span className="max-w-[170px] truncate">{storeUrl}</span>
          </div>
          <span>{t("preview.mobileWidth")}</span>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </div>

          <div className="flex items-center gap-1.5 rounded-md border bg-background px-3 py-1 text-xs text-muted-foreground">
            <LockIcon className="size-3" />
            <span className="truncate">{storeUrl}</span>
          </div>

          <Badge variant="secondary">{t("preview.liveBadge")}</Badge>
        </>
      )}
    </div>
  );
}
