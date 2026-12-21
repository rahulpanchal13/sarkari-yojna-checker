"use client";

import React from "react";
import { Bookmark, FileCheck2, Landmark } from "lucide-react";
import { Lang } from "@/lib/types";
import { UI_TEXT } from "@/lib/i18n";

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onOpenMasterDocs: () => void;
  checkedDocsCount: number;
  totalDocsCount: number;
  savedCount: number;
  onSelectSavedTab: () => void;
}

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: "gu", label: "ગુજરાતી" },
  { code: "hi", label: "हिन्दी" },
  { code: "en", label: "English" },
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

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-sm">
            <Landmark className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-bold leading-tight text-slate-900 sm:text-lg">
              {t.brandName}
            </div>
            <div className="hidden text-xs text-slate-500 sm:block">
              {t.brandTagline}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenMasterDocs}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 cursor-pointer"
          >
            <FileCheck2 className="h-4 w-4 text-emerald-600" />
            <span className="hidden md:inline">{t.masterDocsTitle}</span>
            <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[11px] font-bold text-white">
              {checkedDocsCount}/{totalDocsCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onSelectSavedTab}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 cursor-pointer"
          >
            <Bookmark className="h-4 w-4 text-orange-600" />
            <span className="hidden sm:inline">{t.savedTab}</span>
            <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-bold text-slate-800">
              {savedCount}
            </span>
          </button>

          <div
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  lang === opt.code
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
