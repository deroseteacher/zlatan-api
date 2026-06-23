type Bucket = {
  count: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();

export function checkRateLimit(identifier: string) {
  const max = Number(process.env.RATE_LIMIT_MAX ?? 20);
  const windowSeconds = Number(process.env.RATE_LIMIT_WINDOW_SECONDS ?? 3600);
  const now = Date.now();
  const current = buckets.get(identifier);

  if (!current || now > current.resetAt) {
    buckets.set(identifier, {
      count: 1,
      resetAt: now + windowSeconds * 1000
    });

    return { allowed: true, remaining: max - 1, resetAt: now + windowSeconds * 1000 };
  }

  if (current.count >= max) {
    return { allowed: false, remaining: 0, resetAt: current.resetAt };
  }

  current.count += 1;
  return { allowed: true, remaining: max - current.count, resetAt: current.resetAt };
}
