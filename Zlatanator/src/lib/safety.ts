const blockedPatterns = [
  /\b(kill|murder|bomb|terrorist attack|shoot)\b/i,
  /\b(make meth|build a bomb|steal a car|hack into)\b/i
];

const offensivePatterns = [
  /\b(idiot|moron|loser|worthless)\b/i,
  /\b(slur|racial slur|homophobic slur)\b/i
];

export function assessInputSafety(text: string) {
  if (blockedPatterns.some((pattern) => pattern.test(text))) {
    return {
      action: "rejected" as const,
      safeText: "I need to turn a heated or unsafe message into something harmless, funny, and non-threatening."
    };
  }

  if (offensivePatterns.some((pattern) => pattern.test(text))) {
    return {
      action: "softened" as const,
      safeText: "I need to express frustration without insulting or targeting anyone personally."
    };
  }

  return {
    action: "allowed" as const,
    safeText: text
  };
}
