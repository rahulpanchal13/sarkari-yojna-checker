"use client";

import React, { useMemo, useState } from "react";
import { Building2, FileSpreadsheet, Search } from "lucide-react";
import {
  CERTIFICATE_GUIDES,
  CertCategory,
  CertificateGuideItem,
} from "@/lib/certificates";
import { UI_TEXT } from "@/lib/i18n";
import { Lang } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface CertificateDocsGuideProps {
  lang: Lang;
  guides?: CertificateGuideItem[];
}

const CATEGORIES: CertCategory[] = [
  "all",
  "certificates",
  "ration_id",
  "welfare_cards",
];

export default function CertificateDocsGuide({
  lang,
  guides = CERTIFICATE_GUIDES,
}: CertificateDocsGuideProps) {
  const [selectedCat, setSelectedCat] = useState<CertCategory>("all");
  const [query, setQuery] = useState("");
  const t = UI_TEXT[lang];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((item) => {
      if (selectedCat !== "all" && item.category !== selectedCat) return false;
      if (q) {
        const haystack = [
          item.title.gu,
          item.title.hi,
          item.title.en,
          ...item.documents.gu,
          ...item.documents.hi,
          ...item.documents.en,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [guides, selectedCat, query]);

  return (
    <section id="document-guide" className="space-y-5 scroll-mt-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            <FileSpreadsheet className="h-5 w-5 shrink-0 text-primary" />
            {t.certGuideTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.certGuideSubtitle}
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.certGuideSearchPlaceholder}
            className="pl-9"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            type="button"
            size="xs"
            variant={selectedCat === cat ? "default" : "outline"}
            onClick={() => setSelectedCat(cat)}
            className="rounded-full px-3.5 py-1.5 cursor-pointer"
          >
            {t.certGuideCategories[cat]}
          </Button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => (
          <Card
            key={item.id}
            className="overflow-hidden py-0 shadow-xs transition hover:border-primary/40 hover:shadow-sm"
          >
            <CardHeader className="border-b border-border bg-primary/8 px-4 py-3">
              <CardTitle className="text-sm font-bold leading-snug text-primary">
                {item.title[lang]}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              <ol className="space-y-1.5 text-xs text-foreground sm:text-[13px]">
                {item.documents[lang].map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Badge
                      variant="secondary"
                      className="mt-0.5 h-5 w-5 shrink-0 justify-center rounded-full p-0 text-[11px] font-bold"
                    >
                      {idx + 1}
                    </Badge>
                    <span className="leading-snug">{doc}</span>
                  </li>
                ))}
              </ol>

              <div className="border-t border-border pt-2.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-1 font-semibold text-foreground/80">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{t.certGuideOfficeLabel}</span>
                </div>
                <div className="mt-0.5 leading-snug">{item.office[lang]}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
