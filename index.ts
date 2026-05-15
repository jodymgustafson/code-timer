/**
 * Gets the amount of time a function call takes to complete.
 * @param fn The function to call
 * @param cb A function that is called with the time in ms when the function completes
 * @returns The result of the function call
 */
export function timer<T>(
  fn: () => T,
  cb: (time: number, result: T | undefined) => void,
): T {
  const start = Date.now();
  let result: T | undefined;
  try {
    return (result = fn());
  } finally {
    cb(Date.now() - start, result);
  }
}

/**
 * Gets the amount of time an async function call takes to complete.
 * @param fn The async function to call
 * @param cb A function that is called with the time in ms when the function completes
 * @returns The result of the function call
 */
export async function timerAsync<T>(
  fn: () => Promise<T>,
  cb: (time: number, result: T | undefined) => void,
): Promise<T> {
  const start = Date.now();
  let result: T | undefined;
  try {
    return (result = await fn());
  } finally {
    cb(Date.now() - start, result);
  }
}
