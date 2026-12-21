import { EligibilityReasonKey, EligibilityResult, Scheme, UserProfile } from "./types";

export function evaluateSchemeEligibility(
  scheme: Scheme,
  profile: UserProfile
): EligibilityResult {
  const failedChecks: EligibilityReasonKey[] = [];
  const el = scheme.eligibility;

  // 1. State check
  const stateMatches =
    scheme.states.includes("ALL") ||
    profile.state === "ALL" ||
    scheme.states.includes(profile.state);
  if (!stateMatches) {
    failedChecks.push("state");
  }

  // 2. Age check
  if (el.minAge !== undefined && profile.age < el.minAge) {
    failedChecks.push("age");
  } else if (el.maxAge !== undefined && profile.age > el.maxAge) {
    failedChecks.push("age");
  }

  // 3. Income check
  if (el.maxIncome !== undefined && profile.income > el.maxIncome) {
    failedChecks.push("income");
  }

  // 4. Social Category check
  if (
    !el.categories.includes("all") &&
    profile.category !== "all" &&
    !el.categories.includes(profile.category)
  ) {
    failedChecks.push("category");
  }

  // 5. Gender check
  if (
    !el.genders.includes("all") &&
    profile.gender !== "all" &&
    !el.genders.includes(profile.gender)
  ) {
    failedChecks.push("gender");
  }

  // 6. Occupation check
  if (
    !el.occupations.includes("all") &&
    profile.occupation !== "all" &&
    !el.occupations.includes(profile.occupation)
  ) {
    failedChecks.push("occupation");
  }

  // 7. BPL check
  if (el.bplOnly && !profile.isBpl) {
    failedChecks.push("bpl");
  }

  // 8. Divyang check
  if (el.divyangOnly && !profile.isDivyang) {
    failedChecks.push("divyang");
  }

  const totalChecks = 6;
  const score = Math.max(
    0,
    Math.round(((totalChecks - failedChecks.length) / totalChecks) * 100)
  );

  return {
    eligible: failedChecks.length === 0,
    matchScore: score,
    failedChecks,
  };
}
