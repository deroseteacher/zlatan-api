export const challenges = [
  "Explain why you were late.",
  "Ask for a raise.",
  "Break up with someone.",
  "Apply to Harvard.",
  "Ask your parents for money.",
  "Request a refund.",
  "Announce you are starting a podcast.",
  "Apologize for forgetting a birthday.",
  "Ask your landlord to fix the sink.",
  "Tell your group chat you are not coming."
];

export function getRandomChallenge() {
  return challenges[Math.floor(Math.random() * challenges.length)];
}
