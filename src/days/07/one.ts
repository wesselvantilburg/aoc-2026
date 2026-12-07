const instructions: Map<string, string> = new Map();

type At = {
  type: "at";
  location: number[];
};

type From = {
  type: "from";
  origin: string; // key
  delta: number[];
};

type Between = {
  type: "between";
  left: string; // key
  right: string; // key
};

type Instruction = At | From | Between;

function parseInstuction(input: string): Instruction {
  if (input.includes("at")) {
    const [, , location] = input.split(" ");
    return { type: "at", location: location!.split(",").map(Number) };
  }

  if (input.includes("from")) {
    const [, delta, , origin] = input.split(" ");
    return {
      type: "from",
      origin: origin!,
      delta: delta!.split(",").map(Number),
    };
  }

  const [, , left, , right] = input.split(" ");
  return {
    type: "between",
    left: left!,
    right: right!,
  };
}

function find(key: string): number[] {
  const instruction = instructions.get(key)!;
  const parsed = parseInstuction(instruction);

  switch (parsed.type) {
    case "at":
      return parsed.location;
    case "from":
      return find(parsed.origin).map(
        (value, index) => value + parsed.delta[index]!,
      );
    case "between":
      const left = find(parsed.left);
      const right = find(parsed.right);
      return [(left[0]! + right[0]!) / 2, (left[1]! + right[1]!) / 2];
  }
}

export function solve(input: string): string {
  input.split("\n").forEach((line) => {
    const [key, ...instruction] = line.split(" ");
    instructions.set(key!, instruction.join(" "));
  });

  return find("SHOVEL").join(",");
}
