import { useState } from "react";
import { Calculator, RotateCcw, ShieldCheck } from "lucide-react";
import EmiCalculator from "./components/EmiCalculator";

export default function App() {
  const [resetKey, setResetKey] = useState(0);

  function resetCalculator() {
    setResetKey((currentKey) => currentKey + 1);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="ClearPath home">
          <span className="brand-mark"><Calculator size={19} /></span>
          <span>clearpath<span className="brand-dot">.</span></span>
        </a>
        <span className="topbar-note"><ShieldCheck size={15} /> Simple. Transparent. Testable.</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">LOAN PLANNING TOOL</span>
          <h1>Know your EMI<br /><span>before you commit.</span></h1>
          <p>Estimate your monthly loan payment with a clear breakdown of interest and total repayment.</p>
          <div className="hero-points">
            <span><i /> Instant calculation</span>
            <span><i /> Clear input validation</span>
            <span><i /> No hidden assumptions</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-card">
            <div className="art-card-top"><span>MONTHLY PAYMENT</span><span className="art-dot" /></div>
            <strong>₹ 18,742</strong>
            <div className="art-line" />
            <div className="art-bars"><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="art-card-bottom"><span>Principal</span><b>Interest</b></div>
          </div>
          <div className="floating-note"><span className="floating-check">✓</span><span><b>Plan with clarity</b><small>Understand every number</small></span></div>
        </div>
      </section>

      <section className="calculator-section" aria-labelledby="calculator-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EMI CALCULATOR</span>
            <h2 id="calculator-title">Calculate your loan</h2>
            <p>Enter your loan details to see an estimated repayment plan.</p>
          </div>
          <button className="reset-button" type="button" onClick={resetCalculator}>
            <RotateCcw size={15} /> Reset
          </button>
        </div>
        <EmiCalculator key={resetKey} />
        <p className="disclaimer">This is an estimate for planning purposes. Your lender may apply different fees, rates, or rounding rules.</p>
      </section>

      <footer className="footer">
        <span>© 2026 ClearPath</span>
        <span>Made for clearer financial decisions</span>
      </footer>
    </main>
  );
}
