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
    <Card className="border-l-4 border-l-amber-600 py-0 shadow-none">
      <CardContent className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300">
            <BellRing className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground sm:text-base">
              {t.urgentAlertTitle}
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              {t.urgentAlertSubtitle}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {urgentSchemes.map((s) => (
                <Badge
                  key={s.id}
                  variant="secondary"
                  className="gap-1.5 font-normal"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                  <span>{s.title[lang].split("(")[0].trim()} —</span>
                  <strong className="font-semibold text-red-600 dark:text-red-400">
                    {s.deadline.dateLabel[lang]}
                  </strong>
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onFilterClosingSoon}
          className="shrink-0 gap-1.5 cursor-pointer"
        >
          <span>{t.closingSoonTab}</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
