import { CERTIFICATE_GUIDES, CertificateGuideItem } from "./certificates";
import { SCHEMES } from "./schemes";
import { getSupabaseClient } from "./supabase";
import { Scheme } from "./types";

export type DataSource = "supabase" | "local";

export function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function isSchemeCurrentlyActive(
  scheme: Scheme,
  todayISO: string = getTodayISO()
): boolean {
  const { startDateISO, lastDateISO } = scheme.deadline;
  if (startDateISO && todayISO < startDateISO) return false;
  if (lastDateISO && todayISO > lastDateISO) return false;
  return true;
}

interface SchemeRow {
  id: string;
  slug: string;
  title: Scheme["title"];
  short_desc: Scheme["shortDesc"];
  benefit: Scheme["benefit"];
  category: Scheme["category"];
  level: Scheme["level"];
  states: Scheme["states"];
  eligibility: Scheme["eligibility"];
  documents: Scheme["documents"];
  apply_portal_name: string;
  apply_url: string;
  offline_center: Scheme["offlineCenter"];
  steps: Scheme["steps"];
  deadline: Scheme["deadline"];
  is_active: boolean;
  sort_order: number;
}

interface CertificateGuideRow {
  id: string;
  category: CertificateGuideItem["category"];
  title: CertificateGuideItem["title"];
  office: CertificateGuideItem["office"];
  documents: CertificateGuideItem["documents"];
  is_active: boolean;
  sort_order: number;
}

function mapRowToScheme(row: SchemeRow): Scheme {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    shortDesc: row.short_desc,
    benefit: row.benefit,
    category: row.category,
    level: row.level,
    states: row.states,
    eligibility: row.eligibility,
    documents: row.documents,
    applyPortalName: row.apply_portal_name,
    applyUrl: row.apply_url,
    offlineCenter: row.offline_center,
    steps: row.steps,
    deadline: row.deadline,
  };
}

function mapSchemeToRow(scheme: Scheme, sortOrder = 0, isActive = true): SchemeRow {
  return {
    id: scheme.id,
    slug: scheme.slug,
    title: scheme.title,
    short_desc: scheme.shortDesc,
    benefit: scheme.benefit,
    category: scheme.category,
    level: scheme.level,
    states: scheme.states,
    eligibility: scheme.eligibility,
    documents: scheme.documents,
    apply_portal_name: scheme.applyPortalName,
    apply_url: scheme.applyUrl,
    offline_center: scheme.offlineCenter,
    steps: scheme.steps,
    deadline: scheme.deadline,
    is_active: isActive,
    sort_order: sortOrder,
  };
}

function mapRowToGuide(row: CertificateGuideRow): CertificateGuideItem {
  return {
    id: row.id,
    category: row.category,
    title: row.title,
    office: row.office,
    documents: row.documents,
  };
}

function mapGuideToRow(
  guide: CertificateGuideItem,
  sortOrder = 0,
  isActive = true
): CertificateGuideRow {
  return {
    id: guide.id,
    category: guide.category,
    title: guide.title,
    office: guide.office,
    documents: guide.documents,
    is_active: isActive,
    sort_order: sortOrder,
  };
}

export async function fetchSchemes(): Promise<{
  schemes: Scheme[];
  source: DataSource;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      schemes: SCHEMES.filter((s) => isSchemeCurrentlyActive(s)),
      source: "local",
    };
  }

  try {
    const { data, error } = await supabase
      .from("schemes")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return {
        schemes: SCHEMES.filter((s) => isSchemeCurrentlyActive(s)),
        source: "local",
      };
    }

    return {
      schemes: (data as SchemeRow[])
        .map(mapRowToScheme)
        .filter((s) => isSchemeCurrentlyActive(s)),
      source: "supabase",
    };
  } catch {
    return {
      schemes: SCHEMES.filter((s) => isSchemeCurrentlyActive(s)),
      source: "local",
    };
  }
}

export async function fetchCertificateGuides(): Promise<{
  guides: CertificateGuideItem[];
  source: DataSource;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { guides: CERTIFICATE_GUIDES, source: "local" };
  }

  try {
    const { data, error } = await supabase
      .from("certificate_guides")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return { guides: CERTIFICATE_GUIDES, source: "local" };
    }

    return {
      guides: (data as CertificateGuideRow[]).map(mapRowToGuide),
      source: "supabase",
    };
  } catch {
    return { guides: CERTIFICATE_GUIDES, source: "local" };
  }
}

// Admin helpers (requires authenticated Supabase session)
export async function adminFetchAllSchemes(): Promise<Scheme[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("schemes")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error || !data) throw new Error(error?.message || "Failed to load schemes");
  return (data as SchemeRow[]).map(mapRowToScheme);
}

export async function adminFetchAllGuides(): Promise<CertificateGuideItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("certificate_guides")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error || !data) throw new Error(error?.message || "Failed to load guides");
  return (data as CertificateGuideRow[]).map(mapRowToGuide);
}

export async function adminUpsertScheme(scheme: Scheme, sortOrder = 0) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured");
  const { error } = await supabase
    .from("schemes")
    .upsert(mapSchemeToRow(scheme, sortOrder, true), { onConflict: "id" });
  if (error) throw new Error(error.message);
}

export async function adminDeleteScheme(id: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured");
  const { error } = await supabase.from("schemes").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function adminUpsertGuide(guide: CertificateGuideItem, sortOrder = 0) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured");
  const { error } = await supabase
    .from("certificate_guides")
    .upsert(mapGuideToRow(guide, sortOrder, true), { onConflict: "id" });
  if (error) throw new Error(error.message);
}

export async function adminDeleteGuide(id: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured");
  const { error } = await supabase
    .from("certificate_guides")
    .delete()
    .eq("id", id);
  if (error) throw new Error(error.message);
}

export async function seedDefaultDataToSupabase() {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured");

  const schemeRows = SCHEMES.map((s, i) => mapSchemeToRow(s, i + 1, true));
  const guideRows = CERTIFICATE_GUIDES.map((g, i) =>
    mapGuideToRow(g, i + 1, true)
  );

  const { error: sErr } = await supabase
    .from("schemes")
    .upsert(schemeRows, { onConflict: "id" });
  if (sErr) throw new Error(sErr.message);

  const { error: gErr } = await supabase
    .from("certificate_guides")
    .upsert(guideRows, { onConflict: "id" });
  if (gErr) throw new Error(gErr.message);
}
