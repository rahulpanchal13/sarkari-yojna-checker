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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
    <Card id="calculator" className="shadow-sm">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-lg sm:text-xl">
              {t.calculatorTitle}
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              {t.calculatorSubtitle}
            </CardDescription>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onReset}
          className="gap-1.5 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t.resetBtn}
        </Button>
      </CardHeader>

      <CardContent className="pt-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Age */}
          <div className="space-y-2 rounded-xl border border-border bg-muted/40 p-4">
            <div className="flex items-center justify-between">
              <label
                htmlFor="age-input"
                className="flex items-center gap-1.5 text-sm font-bold text-foreground"
              >
                <User className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                {t.ageLabel}
              </label>
              <Badge className="text-xs font-bold">
                {profile.age} {t.ageUnit}
              </Badge>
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
                <Button
                  key={presetAge}
                  type="button"
                  size="xs"
                  variant={profile.age === presetAge ? "default" : "outline"}
                  onClick={() => update("age", presetAge)}
                  className={
                    profile.age === presetAge
                      ? "bg-orange-600 text-white hover:bg-orange-700 cursor-pointer"
                      : "cursor-pointer"
                  }
                >
                  {presetAge} {t.ageUnit}
                </Button>
              ))}
            </div>
          </div>

          {/* Income */}
          <div className="space-y-2 rounded-xl border border-border bg-muted/40 p-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                <IndianRupee className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                {t.incomeLabel}
              </span>
              <Badge className="bg-emerald-600 text-white hover:bg-emerald-600 text-xs font-bold">
                ₹{(profile.income / 100000).toFixed(2)} L
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{t.incomeHelper}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {t.incomePresets.map((preset) => (
                <Button
                  key={preset.value}
                  type="button"
                  size="xs"
                  variant={profile.income === preset.value ? "default" : "outline"}
                  onClick={() => update("income", preset.value)}
                  className={
                    profile.income === preset.value
                      ? "bg-orange-600 text-white hover:bg-orange-700 cursor-pointer"
                      : "cursor-pointer"
                  }
                >
                  {preset.label}
                </Button>
              ))}
            </div>
          </div>

          {/* State & Gender */}
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-foreground">
                <MapPin className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                {t.stateLabel}
              </label>
              <Select
                value={profile.state}
                onValueChange={(val) => update("state", val as StateCode)}
              >
                <SelectTrigger className="w-full cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATES.map((st) => (
                    <SelectItem
                      key={st}
                      value={st}
                      className="cursor-pointer"
                    >
                      {t.states[st]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <span className="mb-1.5 block text-sm font-bold text-foreground">
                {t.genderLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {GENDERS.map((g) => (
                  <Button
                    key={g}
                    type="button"
                    size="sm"
                    variant={profile.gender === g ? "default" : "outline"}
                    onClick={() => update("gender", g)}
                    className="cursor-pointer"
                  >
                    {t.genders[g]}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Category & Flags */}
          <div className="space-y-4">
            <div>
              <span className="mb-1.5 block text-sm font-bold text-foreground">
                {t.categoryLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {SOCIAL_CATEGORIES.map((cat) => (
                  <Button
                    key={cat}
                    type="button"
                    size="sm"
                    variant={profile.category === cat ? "default" : "outline"}
                    onClick={() => update("category", cat)}
                    className="cursor-pointer"
                  >
                    {t.socialCategories[cat]}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <label className="flex items-center gap-2.5 text-xs font-semibold text-foreground cursor-pointer sm:text-sm">
                <Checkbox
                  checked={profile.isBpl}
                  onCheckedChange={(checked) => update("isBpl", !!checked)}
                />
                {t.bplLabel}
              </label>
              <label className="flex items-center gap-2.5 text-xs font-semibold text-foreground cursor-pointer sm:text-sm">
                <Checkbox
                  checked={profile.isDivyang}
                  onCheckedChange={(checked) => update("isDivyang", !!checked)}
                />
                {t.divyangLabel}
              </label>
            </div>
          </div>
        </div>

        {/* Occupation */}
        <div className="mt-6">
          <span className="mb-2 flex items-center gap-1.5 text-sm font-bold text-foreground">
            <Briefcase className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            {t.occupationLabel}
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {OCCUPATIONS.map((occ) => (
              <Button
                key={occ}
                type="button"
                variant="outline"
                onClick={() => update("occupation", occ)}
                className={`h-auto justify-start whitespace-normal px-3 py-2 text-left text-xs font-semibold cursor-pointer sm:text-sm ${
                  profile.occupation === occ
                    ? "border-orange-600 bg-orange-500/10 text-orange-700 ring-1 ring-orange-600 dark:text-orange-300"
                    : ""
                }`}
              >
                {t.occupations[occ]}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button
            type="button"
            size="lg"
            onClick={onSubmit}
            className="w-full gap-2 bg-gradient-to-r from-orange-600 to-amber-600 font-bold text-white hover:from-orange-700 hover:to-amber-700 cursor-pointer sm:w-auto"
          >
            <Search className="h-4 w-4" />
            {t.checkBtn}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
