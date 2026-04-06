import React from 'react';
import styles from './ArchetypeCard.module.css';

const C = {
  ME: '#3b82f6', EAST: '#3b82f6', SPRING: '#3b82f6', TRUE: '#3b82f6',
  WE: '#22c55e', SOUTH: '#22c55e', SUMMER: '#22c55e', GOOD: '#22c55e',
  YOU: '#eab308', WEST: '#eab308', AUTUMN: '#eab308', BEAUTY: '#eab308',
  THEY: '#a855f7', NORTH: '#a855f7', WINTER: '#a855f7', POWER: '#a855f7',
};

const EMOJI_HEX = { '🔵': '#3b82f6', '🟢': '#22c55e', '🟡': '#eab308', '🟣': '#a855f7' };

function dominant(colorSeq, who) {
  const chars = [...colorSeq];
  const cnt = { '🔵': 0, '🟢': 0, '🟡': 0, '🟣': 0 };
  chars.forEach(c => { if (cnt[c] !== undefined) cnt[c]++; });
  const max = Math.max(...Object.values(cnt));
  if (max >= 3) return EMOJI_HEX[Object.entries(cnt).find(([, v]) => v === max)[0]];
  return C[who];
}

const ArchetypeCard = ({ archetype, onClick }) => {
  const { who, where, when, why, title, philosopher, colorSeq } = archetype;

  const domColor  = dominant(colorSeq, who);
  const axisTerms = [
    { val: who,   color: C[who]   },
    { val: where, color: C[where] },
    { val: when,  color: C[when]  },
    { val: why,   color: C[why]   },
  ];

  return (
    <div
      className={styles.card}
      style={{ '--top': domColor }}
      onClick={onClick}
    >
      {/* Кольорова смуга зверху */}
      <div className={styles.topBar} style={{ background: domColor }} />

      {/* Код осей */}
      <div className={styles.code}>
        {axisTerms.map(({ val, color }, i) => (
          <React.Fragment key={i}>
            <span style={{ color, fontWeight: 700 }}>{val}</span>
            {i < 3 && <span className={styles.dot}>·</span>}
          </React.Fragment>
        ))}
      </div>

      {/* Назва */}
      <div className={styles.title}>{title}</div>

      {/* Філософ */}
      <div className={styles.philosopher}>{philosopher}</div>

      {/* Кольорова смуга-індикатор (4 сегменти) */}
      <div className={styles.colorBar}>
        {axisTerms.map(({ color }, i) => (
          <span key={i} style={{ background: color, opacity: 0.75 }} />
        ))}
      </div>
    </div>
  );
};

export default ArchetypeCard;
