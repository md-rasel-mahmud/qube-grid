"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/lib/i18n/I18nContext";

interface BrandHeaderProps {
  activeStoreName: string;
}

/**
 * Application brand mark, title badge, and active store subtitle in the top toolbar.
 */
export function BrandHeader({ activeStoreName }: BrandHeaderProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-2.5">
      <img
        src="/icon.svg"
        alt={t("app.brand")}
        className="size-8 shrink-0 rounded-lg"
      />
      <div className="hidden leading-tight sm:block">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {t("app.brand")}
          </span>
          <Badge variant="secondary" className="hidden md:inline-flex">
            {t("app.studio")}
          </Badge>
        </div>
        <p className="hidden truncate text-[11px] text-muted-foreground xl:block">
          {t("app.editing", { name: activeStoreName })}
        </p>
      </div>
    </div>
  );
}
