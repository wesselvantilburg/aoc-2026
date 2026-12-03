let grid: Array<Array<string>> = new Array();

// Find number of squares from start position
function findSquaresFrom([x, y]: [x: number, y: number]): number {
  let squareCount = 0;

  const row = grid[y]!;

  for (let i = x + 1; i < row.length; i++) {
    if (row[i] !== "#") continue;

    // Found a tree
    // If there is also a tree in the other two corners we have a square
    const distance = i - x;
    const bottomLeft = grid[y + distance]?.[x];
    const bottomRight = grid[y + distance]?.[x + distance];

    if (bottomLeft === "#" && bottomRight === "#") {
      squareCount++;
    }
  }

  return squareCount;
}

export function solve(input: string): number {
  grid = input.split("\n").map((line) => line.split(""));

  let total = 0;

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0]!.length; x++) {
      const char = grid[y]![x];
      if (char !== "#") continue;
      total += findSquaresFrom([x, y]);
    }
  }

  return total;
}
