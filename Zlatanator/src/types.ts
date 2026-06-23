export type ShareFormat = "story" | "twitter" | "facebook" | "whatsapp";

export type Template = {
  id: string;
  title: string;
  description: string;
  starter: string;
};

export type LanguageOption = {
  code: string;
  label: string;
  nativeLabel: string;
};

export type TranslateRequest = {
  text: string;
  language: string;
  worldCupMode: boolean;
  variationSeed?: string;
};

export type TranslateResponse = {
  output: string;
  cached: boolean;
  safetyAction: "allowed" | "softened" | "rejected";
  usage?: {
    inputChars: number;
    outputChars: number;
  };
};
