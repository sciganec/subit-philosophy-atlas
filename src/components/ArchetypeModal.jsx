import React from 'react';
import styles from './ArchetypeModal.module.css';
import { generateDescription, generateKeywords, generateHistory, getConnections, generateSymbolicTitle } from '../utils/textGenerator';
import { archetypes } from '../data/archetypes';
import CliffordTorus from './CliffordTorus';

const colorRgb = {
  '🔵': '#3b82f6', // Prime
  '🟢': '#22c55e', // Sync
  '🟡': '#eab308', // Scan
  '🟣': '#a855f7'  // Core
};

const ArchetypeModal = ({ archetype, onClose, onSelectArchetype }) => {
  if (!archetype) return null;

  const { who, where, when, why, dec, title, philosopher, colorSeq } = archetype;
  const colorChars = [...colorSeq];
  const description = generateDescription(archetype);
  const keywords = generateKeywords(archetype);
  const history = generateHistory(archetype);
  const { antipode, neighbors } = getConnections(archetype, archetypes);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        
        <div className={styles.header}>
          <div className={styles.meta}>
            <span className={styles.code}>{who} · {where} · {when} · {why}</span>
            <span className={styles.dec}>DEC {dec}</span>
          </div>
          <h2 className={styles.title}>{title}</h2>
          <h3 className={styles.philosopher}>{philosopher}</h3>
        </div>

        <div className={styles.colorDisplay}>
          {colorChars.map((ch, idx) => {
            const hex = colorRgb[ch] || '#333';
            return (
              <div 
                key={idx} 
                className={styles.largeChip}
                style={{ 
                  backgroundColor: hex,
                  boxShadow: `0 0 20px ${hex}80` 
                }}
              >
                {ch}
              </div>
            );
          })}
        </div>

        <div className={styles.layout}>
          <div className={styles.leftCol}>
            <div className={styles.content}>
              <p className={styles.description}>{description}</p>
              
              <div className={styles.historyBox}>
                <span className={styles.sectionTitle}>⏳ Історична довідка</span>
                <p>{history}</p>
              </div>

              <div className={styles.keywords}>
                {keywords.map((kw, i) => (
                  <span key={i} className={styles.tag}>#{kw.toLowerCase()}</span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.rightCol}>
            <CliffordTorus 
              activeArchetype={archetype} 
              onSelectArchetype={onSelectArchetype} 
            />

            <div className={styles.connections}>
              <span className={styles.sectionTitle}>Топологічні зв'язки</span>
              
              {antipode && (
                <div 
                  className={styles.connCard + ' ' + styles.connAntipode} 
                  onClick={() => onSelectArchetype(antipode)}
                >
                  <div className={styles.connType}>Антипод</div>
                  <div className={styles.connTitle}>{antipode.title}</div>
                </div>
              )}
              
              <div className={styles.neighborsList}>
                <div className={styles.connType} style={{marginBottom: '0.5rem'}}>Сусіди</div>
                {neighbors.map(n => (
                  <div 
                    key={n.id} 
                    className={styles.connCard}
                    onClick={() => onSelectArchetype(n)}
                  >
                    <div className={styles.connTitle}>{n.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ArchetypeModal;
