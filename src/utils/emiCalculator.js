/**
 * Calculates a standard reducing-balance loan EMI.
 *
 * @param {number} principal Loan amount in currency units.
 * @param {number} annualInterestRate Annual interest rate in percent.
 * @param {number} tenureInYears Loan duration in whole years.
 * @returns {{ monthlyEmi: number, totalPayment: number, totalInterest: number }}
 */
export function calculateEmi(principal, annualInterestRate, tenureInYears) {
  const values = [principal, annualInterestRate, tenureInYears];

  if (!values.every(Number.isFinite)) {
    throw new Error("All loan details must be valid numbers.");
  }
  if (principal <= 0) {
    throw new Error("Loan amount must be greater than zero.");
  }
  if (annualInterestRate < 0) {
    throw new Error("Interest rate cannot be negative.");
  }
  if (!Number.isInteger(tenureInYears) || tenureInYears <= 0) {
    throw new Error("Tenure must be a positive whole number of years.");
  }

  const numberOfPayments = tenureInYears * 12;
  const monthlyRate = annualInterestRate / 12 / 100;

  // At 0% interest, the normal EMI formula would divide by zero.
  const monthlyEmi = monthlyRate === 0
    ? principal / numberOfPayments
    : principal * monthlyRate * (1 + monthlyRate) ** numberOfPayments
      / ((1 + monthlyRate) ** numberOfPayments - 1);

  const totalPayment = monthlyEmi * numberOfPayments;

  return {
    monthlyEmi,
    totalPayment,
    totalInterest: totalPayment - principal
  };
}
