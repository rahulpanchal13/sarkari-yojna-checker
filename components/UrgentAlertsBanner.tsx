"use client";

import React from "react";
import { BellRing, ArrowRight } from "lucide-react";
import { Lang, Scheme } from "@/lib/types";
import { UI_TEXT } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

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
    <Card className="border-amber-500/30 bg-amber-50/70 py-0 shadow-xs dark:bg-amber-950/20">
      <CardContent className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white shadow-xs">
            <BellRing className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-amber-950 dark:text-amber-200 sm:text-base">
              {t.urgentAlertTitle}
            </h2>
            <p className="text-xs text-amber-800 dark:text-amber-300/90 sm:text-sm">
              {t.urgentAlertSubtitle}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {urgentSchemes.map((s) => (
                <Badge
                  key={s.id}
                  variant="outline"
                  className="gap-1.5 border-amber-500/40 bg-background/80 text-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  <span>{s.title[lang].split("(")[0].trim()} —</span>
                  <strong className="text-red-600 dark:text-red-400">
                    {s.deadline.dateLabel[lang]}
                  </strong>
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <Button
          type="button"
          onClick={onFilterClosingSoon}
          className="shrink-0 gap-1.5 bg-amber-600 text-white hover:bg-amber-700 cursor-pointer"
        >
          <span>{t.closingSoonTab}</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
