import { describe, expect, it } from "vitest";
import { calculateEmi } from "../utils/emiCalculator";

describe("calculateEmi", () => {
  it("calculates EMI for a standard reducing-balance loan", () => {
    const result = calculateEmi(1000000, 8.5, 5);

    expect(result.monthlyEmi).toBeCloseTo(20516.53, 1);
    expect(result.totalPayment).toBeCloseTo(result.monthlyEmi * 60, 8);
    expect(result.totalInterest).toBeCloseTo(result.totalPayment - 1000000, 8);
  });

  it("uses simple principal division when the interest rate is zero", () => {
    const result = calculateEmi(120000, 0, 1);

    expect(result.monthlyEmi).toBe(10000);
    expect(result.totalPayment).toBe(120000);
    expect(result.totalInterest).toBe(0);
  });

  it("supports decimal loan amounts and interest rates", () => {
    const result = calculateEmi(250000.5, 7.25, 3);

    expect(result.monthlyEmi).toBeGreaterThan(0);
    expect(result.totalInterest).toBeGreaterThan(0);
  });

  it.each([
    [0, 8, 5],
    [-1000, 8, 5],
    [1000, -1, 5],
    [1000, 8, 0],
    [1000, 8, 1.5],
    [Infinity, 8, 5]
  ])("rejects invalid values: principal=%s, rate=%s, tenure=%s", (amount, rate, years) => {
    expect(() => calculateEmi(amount, rate, years)).toThrow();
  });
});
