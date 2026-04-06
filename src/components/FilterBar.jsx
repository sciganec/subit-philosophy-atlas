import React from 'react';
import styles from './FilterBar.module.css';

const AXIS_COLOR = {
  ME: '#3b82f6', WE: '#22c55e', YOU: '#eab308', THEY: '#a855f7',
  EAST: '#3b82f6', SOUTH: '#22c55e', WEST: '#eab308', NORTH: '#a855f7',
  SPRING: '#3b82f6', SUMMER: '#22c55e', AUTUMN: '#eab308', WINTER: '#a855f7',
  TRUE: '#3b82f6', GOOD: '#22c55e', BEAUTY: '#eab308', POWER: '#a855f7',
};

const FILTER_OPTIONS = {
  who: [
    { v: 'all', label: 'Всі суб\'єкти' },
    { v: 'ME',   label: 'Я — індивід' },
    { v: 'WE',   label: 'Ми — колектив' },
    { v: 'YOU',  label: 'Ти — діалог' },
    { v: 'THEY', label: 'Воно — структура' },
  ],
  where: [
    { v: 'all',   label: 'Всі традиції' },
    { v: 'EAST',  label: '⬆ Схід' },
    { v: 'SOUTH', label: '⬇ Південь' },
    { v: 'WEST',  label: '⬅ Захід' },
    { v: 'NORTH', label: '➡ Північ' },
  ],
  when: [
    { v: 'all',    label: 'Всі фази' },
    { v: 'SPRING', label: '🌱 Генеза' },
    { v: 'SUMMER', label: '☀️ Повнота' },
    { v: 'AUTUMN', label: '🍂 Рефлексія' },
    { v: 'WINTER', label: '❄️ Нуль' },
  ],
  why: [
    { v: 'all',    label: 'Всі цілі' },
    { v: 'TRUE',   label: '🔵 Істина' },
    { v: 'GOOD',   label: '🟢 Благо' },
    { v: 'BEAUTY', label: '🟡 Краса' },
    { v: 'POWER',  label: '🟣 Сила' },
  ],
};

const AXIS_LABELS = { who: 'WHO', where: 'WHERE', when: 'WHEN', why: 'WHY' };

const GROUP_OPTIONS = [
  { value: 'none',          label: 'Без групування' },
  { value: 'chronological', label: '⏳ Хронологічно' },
  { value: 'geographic',    label: '🌍 Географічно' },
  { value: 'who',           label: '🧘 За WHO' },
  { value: 'why',           label: '🎯 За WHY' },
];

const FilterBar = ({ filters, setFilters, search, setSearch, resetFilters, hasActiveFilters, groupBy, setGroupBy }) => {
  const handleAxis = (axis, val) => setFilters(f => ({ ...f, [axis]: val }));

  return (
    <div className={styles.wrapper}>
      {/* ── Рядок пошуку ── */}
      <div className={styles.searchRow}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Пошук: філософ, архетип, вісь…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearSearch} onClick={() => setSearch('')}>×</button>
          )}
        </div>

        {hasActiveFilters && (
          <button className={styles.resetBtn} onClick={resetFilters}>
            ⟳ Скинути
          </button>
        )}
      </div>

      {/* ── Осьові фільтри ── */}
      <div className={styles.bar}>
        {['who', 'where', 'when', 'why'].map(axis => {
          const active = filters[axis];
          const activeColor = active !== 'all' ? AXIS_COLOR[active] : null;
          return (
            <div key={axis} className={styles.filterGroup}>
              <label style={{ color: activeColor || undefined }}>{AXIS_LABELS[axis]}</label>
              <div className={styles.selectWrap} style={activeColor ? { '--active': activeColor } : {}}>
                <select
                  value={active}
                  onChange={e => handleAxis(axis, e.target.value)}
                  style={activeColor ? { borderColor: `${activeColor}66`, color: activeColor } : {}}
                >
                  {FILTER_OPTIONS[axis].map(opt => (
                    <option key={opt.v} value={opt.v}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Групування ── */}
      <div className={styles.groupBar}>
        <span className={styles.groupLabel}>Групувати:</span>
        <div className={styles.groupBtns}>
          {GROUP_OPTIONS.map(opt => (
            <button
              key={opt.value}
              className={`${styles.groupBtn} ${groupBy === opt.value ? styles.groupBtnActive : ''}`}
              onClick={() => setGroupBy(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
