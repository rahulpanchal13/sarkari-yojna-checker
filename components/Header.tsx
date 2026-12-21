"use client";

import React from "react";
import { useTheme } from "next-themes";
import {
  Bookmark,
  FileCheck2,
  Landmark,
  Languages,
  Moon,
  Sun,
} from "lucide-react";
import { Lang } from "@/lib/types";
import { UI_TEXT } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onOpenMasterDocs: () => void;
  checkedDocsCount: number;
  totalDocsCount: number;
  savedCount: number;
  onSelectSavedTab: () => void;
}

const LANG_OPTIONS: { code: Lang; label: string; short: string }[] = [
  { code: "gu", label: "ગુજરાતી (Gujarati)", short: "ગુજરાતી" },
  { code: "hi", label: "हिन्दी (Hindi)", short: "हिन्दी" },
  { code: "en", label: "English", short: "English" },
];

export default function Header({
  lang,
  onChangeLang,
  onOpenMasterDocs,
  checkedDocsCount,
  totalDocsCount,
  savedCount,
  onSelectSavedTab,
}: HeaderProps) {
  const t = UI_TEXT[lang];
  const { resolvedTheme, setTheme } = useTheme();
  const currentLang = LANG_OPTIONS.find((opt) => opt.code === lang);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Landmark className="h-4 w-4" />
          </div>
          <div>
            <div className="text-base font-bold leading-tight text-foreground sm:text-lg">
              {t.brandName}
            </div>
            <div className="hidden text-xs text-muted-foreground sm:block">
              {t.brandTagline}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onOpenMasterDocs}
            className="gap-1.5 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300 cursor-pointer"
          >
            <FileCheck2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span className="hidden md:inline">{t.masterDocsTitle}</span>
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600 px-1.5 py-0 text-xs">
              {checkedDocsCount}/{totalDocsCount}
            </Badge>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onSelectSavedTab}
            className="gap-1.5 cursor-pointer"
          >
            <Bookmark className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            <span className="hidden sm:inline">{t.savedTab}</span>
            <Badge variant="secondary" className="px-1.5 py-0 text-xs">
              {savedCount}
            </Badge>
          </Button>

          {/* shadcn/ui Language Selector Dropdown Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 cursor-pointer"
                />
              }
            >
              <Languages aria-hidden="true" className="h-4 w-4" />
              <span>{currentLang?.short ?? "Language"}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Select Language</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup
                  value={lang}
                  onValueChange={(val) => onChangeLang(val as Lang)}
                >
                  {LANG_OPTIONS.map((opt) => (
                    <DropdownMenuRadioItem
                      key={opt.code}
                      value={opt.code}
                      className="cursor-pointer"
                    >
                      {opt.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Dark / Light Mode Toggle */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="relative h-8 w-8 cursor-pointer"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
        </div>
      </div>
    </header>
  );
}
