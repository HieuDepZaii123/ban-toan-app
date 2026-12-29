/**
 * Risk-free gain from "home-made leverage" for a stake alpha when a levered firm L is priced at V_L and the
 * unlevered firm U at V_U (perfect market, perpetual risk-free debt, same borrowing rate for firm and investor).
 * V_L > V_U: sell alpha of L's equity (alpha(V_L - D)), borrow alpha*D, buy alpha of U (alpha*V_U); the cash left is
 * alpha(V_L - V_U) > 0 and the future cash flows are unchanged. V_L < V_U: do the reverse for alpha(V_U - V_L) > 0.
 * Returned value is the signed difference alpha(V_L - V_U); its absolute value is the gain, and it is 0 only when V_L = V_U.
 */
export function arbitrageProfit(Vu: number, Vl: number, D: number, alpha: number): number {
  if (![Vu, Vl, D, alpha].every(Number.isFinite) || Vu <= 0 || Vl <= 0 || D < 0 || D > Vl || alpha <= 0 || alpha > 1)
    throw new RangeError("invalid arbitrage inputs");
  return alpha * (Vl - D) + alpha * D - alpha * Vu;
}
