import React from 'react';
import { archetypes } from '../data/archetypes';

// ── Unified colors (same mapping as CliffordView) ──────────────────────────────
const HEX = {
  ME: '#3b82f6', EAST: '#3b82f6', SPRING: '#3b82f6', TRUE: '#3b82f6',
  WE: '#22c55e', SOUTH: '#22c55e', SUMMER: '#22c55e', GOOD: '#22c55e',
  YOU: '#eab308', WEST: '#eab308', AUTUMN: '#eab308', BEAUTY: '#eab308',
  THEY: '#a855f7', NORTH: '#a855f7', WINTER: '#a855f7', POWER: '#a855f7',
};
const EMOJI_HEX = { '🔵': '#3b82f6', '🟢': '#22c55e', '🟡': '#eab308', '🟣': '#a855f7' };

// ── Bit-ordered grid coords (same logic as dec formula) ────────────────────────
// X axis = WHO (bits 7-6) × 4 + WHERE (bits 5-4)  → 0..15
// Y axis = WHEN (bits 3-2) × 4 + WHY (bits 1-0)   → 0..15
const WHO_B  = { ME: 2, WE: 3, YOU: 1, THEY: 0 };
const WHERE_B = { EAST: 2, SOUTH: 3, WEST: 1, NORTH: 0 };
const WHEN_B  = { SPRING: 2, SUMMER: 3, AUTUMN: 1, WINTER: 0 };
const WHY_B   = { TRUE: 2, GOOD: 3, BEAUTY: 1, POWER: 0 };

const getCoords = (arch) => ({
  x: WHO_B[arch.who] * 4 + WHERE_B[arch.where],   // 0..15
  y: WHEN_B[arch.when] * 4 + WHY_B[arch.why],      // 0..15
});

function getDominantColor(arch) {
  const chars = [...arch.colorSeq];
  const cnt = { '🔵': 0, '🟢': 0, '🟡': 0, '🟣': 0 };
  chars.forEach(c => { if (cnt[c] !== undefined) cnt[c]++; });
  const max = Math.max(...Object.values(cnt));
  if (max >= 3) return EMOJI_HEX[Object.entries(cnt).find(([, v]) => v === max)[0]];
  return HEX[arch.who];
}

function isPure(arch) {
  const c = [...arch.colorSeq];
  return c.every(x => x === c[0]);
}

const CliffordTorus = ({ activeArchetype, onSelectArchetype }) => {
  if (!activeArchetype) return null;

  const CELL  = 18;
  const GRID  = 16;
  const SIZE  = GRID * CELL;

  const activeCoords  = getCoords(activeArchetype);
  const activeColor   = getDominantColor(activeArchetype);

  // Antipode: flip each bit-pair → XOR with 0b11 = 3
  const antX = (activeCoords.x + 8) % 16;
  const antY = (activeCoords.y + 8) % 16;

  const nodes = archetypes.map(a => {
    const { x, y } = getCoords(a);
    const isActive   = a.id === activeArchetype.id;
    const isAntipode = x === antX && y === antY;
    const xDiff = Math.abs(x - activeCoords.x);
    const yDiff = Math.abs(y - activeCoords.y);
    const isNeighbor = (xDiff === 1 && yDiff === 0) || (xDiff === 0 && yDiff === 1);
    const pure = isPure(a);

    let fill, r;
    if (isActive) {
      fill = activeColor;
      r = 5;
    } else if (isAntipode) {
      fill = '#ef4444';
      r = 4;
    } else if (isNeighbor) {
      fill = getDominantColor(a);
      r = 3;
    } else if (pure) {
      fill = getDominantColor(a);
      r = 2.5;
    } else {
      fill = HEX[a.who] + '30';
      r = 1.5;
    }

    return (
      <circle
        key={a.id}
        cx={x * CELL + CELL / 2}
        cy={y * CELL + CELL / 2}
        r={r}
        fill={fill}
        style={{ cursor: 'pointer', transition: 'all 0.2s' }}
        onClick={() => onSelectArchetype?.(a)}
      >
        <title>{a.colorSeq} {a.title} · {a.philosopher}</title>
      </circle>
    );
  });

  // Quadrant color bands (NORTH·THEY / WEST·YOU / EAST·ME / SOUTH·WE)
  const QUADRANT_FILL = [
    { x: 0,  y: 0,  w: 4, h: 16, color: HEX.THEY },   // WHO=THEY (x bits 0..3)
    { x: 4,  y: 0,  w: 4, h: 16, color: HEX.YOU  },   // WHO=YOU  (x bits 4..7)
    { x: 8,  y: 0,  w: 4, h: 16, color: HEX.ME   },   // WHO=ME   (x bits 8..11)
    { x: 12, y: 0,  w: 4, h: 16, color: HEX.WE   },   // WHO=WE   (x bits 12..15)
    { x: 0,  y: 0,  w: 16, h: 4, color: HEX.WINTER }, // WHEN=WINTER (y bits 0..3)
    { x: 0,  y: 4,  w: 16, h: 4, color: HEX.AUTUMN }, // WHEN=AUTUMN
    { x: 0,  y: 8,  w: 16, h: 4, color: HEX.SPRING }, // WHEN=SPRING
    { x: 0,  y: 12, w: 16, h: 4, color: HEX.SUMMER }, // WHEN=SUMMER
  ].slice(0, 4); // Only WHO bands to avoid double-overlap; WHEN visible via nodes

  return (
    <div style={{
      padding: '1rem',
      background: 'rgba(0,0,0,0.25)',
      borderRadius: '16px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <h4 style={{ margin: '0 0 0.75rem', color: '#9ca3af',
        fontWeight: 500, fontSize: '0.85rem', letterSpacing: '0.5px' }}>
        Проєкція Кліффорда 16×16 · bit-order
      </h4>
      <svg
        width="100%"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        style={{ maxWidth: '300px', backgroundColor: 'rgba(6,6,12,0.6)',
          borderRadius: '8px', overflow: 'visible' }}
      >
        {/* WHO color strips (vertical) */}
        {[
          { xStart: 0,  who: 'THEY' },
          { xStart: 4,  who: 'YOU'  },
          { xStart: 8,  who: 'ME'   },
          { xStart: 12, who: 'WE'   },
        ].map(({ xStart, who }) => (
          <rect key={who}
            x={xStart * CELL} y={0} width={4 * CELL} height={SIZE}
            fill={HEX[who]} opacity={0.05} />
        ))}

        {/* WHEN color strips (horizontal) */}
        {[
          { yStart: 0,  when: 'WINTER' },
          { yStart: 4,  when: 'AUTUMN' },
          { yStart: 8,  when: 'SPRING' },
          { yStart: 12, when: 'SUMMER' },
        ].map(({ yStart, when }) => (
          <rect key={when}
            x={0} y={yStart * CELL} width={SIZE} height={4 * CELL}
            fill={HEX[when]} opacity={0.04} />
        ))}

        {/* Grid lines */}
        {Array.from({ length: GRID + 1 }).map((_, i) => (
          <React.Fragment key={`g${i}`}>
            <line x1={i * CELL} y1={0} x2={i * CELL} y2={SIZE}
              stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            <line x1={0} y1={i * CELL} x2={SIZE} y2={i * CELL}
              stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </React.Fragment>
        ))}

        {/* Separator lines between WHO groups */}
        {[4, 8, 12].map(x => (
          <line key={`sep-x-${x}`}
            x1={x * CELL} y1={0} x2={x * CELL} y2={SIZE}
            stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="2,2" />
        ))}
        {[4, 8, 12].map(y => (
          <line key={`sep-y-${y}`}
            x1={0} y1={y * CELL} x2={SIZE} y2={y * CELL}
            stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="2,2" />
        ))}

        {/* Connection to antipode */}
        <line
          x1={activeCoords.x * CELL + CELL / 2}
          y1={activeCoords.y * CELL + CELL / 2}
          x2={antX * CELL + CELL / 2}
          y2={antY * CELL + CELL / 2}
          stroke="#ef4444" strokeWidth="1" strokeOpacity="0.45"
        />

        {nodes}
      </svg>

      {/* Mini legend */}
      <div style={{
        display: 'flex', gap: '12px', marginTop: '10px',
        flexWrap: 'wrap', justifyContent: 'center',
      }}>
        {[
          { col: activeColor, label: 'Активний' },
          { col: '#ef4444',   label: 'Антипод'  },
          { col: '#888',      label: 'Сусід'    },
        ].map(({ col, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%',
              background: col, boxShadow: `0 0 5px ${col}` }} />
            <span style={{ fontSize: '10px', color: '#6b7280' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CliffordTorus;
