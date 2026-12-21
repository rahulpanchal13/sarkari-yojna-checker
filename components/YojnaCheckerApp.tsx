"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Database,
  FileX2,
  HelpCircle,
  Search,
  Settings,
} from "lucide-react";
import { evaluateSchemeEligibility } from "@/lib/eligibility";
import { UI_TEXT } from "@/lib/i18n";
import {
  CERTIFICATE_GUIDES,
  CertificateGuideItem,
} from "@/lib/certificates";
import {
  DataSource,
  fetchCertificateGuides,
  fetchSchemes,
  isSchemeCurrentlyActive,
} from "@/lib/data-service";
import { DOCUMENTS_CATALOG, SCHEMES } from "@/lib/schemes";
import { Lang, Scheme, SchemeCategory, UserProfile } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EligibilityCalculator from "./EligibilityCalculator";
import CertificateDocsGuide from "./CertificateDocsGuide";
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

type ViewTab = "eligible" | "all" | "closing" | "saved" | "documents";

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
  const [schemes, setSchemes] = useState<Scheme[]>(() =>
    SCHEMES.filter((s) => isSchemeCurrentlyActive(s))
  );
  const [guides, setGuides] =
    useState<CertificateGuideItem[]>(CERTIFICATE_GUIDES);
  const [dataSource, setDataSource] = useState<DataSource>("local");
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

  // Fetch dynamic schemes & certificate guides from Supabase (falls back to local seed)
  useEffect(() => {
    let active = true;
    Promise.all([fetchSchemes(), fetchCertificateGuides()]).then(
      ([schemesRes, guidesRes]) => {
        if (!active) return;
        setSchemes(schemesRes.schemes);
        setGuides(guidesRes.guides);
        setDataSource(
          schemesRes.source === "supabase" || guidesRes.source === "supabase"
            ? "supabase"
            : "local"
        );
      }
    );
    return () => {
      active = false;
    };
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
    return schemes
      .map((scheme) => ({
        scheme,
        eligibility: evaluateSchemeEligibility(scheme, profile),
      }))
      .sort((a, b) => {
        if (a.eligibility.eligible !== b.eligibility.eligible) {
          return a.eligibility.eligible ? -1 : 1;
        }
        return b.eligibility.matchScore - a.eligibility.matchScore;
      });
  }, [schemes, profile]);

  const eligibleCount = useMemo(
    () => evaluatedSchemes.filter((item) => item.eligibility.eligible).length,
    [evaluatedSchemes]
  );

  const urgentSchemes = useMemo(
    () =>
      schemes.filter(
        (s) => s.deadline.type === "urgent" || s.deadline.type === "soon"
      ),
    [schemes]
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
        {/* Hero Card matching sections below */}
        <Card className="py-0 shadow-sm">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                  <span className="inline-block h-2 w-2 rounded-full bg-amber-600 dark:bg-amber-400" />
                  {t.heroBadge}
                </div>

                <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
                  {t.heroTitle}
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {t.heroSubtitle}
                </p>
              </div>

              <div className="grid shrink-0 grid-cols-1 gap-2.5 sm:grid-cols-3 lg:w-80 lg:grid-cols-1">
                <div className="rounded-xl border border-border bg-muted/40 px-4 py-3">
                  <div className="text-sm font-bold text-foreground">
                    {t.statSchemes}
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 px-4 py-3">
                  <div className="text-sm font-bold text-foreground">
                    {t.statLanguages}
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 px-4 py-3">
                  <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                    {t.statFree}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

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

        {/* Results & Document Guide Section */}
        <section ref={resultsRef} className="space-y-5 scroll-mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {viewTab === "eligible"
                  ? t.resultsTitle
                  : viewTab === "documents"
                    ? t.docGuideTab
                    : t.allSchemesTitle}
              </h2>
              {viewTab !== "documents" && (
                <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  <strong className="font-bold">{eligibleCount}</strong>{" "}
                  {t.eligibleCount}
                </p>
              )}
            </div>

            {/* Search bar (for scheme tabs) */}
            {viewTab !== "documents" && (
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
            )}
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
                {t.allTab} ({schemes.length})
              </TabsTrigger>
              <TabsTrigger value="closing" className="cursor-pointer text-xs sm:text-sm">
                {t.closingSoonTab} ({urgentSchemes.length})
              </TabsTrigger>
              <TabsTrigger value="saved" className="cursor-pointer text-xs sm:text-sm">
                {t.savedTab} ({savedSchemes.length})
              </TabsTrigger>
              <TabsTrigger value="documents" className="cursor-pointer text-xs sm:text-sm">
                {t.docGuideTab} ({guides.length})
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {viewTab === "documents" ? (
            <CertificateDocsGuide lang={lang} guides={guides} />
          ) : (
            <>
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
                <div className="grid items-start gap-5 lg:grid-cols-2">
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
            </>
          )}
        </section>

        {/* FAQ / SEO Section */}
        <Card className="py-0">
          <CardContent className="p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground sm:text-xl">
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
          <p className="mx-auto max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {t.disclaimer}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-primary" />
              {dataSource === "supabase" ? "Live Supabase DB" : "Local Seed Mode"}
            </span>
            <span>•</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
            >
              <Settings className="h-3.5 w-3.5" />
              Admin Panel
            </Link>
          </div>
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
