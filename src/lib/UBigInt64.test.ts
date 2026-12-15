import { mapBits, popcount, shrink } from "@/lib/UBigInt64";
import { expect, it } from "vitest";
import { describe } from "vitest";

describe("popcount", () => {
  it("Returns the number of positive bits", () => {
    expect(Number(popcount(0n))).toBe(0);
    expect(
      Number(
        popcount(
          0b00010000_00000000_00000000_00000000_00010000_00000000_00000000_00000000n,
        ),
      ),
    ).toBe(2);
    expect(
      Number(
        popcount(
          0b00010000_00000000_00110000_00000000_00010000_00000000_00000000_00000000n,
        ),
      ),
    ).toBe(4);
    expect(
      Number(
        popcount(
          0b01000000_11000000_01000000_00000000_00000000_00000000_00000000_00000001n,
        ),
      ),
    ).toBe(5);
  });
});

describe("mapBits", () => {
  it("Iterates over each bit in the BigInt", () => {
    expect(mapBits(0b0000_1011n, () => {}).length).toBe(8);
  });
});

describe("shrink", () => {
  it("Shrinks 8x8 bit boards correctly", () => {
    expect(
      shrink(
        0b00100000_11100000_00000000_00000000_00000000_00000000_00000000_00000000n,
      ),
    ).toBe(0b00100000111n);
    expect(
      shrink(
        0b10000000_00000000_00000000_00000000_00000000_00000000_00000000_00000000n,
      ),
    ).toBe(0b1n);
  });
});
