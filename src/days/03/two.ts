let grid: Array<Array<string>> = new Array();

// Find number of squares from start position
function findSquaresFrom([startX, startY]: [x: number, y: number]): number {
  let squareCount = 0;

  for (let x = startX + 1; x < grid[startY]!.length; x++) {
    for (let y = startY; y < grid.length; y++) {
      const char = grid[y]![x];

      if (char !== "#") continue;
      // Second tree found

      // Continue looking for trees using delta x and y
      const dx = x - startX;
      const dy = y - startY;

      const thirdX = x - dy;
      const thirdY = y + dx;

      if (grid[thirdY]?.[thirdX] !== "#") continue;
      // Third tree found

      const fourthX = thirdX - dx;
      const fourhtY = thirdY - dy;

      if (grid[fourhtY]?.[fourthX] !== "#") continue;
      // Fourth tree found!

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
