import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EmiCalculator from "../components/EmiCalculator";

describe("EmiCalculator", () => {
  it("shows an empty state before the user calculates", () => {
    render(<EmiCalculator />);

    expect(screen.getByText("Your result will appear here")).toBeInTheDocument();
    expect(screen.queryByText(/Calculated/)).not.toBeInTheDocument();
  });

  it("calculates and displays the result for valid input", async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    await user.click(screen.getByRole("button", { name: /calculate emi/i }));

    expect(screen.getByText(/Calculated/)).toBeInTheDocument();
    expect(screen.getByText(/₹20,516\.53/)).toBeInTheDocument();
    expect(screen.getByText("Total interest")).toBeInTheDocument();
    expect(screen.getByText("Total payment")).toBeInTheDocument();
  });

  it("shows field-level errors and does not display a result for invalid input", async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    await user.clear(screen.getByLabelText("Loan amount"));
    await user.clear(screen.getByLabelText("Interest rate"));
    await user.clear(screen.getByLabelText("Loan tenure"));
    await user.click(screen.getByRole("button", { name: /calculate emi/i }));

    expect(screen.getByText("Enter a loan amount.")).toBeInTheDocument();
    expect(screen.getByText("Enter an interest rate.")).toBeInTheDocument();
    expect(screen.getByText("Enter the loan tenure.")).toBeInTheDocument();
    expect(screen.queryByText(/Calculated/)).not.toBeInTheDocument();
  });

  it("clears a field error when the user edits that field", async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    await user.clear(screen.getByLabelText("Loan amount"));
    await user.click(screen.getByRole("button", { name: /calculate emi/i }));
    expect(screen.getByText("Enter a loan amount.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Loan amount"), "500000");
    expect(screen.queryByText("Enter a loan amount.")).not.toBeInTheDocument();
  });

  it("calculates correctly when the interest rate is zero", async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    await user.clear(screen.getByLabelText("Interest rate"));
    await user.type(screen.getByLabelText("Interest rate"), "0");
    await user.click(screen.getByRole("button", { name: /calculate emi/i }));

    expect(screen.getByText(/₹16,666\.67/)).toBeInTheDocument();
    expect(screen.getByText("Total interest").nextElementSibling).toHaveTextContent("₹0.00");
  });
});
