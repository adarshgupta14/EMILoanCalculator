import { describe, expect, it } from "vitest";
import { validateLoanInputs } from "../utils/validation";

describe("validateLoanInputs", () => {
  it("accepts valid values, including a zero interest rate", () => {
    expect(validateLoanInputs({ amount: "250000.50", rate: "0", tenure: "5" })).toEqual({});
  });

  it("requires all three fields", () => {
    expect(validateLoanInputs({ amount: "", rate: "", tenure: "" })).toEqual({
      amount: "Enter a loan amount.",
      rate: "Enter an interest rate.",
      tenure: "Enter the loan tenure."
    });
  });

  it("rejects zero or negative loan amounts", () => {
    expect(validateLoanInputs({ amount: "0", rate: "8", tenure: "5" }).amount)
      .toBe("Loan amount must be greater than zero.");
    expect(validateLoanInputs({ amount: "-1", rate: "8", tenure: "5" }).amount)
      .toBe("Loan amount must be greater than zero.");
  });

  it("rejects negative interest rates but allows zero", () => {
    expect(validateLoanInputs({ amount: "1000", rate: "-0.1", tenure: "5" }).rate)
      .toBe("Interest rate cannot be negative.");
    expect(validateLoanInputs({ amount: "1000", rate: "0", tenure: "5" }).rate).toBeUndefined();
  });

  it("requires tenure to be a positive whole number of years", () => {
    expect(validateLoanInputs({ amount: "1000", rate: "8", tenure: "1.5" }).tenure)
      .toBe("Tenure must be a whole number of years.");
    expect(validateLoanInputs({ amount: "1000", rate: "8", tenure: "0" }).tenure)
      .toBe("Tenure must be greater than zero.");
  });
});
