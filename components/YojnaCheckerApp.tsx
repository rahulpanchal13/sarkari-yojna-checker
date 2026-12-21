"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  FileX2,
  HelpCircle,
  Search,
  Sparkles,
} from "lucide-react";
import { evaluateSchemeEligibility } from "@/lib/eligibility";
import { UI_TEXT } from "@/lib/i18n";
import { DOCUMENTS_CATALOG, SCHEMES } from "@/lib/schemes";
import { Lang, SchemeCategory, UserProfile } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EligibilityCalculator from "./EligibilityCalculator";
import Header from "./Header";
import MasterDocsModal from "./MasterDocsModal";
import SchemeCard from "./SchemeCard";
import UrgentAlertsBanner from "./UrgentAlertsBanner";

const DEFAULT_PROFILE: UserProfile = {
  age: 24,
  income: 240000,
  category: "all",
  gender: "all",
  state: "GJ",
  occupation: "all",
  isBpl: false,
  isDivyang: false,
};

type ViewTab = "eligible" | "all" | "closing" | "saved";

const CATEGORY_TABS: (SchemeCategory | "all")[] = [
  "all",
  "scholarship",
  "farmer",
  "housing",
  "msme",
  "senior",
  "women_health",
];

export default function YojnaCheckerApp() {
  const [lang, setLang] = useState<Lang>("gu");
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [viewTab, setViewTab] = useState<ViewTab>("eligible");
  const [selectedCategory, setSelectedCategory] = useState<
    SchemeCategory | "all"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [savedSchemes, setSavedSchemes] = useState<string[]>([]);
  const [isMasterDocsOpen, setIsMasterDocsOpen] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      try {
        const savedLang = localStorage.getItem("syc_lang") as Lang | null;
        if (savedLang && ["gu", "hi", "en"].includes(savedLang)) {
          setLang(savedLang);
        }
        const docsRaw = localStorage.getItem("syc_checked_docs");
        if (docsRaw) {
          setCheckedDocs(JSON.parse(docsRaw));
        }
        const savedRaw = localStorage.getItem("syc_saved_schemes");
        if (savedRaw) {
          setSavedSchemes(JSON.parse(savedRaw));
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleChangeLang = (nextLang: Lang) => {
    setLang(nextLang);
    try {
      localStorage.setItem("syc_lang", nextLang);
    } catch {
      // ignore
    }
  };

  const handleToggleDoc = (docId: string) => {
    setCheckedDocs((prev) => {
      const next = { ...prev, [docId]: !prev[docId] };
      try {
        localStorage.setItem("syc_checked_docs", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleToggleSave = (schemeId: string) => {
    setSavedSchemes((prev) => {
      const next = prev.includes(schemeId)
        ? prev.filter((id) => id !== schemeId)
        : [...prev, schemeId];
      try {
        localStorage.setItem("syc_saved_schemes", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const t = UI_TEXT[lang];

  const evaluatedSchemes = useMemo(() => {
    return SCHEMES.map((scheme) => ({
      scheme,
      eligibility: evaluateSchemeEligibility(scheme, profile),
    })).sort((a, b) => {
      if (a.eligibility.eligible !== b.eligibility.eligible) {
        return a.eligibility.eligible ? -1 : 1;
      }
      return b.eligibility.matchScore - a.eligibility.matchScore;
    });
  }, [profile]);

  const eligibleCount = useMemo(
    () => evaluatedSchemes.filter((item) => item.eligibility.eligible).length,
    [evaluatedSchemes]
  );

  const urgentSchemes = useMemo(
    () =>
      SCHEMES.filter(
        (s) => s.deadline.type === "urgent" || s.deadline.type === "soon"
      ),
    []
  );

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return evaluatedSchemes.filter(({ scheme, eligibility }) => {
      if (viewTab === "eligible" && !eligibility.eligible) return false;
      if (
        viewTab === "closing" &&
        scheme.deadline.type !== "urgent" &&
        scheme.deadline.type !== "soon"
      ) {
        return false;
      }
      if (viewTab === "saved" && !savedSchemes.includes(scheme.id)) {
        return false;
      }
      if (
        selectedCategory !== "all" &&
        scheme.category !== selectedCategory
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          scheme.title.gu,
          scheme.title.hi,
          scheme.title.en,
          scheme.shortDesc.gu,
          scheme.shortDesc.hi,
          scheme.shortDesc.en,
          scheme.applyPortalName,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [evaluatedSchemes, viewTab, selectedCategory, searchQuery, savedSchemes]);

  const totalDocsCount = Object.keys(DOCUMENTS_CATALOG).length;
  const checkedDocsCount = Object.values(checkedDocs).filter(Boolean).length;

  const scrollToResults = () => {
    setViewTab("eligible");
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header
        lang={lang}
        onChangeLang={handleChangeLang}
        onOpenMasterDocs={() => setIsMasterDocsOpen(true)}
        checkedDocsCount={checkedDocsCount}
        totalDocsCount={totalDocsCount}
        savedCount={savedSchemes.length}
        onSelectSavedTab={() => {
          setViewTab("saved");
          resultsRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-6 sm:py-10">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-950 via-slate-900 to-[#132238] p-6 text-slate-50 shadow-xl sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              {t.heroBadge}
            </div>

            <h1 className="mt-4 max-w-3xl text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              {t.heroTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.heroSubtitle}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-200 sm:text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/10 px-3 py-1.5 backdrop-blur-xs">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {t.statSchemes}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/10 px-3 py-1.5 backdrop-blur-xs">
                <CheckCircle2 className="h-4 w-4 text-amber-400" />
                {t.statLanguages}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/10 px-3 py-1.5 backdrop-blur-xs">
                <CheckCircle2 className="h-4 w-4 text-sky-400" />
                {t.statFree}
              </span>
            </div>
          </div>
        </section>

        {/* Urgent Deadline Alerts */}
        <UrgentAlertsBanner
          lang={lang}
          urgentSchemes={urgentSchemes}
          onFilterClosingSoon={() => {
            setViewTab("closing");
            setSelectedCategory("all");
            resultsRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
        />

        {/* Eligibility Calculator */}
        <EligibilityCalculator
          lang={lang}
          profile={profile}
          onChangeProfile={setProfile}
          onSubmit={scrollToResults}
          onReset={() => {
            setProfile(DEFAULT_PROFILE);
            setSelectedCategory("all");
            setSearchQuery("");
          }}
        />

        {/* Results Section */}
        <section ref={resultsRef} className="space-y-5 scroll-mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
                {viewTab === "eligible" ? t.resultsTitle : t.allSchemesTitle}
              </h2>
              <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                <strong className="text-base font-extrabold">
                  {eligibleCount}
                </strong>{" "}
                {t.eligibleCount}
              </p>
            </div>

            {/* Search bar */}
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="pl-9"
              />
            </div>
          </div>

          {/* shadcn View Mode Tabs */}
          <Tabs
            value={viewTab}
            onValueChange={(val) => setViewTab(val as ViewTab)}
          >
            <TabsList className="h-auto flex-wrap justify-start gap-1 bg-muted/70 p-1">
              <TabsTrigger value="eligible" className="cursor-pointer text-xs sm:text-sm">
                {t.resultsTitle} ({eligibleCount})
              </TabsTrigger>
              <TabsTrigger value="all" className="cursor-pointer text-xs sm:text-sm">
                {t.allTab} ({SCHEMES.length})
              </TabsTrigger>
              <TabsTrigger value="closing" className="cursor-pointer text-xs sm:text-sm">
                {t.closingSoonTab} ({urgentSchemes.length})
              </TabsTrigger>
              <TabsTrigger value="saved" className="cursor-pointer text-xs sm:text-sm">
                {t.savedTab} ({savedSchemes.length})
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((cat) => (
              <Button
                key={cat}
                type="button"
                size="xs"
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
                className="rounded-full px-3.5 py-1.5 cursor-pointer"
              >
                {t.categories[cat]}
              </Button>
            ))}
          </div>

          {/* Scheme Cards Grid */}
          {filteredSchemes.length > 0 ? (
            <div className="grid gap-5 lg:grid-cols-2">
              {filteredSchemes.map(({ scheme, eligibility }) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  lang={lang}
                  eligibility={eligibility}
                  checkedDocs={checkedDocs}
                  onToggleDoc={handleToggleDoc}
                  isSaved={savedSchemes.includes(scheme.id)}
                  onToggleSave={handleToggleSave}
                />
              ))}
            </div>
          ) : (
            <Card className="border-dashed py-10 text-center">
              <CardContent className="flex flex-col items-center">
                <FileX2 className="h-10 w-10 text-muted-foreground" />
                <h3 className="mt-3 text-base font-bold text-foreground">
                  {t.noResultsTitle}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.noResultsDesc}
                </p>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    setViewTab("all");
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 cursor-pointer"
                >
                  {t.allTab}
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        {/* FAQ / SEO Section */}
        <Card className="py-0">
          <CardContent className="p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-foreground sm:text-xl">
              <HelpCircle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              {t.faqTitle}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {t.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-border bg-muted/40 p-4"
                >
                  <h3 className="text-sm font-bold text-foreground">{faq.q}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-6">
        <div className="mx-auto max-w-6xl space-y-2 px-4 text-center">
          <p className="text-xs font-semibold text-foreground/80">
            {t.madeForIndia}
          </p>
          <p className="mx-auto max-w-3xl text-[11px] leading-relaxed text-muted-foreground">
            {t.disclaimer}
          </p>
        </div>
      </footer>

      <MasterDocsModal
        isOpen={isMasterDocsOpen}
        onClose={() => setIsMasterDocsOpen(false)}
        lang={lang}
        checkedDocs={checkedDocs}
        onToggleDoc={handleToggleDoc}
      />
    </div>
  );
}
