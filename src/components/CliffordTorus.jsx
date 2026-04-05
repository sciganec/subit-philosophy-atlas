import React from 'react';
import { archetypes } from '../data/archetypes';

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

const getCoords = (arch) => {
  const x = whoMap[arch.who] * 4 + whereMap[arch.where];
  const y = whenMap[arch.when] * 4 + whyMap[arch.why];
  return { x, y };
};

const CliffordTorus = ({ activeArchetype, onSelectArchetype }) => {
  if (!activeArchetype) return null;

  const gridSize = 16;
  const cellSize = 18; // Size of each cell in SVG coordinates
  const svgWidth = gridSize * cellSize;
  const svgHeight = gridSize * cellSize;

  const activeCoords = getCoords(activeArchetype);
  const mainColor = colorRgb[activeArchetype.colorSeq[0]] || '#ffffff';

  // Calculate connections mathematically to draw lines
  // Antipode is exactly 8 units away in both axes modulo 16
  const antipodeX = (activeCoords.x + 8) % 16;
  const antipodeY = (activeCoords.y + 8) % 16;

  // Render nodes
  const nodes = archetypes.map((a) => {
    const { x, y } = getCoords(a);
    const isActive = a.id === activeArchetype.id;
    const isAntipode = x === antipodeX && y === antipodeY;
    
    // Determine neighbor
    const xDiff = Math.abs(x - activeCoords.x);
    const yDiff = Math.abs(y - activeCoords.y);
    const isNeighbor = (xDiff === 1 && yDiff === 0) || (xDiff === 0 && yDiff === 1);

    let fill = 'rgba(255, 255, 255, 0.1)';
    let r = 2;
    if (isActive) {
      fill = mainColor;
      r = 5;
    } else if (isAntipode) {
      fill = '#ef4444'; // Red for antipode
      r = 4;
    } else if (isNeighbor) {
      fill = '#a855f7'; // Purple for neighbors
      r = 3;
    }

    return (
      <circle
        key={a.id}
        cx={x * cellSize + cellSize / 2}
        cy={y * cellSize + cellSize / 2}
        r={r}
        fill={fill}
        style={{ cursor: 'pointer', transition: 'all 0.3s' }}
        onClick={() => onSelectArchetype && onSelectArchetype(a)}
      >
        <title>{a.title}</title>
      </circle>
    );
  });

  return (
    <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h4 style={{ margin: '0 0 1rem 0', color: '#9ca3af', fontWeight: '500', fontSize: '0.9rem' }}>
        Clifford Torus Projection (S¹ × S¹)
      </h4>
      <svg 
        width="100%" 
        height="100%" 
        viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
        style={{ maxWidth: '300px', backgroundColor: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px' }}
      >
        {/* Draw subtle grid lines */}
        {Array.from({ length: 17 }).map((_, i) => (
          <React.Fragment key={`grid-${i}`}>
            <line x1={i * cellSize} y1={0} x2={i * cellSize} y2={svgHeight} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            <line x1={0} y1={i * cellSize} x2={svgWidth} y2={i * cellSize} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          </React.Fragment>
        ))}

        {nodes}

        {/* Draw connection line to Antipode (showing topological wrap if needed) */}
        {/* For simplicity we just draw a line. If it wraps, we'd need multiple segments, but a direct line in this parametric space signifies the cut across the flat torus */}
        <line 
          x1={activeCoords.x * cellSize + cellSize / 2} 
          y1={activeCoords.y * cellSize + cellSize / 2} 
          x2={antipodeX * cellSize + cellSize / 2} 
          y2={antipodeY * cellSize + cellSize / 2} 
          stroke="url(#grad)" 
          strokeWidth="1.5" 
          strokeDasharray="4 2" 
          opacity="0.6"
        />

        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: mainColor, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#ef4444', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
      </svg>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', fontSize: '0.7rem', color: '#9ca3af' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: mainColor }}></div> Active</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }}></div> Antipode</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7' }}></div> Neighbors</span>
      </div>
    </div>
  );
};

export default CliffordTorus;
