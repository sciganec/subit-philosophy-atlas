import React from 'react';
import styles from './ArchetypeCard.module.css';
import { C } from '../constants/colors';
import { getDominantColor } from '../utils/colorUtils';

const ArchetypeCard = ({ archetype, onClick }) => {
  const { who, where, when, why, title, philosopher, colorSeq } = archetype;

  const domColor  = getDominantColor(colorSeq, who);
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
