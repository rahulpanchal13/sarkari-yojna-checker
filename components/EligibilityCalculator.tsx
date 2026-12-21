"use client";

import React from "react";
import {
  Calculator,
  RotateCcw,
  Search,
  User,
  IndianRupee,
  MapPin,
  Briefcase,
} from "lucide-react";
import {
  Gender,
  Lang,
  Occupation,
  SocialCategory,
  StateCode,
  UserProfile,
} from "@/lib/types";
import { UI_TEXT } from "@/lib/i18n";

interface EligibilityCalculatorProps {
  lang: Lang;
  profile: UserProfile;
  onChangeProfile: (next: UserProfile) => void;
  onSubmit: () => void;
  onReset: () => void;
}

const SOCIAL_CATEGORIES: SocialCategory[] = [
  "all",
  "general",
  "obc",
  "sc",
  "st",
  "ews",
];

const GENDERS: Gender[] = ["all", "male", "female", "other"];

const STATES: StateCode[] = ["GJ", "ALL", "MH", "RJ", "UP", "MP"];

const OCCUPATIONS: Occupation[] = [
  "all",
  "student",
  "farmer",
  "business",
  "senior",
  "unemployed",
  "worker",
  "homemaker",
];

export default function EligibilityCalculator({
  lang,
  profile,
  onChangeProfile,
  onSubmit,
  onReset,
}: EligibilityCalculatorProps) {
  const t = UI_TEXT[lang];

  const update = <K extends keyof UserProfile>(
    key: K,
    value: UserProfile[K]
  ) => {
    onChangeProfile({ ...profile, [key]: value });
  };

  return (
    <section
      id="calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
              {t.calculatorTitle}
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              {t.calculatorSubtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t.resetBtn}
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Age */}
        <div className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor="age-input"
              className="flex items-center gap-1.5 text-sm font-bold text-slate-800"
            >
              <User className="h-4 w-4 text-orange-600" />
              {t.ageLabel}
            </label>
            <span className="rounded-lg bg-slate-900 px-2.5 py-0.5 text-sm font-bold text-white">
              {profile.age} {t.ageUnit}
            </span>
          </div>
          <input
            id="age-input"
            type="range"
            min={0}
            max={90}
            value={profile.age}
            onChange={(e) => update("age", Number(e.target.value))}
            className="w-full accent-orange-600 cursor-pointer"
          />
          <div className="flex flex-wrap gap-1.5 pt-1">
            {[16, 21, 30, 45, 62, 72].map((presetAge) => (
              <button
                key={presetAge}
                type="button"
                onClick={() => update("age", presetAge)}
                className={`rounded-md px-2 py-0.5 text-xs font-semibold transition cursor-pointer ${
                  profile.age === presetAge
                    ? "bg-orange-600 text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-orange-300"
                }`}
              >
                {presetAge} {t.ageUnit}
              </button>
            ))}
          </div>
        </div>

        {/* Income */}
        <div className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
              <IndianRupee className="h-4 w-4 text-orange-600" />
              {t.incomeLabel}
            </label>
            <span className="rounded-lg bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white">
              ₹{(profile.income / 100000).toFixed(2)} L
            </span>
          </div>
          <p className="text-xs text-slate-500">{t.incomeHelper}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {t.incomePresets.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => update("income", preset.value)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  profile.income === preset.value
                    ? "bg-orange-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-orange-300"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* State & Gender */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="state-select"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-slate-800"
            >
              <MapPin className="h-4 w-4 text-orange-600" />
              {t.stateLabel}
            </label>
            <select
              id="state-select"
              value={profile.state}
              onChange={(e) => update("state", e.target.value as StateCode)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            >
              {STATES.map((st) => (
                <option key={st} value={st}>
                  {t.states[st]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-bold text-slate-800">
              {t.genderLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {GENDERS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => update("gender", g)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    profile.gender === g
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {t.genders[g]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category */}
        <div className="space-y-4">
          <div>
            <span className="mb-1.5 block text-sm font-bold text-slate-800">
              {t.categoryLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => update("category", cat)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    profile.category === cat
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {t.socialCategories[cat]}
                </button>
              ))}
            </div>
          </div>

          {/* Special flags */}
          <div className="flex flex-col gap-2 pt-1">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer sm:text-sm">
              <input
                type="checkbox"
                checked={profile.isBpl}
                onChange={(e) => update("isBpl", e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-orange-600"
              />
              {t.bplLabel}
            </label>
            <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer sm:text-sm">
              <input
                type="checkbox"
                checked={profile.isDivyang}
                onChange={(e) => update("isDivyang", e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-orange-600"
              />
              {t.divyangLabel}
            </label>
          </div>
        </div>
      </div>

      {/* Occupation */}
      <div className="mt-6">
        <span className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-800">
          <Briefcase className="h-4 w-4 text-orange-600" />
          {t.occupationLabel}
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {OCCUPATIONS.map((occ) => (
            <button
              key={occ}
              type="button"
              onClick={() => update("occupation", occ)}
              className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer sm:text-sm ${
                profile.occupation === occ
                  ? "border-orange-600 bg-orange-50 text-orange-900 ring-1 ring-orange-600"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {t.occupations[occ]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onSubmit}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:from-orange-700 hover:to-amber-700 cursor-pointer sm:w-auto sm:text-base"
        >
          <Search className="h-4 w-4" />
          {t.checkBtn}
        </button>
      </div>
    </section>
  );
}
