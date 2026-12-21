"use client";

import React from "react";
import { BellRing, ArrowRight } from "lucide-react";
import { Lang, Scheme } from "@/lib/types";
import { UI_TEXT } from "@/lib/i18n";

interface UrgentAlertsBannerProps {
  lang: Lang;
  urgentSchemes: Scheme[];
  onFilterClosingSoon: () => void;
}

export default function UrgentAlertsBanner({
  lang,
  urgentSchemes,
  onFilterClosingSoon,
}: UrgentAlertsBannerProps) {
  const t = UI_TEXT[lang];
  if (urgentSchemes.length === 0) return null;

  return (
    <div className="rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 p-4 shadow-xs">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
            <BellRing className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-amber-950 sm:text-base">
              {t.urgentAlertTitle}
            </h2>
            <p className="text-xs text-amber-800 sm:text-sm">
              {t.urgentAlertSubtitle}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {urgentSchemes.map((s) => (
                <span
                  key={s.id}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-white px-2.5 py-0.5 text-xs font-medium text-amber-900"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  {s.title[lang].split("(")[0].trim()} —{" "}
                  <strong className="text-red-700">
                    {s.deadline.dateLabel[lang]}
                  </strong>
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onFilterClosingSoon}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-amber-700 cursor-pointer sm:text-sm"
        >
          <span>{t.closingSoonTab}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
