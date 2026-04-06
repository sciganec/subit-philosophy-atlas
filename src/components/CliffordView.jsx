import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html, Line } from '@react-three/drei';
import { archetypes } from '../data/archetypes';

// ── Unified color system: same hex for each of the 4 modes ────────────────────
// PRIME 🔵 = ME / EAST / SPRING / TRUE
// SYNC  🟢 = WE / SOUTH / SUMMER / GOOD
// SCAN  🟡 = YOU / WEST / AUTUMN / BEAUTY
// CORE  🟣 = THEY / NORTH / WINTER / POWER
const C = {
  ME: '#3b82f6', EAST: '#3b82f6', SPRING: '#3b82f6', TRUE: '#3b82f6',
  WE: '#22c55e', SOUTH: '#22c55e', SUMMER: '#22c55e', GOOD: '#22c55e',
  YOU: '#eab308', WEST: '#eab308', AUTUMN: '#eab308', BEAUTY: '#eab308',
  THEY: '#a855f7', NORTH: '#a855f7', WINTER: '#a855f7', POWER: '#a855f7',
};
const EMOJI_HEX  = { '🔵': '#3b82f6', '🟢': '#22c55e', '🟡': '#eab308', '🟣': '#a855f7' };
const EMOJI_NAME = { '🔵': 'PRIME', '🟢': 'SYNC', '🟡': 'SCAN', '🟣': 'CORE' };
const UK = {
  ME:'Я', WE:'Ми', YOU:'Ти', THEY:'Воно',
  EAST:'Схід', SOUTH:'Південь', WEST:'Захід', NORTH:'Північ',
  SPRING:'Генеза', SUMMER:'Повнота', AUTUMN:'Рефлексія', WINTER:'Нуль',
  TRUE:'Істина', GOOD:'Благо', BEAUTY:'Краса', POWER:'Сила',
};

// ── Bit-ordered positions on the ring ─────────────────────────────────────────
// Matches the dec formula: same bit weights for WHERE/WHEN/WHY
// NORTH=00 WEST=01 EAST=10 SOUTH=11 → each WHERE block clusters by its color
const WHERE_B = { EAST: 2, SOUTH: 3, WEST: 1, NORTH: 0 };
const WHEN_B  = { SPRING: 2, SUMMER: 3, AUTUMN: 1, WINTER: 0 };
const WHY_B   = { TRUE: 2, GOOD: 3, BEAUTY: 1, POWER: 0 };

function getPosition(state, r = 4) {
  const idx = (WHERE_B[state.where] << 4) | (WHEN_B[state.when] << 2) | WHY_B[state.why];
  const angle = (idx / 64) * Math.PI * 2;
  return [Math.cos(angle) * r, Math.sin(angle) * r, 0];
}

// ── Node color: dominant if 3+ same emoji, else WHO color ─────────────────────
function getDominantColor(state) {
  const chars = [...state.colorSeq];
  const cnt = { '🔵': 0, '🟢': 0, '🟡': 0, '🟣': 0 };
  chars.forEach(c => { if (cnt[c] !== undefined) cnt[c]++; });
  const max = Math.max(...Object.values(cnt));
  if (max >= 3) return EMOJI_HEX[Object.entries(cnt).find(([, v]) => v === max)[0]];
  return C[state.who];
}

// Pure node = all 4 axes same color (the 4 canonical modes)
function isPure(colorSeq) {
  const c = [...colorSeq];
  return c.length === 4 && c.every(x => x === c[0]);
}

// ── Hopf ring rotations ───────────────────────────────────────────────────────
const RING_ROT = {
  THEY: [0, 0, 0],
  YOU:  [Math.PI / 2, 0, Math.PI / 2],
  ME:   [Math.PI / 4, Math.PI / 4, 0],
  WE:   [-Math.PI / 4, -Math.PI / 4, 0],
};

function applyRot([x, y, z], [rx, ry, rz]) {
  const cZ = Math.cos(rz), sZ = Math.sin(rz);
  const x1 = x * cZ - y * sZ, y1 = x * sZ + y * cZ;
  const cY = Math.cos(ry), sY = Math.sin(ry);
  const x2 = x1 * cY + z * sY, z2 = -x1 * sY + z * cY;
  const cX = Math.cos(rx), sX = Math.sin(rx);
  const y3 = y1 * cX - z2 * sX, z3 = y1 * sX + z2 * cX;
  return [x2, y3, z3];
}

function buildPosMap() {
  const m = {};
  for (const a of archetypes) m[a.id] = applyRot(getPosition(a), RING_ROT[a.who]);
  return m;
}
const posMap = buildPosMap();

function getNeighborIds(a) {
  const ids = new Set();
  for (const b of archetypes) {
    if (b.id === a.id) continue;
    let d = 0;
    if (a.who !== b.who) d++;
    if (a.where !== b.where) d++;
    if (a.when !== b.when) d++;
    if (a.why !== b.why) d++;
    if (d === 1) ids.add(b.id);
  }
  return ids;
}

// ── Edge lines ─────────────────────────────────────────────────────────────────
function NeighborLines({ hoveredId }) {
  if (!hoveredId) return null;
  const a = archetypes.find(x => x.id === hoveredId);
  if (!a) return null;
  return (
    <>
      {[...getNeighborIds(a)].map(nid => {
        const nb = archetypes.find(x => x.id === nid);
        return (
          <Line key={nid} points={[posMap[hoveredId], posMap[nid]]}
            color={getDominantColor(nb)} lineWidth={1.5}
            transparent opacity={0.7} dashed dashScale={10} dashSize={0.5} gapSize={0.3} />
        );
      })}
    </>
  );
}

function AntipodeLines({ hoveredId }) {
  if (!hoveredId) return null;
  const a = archetypes.find(x => x.id === hoveredId);
  if (!a) return null;
  const ant = archetypes.find(b =>
    a.who !== b.who && a.where !== b.where && a.when !== b.when && a.why !== b.why);
  if (!ant) return null;
  return (
    <Line points={[posMap[hoveredId], posMap[ant.id]]}
      color="#ef4444" lineWidth={2} transparent opacity={0.55} />
  );
}

// ── Individual node ────────────────────────────────────────────────────────────
function MonadPoint({ state, isVisible, onSelect, onHover, isHovered }) {
  const pure     = isPure(state.colorSeq);
  const nodeColor = getDominantColor(state);
  const whoColor  = C[state.who];
  const r = isHovered ? (pure ? 0.30 : 0.24) : (pure ? 0.20 : 0.10);

  const colorChars = [...state.colorSeq];
  const axes = [
    { label: 'WHO',   uk: UK[state.who],   col: C[state.who] },
    { label: 'WHERE', uk: UK[state.where], col: C[state.where] },
    { label: 'WHEN',  uk: UK[state.when],  col: C[state.when] },
    { label: 'WHY',   uk: UK[state.why],   col: C[state.why] },
  ];

  return (
    <mesh
      position={getPosition(state)}
      onClick={e => { e.stopPropagation(); onSelect?.(state); }}
      onPointerOver={e => {
        e.stopPropagation();
        onHover?.(state.id);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        onHover?.(null);
        document.body.style.cursor = 'default';
      }}
    >
      <sphereGeometry args={[r, 16, 16]} />
      <meshBasicMaterial
        color={isHovered ? '#ffffff' : nodeColor}
        transparent
        opacity={isVisible ? 1 : 0.05}
      />

      {/* WHO-color outer ring for mixed-mode nodes */}
      {isVisible && !pure && (
        <mesh>
          <sphereGeometry args={[r + 0.045, 16, 16]} />
          <meshBasicMaterial color={whoColor} transparent opacity={0.15} wireframe />
        </mesh>
      )}

      {/* Pure node double-ring glow */}
      {isVisible && pure && (
        <>
          <mesh>
            <sphereGeometry args={[r + 0.10, 16, 16]} />
            <meshBasicMaterial color={nodeColor} transparent opacity={0.22} wireframe />
          </mesh>
          <mesh>
            <sphereGeometry args={[r + 0.20, 16, 16]} />
            <meshBasicMaterial color={nodeColor} transparent opacity={0.08} wireframe />
          </mesh>
        </>
      )}

      {/* Hover tooltip */}
      {isHovered && (
        <Html center zIndexRange={[100, 0]} position={[0, 0.65, 0]}>
          <div style={{
            background: 'rgba(6,6,12,0.97)',
            border: `1px solid ${nodeColor}60`,
            padding: '11px 15px',
            borderRadius: '12px',
            color: '#fff',
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            boxShadow: `0 0 28px ${nodeColor}40`,
            minWidth: '210px',
          }}>
            {pure && (
              <div style={{
                fontSize: '10px', letterSpacing: '2px', color: nodeColor,
                fontWeight: 700, marginBottom: '7px', textTransform: 'uppercase',
              }}>
                ✦ {EMOJI_NAME[colorChars[0]]} — чистий модус
              </div>
            )}
            <strong style={{ display: 'block', fontSize: '13px',
              color: '#f3f4f6', marginBottom: '3px' }}>{state.title}</strong>
            <em style={{ color: '#9ca3af', fontSize: '11px',
              display: 'block', marginBottom: '9px' }}>{state.philosopher}</em>

            {/* Axis badges — each colored by its own mode */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', marginBottom: '9px' }}>
              {axes.map(ax => (
                <div key={ax.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '9px', color: '#4b5563',
                    width: '40px', letterSpacing: '0.5px' }}>{ax.label}</span>
                  <span style={{
                    fontSize: '11px', fontWeight: 600, color: ax.col,
                    background: ax.col + '18', padding: '2px 9px',
                    borderRadius: '5px', border: `1px solid ${ax.col}35`,
                  }}>{ax.uk}</span>
                </div>
              ))}
            </div>

            {/* colorSeq dot row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              {colorChars.map((ch, i) => (
                <div key={i} style={{
                  width: '14px', height: '14px', borderRadius: '50%',
                  background: EMOJI_HEX[ch],
                  boxShadow: `0 0 6px ${EMOJI_HEX[ch]}`,
                }} />
              ))}
              <span style={{ fontSize: '10px', color: '#4b5563',
                marginLeft: '6px' }}>dec {state.dec}</span>
            </div>
          </div>
        </Html>
      )}
    </mesh>
  );
}

// ── Ring groups ────────────────────────────────────────────────────────────────
function HopfRings({ filters, onSelect, hoveredId, setHoveredId }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.08;
      groupRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.04) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <NeighborLines hoveredId={hoveredId} />
      <AntipodeLines hoveredId={hoveredId} />

      {['THEY', 'YOU', 'ME', 'WE'].map(whoKey => (
        <group key={whoKey} rotation={RING_ROT[whoKey]}>
          <mesh>
            <torusGeometry args={[4, 0.05, 16, 128]} />
            <meshBasicMaterial color={C[whoKey]} transparent opacity={0.22} />
          </mesh>
          {archetypes.filter(a => a.who === whoKey).map(state => {
            const isVisible = (
              (filters.who   === 'all' || state.who   === filters.who) &&
              (filters.where === 'all' || state.where === filters.where) &&
              (filters.when  === 'all' || state.when  === filters.when) &&
              (filters.why   === 'all' || state.why   === filters.why)
            );
            return (
              <MonadPoint key={state.id} state={state} isVisible={isVisible}
                onSelect={onSelect} onHover={setHoveredId}
                isHovered={hoveredId === state.id} />
            );
          })}
        </group>
      ))}
    </group>
  );
}

// ── Legend ─────────────────────────────────────────────────────────────────────
const LEGEND_ROWS = [
  { hex: '#3b82f6', mode: 'PRIME', vals: ['Я', 'Схід', 'Генеза', 'Істина'] },
  { hex: '#22c55e', mode: 'SYNC',  vals: ['Ми', 'Південь', 'Повнота', 'Благо'] },
  { hex: '#eab308', mode: 'SCAN',  vals: ['Ти', 'Захід', 'Рефлексія', 'Краса'] },
  { hex: '#a855f7', mode: 'CORE',  vals: ['Воно', 'Північ', 'Нуль', 'Сила'] },
];

function Legend() {
  return (
    <div style={{
      position: 'absolute', bottom: '1.5rem', right: '1.5rem',
      zIndex: 10, pointerEvents: 'none',
      background: 'rgba(6,6,12,0.82)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '12px', padding: '12px 16px',
      fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{ fontSize: '9px', color: '#4b5563', letterSpacing: '1.5px',
        textTransform: 'uppercase', marginBottom: '9px' }}>
        WHO = WHERE = WHEN = WHY
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '9px' }}>
        {LEGEND_ROWS.map(row => (
          <div key={row.mode} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '9px', height: '9px', borderRadius: '50%',
              background: row.hex, boxShadow: `0 0 6px ${row.hex}`, flexShrink: 0 }} />
            <span style={{ color: row.hex, fontWeight: 700, fontSize: '10px',
              width: '40px' }}>{row.mode}</span>
            <span style={{ color: '#6b7280', fontSize: '10px' }}>
              {row.vals.join(' · ')}
            </span>
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '11px', color: '#f3f4f6' }}>✦</span>
          <span style={{ fontSize: '9px', color: '#4b5563' }}>Чистий модус (4 осі = 1 колір)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ display: 'inline-block', width: '18px',
            borderTop: '1px dashed #6b7280', verticalAlign: 'middle' }} />
          <span style={{ fontSize: '9px', color: '#4b5563' }}>Сусід (1 вісь відрізняється)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ display: 'inline-block', width: '18px',
            borderTop: '2px solid #ef4444', verticalAlign: 'middle' }} />
          <span style={{ fontSize: '9px', color: '#4b5563' }}>Антипод (4 осі відрізняються)</span>
        </div>
      </div>
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────────
export default function CliffordView({ filters, onSelectArchetype }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div style={{
      width: '100%', height: '520px',
      background: 'rgba(6,6,12,0.65)',
      borderRadius: '24px', position: 'relative',
      marginBottom: '2rem',
      border: '1px solid rgba(255,255,255,0.06)',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '1.5rem', left: '2rem',
        zIndex: 10, pointerEvents: 'none',
      }}>
        <h3 style={{ color: '#fff', margin: 0,
          fontFamily: 'Outfit, sans-serif', fontSize: '1.2rem', letterSpacing: '1px' }}>
          CLIFFORD TORUS — S³ PROJECTION
        </h3>
        <p style={{ color: '#6b7280', margin: '4px 0 0', fontSize: '0.8rem' }}>
          256 монад · 4 кільця Хопфа · bit-ordered · наведіть для зв'язків
        </p>
      </div>

      <Legend />

      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={55} />
        <OrbitControls makeDefault enableDamping autoRotate autoRotateSpeed={0.3} />
        <ambientLight intensity={0.4} />
        <HopfRings
          filters={filters}
          onSelect={onSelectArchetype}
          hoveredId={hoveredId}
          setHoveredId={setHoveredId}
        />
      </Canvas>
    </div>
  );
}
