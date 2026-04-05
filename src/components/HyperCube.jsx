import React from 'react';
import { archetypes } from '../data/archetypes';
import { generateSymbolicTitle } from '../utils/textGenerator';

const whoMap = { ME: 0, WE: 1, YOU: 2, THEY: 3 };
const whereMap = { EAST: 0, SOUTH: 1, WEST: 2, NORTH: 3 };
const whenMap = { SPRING: 0, SUMMER: 1, AUTUMN: 2, WINTER: 3 };
const whyMap = { TRUE: 0, GOOD: 1, BEAUTY: 2, POWER: 3 };

const colorRgb = {
  '🔵': '#3b82f6',
  '🟢': '#22c55e',
  '🟡': '#eab308',
  '🟣': '#a855f7'
};

const HyperCube = ({ filters, onSelectArchetype }) => {
  const W = 800;
  const H = 400;

  const macroCols = 4;
  const macroRows = 4;
  const microCols = 4;
  const microRows = 4;

  const cellW = W / macroCols;
  const cellH = H / macroRows;

  const m_cellW = (cellW * 0.7) / microCols;
  const m_cellH = (cellH * 0.7) / microRows;

  const nodes = archetypes.map(a => {
    const mx = whoMap[a.who];
    const my = whereMap[a.where];

    const mix = whenMap[a.when];
    const miy = whyMap[a.why];

    const cx = (mx * cellW) + (cellW * 0.15) + (mix * m_cellW) + (m_cellW / 2);
    const cy = (my * cellH) + (cellH * 0.15) + (miy * m_cellH) + (m_cellH / 2);

    let isVisible = true;
    if (filters.who !== 'all' && a.who !== filters.who) isVisible = false;
    if (filters.where !== 'all' && a.where !== filters.where) isVisible = false;
    if (filters.when !== 'all' && a.when !== filters.when) isVisible = false;
    if (filters.why !== 'all' && a.why !== filters.why) isVisible = false;

    const fill = isVisible ? (colorRgb[a.colorSeq[0]] || '#fff') : 'rgba(255,255,255,0.05)';
    const r = isVisible ? 3.5 : 1.5;

    return (
      <circle
        key={a.id}
        cx={cx}
        cy={cy}
        r={r}
        fill={fill}
        style={{ transition: 'all 0.3s ease', cursor: 'pointer', filter: isVisible ? `drop-shadow(0 0 4px ${fill})` : 'none' }}
        onClick={() => onSelectArchetype && onSelectArchetype(a)}
      >
        <title>{generateSymbolicTitle(a)}</title>
      </circle>
    );
  });

  return (
    <div style={{
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      background: 'rgba(25, 25, 35, 0.4)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '24px',
      padding: '2rem',
      marginBottom: '2rem'
    }}>
      <h3 style={{ color: '#9ca3af', marginBottom: '1rem', fontWeight: 500, letterSpacing: '2px', fontFamily: "'Outfit', sans-serif" }}>
        ГЛОБАЛЬНА ПРОЄКЦІЯ (HYPERLATTICE)
      </h3>
      <svg 
        width="100%" 
        viewBox={`0 0 ${W} ${H}`} 
        style={{ maxWidth: '900px', overflow: 'visible' }}
      >
        {nodes}
      </svg>
      <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', color: '#6b7280', fontSize: '0.8rem', fontFamily: "'Inter', sans-serif" }}>
        <span>Макрокосм (WHO ↔ WHERE)</span>
        <span>Мікрокосм (WHEN ↔ WHY)</span>
      </div>
    </div>
  );
};

export default HyperCube;
