import { C, EMOJI_HEX } from '../constants/colors';

/**
 * Повертає домінантний колір архетипу.
 * Якщо 3+ емодзі одного кольору → той колір, інакше → колір осі WHO.
 */
export function getDominantColor(colorSeq, who) {
  const cnt = { '🔵': 0, '🟢': 0, '🟡': 0, '🟣': 0 };
  for (const ch of colorSeq) {
    if (cnt[ch] !== undefined) cnt[ch]++;
  }
  const max = Math.max(...Object.values(cnt));
  if (max >= 3) {
    const emoji = Object.entries(cnt).find(([, v]) => v === max)[0];
    return EMOJI_HEX[emoji];
  }
  return C[who];
}

/**
 * Повертає true для чистих (монохромних) архетипів:
 * всі 4 емодзі однакового кольору.
 */
export function isPure(colorSeq) {
  const chars = [...colorSeq].filter(c => c in { '🔵': 1, '🟢': 1, '🟡': 1, '🟣': 1 });
  return chars.length === 4 && new Set(chars).size === 1;
}
