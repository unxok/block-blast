export class BitBoard {
  array: Uint32Array;
  low: number;
  high: number;

  constructor(low: number, high: number) {
    this.array = new Uint32Array([low, high]);
    this.low = this.array[0];
    this.high = this.array[1];
  }

  /**
   * Returns a copy of this bitboard as a new reference
   */
  clone(): BitBoard {
    return new BitBoard(this.low, this.high);
  }

  /**
   * Performs bitwise AND operation
   */
  and(board: BitBoard): this {
    this.low &= board.low;
    this.high &= board.high;
    return this;
  }

  /**
   * Performs bitwise OR operation
   */
  or(board: BitBoard): this {
    this.low |= board.low;
    this.high |= board.high;
    return this;
  }

  /**
   * Counts the number of set bits using SWAR
   */
  popcount(): number {
    return this.array.reduce((total, u32) => {
      // convert to count of set bits in each 2 bit nibble
      u32 -= (u32 >>> 1) & 0b01010101_01010101_01010101_01010101;

      // combine into 4 bit nibbles
      u32 =
        (u32 & 0b00110011_00110011_00110011_00110011) +
        ((u32 >>> 2) & 0b00110011_00110011_00110011_00110011);

      // combine into 8 bit nibbles
      u32 = (u32 + (u32 >>> 4)) & 0b00001111_00001111_00001111_00001111;

      // accumulate counts into 16 bit groups
      u32 += u32 >>> 8;

      // accumulate into lower 32 bits
      u32 += u32 >>> 16;

      // extract final count
      const count = u32 & 0b00111111;
      return total + count;
    }, 0);
  }

  /**
   * Calls a defined callback function on each bit in the board, and returns an array that contains the results
   */
  map<T>(cb: (bit: number, index: number) => T): T[] {
    const result: T[] = [];
    for (let i = 0; i < 64; i++) {
      const half = this.array[i >>> 5];
      const bit = (half >>> (i & 31)) & 1;
      result.push(cb(bit, i));
    }
    return result;
  }

  /**
   * Gets the value of the bit at the given index
   *
   * @note Assumes the index is in range 0-63
   */
  bit(index: number): number {
    // isolate the 6th bit indicating if the index is 32 or greater
    const half = this.array[index >>> 5];
    // convert index to relative to the half and convert to 0 or 1
    return (half >>> (index & 31)) & 1;
  }

  /**
   * Translates tiles across the board treating it as an 8x8 grid
   */
  shift(target: number): this {
    const rowOffset = Math.floor((63 - target) / 8);
    const colOffset = (63 - target) % 8;

    const { low, high } = this;

    let nextLow = 0;
    let nextHigh = 0;

    for (let i = 0; i < 64; i++) {
      const bit = i < 32 ? (low >>> i) & 1 : (high >>> (i - 32)) & 1;

      if (!bit) continue;

      const row = Math.floor((63 - i) / 8);
      const col = (63 - i) % 8;

      const nextRow = row + rowOffset;
      const nextCol = col + colOffset;

      if (nextRow >= 8 || nextCol >= 8) continue;

      const nextIndex = 63 - (nextRow * 8 + nextCol);

      if (nextIndex < 32) {
        nextLow |= 1 << nextIndex;
      } else {
        nextHigh |= 1 << (nextIndex - 32);
      }
    }

    this.low = nextLow >>> 0;
    this.high = nextHigh >>> 0;

    return this;
  }
}
