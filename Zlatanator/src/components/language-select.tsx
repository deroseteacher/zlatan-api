"use client";

import { languages } from "@/lib/languages";
import { Select } from "@/components/ui/select";

type LanguageSelectProps = {
  value: string;
  onChange: (value: string) => void;
};

export function LanguageSelect({ value, onChange }: LanguageSelectProps) {
  return (
    <Select aria-label="Output language" value={value} onChange={(event) => onChange(event.target.value)}>
      {languages.map((language) => (
        <option key={language.code} value={language.code}>
          {language.label} · {language.nativeLabel}
        </option>
      ))}
    </Select>
  );
}
