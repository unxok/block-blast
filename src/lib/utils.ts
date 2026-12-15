export { cn } from "cn";

/**
 * Gets a random item from an array
 */
export const randomItem = <T>(arr: T[]) => {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
};
