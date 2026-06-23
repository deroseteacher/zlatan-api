import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

import { getCacheKey, getCachedTranslation, setCachedTranslation } from "@/lib/cache";
import { buildUserPrompt, buildZlatanSystemPrompt } from "@/lib/prompt";
import { checkRateLimit } from "@/lib/rate-limit";
import { assessInputSafety } from "@/lib/safety";
import type { TranslateRequest, TranslateResponse } from "@/types";

export const runtime = "nodejs";

const maxChars = Number(process.env.TRANSLATION_MAX_CHARS ?? 6000);

function getIdentifier(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();

  return ip || request.headers.get("x-real-ip") || "anonymous";
}

function fallbackTranslate(text: string, worldCupMode: boolean) {
  const trimmed = text.trim().replace(/\s+/g, " ");
  const subject = trimmed.length > 140 ? `${trimmed.slice(0, 137)}...` : trimmed;
  const tournament = worldCupMode
    ? " The tournament did not begin until this statement walked onto the pitch."
    : "";

  return `Zlatan does not simply say, "${subject}" Zlatan announces it, destiny takes notes, and the room becomes slightly more historic.${tournament}`;
}

async function translateWithOpenAI(input: TranslateRequest, safeText: string) {
  if (!process.env.OPENAI_API_KEY) {
    return fallbackTranslate(safeText, input.worldCupMode);
  }

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    temperature: 0.92,
    max_tokens: 900,
    messages: [
      {
        role: "system",
        content: buildZlatanSystemPrompt(input.language, input.worldCupMode)
      },
      {
        role: "user",
        content: buildUserPrompt(safeText, input.variationSeed)
      }
    ]
  });

  return completion.choices[0]?.message?.content?.trim() || fallbackTranslate(safeText, input.worldCupMode);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<TranslateRequest>;
    const text = typeof body.text === "string" ? body.text.trim() : "";
    const language = typeof body.language === "string" ? body.language : "en";
    const worldCupMode = Boolean(body.worldCupMode);
    const variationSeed = typeof body.variationSeed === "string" ? body.variationSeed : undefined;

    if (!text) {
      return NextResponse.json({ error: "Enter some text first." }, { status: 400 });
    }

    if (text.length > maxChars) {
      return NextResponse.json({ error: `Keep it under ${maxChars} characters.` }, { status: 413 });
    }

    const rateLimit = checkRateLimit(getIdentifier(request));

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "The lion has spoken enough for this hour. Try again soon." },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": String(rateLimit.resetAt)
          }
        }
      );
    }

    const safety = assessInputSafety(text);
    const cacheKey = getCacheKey({
      text: safety.safeText,
      language,
      worldCupMode,
      variationSeed
    });
    const cached = getCachedTranslation(cacheKey);

    if (cached) {
      return NextResponse.json<TranslateResponse>({
        output: cached,
        cached: true,
        safetyAction: safety.action,
        usage: {
          inputChars: text.length,
          outputChars: cached.length
        }
      });
    }

    const output = await translateWithOpenAI(
      {
        text,
        language,
        worldCupMode,
        variationSeed
      },
      safety.safeText
    );

    setCachedTranslation(cacheKey, output);

    return NextResponse.json<TranslateResponse>(
      {
        output,
        cached: false,
        safetyAction: safety.action,
        usage: {
          inputChars: text.length,
          outputChars: output.length
        }
      },
      {
        headers: {
          "X-RateLimit-Remaining": String(rateLimit.remaining),
          "Cache-Control": "private, max-age=0, no-store"
        }
      }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Greatness stumbled for a moment. Try again." }, { status: 500 });
  }
}
