// Nutri-Score: A = best, E = worst.
export function getHealthScore(nutriScore: string): number {
  const scoreMap: Record<string, number> = {
    A: 95,
    B: 75,
    C: 55,
    D: 35,
    E: 15,
    'N/A': 50,
  };

  return scoreMap[nutriScore] ?? 50;
}