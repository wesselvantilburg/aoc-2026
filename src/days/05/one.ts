class Button {
  public press: (value: number) => number;

  constructor(button: string) {
    const instruction = button.replace("[", "").replace("]", "");

    if (instruction[0] === "*") {
      this.press = (value) => value * Number(instruction[1]);
    } else if (instruction[0] === "/") {
      this.press = (value) => Math.floor(value / Number(instruction[1]));
    } else if (instruction[2] === ">") {
      this.press = (value) =>
        Number(String(value).replaceAll(instruction[0]!, instruction[3]!));
    } else if (instruction === "oct") {
      this.press = (value) => Number(value.toString(8));
    } else if (instruction === "bksp") {
      this.press = (value) => Math.floor(value / 10);
    } else {
      this.press = (value) => Number(String(value) + instruction);
    }
  }
}

let seen: Set<number>;
let buttons: Button[];

function compute(value: number, depth: number = 0) {
  if (depth > 3) return;

  seen.add(value);
  buttons.forEach((button) => compute(button.press(value), depth + 1));
}

export function solve(input: string): number {
  seen = new Set();
  buttons = input.split(" ").map((button) => new Button(button));

  compute(0);

  return seen.values().reduce((prev, curr) => (prev += curr), 0);
}
