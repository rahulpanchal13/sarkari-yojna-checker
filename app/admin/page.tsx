"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import {
  ArrowLeft,
  Database,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { CertificateGuideItem } from "@/lib/certificates";
import {
  adminDeleteGuide,
  adminDeleteScheme,
  adminFetchAllGuides,
  adminFetchAllSchemes,
  adminUpsertGuide,
  adminUpsertScheme,
  isSchemeCurrentlyActive,
  seedDefaultDataToSupabase,
} from "@/lib/data-service";
import { DOCUMENTS_CATALOG } from "@/lib/schemes";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  DeadlineType,
  Occupation,
  Scheme,
  SchemeCategory,
  SocialCategory,
  StateCode,
} from "@/lib/types";
import BrandLogo from "@/components/BrandLogo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminPage() {
  const configured = isSupabaseConfigured();
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<"schemes" | "guides">("schemes");
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [guides, setGuides] = useState<CertificateGuideItem[]>([]);

  // New Scheme form state
  const [showSchemeForm, setShowSchemeForm] = useState(false);
  const [sId, setSId] = useState("");
  const [sTitleGu, setSTitleGu] = useState("");
  const [sTitleEn, setSTitleEn] = useState("");
  const [sDescGu, setSDescGu] = useState("");
  const [sDescEn, setSDescEn] = useState("");
  const [sBenefitGu, setSBenefitGu] = useState("");
  const [sBenefitEn, setSBenefitEn] = useState("");
  const [sCategory, setSCategory] = useState<SchemeCategory>("farmer");
  const [sLevel, setSLevel] = useState<"central" | "state">("state");
  const [sState, setSState] = useState<StateCode>("GJ");
  const [sMinAge, setSMinAge] = useState("18");
  const [sMaxIncome, setSMaxIncome] = useState("250000");
  const [sDeadlineType, setSDeadlineType] = useState<DeadlineType>("ongoing");
  const [sDeadlineLabel, setSDeadlineLabel] = useState("Open Year-Round");
  const [sStartDateISO, setSStartDateISO] = useState("");
  const [sLastDateISO, setSLastDateISO] = useState("");
  const [sPortalName, setSPortalName] = useState("digitalgujarat.gov.in");
  const [sPortalUrl, setSPortalUrl] = useState(
    "https://www.digitalgujarat.gov.in/"
  );
  const [sDocs, setSDocs] = useState<string[]>([
    "aadhaar",
    "income_cert",
    "bank_passbook",
  ]);

  // New Guide form state
  const [showGuideForm, setShowGuideForm] = useState(false);
  const [gId, setGId] = useState("");
  const [gTitleGu, setGTitleGu] = useState("");
  const [gTitleEn, setGTitleEn] = useState("");
  const [gCategory, setGCategory] =
    useState<CertificateGuideItem["category"]>("certificates");
  const [gOffice, setGOffice] = useState("Digital Gujarat / Mamlatdar Office");
  const [gDocsText, setGDocsText] = useState(
    "Application Form & Photo\nAadhaar Card\nRation Card Copy"
  );

  const loadData = async () => {
    setLoading(true);
    setStatusMsg("");
    try {
      const [sList, gList] = await Promise.all([
        adminFetchAllSchemes(),
        adminFetchAllGuides(),
      ]);
      setSchemes(sList);
      setGuides(gList);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (data.session) {
        loadData();
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession);
        if (nextSession) loadData();
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setAuthError("");
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) setAuthError(error.message);
  };

  const handleLogout = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
  };

  const handleSeed = async () => {
    setLoading(true);
    setStatusMsg("");
    try {
      await seedDefaultDataToSupabase();
      await loadData();
      setStatusMsg("Seeded all 15 schemes and 16 document guides to Supabase.");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Seed failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveScheme = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sTitleEn.trim() && !sTitleGu.trim()) return;
    const slug = (sId || sTitleEn || "scheme")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newScheme: Scheme = {
      id: slug,
      slug,
      title: {
        gu: sTitleGu || sTitleEn,
        hi: sTitleEn || sTitleGu,
        en: sTitleEn || sTitleGu,
      },
      shortDesc: {
        gu: sDescGu || sDescEn || "Government welfare scheme.",
        hi: sDescEn || sDescGu || "सरकारी योजना।",
        en: sDescEn || sDescGu || "Government welfare scheme.",
      },
      benefit: {
        gu: sBenefitGu || sBenefitEn || "As per norms",
        hi: sBenefitEn || sBenefitGu || "नियमानुसार",
        en: sBenefitEn || sBenefitGu || "As per norms",
      },
      category: sCategory,
      level: sLevel,
      states: [sState],
      eligibility: {
        minAge: sMinAge ? Number(sMinAge) : undefined,
        maxIncome: sMaxIncome ? Number(sMaxIncome) : undefined,
        categories: ["all"] as SocialCategory[],
        genders: ["all"],
        occupations: ["all"] as Occupation[],
        note: {
          gu: "સત્તાવાર પોર્ટલ મુજબ શરતો લાગુ.",
          hi: "आधिकारिक पोर्टल के अनुसार शर्तें लागू।",
          en: "Subject to official portal guidelines.",
        },
      },
      documents: sDocs,
      applyPortalName: sPortalName,
      applyUrl: sPortalUrl,
      offlineCenter: {
        gu: "નજીકનું CSC / જન સેવા કેન્દ્ર",
        hi: "नज़दीकी CSC / जन सेवा केंद्र",
        en: "Nearest CSC / Jan Seva Kendra",
      },
      steps: {
        gu: [
          `${sPortalName} પર ઓનલાઈન અરજી કરો.`,
          "જરૂરી ડોક્યુમેન્ટ અપલોડ કરી સબમિટ કરો.",
        ],
        hi: [
          `${sPortalName} पर ऑनलाइन आवेदन करें।`,
          "आवश्यक दस्तावेज़ अपलोड कर सबमिट करें।",
        ],
        en: [
          `Apply online at ${sPortalName}.`,
          "Upload required documents and submit.",
        ],
      },
      deadline: {
        type: sDeadlineType,
        dateLabel: {
          gu: sDeadlineLabel,
          hi: sDeadlineLabel,
          en: sDeadlineLabel,
        },
        ...(sStartDateISO ? { startDateISO: sStartDateISO } : {}),
        ...(sLastDateISO ? { lastDateISO: sLastDateISO } : {}),
      },
    };

    setLoading(true);
    try {
      await adminUpsertScheme(newScheme, schemes.length + 1);
      await loadData();
      setShowSchemeForm(false);
      setSId("");
      setSTitleGu("");
      setSTitleEn("");
      setStatusMsg(`Saved scheme "${newScheme.title.en}"`);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Failed to save scheme");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gTitleEn.trim() && !gTitleGu.trim()) return;
    const id = (gId || gTitleEn || "guide")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const lines = gDocsText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const newGuide: CertificateGuideItem = {
      id,
      category: gCategory,
      title: {
        gu: gTitleGu || gTitleEn,
        hi: gTitleEn || gTitleGu,
        en: gTitleEn || gTitleGu,
      },
      office: {
        gu: gOffice,
        hi: gOffice,
        en: gOffice,
      },
      documents: {
        gu: lines,
        hi: lines,
        en: lines,
      },
    };

    setLoading(true);
    try {
      await adminUpsertGuide(newGuide, guides.length + 1);
      await loadData();
      setShowGuideForm(false);
      setGId("");
      setGTitleGu("");
      setGTitleEn("");
      setStatusMsg(`Saved document guide "${newGuide.title.en}"`);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Failed to save guide");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <BrandLogo className="h-9 w-9 shrink-0 rounded-lg" />
            <div>
              <div className="text-base font-bold">
                Sarkari Yojna — Admin CMS
              </div>
              <div className="text-xs text-muted-foreground">
                Manage live schemes, deadlines & document guides in Supabase
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Site
            </Link>
            {session && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="gap-1.5 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        {!configured ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                Connect Your Supabase Project
              </CardTitle>
              <CardDescription>
                The app currently uses local seed data as fallback. Follow these
                3 steps to enable live Supabase updates:
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <ol className="list-decimal space-y-2 pl-5">
                <li>
                  Create a free project at{" "}
                  <a
                    href="https://supabase.com"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-primary underline"
                  >
                    supabase.com
                  </a>{" "}
                  and run the SQL in{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                    supabase/schema.sql
                  </code>{" "}
                  inside the Supabase SQL Editor.
                </li>
                <li>
                  Create a user in{" "}
                  <strong>Authentication → Users → Add User</strong> for admin
                  login.
                </li>
                <li>
                  Copy{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                    .env.example
                  </code>{" "}
                  to{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                    .env.local
                  </code>{" "}
                  and add your{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                    NEXT_PUBLIC_SUPABASE_URL
                  </code>{" "}
                  and{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                    NEXT_PUBLIC_SUPABASE_ANON_KEY
                  </code>
                  , then restart{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                    npm run dev
                  </code>
                  .
                </li>
              </ol>
            </CardContent>
          </Card>
        ) : !session ? (
          <Card className="mx-auto max-w-md">
            <CardHeader>
              <CardTitle>Admin Sign In</CardTitle>
              <CardDescription>
                Sign in with your Supabase Auth admin email and password.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Email
                  </label>
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Password
                  </label>
                  <Input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                {authError && (
                  <p className="text-xs font-semibold text-destructive">
                    {authError}
                  </p>
                )}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full cursor-pointer"
                >
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Tabs
                value={activeTab}
                onValueChange={(v) => setActiveTab(v as "schemes" | "guides")}
              >
                <TabsList>
                  <TabsTrigger value="schemes" className="cursor-pointer">
                    Schemes ({schemes.length})
                  </TabsTrigger>
                  <TabsTrigger value="guides" className="cursor-pointer">
                    Document Guides ({guides.length})
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={loadData}
                  disabled={loading}
                  className="gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleSeed}
                  disabled={loading}
                  className="gap-1.5 cursor-pointer"
                >
                  <UploadCloud className="h-3.5 w-3.5" />
                  Seed Default Data
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    activeTab === "schemes"
                      ? setShowSchemeForm((p) => !p)
                      : setShowGuideForm((p) => !p)
                  }
                  className="gap-1.5 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  {activeTab === "schemes" ? "Add Scheme" : "Add Guide"}
                </Button>
              </div>
            </div>

            {statusMsg && (
              <div className="rounded-xl border border-border bg-muted/50 px-4 py-2.5 text-xs font-semibold">
                {statusMsg}
              </div>
            )}

            {/* Add Scheme Form */}
            {activeTab === "schemes" && showSchemeForm && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Add New Scheme</CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={handleSaveScheme}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <Input
                      placeholder="Slug ID (e.g. pm-surya-ghar)"
                      value={sId}
                      onChange={(e) => setSId(e.target.value)}
                    />
                    <Input
                      placeholder="Title (English)"
                      required
                      value={sTitleEn}
                      onChange={(e) => setSTitleEn(e.target.value)}
                    />
                    <Input
                      placeholder="Title (Gujarati)"
                      value={sTitleGu}
                      onChange={(e) => setSTitleGu(e.target.value)}
                    />
                    <Input
                      placeholder="Benefit (English)"
                      value={sBenefitEn}
                      onChange={(e) => setSBenefitEn(e.target.value)}
                    />
                    <Input
                      placeholder="Benefit (Gujarati)"
                      value={sBenefitGu}
                      onChange={(e) => setSBenefitGu(e.target.value)}
                    />
                    <Input
                      placeholder="Short Description (English)"
                      value={sDescEn}
                      onChange={(e) => setSDescEn(e.target.value)}
                    />
                    <Input
                      placeholder="Short Description (Gujarati)"
                      value={sDescGu}
                      onChange={(e) => setSDescGu(e.target.value)}
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <Select
                        value={sCategory}
                        onValueChange={(v) =>
                          setSCategory(v as SchemeCategory)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="scholarship">Scholarship</SelectItem>
                          <SelectItem value="farmer">Farmer</SelectItem>
                          <SelectItem value="housing">Housing</SelectItem>
                          <SelectItem value="msme">MSME</SelectItem>
                          <SelectItem value="senior">Senior</SelectItem>
                          <SelectItem value="women_health">
                            Women/Health
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <Select
                        value={sLevel}
                        onValueChange={(v) =>
                          setSLevel(v as "central" | "state")
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="central">Central</SelectItem>
                          <SelectItem value="state">State</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select
                        value={sState}
                        onValueChange={(v) => setSState(v as StateCode)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="GJ">GJ</SelectItem>
                          <SelectItem value="ALL">ALL</SelectItem>
                          <SelectItem value="MH">MH</SelectItem>
                          <SelectItem value="RJ">RJ</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Input
                      placeholder="Min Age (e.g. 18)"
                      type="number"
                      value={sMinAge}
                      onChange={(e) => setSMinAge(e.target.value)}
                    />
                    <Input
                      placeholder="Max Income INR (e.g. 250000)"
                      type="number"
                      value={sMaxIncome}
                      onChange={(e) => setSMaxIncome(e.target.value)}
                    />
                    <Select
                      value={sDeadlineType}
                      onValueChange={(v) => setSDeadlineType(v as DeadlineType)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="urgent">Urgent</SelectItem>
                        <SelectItem value="soon">Closing Soon</SelectItem>
                        <SelectItem value="ongoing">Ongoing</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      placeholder="Deadline Label (e.g. 31 March 2027)"
                      value={sDeadlineLabel}
                      onChange={(e) => setSDeadlineLabel(e.target.value)}
                    />
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Auto-Start Date (Optional)
                      </label>
                      <Input
                        type="date"
                        value={sStartDateISO}
                        onChange={(e) => setSStartDateISO(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Auto-Expire Last Date (Optional)
                      </label>
                      <Input
                        type="date"
                        value={sLastDateISO}
                        onChange={(e) => setSLastDateISO(e.target.value)}
                      />
                    </div>
                    <Input
                      placeholder="Portal Name (e.g. pmkisan.gov.in)"
                      value={sPortalName}
                      onChange={(e) => setSPortalName(e.target.value)}
                    />
                    <Input
                      placeholder="Portal URL (https://...)"
                      value={sPortalUrl}
                      onChange={(e) => setSPortalUrl(e.target.value)}
                    />

                    <div className="sm:col-span-2">
                      <div className="mb-2 text-xs font-bold">
                        Required Documents
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {Object.values(DOCUMENTS_CATALOG).map((d) => (
                          <label
                            key={d.id}
                            className="flex items-center gap-1.5 text-xs cursor-pointer"
                          >
                            <Checkbox
                              checked={sDocs.includes(d.id)}
                              onCheckedChange={(checked) =>
                                setSDocs((prev) =>
                                  checked
                                    ? [...prev, d.id]
                                    : prev.filter((x) => x !== d.id)
                                )
                              }
                            />
                            {d.name.en}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-2 flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowSchemeForm(false)}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" disabled={loading}>
                        Save Scheme
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Add Document Guide Form */}
            {activeTab === "guides" && showGuideForm && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Add New Document Guide
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={handleSaveGuide}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <Input
                      placeholder="ID (e.g. birth-certificate)"
                      value={gId}
                      onChange={(e) => setGId(e.target.value)}
                    />
                    <Select
                      value={gCategory}
                      onValueChange={(v) =>
                        setGCategory(v as CertificateGuideItem["category"])
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="certificates">
                          Certificates
                        </SelectItem>
                        <SelectItem value="ration_id">
                          Ration & Aadhaar
                        </SelectItem>
                        <SelectItem value="welfare_cards">
                          Welfare & Cards
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      placeholder="Title (English)"
                      required
                      value={gTitleEn}
                      onChange={(e) => setGTitleEn(e.target.value)}
                    />
                    <Input
                      placeholder="Title (Gujarati)"
                      value={gTitleGu}
                      onChange={(e) => setGTitleGu(e.target.value)}
                    />
                    <Input
                      placeholder="Office / Portal"
                      value={gOffice}
                      onChange={(e) => setGOffice(e.target.value)}
                      className="sm:col-span-2"
                    />
                    <textarea
                      rows={4}
                      value={gDocsText}
                      onChange={(e) => setGDocsText(e.target.value)}
                      placeholder="One required document per line"
                      className="sm:col-span-2 w-full rounded-lg border border-input bg-background p-2.5 text-sm"
                    />
                    <div className="sm:col-span-2 flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowGuideForm(false)}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" disabled={loading}>
                        Save Guide
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* List */}
            {activeTab === "schemes" ? (
              <div className="grid gap-3">
                {schemes.map((s) => (
                  <Card key={s.id} className="py-0">
                    <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-sm">
                            {s.title.en}
                          </span>
                          <Badge variant="secondary">{s.category}</Badge>
                          <Badge variant="outline">{s.deadline.type}</Badge>
                          {!isSchemeCurrentlyActive(s) && (
                            <Badge variant="destructive">
                              Auto-Hidden (Outside Dates)
                            </Badge>
                          )}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {s.applyPortalName} • {s.benefit.en}
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={async () => {
                          await adminDeleteScheme(s.id);
                          await loadData();
                        }}
                        className="text-destructive hover:bg-destructive/10 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {guides.map((g) => (
                  <Card key={g.id} className="py-0">
                    <CardContent className="flex items-start justify-between gap-3 p-4">
                      <div>
                        <div className="font-bold text-sm">{g.title.gu}</div>
                        <div className="text-xs text-muted-foreground">
                          {g.title.en} ({g.documents.en.length} docs)
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={async () => {
                          await adminDeleteGuide(g.id);
                          await loadData();
                        }}
                        className="text-destructive hover:bg-destructive/10 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
