/**
 * SUBIT Atlas — Data Integrity Utilities
 * 
 * Run these in your browser console (with the app open) to audit and fix data.
 * Or import into a script.
 */

// Bit mappings per TUTORIAL.md formula:
// dec = (WHO << 6) | (WHERE << 4) | (WHEN << 2) | WHY
const WHO_BITS  = { ME: 0b10, WE: 0b11, YOU: 0b01, THEY: 0b00 };
const WHERE_BITS = { EAST: 0b10, SOUTH: 0b11, WEST: 0b01, NORTH: 0b00 };
const WHEN_BITS  = { SPRING: 0b10, SUMMER: 0b11, AUTUMN: 0b01, WINTER: 0b00 };
const WHY_BITS   = { TRUE: 0b10, GOOD: 0b11, BEAUTY: 0b01, POWER: 0b00 };

export function calcCorrectDec(archetype) {
  const { who, where, when, why } = archetype;
  return (WHO_BITS[who] << 6) | (WHERE_BITS[where] << 4) | (WHEN_BITS[when] << 2) | WHY_BITS[why];
}

/**
 * Returns each archetype with corrected `dec` value (overrides stored value).
 * Use this instead of raw archetypes in all components for guaranteed correctness.
 */
export function withCorrectDec(archetypeArr) {
  return archetypeArr.map(a => ({ ...a, dec: calcCorrectDec(a) }));
}

/**
 * Audit report — returns structured audit results
 */
export function auditArchetypes(archetypeArr) {
  const wrongDec = [];
  const decSeen = {};
  const dupDec = [];
  const philSeen = {};
  const dupPhil = [];

  for (const a of archetypeArr) {
    // Check dec
    const correct = calcCorrectDec(a);
    if (correct !== a.dec) wrongDec.push({ id: a.id, stored: a.dec, correct, axes: `${a.who}·${a.where}·${a.when}·${a.why}` });

    // Check duplicate dec
    if (decSeen[correct] !== undefined) {
      dupDec.push({ dec: correct, ids: [decSeen[correct], a.id] });
    } else {
      decSeen[correct] = a.id;
    }

    // Check duplicate philosopher
    const key = a.philosopher?.toLowerCase().trim();
    if (philSeen[key] !== undefined) {
      dupPhil.push({ philosopher: a.philosopher, ids: [philSeen[key], a.id] });
    } else {
      philSeen[key] = a.id;
    }
  }

  return { wrongDec, dupDec, dupPhil, total: archetypeArr.length };
}
