"use client";

import React from "react";
import { FileText } from "lucide-react";
import { DOCUMENTS_CATALOG } from "@/lib/schemes";
import { Lang } from "@/lib/types";
import { UI_TEXT } from "@/lib/i18n";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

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
  const t = UI_TEXT[lang];
  const allDocs = Object.values(DOCUMENTS_CATALOG);
  const readyCount = allDocs.filter((d) => checkedDocs[d.id]).length;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[88vh] max-w-2xl flex flex-col p-0 overflow-hidden">
        <DialogHeader className="border-b border-border p-5 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <FileText className="h-5 w-5" />
            </div>
            <div className="space-y-1 text-left">
              <DialogTitle className="flex items-center gap-2 text-lg font-bold">
                {t.masterDocsTitle}
                <Badge variant="secondary">
                  {readyCount}/{allDocs.length}
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-xs">
                {t.masterDocsSubtitle}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="overflow-y-auto p-5 space-y-2.5">
          {allDocs.map((doc) => {
            const isChecked = !!checkedDocs[doc.id];
            return (
              <label
                key={doc.id}
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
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
                <div className="flex-1">
                  <div
                    className={`text-sm font-bold ${
                      isChecked
                        ? "text-emerald-700 dark:text-emerald-300 line-through"
                        : "text-foreground"
                    }`}
                  >
                    {doc.name[lang]}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground/80">
                      {t.whereToGetDoc}
                    </span>{" "}
                    {doc.whereToGet[lang]}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
