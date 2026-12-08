
# Loan EMI Calculator

A responsive loan EMI calculator built with React that calculates monthly instalments, total interest, and total repayment using the standard reducing-balance method.

This project focuses on clean code structure, input validation, predictable application behaviour, and testability. It includes automated unit and component tests, along with documented manual QA scenarios.

## Features

- Calculate monthly EMI, total interest, and total repayment.
- Input fields for loan amount, annual interest rate, and tenure.
- Separate handling for zero-interest loans.
- Field-level validation with clear error messages.
- Automatically clear previous results when inputs change.
- Responsive layout with accessible input labels.
- Automated tests using Vitest and React Testing Library.

## Tech Stack

- React 18
- JavaScript
- Vite
- Vitest
- React Testing Library
- CSS

## Getting Started

**Prerequisites:** Node.js 18 or later.

Clone the repository and install dependencies:

```bash
git clone <your-repository-url>
cd loan-emi-calculator
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run the complete test suite once |
| `npm run test:coverage` | Run tests and generate a coverage report |

The HTML coverage report is generated at `coverage/index.html`.

## EMI Calculation Logic

The calculator uses the standard reducing-balance EMI formula.

Where:

- `P` = Principal loan amount
- `r` = Monthly interest rate (annual rate / 12 / 100)
- `n` = Total number of monthly instalments (tenure in years × 12)

For an interest rate greater than zero:

```text
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

For a zero-interest loan:

```text
EMI = P / n
```

Additional calculations:

```text
Total Payment = EMI × n
Total Interest = Total Payment − P
```

Full JavaScript precision is retained during calculations. Currency values are rounded to two decimal places only when displayed.

## Input Validation

| Field | Validation Rule |
|---|---|
| Loan Amount | Required, finite number, greater than zero |
| Interest Rate | Required, finite number, zero or greater |
| Tenure | Required, positive whole number of years |

The calculator does not impose arbitrary maximum limits on loan amount or tenure.

## Testing Approach

The project follows a layered testing approach to keep calculation logic, validation rules, and UI behaviour independently testable.

### Unit Tests

- Standard EMI calculation.
- Zero-interest calculations.
- Decimal input handling.
- Invalid calculation arguments.
- Required, zero, negative, and invalid input values.

### Component Tests

- Initial calculator state.
- Successful EMI calculation.
- Field-level validation messages.
- Error clearing after correcting inputs.
- Clearing previous results when inputs change.
- Zero-interest calculation through the UI.

### Automated Test Results

| Metric | Coverage |
|---|---:|
| Statements | 98.5% |
| Branches | 93.75% |
| Functions | 100% |
| Lines | 98.5% |

**Automated test cases:** 19

Coverage is measured using Vitest with the V8 coverage provider.

## Manual QA Test Scenarios

The following scenarios were executed against the application.

| ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| EMI-01 | Amount: ₹10,00,000; Rate: 8.5%; Tenure: 5 years | EMI approximately ₹20,516.53 | ₹20,516.53/month | Pass |
| EMI-02 | Amount: ₹1,20,000; Rate: 0%; Tenure: 1 year | EMI ₹10,000; interest ₹0 | ₹10,000/month; ₹0 interest | Pass |
| VAL-01 | Submit with all fields empty | Required-field errors appear | Required-field messages displayed | Pass |
| VAL-02 | Loan amount: 0 | Loan amount validation error | Loan amount must be greater than zero | Pass |
| VAL-03 | Interest rate: -1 | Interest rate validation error | Interest rate cannot be negative | Pass |
| VAL-04 | Tenure: 1.5 years | Whole-number validation error | Tenure must be a whole number of years | Pass |
| VAL-05 | Change an input after calculation | Previous result is cleared | Previous result cleared | Pass |
| VAL-06 | Correct an invalid field and recalculate | Error clears and calculation succeeds | Working as expected | Pass |
| UI-01 | Check desktop and mobile layouts | Interface remains usable and readable | Working as expected | Pass |
| UI-02 | Keyboard navigation and Enter submission | Inputs and button are keyboard accessible | Working as expected | Pass |

## Design and Testing Decisions

1. **Separation of concerns:** Calculation and validation logic are maintained in separate utility modules.
2. **Validation before calculation:** Invalid values are prevented from reaching the EMI calculation function.
3. **Zero-interest handling:** A dedicated calculation path avoids division by zero.
4. **No stale results:** Previous results are cleared whenever the user modifies an input.
5. **Calculation precision:** Rounding is applied only when displaying currency values.
6. **Behaviour-focused tests:** Tests verify user-visible outcomes and business rules rather than relying heavily on implementation details.

## Scope and Assumptions

- Uses the standard monthly reducing-balance EMI formula.
- Interest rate is annual and expressed as a percentage.
- Tenure is entered in whole years and converted into months.
- Processing fees, insurance, taxes, interest-rate changes, and lender-specific rounding rules are excluded.

This is a sample EMI calculator for estimation and demonstration purposes, not a loan offer or financial recommendation.
