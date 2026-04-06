/**
 * SUBIT Atlas — Data Integrity Audit Script
 * 
 * Run in browser console or as a module.
 * Paste archetypes array below, or import it.
 * 
 * Checks:
 * 1. Correct dec formula: (WHO<<6)|(WHERE<<4)|(WHEN<<2)|WHY
 * 2. Duplicate dec values
 * 3. Duplicate philosophers
 * 4. Missing / null fields
 */

import { archetypes } from '../src/data/archetypes.js';

const WHO_BITS  = { ME: 0b10, WE: 0b11, YOU: 0b01, THEY: 0b00 };
const WHERE_BITS = { EAST: 0b10, SOUTH: 0b11, WEST: 0b01, NORTH: 0b00 };
const WHEN_BITS  = { SPRING: 0b10, SUMMER: 0b11, AUTUMN: 0b01, WINTER: 0b00 };
const WHY_BITS   = { TRUE: 0b10, GOOD: 0b11, BEAUTY: 0b01, POWER: 0b00 };

function calcDec(a) {
  return (WHO_BITS[a.who] << 6) | (WHERE_BITS[a.where] << 4) | (WHEN_BITS[a.when] << 2) | WHY_BITS[a.why];
}

console.log('══════════════════════════════════════════');
console.log('  SUBIT Atlas — Data Integrity Audit');
console.log('══════════════════════════════════════════');

// 1. Wrong dec values
const wrongDec = archetypes.filter(a => calcDec(a) !== a.dec);
console.log(`\n❌ Wrong dec values: ${wrongDec.length}`);
wrongDec.forEach(a => {
  console.log(`  id:${a.id} ${a.who}·${a.where}·${a.when}·${a.why} → stored: ${a.dec}, correct: ${calcDec(a)}`);
});

// 2. Duplicate dec values
const decMap = {};
archetypes.forEach(a => {
  if (!decMap[a.dec]) decMap[a.dec] = [];
  decMap[a.dec].push(a.id);
});
const dupDec = Object.entries(decMap).filter(([, ids]) => ids.length > 1);
console.log(`\n❌ Duplicate dec values: ${dupDec.length}`);
dupDec.forEach(([dec, ids]) => console.log(`  dec:${dec} → ids: ${ids.join(', ')}`));

// 3. Duplicate philosophers
const philMap = {};
archetypes.forEach(a => {
  const key = a.philosopher?.toLowerCase().trim();
  if (!philMap[key]) philMap[key] = [];
  philMap[key].push(a.id);
});
const dupPhil = Object.entries(philMap).filter(([, ids]) => ids.length > 1);
console.log(`\n❌ Duplicate philosophers: ${dupPhil.length}`);
dupPhil.forEach(([p, ids]) => console.log(`  "${p}" → ids: ${ids.join(', ')}`));

// 4. Missing fields
const missingFields = archetypes.filter(a =>
  !a.who || !a.where || !a.when || !a.why || !a.philosopher || !a.title || !a.colorSeq
);
console.log(`\n❌ Missing required fields: ${missingFields.length}`);
missingFields.forEach(a => console.log(`  id:${a.id}`));

// 5. Summary
console.log(`\n══════════════════════════════════════════`);
console.log(`  Total archetypes: ${archetypes.length} (expected 256)`);
const issues = wrongDec.length + dupDec.length + dupPhil.length + missingFields.length;
console.log(`  Total issues found: ${issues}`);
console.log(`══════════════════════════════════════════`);

// 6. Export corrected dec values
console.log('\n✅ Correct dec values for ALL 256 entries (for patching):');
archetypes.forEach(a => {
  const correct = calcDec(a);
  if (correct !== a.dec) {
    console.log(`  { id: ${a.id} } dec should be ${correct} (was ${a.dec})`);
  }
});
