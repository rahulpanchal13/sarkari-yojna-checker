"use client";

import React, { useState } from "react";
import {
  Bookmark,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileCheck2,
  Gift,
  Info,
  ListChecks,
} from "lucide-react";
import { EligibilityResult, Lang, Scheme } from "@/lib/types";
import { DOCUMENTS_CATALOG } from "@/lib/schemes";
import { UI_TEXT } from "@/lib/i18n";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";

interface SchemeCardProps {
  scheme: Scheme;
  lang: Lang;
  eligibility: EligibilityResult;
  checkedDocs: Record<string, boolean>;
  onToggleDoc: (docId: string) => void;
  isSaved: boolean;
  onToggleSave: (schemeId: string) => void;
}

export default function SchemeCard({
  scheme,
  lang,
  eligibility,
  checkedDocs,
  onToggleDoc,
  isSaved,
  onToggleSave,
}: SchemeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const t = UI_TEXT[lang];

  const docItems = scheme.documents
    .map((id) => DOCUMENTS_CATALOG[id])
    .filter(Boolean);
  const readyDocs = docItems.filter((d) => checkedDocs[d.id]).length;
  const docProgressPct =
    docItems.length > 0 ? Math.round((readyDocs / docItems.length) * 100) : 0;

  const deadlineBadgeClass =
    scheme.deadline.type === "urgent"
      ? "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
      : scheme.deadline.type === "soon"
        ? "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300"
        : "border-border bg-muted/60 text-foreground";

  return (
    <Card className="py-0 transition hover:border-foreground/25 hover:shadow-md">
      <CardContent className="flex flex-col p-5">
        {/* Top badges */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {eligibility.eligible ? (
              <Badge className="gap-1 bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {t.eligibleBadge}
              </Badge>
            ) : (
              <Badge variant="secondary">
                {t.partialBadge} ({eligibility.matchScore}%)
              </Badge>
            )}

            <Badge
              variant="secondary"
              className={
                scheme.level === "central"
                  ? "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300"
                  : "bg-orange-500/15 text-orange-700 dark:text-orange-300"
              }
            >
              {scheme.level === "central" ? t.centralGovt : t.stateGovt}
            </Badge>

            <Badge variant="outline">{t.categories[scheme.category]}</Badge>
          </div>

          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => onToggleSave(scheme.id)}
            className={`gap-1 cursor-pointer ${
              isSaved
                ? "border-orange-500/40 bg-orange-500/10 text-orange-700 dark:text-orange-300"
                : ""
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${
                isSaved ? "fill-orange-600 text-orange-600" : ""
              }`}
            />
            {isSaved ? t.savedScheme : t.saveScheme}
          </Button>
        </div>

        {/* Title & desc */}
        <h3 className="text-base font-bold leading-snug text-foreground sm:text-lg">
          {scheme.title[lang]}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {scheme.shortDesc[lang]}
        </p>

        {/* Key highlights grid */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              <Gift className="h-3.5 w-3.5" />
              {t.benefitLabel}
            </div>
            <div className="mt-1 text-xs font-bold text-emerald-950 dark:text-emerald-100 sm:text-sm">
              {scheme.benefit[lang]}
            </div>
          </div>

          <div className={`rounded-xl border p-3 ${deadlineBadgeClass}`}>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide">
              <CalendarClock className="h-3.5 w-3.5" />
              {t.lastDateLabel} • {t.deadlineTypes[scheme.deadline.type]}
            </div>
            <div className="mt-1 text-xs font-bold sm:text-sm">
              {scheme.deadline.dateLabel[lang]}
            </div>
          </div>
        </div>

        {/* Document readiness bar */}
        <div className="mt-4 rounded-xl border border-border bg-muted/40 p-3">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span className="flex items-center gap-1.5 text-foreground">
              <FileCheck2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              {t.docsReadyProgress}
            </span>
            <span className="font-bold text-foreground">
              {readyDocs}/{docItems.length} ({docProgressPct}%)
            </span>
          </div>
          <Progress
            value={docProgressPct}
            className="h-2 [&>div]:bg-emerald-600"
          />
        </div>

        {/* Actions row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <Button
            type="button"
            size="sm"
            onClick={() => setExpanded((prev) => !prev)}
            className="gap-1.5 cursor-pointer"
          >
            {expanded ? (
              <>
                <ChevronUp className="h-4 w-4" />
                {t.hideDetails}
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                {t.showDetails}
              </>
            )}
          </Button>

          <a
            href={scheme.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className:
                "gap-1.5 border-orange-500/30 bg-orange-500/10 text-orange-700 hover:bg-orange-500/20 dark:text-orange-300",
            })}
          >
            <span>{scheme.applyPortalName}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Expandable Details */}
        {expanded && (
          <div className="mt-4 space-y-4 border-t border-border pt-4">
            {/* Eligibility note */}
            <div className="flex items-start gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-xs text-blue-950 dark:text-blue-100 sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <div>
                <span className="font-bold">{t.eligibilityNoteLabel}: </span>
                {scheme.eligibility.note[lang]}
              </div>
            </div>

            {/* Interactive Document Checklist */}
            <div>
              <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-foreground">
                <FileCheck2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {t.docsRequiredLabel}
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {docItems.map((doc) => {
                  const isChecked = !!checkedDocs[doc.id];
                  return (
                    <label
                      key={doc.id}
                      className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isChecked
                          ? "border-emerald-500/40 bg-emerald-500/10"
                          : "border-border bg-card hover:bg-accent/50"
                      }`}
                    >
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={() => onToggleDoc(doc.id)}
                        className="mt-0.5"
                      />
                      <div>
                        <div
                          className={`text-xs font-bold ${
                            isChecked
                              ? "text-emerald-700 dark:text-emerald-300 line-through"
                              : "text-foreground"
                          }`}
                        >
                          {doc.name[lang]}
                        </div>
                        <div className="mt-0.5 text-[11px] text-muted-foreground">
                          {doc.whereToGet[lang]}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* How to Apply Steps */}
            <div>
              <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-foreground">
                <ListChecks className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                {t.howToApplyLabel}
              </h4>
              <ol className="space-y-1.5 rounded-xl border border-border bg-muted/40 p-3.5 text-xs text-foreground/90 sm:text-sm">
                {scheme.steps[lang].map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Portal & Offline Center */}
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-3.5 sm:flex-row sm:items-center">
              <div className="text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5 font-bold text-foreground">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  {t.offlineCenterLabel}
                </div>
                <div className="mt-0.5">{scheme.offlineCenter[lang]}</div>
              </div>

              <a
                href={scheme.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  size: "sm",
                  className:
                    "shrink-0 gap-1.5 bg-orange-600 font-bold text-white hover:bg-orange-700",
                })}
              >
                {t.applyOnlineBtn}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
