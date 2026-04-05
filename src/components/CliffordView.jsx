import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html, Line } from '@react-three/drei';
import { archetypes } from '../data/archetypes';

const OP_COLORS = {
  ME: '#3b82f6',
  WE: '#22c55e',
  YOU: '#eab308',
  THEY: '#a855f7'
};

const whereOrder = ["EAST", "SOUTH", "WEST", "NORTH"];
const whenOrder = ["SPRING", "SUMMER", "AUTUMN", "WINTER"];
const whyOrder = ["TRUE", "GOOD", "BEAUTY", "POWER"];

// Compute 3D position on the ring
function getPosition(state, ringRadius = 4) {
  const where_idx = whereOrder.indexOf(state.where);
  const when_idx = whenOrder.indexOf(state.when);
  const why_idx = whyOrder.indexOf(state.why);
  const angleIdx = (where_idx * 16) + (when_idx * 4) + why_idx;
  const angle = (angleIdx / 64) * Math.PI * 2;
  return [Math.cos(angle) * ringRadius, Math.sin(angle) * ringRadius, 0];
}

// Find neighbors (nodes that differ by exactly 1 axis)
function getNeighborIds(a) {
  const ids = new Set();
  for (const b of archetypes) {
    if (b.id === a.id) continue;
    let diff = 0;
    if (a.who !== b.who) diff++;
    if (a.where !== b.where) diff++;
    if (a.when !== b.when) diff++;
    if (a.why !== b.why) diff++;
    if (diff === 1) ids.add(b.id);
  }
  return ids;
}

// Ring rotation offsets (same as before)
const ringRots = {
  THEY: [0, 0, 0],
  YOU:  [Math.PI / 2, 0, Math.PI / 2],
  ME:   [Math.PI / 4, Math.PI / 4, 0],
  WE:   [-Math.PI / 4, -Math.PI / 4, 0],
};

// Build a lookup table: id -> world 3D position given each ring's rotation
function applyRot(pos, rot) {
  // Apply Euler XYZ rotation to a 3D point
  const [x, y, z] = pos;
  const [rx, ry, rz] = rot;

  // Rotate Z
  const cosZ = Math.cos(rz), sinZ = Math.sin(rz);
  const x1 = x * cosZ - y * sinZ;
  const y1 = x * sinZ + y * cosZ;
  const z1 = z;

  // Rotate Y
  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  const x2 = x1 * cosY + z1 * sinY;
  const y2 = y1;
  const z2 = -x1 * sinY + z1 * cosY;

  // Rotate X
  const cosX = Math.cos(rx), sinX = Math.sin(rx);
  const x3 = x2;
  const y3 = y2 * cosX - z2 * sinX;
  const z3 = y2 * sinX + z2 * cosX;

  return [x3, y3, z3];
}

// Build position map for all archetypes in local (unrotated) coords
function buildPositionMap() {
  const map = {};
  for (const a of archetypes) {
    const localPos = getPosition(a);
    const rot = ringRots[a.who];
    map[a.id] = applyRot(localPos, rot);
  }
  return map;
}

const positionMap = buildPositionMap();

function NeighborLines({ hoveredId, color }) {
  if (!hoveredId) return null;

  const hovered = archetypes.find(a => a.id === hoveredId);
  if (!hovered) return null;

  const neighborIds = getNeighborIds(hovered);
  const startPos = positionMap[hoveredId];

  return (
    <>
      {[...neighborIds].map(nid => {
        const endPos = positionMap[nid];
        if (!endPos) return null;
        return (
          <Line
            key={nid}
            points={[startPos, endPos]}
            color={color}
            lineWidth={1.5}
            transparent
            opacity={0.6}
            dashed={true}
            dashScale={10}
            dashSize={0.5}
            gapSize={0.3}
          />
        );
      })}
    </>
  );
}

function AntipodeLines({ hoveredId, color }) {
  if (!hoveredId) return null;
  const hovered = archetypes.find(a => a.id === hoveredId);
  if (!hovered) return null;

  const antipode = archetypes.find(a =>
    a.who !== hovered.who &&
    a.where !== hovered.where &&
    a.when !== hovered.when &&
    a.why !== hovered.why
  );
  if (!antipode) return null;

  const startPos = positionMap[hoveredId];
  const endPos = positionMap[antipode.id];

  return (
    <Line
      points={[startPos, endPos]}
      color="#ef4444"
      lineWidth={2}
      transparent
      opacity={0.5}
    />
  );
}

function MonadPoint({ state, isVisible, ringColor, onSelect, onHover, isHovered }) {
  const hover = isHovered;
  const glowColor = OP_COLORS[state.who];
  const localPos = getPosition(state);

  return (
    <mesh
      position={localPos}
      onClick={(e) => {
        e.stopPropagation();
        onSelect && onSelect(state);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover && onHover(state.id);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        onHover && onHover(null);
        document.body.style.cursor = 'default';
      }}
    >
      <sphereGeometry args={[isVisible ? (hover ? 0.22 : 0.13) : 0.05, 16, 16]} />
      <meshBasicMaterial
        color={hover ? '#ffffff' : glowColor}
        transparent
        opacity={isVisible ? 1 : 0.08}
      />
      {hover && (
        <mesh>
          <sphereGeometry args={[0.32, 16, 16]} />
          <meshBasicMaterial color={glowColor} transparent opacity={0.25} wireframe />
        </mesh>
      )}
      {hover && (
        <Html center zIndexRange={[100, 0]} position={[0, 0.5, 0]}>
          <div style={{
            background: 'rgba(10,10,15,0.95)',
            border: `1px solid ${glowColor}`,
            padding: '10px 14px',
            borderRadius: '10px',
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            boxShadow: `0 0 20px ${glowColor}40`,
            minWidth: '180px'
          }}>
            <strong style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>{state.title}</strong>
            <span style={{ color: '#a0a0b0', fontStyle: 'italic', display: 'block', marginBottom: '6px' }}>{state.philosopher}</span>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {[state.who, state.where, state.when, state.why].map(ax => (
                <span key={ax} style={{ fontSize: '10px', background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '6px' }}>{ax}</span>
              ))}
            </div>
          </div>
        </Html>
      )}
    </mesh>
  );
}

function HopfRings({ filters, onSelect, hoveredId, setHoveredId }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
      groupRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.04) * 0.1;
    }
  });

  const rings = [
    { id: 'THEY', rot: ringRots['THEY'] },
    { id: 'YOU',  rot: ringRots['YOU'] },
    { id: 'ME',   rot: ringRots['ME'] },
    { id: 'WE',   rot: ringRots['WE'] },
  ];

  const hoveredColor = hoveredId
    ? OP_COLORS[archetypes.find(a => a.id === hoveredId)?.who] || '#fff'
    : '#fff';

  return (
    <group ref={groupRef}>
      {/* Topology edge lines (hovered neighbors) */}
      <NeighborLines hoveredId={hoveredId} color={hoveredColor} />
      <AntipodeLines hoveredId={hoveredId} color="#ef4444" />

      {rings.map((ring) => {
        const ringStates = archetypes.filter(a => a.who === ring.id);
        return (
          <group key={ring.id} rotation={ring.rot}>
            {/* Torus outline ring */}
            <mesh>
              <torusGeometry args={[4, 0.06, 16, 128]} />
              <meshBasicMaterial color={OP_COLORS[ring.id]} transparent opacity={0.25} />
            </mesh>

            {ringStates.map((state) => {
              let isVisible = true;
              if (filters.who   !== 'all' && state.who   !== filters.who)   isVisible = false;
              if (filters.where !== 'all' && state.where !== filters.where) isVisible = false;
              if (filters.when  !== 'all' && state.when  !== filters.when)  isVisible = false;
              if (filters.why   !== 'all' && state.why   !== filters.why)   isVisible = false;

              return (
                <MonadPoint
                  key={state.id}
                  state={state}
                  isVisible={isVisible}
                  ringColor={OP_COLORS[ring.id]}
                  onSelect={onSelect}
                  onHover={setHoveredId}
                  isHovered={hoveredId === state.id}
                />
              );
            })}
          </group>
        );
      })}
    </group>
  );
}

export default function CliffordView({ filters, onSelectArchetype }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div style={{
      width: '100%',
      height: '520px',
      background: 'rgba(10,10,15,0.6)',
      borderRadius: '24px',
      position: 'relative',
      marginBottom: '2rem',
      border: '1px solid rgba(255,255,255,0.06)',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', top: '1.5rem', left: '2rem', zIndex: 10, pointerEvents: 'none'
      }}>
        <h3 style={{ color: '#fff', margin: 0, fontFamily: 'Outfit, sans-serif', fontSize: '1.2rem', letterSpacing: '1px' }}>
          CLIFFORD TORUS — S³ PROJECTION
        </h3>
        <p style={{ color: '#6b7280', margin: '4px 0 0', fontSize: '0.8rem' }}>
          256 монад · 4 кільця Хопфа · Наведіть на вузол, щоб побачити зв'язки
        </p>
      </div>

      {/* Legend bottom-right */}
      <div style={{
        position: 'absolute', bottom: '1.5rem', right: '2rem', zIndex: 10,
        pointerEvents: 'none', display: 'flex', flexDirection: 'column', gap: '6px'
      }}>
        {Object.entries(OP_COLORS).map(([who, color]) => (
          <div key={who} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: color, boxShadow: `0 0 6px ${color}` }}></div>
            <span style={{ color: '#9ca3af', fontSize: '0.75rem', fontFamily: 'Inter, sans-serif' }}>{who}</span>
          </div>
        ))}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '6px', marginTop: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '2px', background: '#9ca3af', borderTop: '1px dashed #9ca3af' }}></div>
            <span style={{ color: '#6b7280', fontSize: '0.7rem' }}>Сусіди (1 вісь)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <div style={{ width: '20px', height: '2px', background: '#ef4444' }}></div>
            <span style={{ color: '#6b7280', fontSize: '0.7rem' }}>Антипод (4 осі)</span>
          </div>
        </div>
      </div>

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
