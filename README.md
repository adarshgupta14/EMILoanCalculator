# Loan EMI Calculator

A small React application that estimates a loan's monthly EMI, total interest, and total repayment. The project is intentionally kept simple and structured so that its calculation rules, validation behaviour, and user flows are easy to inspect and test.

## Features

- Loan amount, annual interest rate, and tenure inputs
- Monthly EMI, total interest, and total payment breakdown
- Reducing-balance EMI calculation
- Handles a 0% interest rate separately
- Field-level validation messages
- Results are cleared when an input changes, so stale results are not shown
- Responsive layout and accessible input labels
- Unit and component tests with Vitest and React Testing Library

## Tech stack

- React 18
- Vite
- JavaScript
- Vitest
- React Testing Library
- CSS

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Run tests

Run tests in watch mode:

```bash
npm test
```

Run the full test suite once:

```bash
npm run test:run
```

Generate a coverage report:

```bash
npm run test:coverage
```

Create a production build:

```bash
npm run build
```

## Calculation logic

For a reducing-balance loan:

- `P` = principal / loan amount
- `r` = monthly interest rate = annual rate / 12 / 100
- `n` = total number of monthly payments = tenure in years × 12

When the interest rate is greater than zero:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

When the interest rate is zero:

`EMI = P / n`

Then:

- `Total payment = EMI × n`
- `Total interest = Total payment − P`

The calculation retains full JavaScript precision. Currency values are rounded to two decimal places only when displayed.

## Validation rules

| Field | Rule |
|---|---|
| Loan amount | Required; must be a finite number greater than zero |
| Annual interest rate | Required; must be a finite number greater than or equal to zero |
| Tenure | Required; must be a positive whole number of years |

The tenure is collected in whole years to keep the input rule unambiguous. No arbitrary maximum loan amount or tenure has been added.

## Automated test coverage

The tests are separated by responsibility:

- `emiCalculator.test.js` checks calculation results, zero interest, decimal values, and invalid arguments.
- `validation.test.js` checks required fields, zero and negative values, and whole-year tenure.
- `EmiCalculator.test.jsx` checks the initial state, successful calculation, field-level errors, error clearing, and the zero-interest user flow.

Test names describe the behaviour being checked, so failures should be straightforward to understand.

## Manual QA test scenarios

Use the following scenarios when checking the application in a browser. Record the actual result and status after executing each scenario; do not mark a case as passed without running it.

| ID | Scenario / test data | Expected result | Actual result | Status |
|---|---|---|---|---|
| EMI-01 | Amount `1000000`, rate `8.5`, tenure `5` | EMI is approximately ₹20,517.42; total payment and interest are shown | To be recorded | Not run |
| EMI-02 | Amount `120000`, rate `0`, tenure `1` | EMI is ₹10,000; total interest is ₹0 | To be recorded | Not run |
| VAL-01 | Clear all fields and submit | Required-field errors appear for all inputs; no result is shown | To be recorded | Not run |
| VAL-02 | Amount `0`, rate `8`, tenure `5` | Loan amount validation error appears | To be recorded | Not run |
| VAL-03 | Amount `100000`, rate `-1`, tenure `5` | Interest-rate validation error appears | To be recorded | Not run |
| VAL-04 | Amount `100000`, rate `8`, tenure `1.5` | Whole-number tenure validation error appears | To be recorded | Not run |
| VAL-05 | Enter valid data, then change one input | Previous result is cleared until Calculate EMI is selected again | To be recorded | Not run |
| VAL-06 | Submit valid values after correcting an invalid field | That field's error clears and a valid result can be calculated | To be recorded | Not run |
| UI-01 | Open the page at desktop and mobile widths | Inputs, button, and result panel remain readable and usable | To be recorded | Not run |
| UI-02 | Navigate using keyboard Tab and submit with Enter | Inputs and Calculate EMI button can be reached and used by keyboard | To be recorded | Not run |

## Design and testing decisions

1. **Calculation and validation are separate utilities.** This allows the business rules to be tested without rendering the UI.
2. **Invalid input never produces a result.** The form validates all fields before calling the calculation function.
3. **Zero interest is a supported business case.** It is not treated as invalid and uses a separate calculation path to avoid division by zero.
4. **Stale results are cleared after edits.** A user should not mistake an old result for the result of newly entered values.
5. **Display rounding is separate from calculation precision.** This avoids rounding intermediate values unnecessarily.
6. **Test cases focus on behaviour.** The automated suite checks expected outcomes rather than implementation details.

## Scope / assumptions

- The calculator uses the standard monthly reducing-balance EMI formula.
- Interest rate is annual and entered as a percentage.
- Tenure is entered in whole years and converted to months.
- This estimate does not include processing fees, insurance, taxes, rate changes, or lender-specific rounding rules.
- The project is a sample calculator, not a loan offer or financial recommendation.
