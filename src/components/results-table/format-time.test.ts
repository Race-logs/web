import { describe, expect, it } from "vitest";

import { formatTime } from "./format-time";

describe("formatTime", () => {
  it("formats minutes and seconds without milliseconds when under an hour", () => {
    expect(formatTime(90_000)).toBe(`1'30"`);
  });

  it("includes hours with padded minutes/seconds and milliseconds", () => {
    expect(formatTime(3_723_456)).toBe(`1:02'03".456`);
  });

  it("rounds to the nearest millisecond and omits decimals when unnecessary", () => {
    expect(formatTime(3_599_999.6)).toBe(`1:00'00"`);
  });

  it("returns zero time for invalid inputs", () => {
    expect(formatTime(NaN)).toBe(`0'00"`);
    expect(formatTime(-1000)).toBe(`0'00"`);
    expect(formatTime(Infinity)).toBe(`0'00"`);
  });
});
