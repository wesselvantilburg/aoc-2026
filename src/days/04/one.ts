function findPatternSize(barcode: string): number {
  // Pattern size (p)
  for (let p = 1; p <= barcode.length; p++) {
    // Separate barcode into p-sized parts (pad "?" to the end if needed)
    const parts = barcode
      .match(new RegExp(`.{1,${p}}`, "g"))!
      .map((part) => part.padEnd(p, "?"));

    let valid = true;

    // Imagine each part is in it's own column
    // E.g. ab?abcab

    // p = 1
    // a b ? a b c a b ❌
    // This full row has 2 unique letters, no valid pattern

    // p = 2
    // a ? b a ❌
    // b a c b ❌
    // Both rows have 2 unique letters, no valid pattern

    // p = 3
    // a a a ✅
    // b b b ✅
    // ? c ? ✅
    // All rows have unique letters (last row has wildcards), valid pattern! p = 3

    // Per row we want to check, does this full row contain the same letter (or wildcard)
    for (let x = 0; x < p; x++) {
      if (!valid) break;
      const uniques = new Set(
        parts.map((part) => part[x]).filter((c) => c !== "?"),
      );
      // More letters in one row? Not a valid pattern
      if (uniques.size > 1) valid = false;
    }

    if (valid) return p;
  }

  return barcode.length;
}

export function solve(input: string): number {
  const barcodes = input.split("\n");

  return barcodes.reduce(
    (total, barcode) => total + findPatternSize(barcode),
    0,
  );
}
