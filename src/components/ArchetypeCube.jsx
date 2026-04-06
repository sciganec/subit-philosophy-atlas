import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Edges } from '@react-three/drei';

// ── Кольорова система (єдина для всього проєкту) ──────────────────────────────
const C = {
  ME: '#3b82f6', EAST: '#3b82f6', SPRING: '#3b82f6', TRUE: '#3b82f6',
  WE: '#22c55e', SOUTH: '#22c55e', SUMMER: '#22c55e', GOOD: '#22c55e',
  YOU: '#eab308', WEST: '#eab308', AUTUMN: '#eab308', BEAUTY: '#eab308',
  THEY: '#a855f7', NORTH: '#a855f7', WINTER: '#a855f7', POWER: '#a855f7',
};

const EMOJI_HEX = { '🔵': '#3b82f6', '🟢': '#22c55e', '🟡': '#eab308', '🟣': '#a855f7' };

function getDominant(colorSeq, who) {
  const chars = [...colorSeq];
  const cnt = { '🔵': 0, '🟢': 0, '🟡': 0, '🟣': 0 };
  chars.forEach(c => { if (cnt[c] !== undefined) cnt[c]++; });
  const max = Math.max(...Object.values(cnt));
  if (max >= 3) return EMOJI_HEX[Object.entries(cnt).find(([, v]) => v === max)[0]];
  return C[who];
}

// ── Куб із забарвленими гранями за осями ──────────────────────────────────────
// Three.js BoxGeometry face order: +x, -x, +y, -y, +z, -z
// Маппінг: front(+z)=WHO, back(-z)=WHERE, right(+x)=WHEN, left(-x)=WHY, top/bottom=neutral
function AxisCube({ who, where, when, why }) {
  const meshRef = useRef();

  useFrame((_, dt) => {
    meshRef.current.rotation.y += dt * 0.45;
    meshRef.current.rotation.x += dt * 0.12;
  });

  // 6 матеріалів: [+x, -x, +y, -y, +z, -z]
  const mats = useMemo(() => [
    // +x  WHEN
    { color: C[when], emissive: C[when], emissiveIntensity: 0.35 },
    // -x  WHY
    { color: C[why],  emissive: C[why],  emissiveIntensity: 0.35 },
    // +y  neutral top
    { color: '#0d0d1a', emissive: '#000', emissiveIntensity: 0 },
    // -y  neutral bottom
    { color: '#0d0d1a', emissive: '#000', emissiveIntensity: 0 },
    // +z  WHO
    { color: C[who],   emissive: C[who],   emissiveIntensity: 0.35 },
    // -z  WHERE
    { color: C[where], emissive: C[where], emissiveIntensity: 0.35 },
  ], [who, where, when, why]);

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.9, 1.9, 1.9]} />
      {mats.map((m, i) => (
        <meshStandardMaterial
          key={i}
          attach={`material-${i}`}
          color={m.color}
          emissive={m.emissive}
          emissiveIntensity={m.emissiveIntensity}
          roughness={0.25}
          metalness={0.1}
        />
      ))}
      {/* Wireframe-ребра поверх граней */}
      <Edges color="rgba(255,255,255,0.18)" />
    </mesh>
  );
}

// ── Зовнішній ореол (пульсуюча сфера для pure-вузлів) ────────────────────────
function PulseRing({ color }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const s = 1 + Math.sin(clock.elapsedTime * 1.8) * 0.06;
    ref.current.scale.setScalar(s);
    ref.current.material.opacity = 0.12 + Math.sin(clock.elapsedTime * 1.8) * 0.06;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.65, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.12}
        wireframe
      />
    </mesh>
  );
}

// ── Підписи під канвасом ───────────────────────────────────────────────────────
const UK = {
  ME: 'Я', WE: 'Ми', YOU: 'Ти', THEY: 'Воно',
  EAST: 'Схід', SOUTH: 'Південь', WEST: 'Захід', NORTH: 'Північ',
  SPRING: 'Генеза', SUMMER: 'Повнота', AUTUMN: 'Рефлексія', WINTER: 'Нуль',
  TRUE: 'Істина', GOOD: 'Благо', BEAUTY: 'Краса', POWER: 'Сила',
};

const AXIS_LABELS = [
  { key: 'who',   axis: 'WHO'   },
  { key: 'where', axis: 'WHERE' },
  { key: 'when',  axis: 'WHEN'  },
  { key: 'why',   axis: 'WHY'   },
];

// ── Головний компонент ─────────────────────────────────────────────────────────
export default function ArchetypeCube({ archetype }) {
  const { who, where, when, why, colorSeq } = archetype;

  const dominant = useMemo(() => getDominant(colorSeq, who), [colorSeq, who]);

  // pure = всі 4 емодзі однакові
  const isPure = useMemo(() => {
    const chars = [...colorSeq];
    return chars.length === 4 && chars.every(x => x === chars[0]);
  }, [colorSeq]);

  return (
    <div style={{ borderRadius: 14, overflow: 'hidden', background: 'rgba(5,5,15,0.6)', border: '1px solid rgba(255,255,255,0.07)' }}>
      {/* 3D сцена */}
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 46 }}
        style={{ height: 200, display: 'block' }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.25} />
        {/* Домінантний кольоровий спот */}
        <pointLight position={[3, 3, 3]} intensity={1.8} color={dominant} />
        {/* Нейтральне підсвічування знизу */}
        <pointLight position={[-2, -3, -2]} intensity={0.5} color="#ffffff" />

        <AxisCube who={who} where={where} when={when} why={why} />

        {isPure && <PulseRing color={dominant} />}

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>

      {/* Підписи: вісь → значення */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 10,
        padding: '8px 12px 10px',
        flexWrap: 'wrap',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        {AXIS_LABELS.map(({ key, axis }) => {
          const val = archetype[key];
          const color = C[val];
          return (
            <span key={key} style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.3 }}>
              <span style={{ color: 'rgba(255,255,255,0.35)', marginRight: 3 }}>{axis}</span>
              <span style={{ color }}>{UK[val]}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
