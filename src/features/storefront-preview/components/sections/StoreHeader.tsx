"use client";

import React, { useState } from "react";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { MenuIcon, SearchIcon, ShoppingBagIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/theme-utils";
import { cn } from "@/lib/utils";
import type { HeaderSettings } from "@/features/theme-editor/types/theme";

interface StoreHeaderProps {
  storeName: string;
  header: HeaderSettings;
  isMobile: boolean;
  onSelectSection: () => void;
}

/**
 * Storefront navigation header with optional announcement bar.
 * Places the brand logo/wordmark (left-aligned) together with navigation items on the left,
 * and search/bag actions on the right.
 */
export function StoreHeader({
  storeName,
  header,
  isMobile,
  onSelectSection,
}: StoreHeaderProps) {
  const { t, lang } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      onClick={onSelectSection}
      className="group relative cursor-pointer transition-shadow hover:ring-2 hover:ring-inset hover:ring-primary/30"
    >
      {/* Announcement Bar */}
      {header.showAnnouncementBar && (
        <div
          style={{
            backgroundColor: "var(--store-secondary)",
            color: "var(--store-secondary-fg)",
          }}
          className="px-4 py-2 text-center text-xs font-medium transition-colors"
        >
          {header.announcementText}
        </div>
      )}

      {/* Main Navigation Header */}
      <header className="border-b bg-background">
        <div
          className={cn(
            "mx-auto flex items-center justify-between gap-4",
            isMobile ? "px-4 py-3" : "max-w-6xl px-8 py-3.5"
          )}
        >
          {/* Left Group: Brand Logo/Wordmark + Desktop Navigation */}
          <div className="flex min-w-0 items-center gap-8">
            <div className="flex shrink-0 items-center">
              {header.logoUrl ? (
                <img
                  src={header.logoUrl}
                  alt={storeName}
                  className="h-9 max-w-[150px] object-contain"
                />
              ) : (
                <span
                  style={{ color: "var(--store-primary)" }}
                  className="text-xl font-extrabold tracking-tight transition-colors"
                >
                  {storeName}
                </span>
              )}
            </div>

            {!isMobile && (
              <nav
                aria-label={t("tabs.header.title")}
                className="flex flex-wrap items-center gap-5"
              >
                {header.navigationItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    onClick={(e) => e.preventDefault()}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="flex shrink-0 items-center justify-end gap-1.5 text-foreground">
            <Button
              type="button"
              variant="ghost"
              size={isMobile ? "icon-sm" : "sm"}
              onClick={(e) => e.stopPropagation()}
              aria-label={t("preview.search")}
            >
              <SearchIcon data-icon={isMobile ? undefined : "inline-start"} />
              {!isMobile && <span>{t("preview.search")}</span>}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size={isMobile ? "icon-sm" : "sm"}
              onClick={(e) => e.stopPropagation()}
              aria-label={t("preview.bag")}
              className="relative"
            >
              <ShoppingBagIcon
                data-icon={isMobile ? undefined : "inline-start"}
              />
              {!isMobile && <span>{t("preview.bag")}</span>}
              <span
                style={{
                  backgroundColor: "var(--store-primary)",
                  color: "var(--store-primary-fg)",
                }}
                className={cn(
                  "flex size-4 items-center justify-center rounded-full text-[10px] font-semibold",
                  isMobile && "absolute -right-0.5 -top-0.5"
                )}
              >
                {formatNumber(2, lang)}
              </span>
            </Button>

            {isMobile && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileMenuOpen((prev) => !prev);
                }}
                aria-label={t("preview.mobileMenu")}
              >
                {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobile && mobileMenuOpen && (
          <div className="border-t bg-muted/40 px-4 py-3">
            <nav className="flex flex-col gap-1.5">
              {header.navigationItems.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  onClick={(e) => e.preventDefault()}
                  className="rounded-md px-2 py-1.5 text-sm font-medium text-foreground hover:bg-background"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
