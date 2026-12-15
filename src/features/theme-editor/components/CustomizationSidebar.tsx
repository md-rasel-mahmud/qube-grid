"use client";

import React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import { useHorizontalScroll } from "@/hooks/useHorizontalScroll";
import type { EditorTabId } from "@/features/theme-editor/types/theme";
import { SectionReorderPanel } from "./SectionReorderPanel";
import { GeneralTab } from "./tabs/GeneralTab";
import { HeaderTab } from "./tabs/HeaderTab";
import { HeroTab } from "./tabs/HeroTab";
import { FeaturedProductsTab } from "./tabs/FeaturedProductsTab";
import { FooterTab } from "./tabs/FooterTab";

interface TabDefinition {
  id: EditorTabId;
  content: React.ReactNode;
}

const TABS: readonly TabDefinition[] = [
  { id: "general", content: <GeneralTab /> },
  { id: "header", content: <HeaderTab /> },
  { id: "hero", content: <HeroTab /> },
  { id: "featuredProducts", content: <FeaturedProductsTab /> },
  { id: "footer", content: <FooterTab /> },
];

/**
 * Left customization panel composing the drag-and-drop section order list,
 * responsive tabbed section selector (with mobile scroll controls), and Card-wrapped editors.
 */
export function CustomizationSidebar() {
  const { t } = useTranslation();
  const { activeTab, setActiveTab } = useThemeEditor();
  const {
    scrollRef,
    canScrollLeft,
    canScrollRight,
    syncScrollState,
    scrollByDirection,
  } = useHorizontalScroll(120);

  return (
    <aside className="flex h-full w-full flex-col border-r bg-background lg:w-[400px] lg:shrink-0 xl:w-[420px]">
      <SectionReorderPanel />

      <Tabs
        value={activeTab}
        onValueChange={(val) => setActiveTab(val as EditorTabId)}
        className="flex min-h-0 flex-1 flex-col gap-0"
      >
        <div className="flex items-center gap-1 border-b px-2 py-2.5 sm:px-4">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            disabled={!canScrollLeft}
            onClick={() => scrollByDirection("left")}
            aria-label={t("toolbar.scrollTabsLeft")}
            className="shrink-0 sm:hidden"
          >
            <ChevronLeftIcon />
          </Button>

          <div
            ref={scrollRef}
            onScroll={syncScrollState}
            className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <TabsList className="inline-flex w-max min-w-full sm:grid sm:w-full sm:grid-cols-5">
              {TABS.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="shrink-0 px-2.5 text-xs sm:px-1.5"
                >
                  {t(`tabs.${tab.id}.label`)}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            disabled={!canScrollRight}
            onClick={() => scrollByDirection("right")}
            aria-label={t("toolbar.scrollTabsRight")}
            className="shrink-0 sm:hidden"
          >
            <ChevronRightIcon />
          </Button>
        </div>

        <ScrollArea className="min-h-0 flex-1">
          <div className="p-4">
            {TABS.map((tab) => (
              <TabsContent key={tab.id} value={tab.id}>
                <Card>
                  <CardHeader>
                    <CardTitle>{t(`tabs.${tab.id}.title`)}</CardTitle>
                    <CardDescription>
                      {t(`tabs.${tab.id}.description`)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>{tab.content}</CardContent>
                </Card>
              </TabsContent>
            ))}
          </div>
        </ScrollArea>
      </Tabs>
    </aside>
  );
}
