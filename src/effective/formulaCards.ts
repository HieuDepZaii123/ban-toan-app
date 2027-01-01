/**
 * Thẻ công thức: tự nhớ lại công thức từ tên của nó, rồi mới xem. Nhớ lại (retrieval practice)
 * giữ kiến thức lâu hơn đọc lại, và giãn cách (1, 3, 7, 21 ngày) giữ lâu hơn ôn dồn.
 * Mỗi ngày: các thẻ đến hạn, cộng tối đa 5 thẻ mới.
 */
import { isRecord } from "../lib/isRecord.ts";
import { formulaGroups } from "../content/formulaBook.ts";

export const CARD_DAYS = [1, 3, 7, 21] as const;
export const NEW_PER_DAY = 5;
const DAY_MS = 86_400_000;

/** Nhóm không mặc định: không nằm trong đề THPT. Người học vẫn bật được. */
const OFF_BY_DEFAULT = new Set(["Học máy", "Toán trong đời sống"]);

export type FormulaCard = { id: string; group: string; name: string; nameEn?: string; tex: string; note?: string; noteEn?: string };

export const FORMULA_CARDS: readonly FormulaCard[] = formulaGroups.flatMap((group) =>
  group.items.map((item) => ({ id: `${group.title}::${item.name}`, group: group.title, ...item })),
);
const IDS = new Set(FORMULA_CARDS.map((card) => card.id));
export const GROUPS: readonly string[] = formulaGroups.map((group) => group.title);
export const DEFAULT_GROUPS: readonly string[] = GROUPS.filter((group) => !OFF_BY_DEFAULT.has(group));

export type CardState = { box: number; due: number };
export type CardDeck = { groups: string[]; cards: Record<string, CardState>; newDay: string; newCount: number };

export const DECK_KEY = "ban-toan-the-cong-thuc-v1";

export function emptyDeck(): CardDeck {
  return { groups: [...DEFAULT_GROUPS], cards: {}, newDay: "", newCount: 0 };
}

export function readDeck(raw: unknown): CardDeck {
  if (!isRecord(raw)) return emptyDeck();
  const groups = Array.isArray(raw.groups) ? raw.groups.filter((group): group is string => typeof group === "string" && GROUPS.includes(group)) : [...DEFAULT_GROUPS];
  const cards: Record<string, CardState> = {};
  if (isRecord(raw.cards)) {
    for (const [id, row] of Object.entries(raw.cards)) {
      if (!IDS.has(id) || !isRecord(row) || typeof row.box !== "number" || typeof row.due !== "number" || !Number.isFinite(row.due)) continue;
      cards[id] = { box: Math.min(CARD_DAYS.length, Math.max(0, Math.floor(row.box))), due: row.due };
    }
  }
  return {
    groups,
    cards,
    newDay: typeof raw.newDay === "string" ? raw.newDay : "",
    newCount: typeof raw.newCount === "number" && Number.isFinite(raw.newCount) ? Math.max(0, Math.floor(raw.newCount)) : 0,
  };
}

export function loadDeck(storage: Pick<Storage, "getItem"> = localStorage): CardDeck {
  try {
    return readDeck(JSON.parse(storage.getItem(DECK_KEY) || "null"));
  } catch {
    return emptyDeck();
  }
}

export function saveDeck(deck: CardDeck, storage: Pick<Storage, "setItem"> = localStorage): void {
  try {
    storage.setItem(DECK_KEY, JSON.stringify(deck));
  } catch {
    /* storage full or blocked */
  }
}

/** Thẻ hôm nay: đến hạn trước (quá hạn lâu nhất trước), rồi thẻ mới cho tới đủ 5 thẻ mới trong ngày. */
export function todayCards(deck: CardDeck, day: string, now: number): FormulaCard[] {
  const inGroups = FORMULA_CARDS.filter((card) => deck.groups.includes(card.group));
  const due = inGroups
    .filter((card) => deck.cards[card.id] && deck.cards[card.id]!.box < CARD_DAYS.length && deck.cards[card.id]!.due <= now)
    .sort((a, b) => deck.cards[a.id]!.due - deck.cards[b.id]!.due);
  const usedNew = deck.newDay === day ? deck.newCount : 0;
  const fresh = inGroups.filter((card) => !deck.cards[card.id]).slice(0, Math.max(0, NEW_PER_DAY - usedNew));
  return [...due, ...fresh];
}

/**
 * Chấm một thẻ. Nhớ thì lên hộp sau (hộp cuối là đã thuộc, không hẹn nữa); chưa nhớ thì về hộp
 * đầu, hẹn ngày mai.
 */
export function gradeCard(deck: CardDeck, id: string, remembered: boolean, day: string, now: number): CardDeck {
  const old = deck.cards[id];
  const isNew = !old;
  const box = remembered ? (old ? old.box + 1 : 1) : 0;
  const days = remembered ? CARD_DAYS[Math.min(box, CARD_DAYS.length) - 1] ?? CARD_DAYS[0] : 1;
  const state: CardState = { box, due: box >= CARD_DAYS.length ? Number.MAX_SAFE_INTEGER : now + days * DAY_MS };
  const newCount = isNew ? (deck.newDay === day ? deck.newCount : 0) + 1 : deck.newDay === day ? deck.newCount : 0;
  return { ...deck, cards: { ...deck.cards, [id]: state }, newDay: day, newCount };
}

export function deckStats(deck: CardDeck): { learning: number; learned: number; total: number } {
  const inGroups = FORMULA_CARDS.filter((card) => deck.groups.includes(card.group));
  let learning = 0;
  let learned = 0;
  for (const card of inGroups) {
    const state = deck.cards[card.id];
    if (!state) continue;
    if (state.box >= CARD_DAYS.length) learned += 1;
    else learning += 1;
  }
  return { learning, learned, total: inGroups.length };
}
