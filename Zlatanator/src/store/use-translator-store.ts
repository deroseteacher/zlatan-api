"use client";

import { create } from "zustand";

type TranslatorState = {
  input: string;
  output: string;
  language: string;
  worldCupMode: boolean;
  isLoading: boolean;
  error: string | null;
  setInput: (input: string) => void;
  setOutput: (output: string) => void;
  setLanguage: (language: string) => void;
  setWorldCupMode: (enabled: boolean) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
};

export const useTranslatorStore = create<TranslatorState>((set) => ({
  input: "",
  output: "",
  language: "en",
  worldCupMode: true,
  isLoading: false,
  error: null,
  setInput: (input) => set({ input }),
  setOutput: (output) => set({ output }),
  setLanguage: (language) => set({ language }),
  setWorldCupMode: (worldCupMode) => set({ worldCupMode }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error })
}));
