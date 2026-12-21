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

  // Duplicate list once so the marquee loops seamlessly at -50%
  const marqueeItems = [...urgentSchemes, ...urgentSchemes];

  return (
    <Card className="overflow-hidden border-l-4 border-l-primary py-0 shadow-xs">
      <CardContent className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center">
        {/* Left label */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BellRing className="h-4 w-4" />
          </div>
          <span className="text-xs font-bold text-foreground sm:text-sm">
            {t.urgentAlertTitle}
          </span>
        </div>

        {/* Continuous Marquee Track (pauses on hover) */}
        <div
          className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]"
          aria-label={t.urgentAlertTitle}
        >
          <div className="animate-marquee items-center gap-3">
            {marqueeItems.map((s, idx) => (
              <Badge
                key={`${s.id}-${idx}`}
                variant="secondary"
                className="shrink-0 gap-1.5 whitespace-nowrap px-3 py-1 font-normal"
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

        {/* Right CTA */}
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
