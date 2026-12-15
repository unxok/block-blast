import { getPatterns } from "@/patterns";
import { describe, it, expect } from "vitest";

describe("getPatterns", () => {
  it("Are top-left aligned", () => {
    const topRowMask: bigint =
      0b11111111_00000000_00000000_00000000_00000000_00000000_00000000_00000000n;
    const leftColumnMask =
      0b10000000_10000000_10000000_10000000_10000000_10000000_10000000_10000000n;

    expect(
      getPatterns().every(
        (p) => (p & topRowMask) !== 0n && (p & leftColumnMask) !== 0n,
      ),
    );
  });
});
