const PATTERN = "roygbvroygbv".split("");
const ORDER_OF_DISTANCE = "rvbgyo".split("");

function distanceToTarget(position: number, target: string): number {
  return (
    PATTERN.findIndex((p, index) => p === target && index >= position) -
      position || 6
  );
}

export function solve(input: string): number {
  const waypoints = input.split("").sort((a, b) => {
    return (
      ORDER_OF_DISTANCE.findIndex((x) => x === a) -
      ORDER_OF_DISTANCE.findIndex((x) => x === b)
    );
  });

  let position = 0;
  let total = 0;

  for (let i = 0; i < waypoints.length; i++) {
    const waypoint = waypoints[i]!;

    const distance = distanceToTarget(position, waypoint);

    total += distance;
    position = (position + distance) % 6;
  }

  return total;
}
