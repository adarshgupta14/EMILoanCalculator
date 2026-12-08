import { useState } from "react";
import { ArrowUpRight, Calculator, IndianRupee, Info } from "lucide-react";
import { calculateEmi } from "../utils/emiCalculator";
import { validateLoanInputs } from "../utils/validation";

const initialValues = {
  amount: "1000000",
  rate: "8.5",
  tenure: "5"
};

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  }).format(value);
}

function LoanField({ id, label, value, onChange, suffix, hint, error, min, step }) {
  return (
    <div className="field-group">
      <label htmlFor={id}>{label}</label>
      <div className={`input-wrap ${error ? "input-error" : ""}`}>
        {id === "amount" && <IndianRupee className="input-prefix" size={17} aria-hidden="true" />}
        <input
          id={id}
          name={id}
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : `${id}-hint`}
        />
        {suffix && <span className="input-suffix">{suffix}</span>}
      </div>
      {error
        ? <p className="field-error" id={`${id}-error`} role="alert">{error}</p>
        : <p className="field-hint" id={`${id}-hint`}>{hint}</p>}
    </div>
  );
}

export default function EmiCalculator() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: undefined }));
    setResult(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateLoanInputs(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setResult(null);
      return;
    }

    setResult(calculateEmi(
      Number(values.amount),
      Number(values.rate),
      Number(values.tenure)
    ));
  }

  return (
    <div className="calculator-card">
      <form className="input-panel" onSubmit={handleSubmit} noValidate>
        <div className="panel-heading">
          <div className="panel-icon"><IndianRupee size={18} /></div>
          <div><h3>Loan details</h3><p>All fields are required</p></div>
        </div>

        <LoanField
          id="amount"
          label="Loan amount"
          value={values.amount}
          onChange={updateField}
          hint="Enter the amount you plan to borrow"
          error={errors.amount}
          min="0.01"
          step="0.01"
        />
        <LoanField
          id="rate"
          label="Interest rate"
          value={values.rate}
          onChange={updateField}
          suffix="% p.a."
          hint="Annual interest rate"
          error={errors.rate}
          min="0"
          step="0.01"
        />
        <LoanField
          id="tenure"
          label="Loan tenure"
          value={values.tenure}
          onChange={updateField}
          suffix="Years"
          hint="Enter tenure in whole years"
          error={errors.tenure}
          min="1"
          step="1"
        />

        <div className="form-note"><Info size={15} /> Interest is calculated on a monthly reducing balance.</div>
        <button className="calculate-button" type="submit">
          Calculate EMI <ArrowUpRight size={17} />
        </button>
      </form>

      <section className="result-panel" aria-label="EMI calculation result" aria-live="polite">
        <div className="result-topline"><span>YOUR ESTIMATED EMI</span><span className="result-status">● {result ? "Calculated" : "Ready"}</span></div>
        {result ? (
          <>
            <p className="emi-value">{formatCurrency(result.monthlyEmi)}<small> / month</small></p>
            <p className="result-caption">Your estimated monthly payment</p>
            <div className="result-divider" />
            <div className="breakdown-row"><span>Principal amount</span><strong>{formatCurrency(Number(values.amount))}</strong></div>
            <div className="breakdown-row"><span>Total interest</span><strong>{formatCurrency(result.totalInterest)}</strong></div>
            <div className="breakdown-row total-row"><span>Total payment</span><strong>{formatCurrency(result.totalPayment)}</strong></div>
            <div className="payment-bar" aria-label="Payment composition">
              <span style={{ width: `${(Number(values.amount) / result.totalPayment) * 100}%` }} />
              <i />
            </div>
            <div className="legend"><span><i className="principal-dot" /> Principal</span><span><i className="interest-dot" /> Interest</span></div>
          </>
        ) : (
          <div className="empty-result">
            <div className="empty-icon"><Calculator size={25} /></div>
            <h3>Your result will appear here</h3>
            <p>Enter valid loan details and select <b>Calculate EMI</b> to see your monthly payment and repayment breakdown.</p>
            <div className="preview-lines"><i /><i /><i /></div>
          </div>
        )}
        <p className="result-footnote">Figures are estimates and rounded to two decimal places for display.</p>
      </section>
    </div>
  );
}
