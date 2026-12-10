const tree: Map<number, number[]> = new Map();

function parseLine(line: string): void {
  const [left, right] = line.split("-");
  const index = Number(left);
  const connections = right!.split(",").map(Number);

  tree.set(index, [...tree.getOrInsert(index, []), ...connections]);
  for (const connection of connections) {
    tree.set(connection, [...tree.getOrInsert(connection, []), index]);
  }
}

// BFS to find all lights at targetDepth
function getLightsAtDepth(index: number, targetDepth: number): number[] {
  let current = [index];
  const visited = new Set([index]);

  for (let depth = 0; depth < targetDepth && current.length > 0; depth++) {
    const next: number[] = [];

    for (const light of current) {
      for (const connection of tree.get(light)!) {
        if (!visited.has(connection)) {
          visited.add(connection);
          next.push(connection);
        }
      }
    }
    current = next;
  }

  return current;
}

export function solve(input: string): number {
  input.split("\n").forEach(parseLine);

  // Calculate center of grid by square root of total surface
  const centerDepth = Math.sqrt(tree.size) - 1;

  // Corners are lights with only 2 connections
  const corners = tree
    .entries()
    .toArray()
    .filter((light) => light[1].length === 2)
    .map((light) => light[0]);

  // For any corner, find the diagonal light indices using center depth
  const firstCorner = corners[0]!;
  const firstDiagonal = getLightsAtDepth(firstCorner, centerDepth);

  // Pick any of the corners that are also inside this diagonal
  // to create a new (crossing) diagonal
  const secondCorner = firstDiagonal.filter((l) => corners.includes(l))[0]!;
  const secondDiagonal = getLightsAtDepth(secondCorner, centerDepth);

  // Find the intersaction between the two diagonals = center light
  return firstDiagonal.filter((l) => secondDiagonal.includes(l))[0]!;
}
