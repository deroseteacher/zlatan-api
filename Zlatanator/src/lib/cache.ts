import { stableHash } from "@/lib/utils";

type CacheEntry = {
  value: string;
  expiresAt: number;
};

const memoryCache = new Map<string, CacheEntry>();
const ttlMs = 1000 * 60 * 60 * 24;

export function getCacheKey(input: {
  text: string;
  language: string;
  worldCupMode: boolean;
  variationSeed?: string;
}) {
  return stableHash(JSON.stringify(input));
}

export function getCachedTranslation(key: string) {
  const item = memoryCache.get(key);

  if (!item) {
    return null;
  }

  if (Date.now() > item.expiresAt) {
    memoryCache.delete(key);
    return null;
  }

  return item.value;
}

export function setCachedTranslation(key: string, value: string) {
  memoryCache.set(key, {
    value,
    expiresAt: Date.now() + ttlMs
  });
}
