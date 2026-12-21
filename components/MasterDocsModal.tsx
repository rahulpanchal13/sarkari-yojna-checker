"use client";

import React from "react";
import { CheckCircle2, Circle, FileText, X } from "lucide-react";
import { DOCUMENTS_CATALOG } from "@/lib/schemes";
import { Lang } from "@/lib/types";
import { UI_TEXT } from "@/lib/i18n";

interface MasterDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  checkedDocs: Record<string, boolean>;
  onToggleDoc: (docId: string) => void;
}

export default function MasterDocsModal({
  isOpen,
  onClose,
  lang,
  checkedDocs,
  onToggleDoc,
}: MasterDocsModalProps) {
  if (!isOpen) return null;

  const t = UI_TEXT[lang];
  const allDocs = Object.values(DOCUMENTS_CATALOG);
  const readyCount = allDocs.filter((d) => checkedDocs[d.id]).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {t.masterDocsTitle} ({readyCount}/{allDocs.length})
              </h3>
              <p className="text-xs text-slate-500">{t.masterDocsSubtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-2.5">
          {allDocs.map((doc) => {
            const isChecked = !!checkedDocs[doc.id];
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => onToggleDoc(doc.id)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                  isChecked
                    ? "border-emerald-300 bg-emerald-50/70"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                {isChecked ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                )}
                <div className="flex-1">
                  <div
                    className={`text-sm font-bold ${
                      isChecked
                        ? "text-emerald-950 line-through"
                        : "text-slate-900"
                    }`}
                  >
                    {doc.name[lang]}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    <span className="font-semibold text-slate-600">
                      {t.whereToGetDoc}
                    </span>{" "}
                    {doc.whereToGet[lang]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
