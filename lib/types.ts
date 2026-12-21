export type Lang = "gu" | "hi" | "en";

export type LocalizedText = Record<Lang, string>;

export type SchemeCategory =
  | "scholarship"
  | "farmer"
  | "housing"
  | "msme"
  | "senior"
  | "women_health";

export type SocialCategory = "all" | "general" | "obc" | "sc" | "st" | "ews";

export type Gender = "all" | "male" | "female" | "other";

export type Occupation =
  | "all"
  | "student"
  | "farmer"
  | "business"
  | "senior"
  | "unemployed"
  | "worker"
  | "homemaker";

export type StateCode = "ALL" | "GJ" | "MH" | "RJ" | "UP" | "MP";

export type DeadlineType = "urgent" | "soon" | "ongoing";

export interface DocumentItem {
  id: string;
  name: LocalizedText;
  whereToGet: LocalizedText;
}

export interface SchemeEligibility {
  minAge?: number;
  maxAge?: number;
  maxIncome?: number; // Annual family income in INR
  categories: SocialCategory[];
  genders: Gender[];
  occupations: Occupation[];
  bplOnly?: boolean;
  divyangOnly?: boolean;
  note: LocalizedText;
}

export interface Scheme {
  id: string;
  slug: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  benefit: LocalizedText;
  category: SchemeCategory;
  level: "central" | "state";
  states: StateCode[];
  eligibility: SchemeEligibility;
  documents: string[];
  applyPortalName: string;
  applyUrl: string;
  offlineCenter: LocalizedText;
  steps: Record<Lang, string[]>;
  deadline: {
    type: DeadlineType;
    dateLabel: LocalizedText;
    startDateISO?: string;
    lastDateISO?: string;
  };
}

export interface UserProfile {
  age: number;
  income: number;
  category: SocialCategory;
  gender: Gender;
  state: StateCode;
  occupation: Occupation;
  isBpl: boolean;
  isDivyang: boolean;
}

export type EligibilityReasonKey =
  | "state"
  | "age"
  | "income"
  | "category"
  | "gender"
  | "occupation"
  | "bpl"
  | "divyang";

export interface EligibilityResult {
  eligible: boolean;
  matchScore: number;
  failedChecks: EligibilityReasonKey[];
}
