// This is one snapshot per independent trial, not an exchange matching engine.
export type Side = "buy" | "sell";
export type OrderKind = "market" | "limit" | "stop" | "stopLimit";
export type Ticket = {
  side: Side;
  kind: OrderKind;
  duration: "day" | "ioc" | "fok";
  quantity: number;
  limit: number;
  stop: number;
};
export type Quote = { price: number; size: number };
type Print = { side: Side; size: number; price: number };

export const books = {
  calm: {
    last: 100,
    bids: [{ price: 99.9, size: 40 }, { price: 99.8, size: 35 }, { price: 99.7, size: 25 }],
    asks: [{ price: 100.1, size: 30 }, { price: 100.2, size: 50 }, { price: 100.3, size: 20 }],
    tape: [{ side: "buy", size: 30, price: 100.1 }, { side: "sell", size: 50, price: 99.9 }, { side: "buy", size: 10, price: 100 }],
  },
  drop: {
    last: 94,
    bids: [{ price: 93.7, size: 10 }, { price: 93.4, size: 15 }, { price: 93, size: 20 }],
    asks: [{ price: 94.3, size: 25 }, { price: 94.6, size: 25 }, { price: 95, size: 40 }],
    tape: [{ side: "sell", size: 35, price: 97 }, { side: "sell", size: 20, price: 93.9 }, { side: "buy", size: 5, price: 94 }],
  },
  rally: {
    last: 106,
    bids: [{ price: 105.7, size: 25 }, { price: 105.4, size: 25 }, { price: 105, size: 40 }],
    asks: [{ price: 106.3, size: 10 }, { price: 106.6, size: 15 }, { price: 107, size: 20 }],
    tape: [{ side: "buy", size: 35, price: 103 }, { side: "buy", size: 20, price: 106.1 }, { side: "sell", size: 5, price: 106 }],
  },
} satisfies Record<string, { last: number; bids: Quote[]; asks: Quote[]; tape: Print[] }>;
export type Scenario = keyof typeof books;
export const initialAccount = { cash: 20_000, shares: 120, feeRate: 0.001 };

export function orderFlow(scenario: Scenario) {
  const { bids, asks, tape } = books[scenario];
  const total = (rows: Quote[]) => rows.reduce((s, q) => s + q.size, 0);
  const b = total(bids);
  const a = total(asks);
  let cvd = 0;
  const trades = tape.map(print => {
    const delta = print.side === "buy" ? print.size : -print.size;
    cvd += delta;
    return { ...print, delta, cvd };
  });
  return { bids, asks, trades, cvd, spread: asks[0]!.price - bids[0]!.price, imbalance: (b - a) / (b + a) };
}

function validPrice(p: number) {
  return p >= 0.1 && p <= 1000 && Math.abs(p * 10 - Math.round(p * 10)) < 1e-8;
}

export function previewOrder(scenario: Scenario, ticket: Ticket) {
  const { side, kind, duration, quantity, limit, stop } = ticket;
  const { bids, asks, last } = books[scenario];
  const { cash, shares, feeRate } = initialAccount;
  const buy = side === "buy";
  const levels = buy ? asks : bids;
  const limited = kind === "limit" || kind === "stopLimit";
  const conditional = kind === "stop" || kind === "stopLimit";
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) return { error: "quantity" } as const;
  if ((limited && !validPrice(limit)) || (conditional && !validPrice(stop))) return { error: "price" } as const;
  if (conditional && (buy ? stop <= 100 : stop >= 100)) return { error: "stop" } as const;
  if (!buy && quantity > shares) return { error: "shares" } as const;
  // Conservative paper buying-power check, including any unfilled remainder.
  const ceiling = limited ? limit : levels[levels.length - 1]!.price;
  if (buy && quantity * ceiling * (1 + feeRate) > cash) return { error: "cash" } as const;

  const awaitingTrigger = conditional && (buy ? last < stop : last > stop);
  const eligible = levels.filter(row => !limited || (buy ? row.price <= limit : row.price >= limit));
  const totalDepth = eligible.reduce((sum, row) => sum + row.size, 0);
  const fills: Quote[] = [];
  let remaining = quantity;
  let amount = 0;
  const tif = kind === "limit" ? duration : limited ? "day" : "ioc";
  if (!awaitingTrigger && (tif !== "fok" || totalDepth >= quantity)) {
    for (const row of eligible) {
      if (remaining === 0) break;
      const size = Math.min(remaining, row.size);
      fills.push({ price: row.price, size });
      remaining -= size;
      amount += size * row.price;
    }
  }
  const filled = quantity - remaining;
  const working = awaitingTrigger || tif === "day" ? remaining : 0;
  const fee = feeRate * amount;
  return {
    awaitingTrigger, fills, filled, working, cancelled: remaining - working,
    average: filled ? amount / filled : null, amount, fee,
    cash: cash + (buy ? -amount : amount) - fee, shares: shares + (buy ? filled : -filled),
  };
}
