"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";
import type { FooterSettings } from "@/features/theme-editor/types/theme";
import { SocialPlatformIcon } from "./SocialPlatformIcon";

interface StoreFooterProps {
  storeName: string;
  logoUrl: string;
  footer: FooterSettings;
  isMobile: boolean;
  onSelectSection: () => void;
}

/**
 * Storefront footer displaying brand identity, bio description,
 * social media profile links, and copyright notice.
 */
export function StoreFooter({
  storeName,
  logoUrl,
  footer,
  isMobile,
  onSelectSection,
}: StoreFooterProps) {
  const { t } = useTranslation();

  return (
    <footer
      onClick={onSelectSection}
      className={cn(
        "group relative cursor-pointer border-t bg-stone-950 text-stone-300 transition-shadow hover:ring-2 hover:ring-inset hover:ring-primary/40",
        isMobile ? "px-5 py-10" : "px-8 py-12"
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div
          className={cn(
            "flex justify-between gap-8",
            isMobile ? "flex-col" : "flex-row items-start"
          )}
        >
          <div className="flex max-w-md flex-col gap-3">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={storeName}
                className="h-8 max-w-[140px] object-contain brightness-0 invert"
              />
            ) : (
              <span className="text-lg font-bold tracking-tight text-white">
                {storeName}
              </span>
            )}

            <p className="text-sm leading-relaxed text-stone-400">
              {footer.description}
            </p>
          </div>

          {footer.socialLinks.length > 0 && (
            <div className="flex flex-col gap-2.5">
              <p className="text-xs font-semibold text-stone-200">
                {t("preview.followUs")}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {footer.socialLinks.map((link) => {
                  const platformLabel = t(`socialPlatforms.${link.platform}`);
                  return (
                    <Button
                      key={link.id}
                      variant="outline"
                      size="icon-sm"
                      nativeButton={false}
                      render={
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.preventDefault()}
                          aria-label={platformLabel}
                          title={`${platformLabel} (${link.url})`}
                        />
                      }
                      className="border-white/15 bg-white/5 text-stone-200 hover:bg-white/15 hover:text-white"
                    >
                      <SocialPlatformIcon platform={link.platform} />
                    </Button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-stone-400">
          <p>{footer.copyrightText}</p>
          <span>{t("preview.poweredBy")}</span>
        </div>
      </div>
    </footer>
  );
}
