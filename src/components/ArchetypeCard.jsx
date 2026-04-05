import React from 'react';
import styles from './ArchetypeCard.module.css';

import { generateSymbolicTitle } from '../utils/textGenerator';

const colorRgb = {
  '🔵': '#3b82f6',
  '🟢': '#22c55e',
  '🟡': '#eab308',
  '🟣': '#a855f7'
};

const borderColorMap = {
  ME: '#3b82f6',
  WE: '#22c55e',
  YOU: '#eab308',
  THEY: '#a855f7'
};

const ArchetypeCard = ({ archetype, onClick }) => {
  const { who, where, when, why, dec, title, philosopher, colorSeq } = archetype;

  // Розбиваємо рядок кольорів на окремі символи коректно для emoji
  const colorChars = [...colorSeq];

  return (
    <div 
      className={styles.card} 
      style={{ borderTopColor: borderColorMap[who] }}
      onClick={onClick}
    >
      <div className={styles.header}>
        <span className={styles.code}>
          {who} · {where} · {when} · {why}
        </span>
        <span className={styles.dec}>{dec}</span>
      </div>
      <div className={styles.title}>{title}</div>
      <div className={styles.philosopher}>{philosopher}</div>
      <div className={styles.colors}>
        {colorChars.map((ch, idx) => {
          const c = colorRgb[ch] || '#333';
          return (
            <div
              key={idx}
              className={styles.chip}
              style={{ backgroundColor: c, boxShadow: `0 0 10px ${c}80` }}
            >
              {ch}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ArchetypeCard;