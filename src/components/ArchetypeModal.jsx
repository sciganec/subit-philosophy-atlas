import React, { useState } from 'react';
import styles from './ArchetypeModal.module.css';
import { generateDescription, generateKeywords, generateHistory, getConnections } from '../utils/textGenerator';
import { archetypes } from '../data/archetypes';
import ArchetypeCube from './ArchetypeCube';

const C = {
  ME: '#3b82f6', EAST: '#3b82f6', SPRING: '#3b82f6', TRUE: '#3b82f6',
  WE: '#22c55e', SOUTH: '#22c55e', SUMMER: '#22c55e', GOOD: '#22c55e',
  YOU: '#eab308', WEST: '#eab308', AUTUMN: '#eab308', BEAUTY: '#eab308',
  THEY: '#a855f7', NORTH: '#a855f7', WINTER: '#a855f7', POWER: '#a855f7',
};

const EMOJI_HEX = { '🔵': '#3b82f6', '🟢': '#22c55e', '🟡': '#eab308', '🟣': '#a855f7' };

const UK = {
  ME: 'Я', WE: 'Ми', YOU: 'Ти', THEY: 'Воно',
  EAST: 'Схід', SOUTH: 'Південь', WEST: 'Захід', NORTH: 'Північ',
  SPRING: 'Генеза', SUMMER: 'Повнота', AUTUMN: 'Рефлексія', WINTER: 'Нуль',
  TRUE: 'Істина', GOOD: 'Благо', BEAUTY: 'Краса', POWER: 'Сила',
};

function getDominant(colorSeq, who) {
  const chars = [...colorSeq];
  const cnt = { '🔵': 0, '🟢': 0, '🟡': 0, '🟣': 0 };
  chars.forEach(c => { if (cnt[c] !== undefined) cnt[c]++; });
  const max = Math.max(...Object.values(cnt));
  if (max >= 3) return EMOJI_HEX[Object.entries(cnt).find(([, v]) => v === max)[0]];
  return C[who];
}

// Рендер тексту з **bold** і абзацами
function RichText({ text }) {
  return (
    <>
      {text.split('\n\n').map((para, i) => (
        <p key={i} className={styles.para}>
          {para.split(/\*\*(.+?)\*\*/g).map((chunk, j) =>
            j % 2 === 1
              ? <strong key={j} style={{ color: '#f1f5f9' }}>{chunk}</strong>
              : chunk
          )}
        </p>
      ))}
    </>
  );
}

// ── Компонент ─────────────────────────────────────────────────────────────────
const ArchetypeModal = ({ archetype, onClose, onSelectArchetype, setFilters, setSearch }) => {
  const [historyOpen, setHistoryOpen] = useState(false);

  if (!archetype) return null;

  const { who, where, when, why, dec, title, philosopher, colorSeq } = archetype;

  const dominant      = getDominant(colorSeq, who);
  const description   = generateDescription(archetype);
  const keywords      = generateKeywords(archetype);
  const history       = generateHistory(archetype);
  const { antipode, neighbors } = getConnections(archetype, archetypes);

  const handleOverlay = (e) => { if (e.target === e.currentTarget) onClose(); };

  const handleTag = (kw) => {
    if (setFilters) setFilters(f => ({ ...f, [kw.f]: kw.v }));
    if (setSearch) setSearch('');
    onClose();
    setTimeout(() => {
      document.getElementById('filter-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const axes = [
    { axis: 'WHO',   val: who,   color: C[who] },
    { axis: 'WHERE', val: where, color: C[where] },
    { axis: 'WHEN',  val: when,  color: C[when] },
    { axis: 'WHY',   val: why,   color: C[why] },
  ];

  return (
    <div className={styles.overlay} onClick={handleOverlay}>
      <div className={styles.modal}>
        {/* Кольорова смуга зверху */}
        <div className={styles.topAccent} style={{ background: `linear-gradient(90deg, ${dominant}, ${dominant}44)` }} />

        <button className={styles.closeBtn} onClick={onClose}>×</button>

        {/* ── Шапка ── */}
        <div className={styles.header}>
          {/* Осі + DEC */}
          <div className={styles.metaRow}>
            <div className={styles.axisBadges}>
              {axes.map(({ axis, val, color }) => (
                <span key={axis} className={styles.axisBadge}>
                  <span className={styles.axisLabel}>{axis}</span>
                  <span style={{ color, fontWeight: 700 }}>{val}</span>
                  <span className={styles.axisUk}>{UK[val]}</span>
                </span>
              ))}
            </div>
            <span className={styles.dec}>#{dec}</span>
          </div>

          <h2 className={styles.title}>{title}</h2>
          <h3 className={styles.philosopher}>{philosopher}</h3>

          {/* 4-сегментна смуга кольорів */}
          <div className={styles.colorStrip}>
            {axes.map(({ color }) => (
              <span key={color + Math.random()} style={{ background: color, opacity: 0.7 }} />
            ))}
          </div>
        </div>

        {/* ── Основний layout ── */}
        <div className={styles.layout}>

          {/* Ліва колонка */}
          <div className={styles.leftCol}>
            <div className={styles.descBox}>
              <RichText text={description} />
            </div>

            {/* Теги */}
            <div className={styles.tags}>
              {keywords.map((kw, i) => (
                <button
                  key={i}
                  className={styles.tag}
                  style={{ color: kw.color, borderColor: `${kw.color}50`, background: `${kw.color}10` }}
                  onClick={() => handleTag(kw)}
                  title={`Показати всі: ${kw.f.toUpperCase()} = ${kw.v}`}
                >
                  #{kw.label.toLowerCase()}
                </button>
              ))}
            </div>

            {/* Акордеон: Історична довідка */}
            <div className={styles.accordion}>
              <button className={styles.accordionBtn} onClick={() => setHistoryOpen(o => !o)}>
                <span>⏳ Історична довідка</span>
                <span className={styles.chevron}>{historyOpen ? '▲' : '▼'}</span>
              </button>
              {historyOpen && (
                <div className={styles.accordionBody}>
                  <RichText text={history} />
                </div>
              )}
            </div>
          </div>

          {/* Права колонка */}
          <div className={styles.rightCol}>
            {/* 3D куб */}
            <ArchetypeCube archetype={archetype} />

            {/* Зв'язки */}
            <div className={styles.connections}>
              <div className={styles.connTitle}>Топологічні зв'язки</div>

              {antipode && (
                <div
                  className={`${styles.connCard} ${styles.connAntipode}`}
                  style={{ borderLeftColor: dominant }}
                  onClick={() => onSelectArchetype(antipode)}
                >
                  <div className={styles.connRole}>Антипод · 4 відмінності</div>
                  <div className={styles.connName}>{antipode.title}</div>
                  <div className={styles.connPhil}>{antipode.philosopher}</div>
                </div>
              )}

              {neighbors.length > 0 && (
                <>
                  <div className={styles.connRole} style={{ marginTop: '0.8rem', marginBottom: '0.4rem' }}>Сусіди · 1 відмінність</div>
                  {neighbors.map(n => (
                    <div key={n.id} className={styles.connCard} onClick={() => onSelectArchetype(n)}>
                      <div className={styles.connName}>{n.title}</div>
                      <div className={styles.connPhil}>{n.philosopher}</div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchetypeModal;
