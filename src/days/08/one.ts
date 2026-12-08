export function solve(input: string): string {
  const [, seed, , , rawStart, , , rawLength] = input
    .split("\n")
    .flatMap((line) => line.split(" "));

  const start = Number(rawStart);
  const length = Number(rawLength);

  const max = start + length;

  let current = seed!;
  let index = 0;

  while (current.length < max) {
    const addition = current.substring(index, index * 2 + 1);
    current += addition.split("").reverse().join("");
    index++;
  }

  const startIndex = start - 1;
  return current.substring(startIndex, startIndex + length);
}
