export function solve(input: string): number {
  const uniques = new Map<string, number>();

  input
    .split("\n")
    .map((line) => uniques.set(line, uniques.getOrInsert(line, 0) + 1));

  const sorted = uniques
    .entries()
    .toArray()
    .sort((a, b) => a[1] - b[1]);

  return Number(sorted[0]![0]) * Number(sorted[1]![0]) * Number(sorted[2]![0]);
}
