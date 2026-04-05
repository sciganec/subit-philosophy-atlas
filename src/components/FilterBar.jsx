import React from 'react';
import styles from './FilterBar.module.css';

const FilterBar = ({ filters, setFilters, resetFilters, groupBy, setGroupBy }) => {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const groupOptions = [
    { value: 'none',         label: 'Без групування' },
    { value: 'chronological', label: '⏳ Хронологічно' },
    { value: 'geographic',   label: '🌍 Географічно' },
    { value: 'who',          label: '🧘 За суб\'єктом (WHO)' },
    { value: 'why',          label: '🎯 За ціллю (WHY)' },
  ];

  return (
    <div className={styles.wrapper}>
      <div className={styles.bar}>
        <div className={styles.filterGroup}>
          <label>WHO</label>
          <select name="who" value={filters.who} onChange={handleChange}>
            <option value="all">Всі суб'єкти</option>
            <option value="ME">🧘 ME — індивід</option>
            <option value="WE">🤝 WE — колектив</option>
            <option value="YOU">💬 YOU — діалог</option>
            <option value="THEY">🌌 THEY — безособове</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>WHERE</label>
          <select name="where" value={filters.where} onChange={handleChange}>
            <option value="all">Всі традиції</option>
            <option value="EAST">⬆️ EAST — Схід</option>
            <option value="SOUTH">⬇️ SOUTH — Південь</option>
            <option value="WEST">⬅️ WEST — Захід</option>
            <option value="NORTH">➡️ NORTH — Північ</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>WHEN</label>
          <select name="when" value={filters.when} onChange={handleChange}>
            <option value="all">Всі фази</option>
            <option value="SPRING">🌱 SPRING — генеза</option>
            <option value="SUMMER">☀️ SUMMER — зрілість</option>
            <option value="AUTUMN">🍂 AUTUMN — рефлексія</option>
            <option value="WINTER">❄️ WINTER — нуль</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>WHY</label>
          <select name="why" value={filters.why} onChange={handleChange}>
            <option value="all">Всі цілі</option>
            <option value="TRUE">🔵 TRUE — істина</option>
            <option value="GOOD">🟢 GOOD — благо</option>
            <option value="BEAUTY">🟡 BEAUTY — краса</option>
            <option value="POWER">🟣 POWER — влада</option>
          </select>
        </div>

        <button className={styles.resetBtn} onClick={resetFilters}>
          ⟳ Скинути
        </button>
      </div>

      <div className={styles.groupBar}>
        <span className={styles.groupLabel}>Групувати:</span>
        <div className={styles.groupBtns}>
          {groupOptions.map(opt => (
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