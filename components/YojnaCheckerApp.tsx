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

  // Hydrate persisted state from localStorage after mount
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
    <div className="flex min-h-screen flex-col">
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
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-lg sm:p-10">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t.heroBadge}
          </div>

          <h1 className="mt-4 max-w-3xl text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {t.heroTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {t.heroSubtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-200 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              {t.statSchemes}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5">
              <CheckCircle2 className="h-4 w-4 text-orange-400" />
              {t.statLanguages}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5">
              <CheckCircle2 className="h-4 w-4 text-sky-400" />
              {t.statFree}
            </span>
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
              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                {viewTab === "eligible" ? t.resultsTitle : t.allSchemesTitle}
              </h2>
              <p className="mt-1 text-sm font-medium text-emerald-700">
                <strong className="text-base font-extrabold">
                  {eligibleCount}
                </strong>{" "}
                {t.eligibleCount}
              </p>
            </div>

            {/* Search bar */}
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              />
            </div>
          </div>

          {/* View Mode Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
            {(
              [
                { id: "eligible", label: `${t.resultsTitle} (${eligibleCount})` },
                { id: "all", label: `${t.allTab} (${SCHEMES.length})` },
                {
                  id: "closing",
                  label: `${t.closingSoonTab} (${urgentSchemes.length})`,
                },
                { id: "saved", label: `${t.savedTab} (${savedSchemes.length})` },
              ] as { id: ViewTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewTab(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
                  viewTab === tab.id
                    ? "bg-slate-900 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-orange-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:text-slate-900"
                }`}
              >
                {t.categories[cat]}
              </button>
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
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <FileX2 className="mx-auto h-10 w-10 text-slate-400" />
              <h3 className="mt-3 text-base font-bold text-slate-900">
                {t.noResultsTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{t.noResultsDesc}</p>
              <button
                type="button"
                onClick={() => {
                  setViewTab("all");
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                {t.allTab}
              </button>
            </div>
          )}
        </section>

        {/* FAQ / SEO Section */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 sm:text-xl">
            <HelpCircle className="h-5 w-5 text-orange-600" />
            {t.faqTitle}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {t.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-100 bg-slate-50 p-4"
              >
                <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto max-w-6xl space-y-2 px-4 text-center">
          <p className="text-xs font-semibold text-slate-700">
            {t.madeForIndia}
          </p>
          <p className="mx-auto max-w-3xl text-[11px] leading-relaxed text-slate-500">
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
