const MASK_8 = 0b11111111n;
const COLUMN_MASK =
  0b00000001_00000001_00000001_00000001_00000001_00000001_00000001_00000001n;

/**
 * Gets the pit at the specified index where 0 is the leftmost bit
 */
export const getBit = (num: bigint, index: number): bigint => {
  if (index < 0 || index >= 64) {
    throw new RangeError("Index must be between 0 and 63");
  }

  return (num >> BigInt(63 - index)) & 1n;
};

/**
 * Gets the weight/population count using SWAR
 */
export const popcount = (num: bigint): number => {
  let count = num & ((1n << 64n) - 1n);

  count -=
    (count >> 1n) &
    0b01010101_01010101_01010101_01010101_01010101_01010101_01010101_01010101n;

  count =
    (count &
      0b00110011_00110011_00110011_00110011_00110011_00110011_00110011_00110011n) +
    ((count >> 2n) &
      0b00110011_00110011_00110011_00110011_00110011_00110011_00110011_00110011n);

  count =
    (count + (count >> 4n)) &
    0b00001111_00001111_00001111_00001111_00001111_00001111_00001111_00001111n;

  count += count >> 8n;
  count += count >> 16n;
  count += count >> 32n;

  return Number(count & 0x7fn);
};

/**
 * Calls a defined callback function on each element of an array, and returns an array that contains the results.
 */
export const mapBits = <T>(
  num: bigint,
  callback: (bit: bigint, index: number) => T,
): T[] => {
  const result: T[] = [];
  const length = num.toString(2).length;

  for (let index = 0; index < length; index++) {
    result.push(callback((num >> BigInt(index)) & 1n, index));
  }

  return result;
};

/**
 * Shrinks a 8x8 bit board by discarding any empty rows and columns
 */
export const shrink = (num: bigint): bigint => {
  let height = 0n;
  let width = 0n;

  // Find the last occupied row.
  for (let i = 0n; i < 8n; i++) {
    if (((num >> (i * 8n)) & MASK_8) === 0n) break;
    height++;
  }

  // Find the last occupied column.
  for (let i = 0n; i < 8n; i++) {
    if (((num >> i) & COLUMN_MASK) === 0n) break;
    width++;
  }

  const rowMask = (1n << (height * 8n)) - 1n;
  const colMask = ((1n << width) - 1n) * COLUMN_MASK;

  return num & rowMask & colMask;
};
