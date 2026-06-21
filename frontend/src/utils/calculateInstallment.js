/**
 * Calculates an estimated monthly installment using the standard
 * amortizing loan formula.
 *
 * @param {Object} params
 * @param {number} params.price - Vehicle price.
 * @param {number} params.downPayment - Upfront down payment.
 * @param {number} params.annualInterestRate - e.g. 6.5 for 6.5%.
 * @param {number} params.termMonths - Loan term in months.
 * @returns {{monthlyPayment: number, totalPayment: number, totalInterest: number}}
 */
export function calculateInstallment({
  price,
  downPayment = 0,
  annualInterestRate = 6.5,
  termMonths = 60,
}) {
  const principal = Math.max(price - downPayment, 0);
  const monthlyRate = annualInterestRate / 100 / 12;

  if (monthlyRate === 0) {
    const monthlyPayment = principal / termMonths;
    return {
      monthlyPayment,
      totalPayment: monthlyPayment * termMonths,
      totalInterest: 0,
    };
  }

  const factor = Math.pow(1 + monthlyRate, termMonths);
  const monthlyPayment = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = monthlyPayment * termMonths;
  const totalInterest = totalPayment - principal;

  return {
    monthlyPayment: Math.round(monthlyPayment),
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalInterest),
  };
}
