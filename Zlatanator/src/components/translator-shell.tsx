"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Clipboard, Download, RefreshCw, Share2, Shuffle, Sparkles, Trophy } from "lucide-react";

import { captureEvent, initPostHog } from "@/lib/analytics";
import { getRandomChallenge } from "@/lib/challenges";
import { clampText } from "@/lib/utils";
import { useTranslatorStore } from "@/store/use-translator-store";
import type { ShareFormat, TranslateResponse } from "@/types";
import { createShareCard } from "@/components/share-card";
import { LanguageSelect } from "@/components/language-select";
import { TemplateCarousel } from "@/components/template-carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const maxChars = Number(process.env.NEXT_PUBLIC_TRANSLATION_MAX_CHARS ?? 6000);
const loadingMessages = [
  "Zlatan is considering your request...",
  "Greatness is warming up...",
  "The lion is preparing a statement...",
  "Destiny is adjusting its boots..."
];

const shareFormats: { id: ShareFormat; label: string }[] = [
  { id: "story", label: "Story" },
  { id: "twitter", label: "X/Twitter" },
  { id: "facebook", label: "Facebook" },
  { id: "whatsapp", label: "WhatsApp" }
];

export function TranslatorShell() {
  const {
    input,
    output,
    language,
    worldCupMode,
    isLoading,
    error,
    setInput,
    setOutput,
    setLanguage,
    setWorldCupMode,
    setIsLoading,
    setError
  } = useTranslatorStore();
  const [copied, setCopied] = useState(false);
  const [shareFormat, setShareFormat] = useState<ShareFormat>("story");
  const loadingText = useMemo(() => loadingMessages[Math.floor(Math.random() * loadingMessages.length)], [isLoading]);
  const canTranslate = input.trim().length > 0 && !isLoading;

  useEffect(() => {
    initPostHog();
  }, []);

  async function translate(variationSeed?: string) {
    if (!input.trim()) {
      setError("Enter ordinary text first. Greatness needs raw material.");
      return;
    }

    setIsLoading(true);
    setError(null);
    captureEvent("translate_clicked", {
      language,
      worldCupMode,
      inputChars: input.length,
      variation: Boolean(variationSeed)
    });

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: input,
          language,
          worldCupMode,
          variationSeed
        })
      });

      const payload = (await response.json()) as TranslateResponse | { error: string };

      if (!response.ok || "error" in payload) {
        throw new Error("error" in payload ? payload.error : "The lion paused. Try again.");
      }

      setOutput(payload.output);
      captureEvent("translation_completed", {
        language,
        worldCupMode,
        cached: payload.cached,
        outputChars: payload.output.length,
        safetyAction: payload.safetyAction
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  async function copyOutput() {
    if (!output) {
      return;
    }

    await navigator.clipboard.writeText(output);
    setCopied(true);
    captureEvent("output_copied");
    window.setTimeout(() => setCopied(false), 1800);
  }

  async function shareOutput() {
    if (!output) {
      return;
    }

    captureEvent("native_share_clicked");

    if (navigator.share) {
      await navigator.share({
        title: "Zlatanator",
        text: output
      });
      return;
    }

    await copyOutput();
  }

  function downloadImage() {
    if (!output) {
      return;
    }

    const dataUrl = createShareCard({ output, format: shareFormat });
    const link = document.createElement("a");
    link.download = `zlatanator-${shareFormat}.png`;
    link.href = dataUrl;
    link.click();
    captureEvent("share_card_downloaded", { format: shareFormat });
  }

  function useChallenge() {
    const challenge = getRandomChallenge();
    setInput(challenge);
    setOutput("");
    captureEvent("challenge_generated", { challenge });
  }

  return (
    <main className="screen-band min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 pb-8 pt-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-3 py-2">
          <div>
            <Badge>World Cup-ready AI</Badge>
            <h1 className="mt-3 text-4xl font-black leading-none text-balance sm:text-6xl">Zlatanator</h1>
          </div>
          <div className="flex size-12 items-center justify-center rounded-lg border border-gold-400/40 bg-gold-400/15">
            <Trophy className="size-6 text-gold-300" />
          </div>
        </header>

        <section className="grid flex-1 gap-6 py-5 lg:grid-cols-[1fr_0.92fr] lg:items-start">
          <div className="space-y-5">
            <div className="space-y-3">
              <p className="max-w-2xl text-lg font-semibold leading-7 text-muted-foreground">
                Paste ordinary text. Receive unreasonable confidence. Screenshot immediately.
              </p>
              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <LanguageSelect value={language} onChange={setLanguage} />
                <Switch checked={worldCupMode} label="World Cup Mode" onCheckedChange={setWorldCupMode} />
              </div>
            </div>

            <TemplateCarousel
              onSelect={(starter) => {
                setInput(starter);
                setOutput("");
                captureEvent("template_selected");
              }}
            />

            <Card className="bg-card/85 shadow-gold">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-3">
                  <CardTitle>Ordinary Text</CardTitle>
                  <span className="text-xs font-bold text-muted-foreground">
                    {input.length}/{maxChars}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  maxLength={maxChars}
                  onChange={(event) => setInput(clampText(event.target.value, maxChars))}
                  placeholder="Enter ordinary text here..."
                  value={input}
                />
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <Button disabled={!canTranslate} onClick={() => translate()} size="lg">
                    {isLoading ? <RefreshCw className="size-5 animate-spin" /> : <Sparkles className="size-5" />}
                    Translate to Zlatan
                  </Button>
                  <Button onClick={useChallenge} size="lg" type="button" variant="secondary">
                    <Shuffle className="size-5" />
                    Challenge
                  </Button>
                </div>
                {isLoading ? <p className="text-sm font-semibold text-gold-300">{loadingText}</p> : null}
                {error ? <p className="text-sm font-semibold text-destructive">{error}</p> : null}
              </CardContent>
            </Card>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-5">
            <Card className="overflow-hidden bg-card/90 shadow-gold">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle>Legendary Output</CardTitle>
                  <Badge>Share Card</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="min-h-72 rounded-lg border border-gold-400/30 bg-black/55 p-5">
                  {output ? (
                    <p className="whitespace-pre-wrap text-2xl font-black leading-tight text-balance text-foreground">
                      {output}
                    </p>
                  ) : (
                    <div className="flex min-h-60 items-center justify-center text-center text-sm font-semibold leading-6 text-muted-foreground">
                      Greatness will appear here when the translation is complete.
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {shareFormats.map((format) => (
                    <button
                      className={`h-10 rounded-md border text-xs font-bold transition ${
                        shareFormat === format.id
                          ? "border-gold-400 bg-gold-400 text-black"
                          : "border-border bg-secondary text-muted-foreground"
                      }`}
                      key={format.id}
                      onClick={() => setShareFormat(format.id)}
                      type="button"
                    >
                      {format.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button disabled={!output} onClick={copyOutput} variant="secondary">
                    {copied ? <Check className="size-4" /> : <Clipboard className="size-4" />}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                  <Button disabled={!output} onClick={shareOutput} variant="secondary">
                    <Share2 className="size-4" />
                    Share
                  </Button>
                  <Button disabled={!output} onClick={downloadImage} variant="secondary">
                    <Download className="size-4" />
                    Image
                  </Button>
                  <Button disabled={!output || isLoading} onClick={() => translate(crypto.randomUUID())} variant="secondary">
                    <RefreshCw className="size-4" />
                    Another
                  </Button>
                </div>
              </CardContent>
            </Card>
          </aside>
        </section>
      </div>
    </main>
  );
}
