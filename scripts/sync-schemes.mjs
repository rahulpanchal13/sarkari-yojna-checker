import { createClient } from "@supabase/supabase-js";
import crypto from "node:crypto";

const FEEDS = [
  {
    name: "PIB India Official",
    url: "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3",
  },
  {
    name: "India & Gujarat Schemes News",
    url: "https://news.google.com/rss/search?q=(%22Yojana%22+OR+%22Scheme%22+OR+%22Scholarship%22+OR+%22Khedut%22+OR+%22Awas%22+OR+%22MSME%22)+AND+(Gujarat+OR+India+OR+PM)+when:14d&hl=en-IN&gl=IN&ceid=IN:en",
  },
];

const SCHEME_KEYWORDS = [
  "yojana",
  "yojna",
  "scheme",
  "scholarship",
  "sahay",
  "kisan",
  "khedut",
  "awas",
  "msme",
  "mudra",
  "pension",
  "subsidy",
  "vishwakarma",
  "ayushman",
  "ration",
];

function decodeXmlEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? decodeXmlEntities(match[1]) : "";
}

function parseRssItems(xml) {
  const items = [];
  const itemMatches = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches) {
    const title = extractTag(block, "title");
    const link = extractTag(block, "link");
    const description = extractTag(block, "description");
    const pubDate = extractTag(block, "pubDate");
    if (title && link) {
      items.push({ title, link, description, pubDate });
    }
  }
  return items;
}

function classifyScheme(text) {
  const lower = text.toLowerCase();
  let category = "women_health";
  let docs = ["aadhaar", "ration_card", "bank_passbook"];
  let occupations = ["all"];

  if (/scholarship|student|vidyarthi|mysy|nsp|education|college/.test(lower)) {
    category = "scholarship";
    docs = ["aadhaar", "income_cert", "bonafide", "marksheet", "bank_passbook"];
    occupations = ["student"];
  } else if (/kisan|khedut|farmer|agri|tractor|crop|irrigation/.test(lower)) {
    category = "farmer";
    docs = ["aadhaar", "land_712", "bank_passbook", "ration_card"];
    occupations = ["farmer"];
  } else if (/awas|housing|home|house|pmay/.test(lower)) {
    category = "housing";
    docs = ["aadhaar", "income_cert", "bank_passbook", "ration_card", "domicile"];
    occupations = ["all"];
  } else if (/msme|mudra|loan|business|startup|udyam|vishwakarma|pmegp/.test(lower)) {
    category = "msme";
    docs = ["aadhaar", "pan_card", "udyam_reg", "bank_passbook"];
    occupations = ["business", "unemployed"];
  } else if (/senior|pension|vruddh|old age|70\+/.test(lower)) {
    category = "senior";
    docs = ["aadhaar", "age_proof", "bank_passbook"];
    occupations = ["senior"];
  }

  const isGujarat = /gujarat|ikhedut|digital gujarat|gandhinagar|ahmedabad/.test(lower);
  return {
    category,
    level: isGujarat ? "state" : "central",
    states: isGujarat ? ["GJ"] : ["ALL"],
    docs,
    occupations,
  };
}

function buildSchemeRecord(item, index) {
  const hash = crypto
    .createHash("sha1")
    .update(item.title.toLowerCase())
    .digest("hex")
    .slice(0, 8);
  const slugBase = item.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 40);
  const id = `auto-${slugBase}-${hash}`;

  const cleanTitle = item.title.slice(0, 140);
  const cleanDesc =
    (item.description || item.title).slice(0, 220) ||
    "Latest government scheme update.";
  const meta = classifyScheme(`${item.title} ${item.description}`);

  let portalHost = "myscheme.gov.in";
  try {
    portalHost = new URL(item.link).hostname.replace(/^www\./, "");
  } catch {
    // keep default
  }

  // Auto-expire news-synced items after 45 days unless updated in /admin
  const startDateISO = new Date().toISOString().slice(0, 10);
  const expireDate = new Date();
  expireDate.setDate(expireDate.getDate() + 45);
  const lastDateISO = expireDate.toISOString().slice(0, 10);

  return {
    id,
    slug: id,
    title: { gu: cleanTitle, hi: cleanTitle, en: cleanTitle },
    short_desc: { gu: cleanDesc, hi: cleanDesc, en: cleanDesc },
    benefit: {
      gu: "સત્તાવાર જાહેરાત મુજબ લાભ",
      hi: "आधिकारिक घोषणा के अनुसार लाभ",
      en: "As per official announcement",
    },
    category: meta.category,
    level: meta.level,
    states: meta.states,
    eligibility: {
      minAge: 18,
      categories: ["all"],
      genders: ["all"],
      occupations: meta.occupations,
      note: {
        gu: "સત્તાવાર લિંક પર સંપૂર્ણ શરતો અને નિયમો તપાસો.",
        hi: "आधिकारिक लिंक पर पूरी शर्तें और नियम जांचें।",
        en: "Verify full eligibility criteria on the official source link.",
      },
    },
    documents: meta.docs,
    apply_portal_name: portalHost,
    apply_url: item.link,
    offline_center: {
      gu: "નજીકનું CSC / જન સેવા કેન્દ્ર",
      hi: "नज़दीकी CSC / जन सेवा केंद्र",
      en: "Nearest CSC / Jan Seva Kendra",
    },
    steps: {
      gu: ["સત્તાવાર પોર્ટલ / સમાચાર લિંક ખોલી વિગત વાંચો.", "જરૂરી ડોક્યુમેન્ટ તૈયાર રાખી અરજી કરો."],
      hi: ["आधिकारिक लिंक खोलकर विवरण पढ़ें।", "आवश्यक दस्तावेज़ तैयार कर आवेदन करें।"],
      en: ["Open the official link to review scheme guidelines.", "Prepare documents and submit your application."],
    },
    deadline: {
      type: "soon",
      dateLabel: {
        gu: `નવી અપડેટ (અંતિમ: ${lastDateISO})`,
        hi: `नई अपडेट (अंतिम: ${lastDateISO})`,
        en: `New Update (Valid till ${lastDateISO})`,
      },
      startDateISO,
      lastDateISO,
    },
    is_active: true,
    sort_order: 100 + index,
  };
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const discovered = [];

  for (const feed of FEEDS) {
    try {
      const res = await fetch(feed.url, {
        headers: { "User-Agent": "SarkariYojnaChecker-Sync/1.0" },
      });
      if (!res.ok) {
        console.warn(`[WARN] ${feed.name} returned HTTP ${res.status}`);
        continue;
      }
      const xml = await res.text();
      const items = parseRssItems(xml);
      for (const item of items) {
        const text = `${item.title} ${item.description}`.toLowerCase();
        if (SCHEME_KEYWORDS.some((kw) => text.includes(kw))) {
          discovered.push(item);
        }
      }
      console.log(`[INFO] ${feed.name}: scanned ${items.length} items`);
    } catch (err) {
      console.warn(`[WARN] Failed ${feed.name}:`, err.message);
    }
  }

  // Deduplicate by title and cap at 10 newest per run
  const uniqueMap = new Map();
  for (const item of discovered) {
    const key = item.title.toLowerCase().trim();
    if (!uniqueMap.has(key)) uniqueMap.set(key, item);
  }
  const records = Array.from(uniqueMap.values())
    .slice(0, 10)
    .map((item, idx) => buildSchemeRecord(item, idx));

  console.log(`[INFO] Found ${records.length} matching scheme announcements.`);

  if (dryRun) {
    console.log("[DRY-RUN] Sample synced titles:");
    for (const r of records.slice(0, 5)) {
      console.log(` - [${r.category} | ${r.level}] ${r.title.en}`);
    }
    return;
  }

  const supabaseUrl =
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error(
      "[ERROR] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables."
    );
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, supabaseKey);
  const { error } = await supabase
    .from("schemes")
    .upsert(records, { onConflict: "id", ignoreDuplicates: true });

  if (error) {
    console.error("[ERROR] Supabase upsert failed:", error.message);
    process.exit(1);
  }

  console.log(`[SUCCESS] Synced ${records.length} schemes to Supabase.`);
}

main();
