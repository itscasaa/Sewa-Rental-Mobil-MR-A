import React, { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { calculateInstallment } from "../../utils/calculateInstallment";
import { formatCurrency } from "../../utils/formatCurrency";
import AnimatedCounter from "../effects/AnimatedCounter";

/**
 * Interactive monthly payment estimator shown on the Car Detail page.
 * Pure client-side estimate — not a financing offer.
 */
export default function InstallmentSimulator({ price }) {
  const [downPayment, setDownPayment] = useState(Math.round(price * 0.2));
  const [termMonths, setTermMonths] = useState(60);
  const [interestRate, setInterestRate] = useState(6.5);

  const result = useMemo(
    () =>
      calculateInstallment({
        price,
        downPayment,
        annualInterestRate: interestRate,
        termMonths,
      }),
    [price, downPayment, interestRate, termMonths]
  );

  return (
    <div className="glass-card rounded-2xl p-8">
      <div className="mb-6 flex items-center gap-2">
        <Calculator className="h-5 w-5 text-gold" />
        <h3 className="font-display text-xl font-semibold text-ivory">
          Installment Simulator
        </h3>
      </div>

      <div className="space-y-6">
        <Field label={`Down Payment — ${formatCurrency(downPayment)}`}>
          <input
            type="range"
            min={0}
            max={price * 0.8}
            step={1000}
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className="w-full accent-gold"
          />
        </Field>

        <Field label={`Loan Term — ${termMonths} months`}>
          <input
            type="range"
            min={12}
            max={84}
            step={12}
            value={termMonths}
            onChange={(e) => setTermMonths(Number(e.target.value))}
            className="w-full accent-gold"
          />
        </Field>

        <Field label={`Interest Rate — ${interestRate}% APR`}>
          <input
            type="range"
            min={2}
            max={12}
            step={0.1}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-gold"
          />
        </Field>
      </div>

      <div className="mt-8 rounded-xl border border-gold/30 bg-gold/5 p-6 text-center">
        <p className="text-xs uppercase tracking-wider text-platinum/60">
          Estimated Monthly Payment
        </p>
        <p className="mt-2 font-display text-4xl font-semibold text-gold">
          <AnimatedCounter value={result.monthlyPayment} prefix="$" duration={0.8} />
        </p>
        <p className="mt-2 text-xs text-platinum/50">
          Total interest: {formatCurrency(result.totalInterest)}
        </p>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-platinum/40">
        This is an estimate for illustration purposes only and does not
        constitute a financing offer. Contact our finance team for actual
        rates and terms.
      </p>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm text-platinum/70">{label}</label>
      {children}
    </div>
  );
}
