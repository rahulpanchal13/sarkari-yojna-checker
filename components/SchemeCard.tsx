"use client";

import React, { useState } from "react";
import {
  Bookmark,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ExternalLink,
  FileCheck2,
  Gift,
  Info,
  ListChecks,
} from "lucide-react";
import { EligibilityResult, Lang, Scheme } from "@/lib/types";
import { DOCUMENTS_CATALOG } from "@/lib/schemes";
import { UI_TEXT } from "@/lib/i18n";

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
      ? "border-red-200 bg-red-50 text-red-700"
      : scheme.deadline.type === "soon"
        ? "border-amber-200 bg-amber-50 text-amber-800"
        : "border-slate-200 bg-slate-100 text-slate-700";

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-md">
      {/* Top badges */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {eligibility.eligible ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              {t.eligibleBadge}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
              {t.partialBadge} ({eligibility.matchScore}%)
            </span>
          )}

          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              scheme.level === "central"
                ? "bg-indigo-50 text-indigo-700"
                : "bg-orange-50 text-orange-700"
            }`}
          >
            {scheme.level === "central" ? t.centralGovt : t.stateGovt}
          </span>

          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {t.categories[scheme.category]}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(scheme.id)}
          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
            isSaved
              ? "border-orange-300 bg-orange-50 text-orange-700"
              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Bookmark
            className={`h-3.5 w-3.5 ${isSaved ? "fill-orange-600 text-orange-600" : ""}`}
          />
          {isSaved ? t.savedScheme : t.saveScheme}
        </button>
      </div>

      {/* Title & desc */}
      <h3 className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
        {scheme.title[lang]}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
        {scheme.shortDesc[lang]}
      </p>

      {/* Key highlights grid */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-emerald-700">
            <Gift className="h-3.5 w-3.5" />
            {t.benefitLabel}
          </div>
          <div className="mt-1 text-xs font-bold text-emerald-950 sm:text-sm">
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
      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
          <span className="flex items-center gap-1.5">
            <FileCheck2 className="h-4 w-4 text-emerald-600" />
            {t.docsReadyProgress}
          </span>
          <span className="font-bold text-slate-900">
            {readyDocs}/{docItems.length} ({docProgressPct}%)
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${docProgressPct}%` }}
          />
        </div>
      </div>

      {/* Actions row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800 cursor-pointer sm:text-sm"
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
        </button>

        <a
          href={scheme.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-bold text-orange-700 transition hover:bg-orange-100 sm:text-sm"
        >
          <span>{scheme.applyPortalName}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Expandable Details: Documents + Steps + Offline Center */}
      {expanded && (
        <div className="mt-4 space-y-4 border-t border-slate-200 pt-4">
          {/* Eligibility note */}
          <div className="flex items-start gap-2 rounded-xl bg-blue-50/70 p-3 text-xs text-blue-950 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            <div>
              <span className="font-bold">{t.eligibilityNoteLabel}: </span>
              {scheme.eligibility.note[lang]}
            </div>
          </div>

          {/* Interactive Document Checklist */}
          <div>
            <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <FileCheck2 className="h-4 w-4 text-emerald-600" />
              {t.docsRequiredLabel}
            </h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {docItems.map((doc) => {
                const isChecked = !!checkedDocs[doc.id];
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => onToggleDoc(doc.id)}
                    className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                      isChecked
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    {isChecked ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                    )}
                    <div>
                      <div
                        className={`text-xs font-bold ${
                          isChecked
                            ? "text-emerald-900 line-through"
                            : "text-slate-800"
                        }`}
                      >
                        {doc.name[lang]}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">
                        {doc.whereToGet[lang]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* How to Apply Steps */}
          <div>
            <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <ListChecks className="h-4 w-4 text-orange-600" />
              {t.howToApplyLabel}
            </h4>
            <ol className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 sm:text-sm">
              {scheme.steps[lang].map((step, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Portal & Offline Center */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center">
            <div className="text-xs text-slate-700">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <Building2 className="h-4 w-4 text-slate-600" />
                {t.offlineCenterLabel}
              </div>
              <div className="mt-0.5">{scheme.offlineCenter[lang]}</div>
            </div>

            <a
              href={scheme.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-orange-700 sm:text-sm"
            >
              {t.applyOnlineBtn}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </article>
  );
}
