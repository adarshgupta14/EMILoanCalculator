/**
 * Validates raw form values. Keeping this separate from the UI makes the
 * business rules straightforward to test without rendering React.
 */
export function validateLoanInputs({ amount, rate, tenure }) {
  const errors = {};

  if (amount.trim() === "") {
    errors.amount = "Enter a loan amount.";
  } else if (!Number.isFinite(Number(amount))) {
    errors.amount = "Enter a valid loan amount.";
  } else if (Number(amount) <= 0) {
    errors.amount = "Loan amount must be greater than zero.";
  }

  if (rate.trim() === "") {
    errors.rate = "Enter an interest rate.";
  } else if (!Number.isFinite(Number(rate))) {
    errors.rate = "Enter a valid interest rate.";
  } else if (Number(rate) < 0) {
    errors.rate = "Interest rate cannot be negative.";
  }

  if (tenure.trim() === "") {
    errors.tenure = "Enter the loan tenure.";
  } else if (!Number.isFinite(Number(tenure))) {
    errors.tenure = "Enter a valid tenure.";
  } else if (!Number.isInteger(Number(tenure))) {
    errors.tenure = "Tenure must be a whole number of years.";
  } else if (Number(tenure) <= 0) {
    errors.tenure = "Tenure must be greater than zero.";
  }

  return errors;
}
