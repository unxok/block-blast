import { BitBoard } from "@/lib/bitboard";
import { describe, it, expect } from "vitest";

describe("BitBoard", () => {
  describe("constructor()", () => {
    it("Creates a bitboard with the provided numbers", () => {
      expect(new BitBoard(0, 0).high).toBe(0);
      expect(new BitBoard(0, 0).low).toBe(0);
      expect(new BitBoard(42, 29).low).toBe(42);
      expect(new BitBoard(42, 29).high).toBe(29);
    });
  });

  describe("clone()", () => {
    it("Creates a copy of itself", () => {
      const board = new BitBoard(0, 12);
      expect(board.clone()).not.toBe(board);
    });
  });

  describe("and()", () => {
    it("Bitwise ANDs with another bit board", () => {
      const a = new BitBoard(
        0b11001010_00000000_00000000_00000110,
        0b00000000_00000000_01100000_00000000,
      );
      const b = new BitBoard(
        0b00001000_00000000_01100000_01000101,
        0b00000110_10000010_01100000_00000000,
      );
      const c = a.and(b);
      expect(c.low).toBe(0b00001000_00000000_00000000_00000100);
      expect(c.high).toBe(0b00000000_00000000_01100000_00000000);
    });
  });

  describe("or()", () => {
    it("Bitwise ORs with another bit board", () => {
      const a = new BitBoard(
        0b00000011_00001000_00110000_00010000,
        0b01001010_00100011_00000010_00010100,
      );
      const b = new BitBoard(
        0b00001100_00000101_00001100_00000010,
        0b00100001_00000000_01010001_00000100,
      );
      a.or(b);
      expect(a.low).toBe(0b00001111_00001101_00111100_00010010);
      expect(a.high).toBe(0b01101011_00100011_01010011_00010100);
    });
  });

  describe("popcount()", () => {
    it("Counts the number of set bits", () => {
      expect(
        new BitBoard(
          0b00000011_00001000_00110000_00010000,
          0b01001010_00100011_00000010_00010100,
        ).popcount(),
      ).toBe(15);
      expect(
        new BitBoard(
          0b00000000_00000000_00000000_00000000,
          0b00000000_00000000_00000000_00000000,
        ).popcount(),
      ).toBe(0);
    });
  });

  describe("map()", () => {
    it("Maps over every bit", () => {
      const result = new BitBoard(
        0b00000011_00001000_00110000_00010000,
        0b01001010_00100011_00000010_00010100,
      ).map((bit) => !!bit);
      expect(result.length).toBe(64);
    });
  });

  describe("bit()", () => {
    it("Gets the bit at the given index", () => {
      const board = new BitBoard(
        0b00000011_00001000_00110000_00010001,
        0b11001010_01010011_00000010_00010100,
      );
      expect(board.bit(0)).toBe(1);
      expect(board.bit(53)).toBe(0);
      expect(board.bit(63)).toBe(1);
    });
  });

  describe("shift()", () => {
    it("Translates a pattern across the board as an 8x8 grid", () => {
      const square = new BitBoard(
        0b00000000_00000000_00000000_00000000,
        0b11000000_11000000_00000000_00000000,
      );
      square.shift(53);
      expect(square.low).toBe(0b00000000_00000000_00000000_00000000);
      expect(square.high).toBe(0b00000000_00110000_00110000_00000000);

      const j = new BitBoard(
        0b00000000_00000000_00000000_00000000,
        0b01000000_01000000_11000000_00000000,
      );
      j.shift(28);
      expect(j.low).toBe(0b00001000_00001000_00011000_00000000);
      expect(j.high).toBe(0b00000000_00000000_00000000_00000000);
    });
  });
});

/* 

0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0

0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_1_1_0_0_0_0
0_0_0_1_0_0_0_0
0_0_0_1_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0

0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_0_0_0_0_0
0_0_0_1_1_0_0_0
0_0_0_0_1_0_0_0
0_0_0_0_1_0_0_0
0_0_0_0_0_0_0_0

*/
