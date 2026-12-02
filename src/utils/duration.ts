export function measure<T extends (...args: any[]) => ReturnType<T>>(func: T) {
  return (
    ...args: Parameters<T>
  ): { result: ReturnType<T>; duration: string } => {
    const start = performance.now();
    const result = func(...args);
    const end = performance.now();

    const duration = (end - start).toFixed(2);

    return { result, duration };
  };
}
