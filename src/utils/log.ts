export function logResult<T>({
  result,
  duration,
}: {
  result: T;
  duration: string;
}): void {
  console.log("Result:", result);
  console.log("Duration (ms):", duration);
  console.log("\n");
}
