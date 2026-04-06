import React, { useState, useMemo } from 'react';
import { archetypes as rawArchetypes } from './data/archetypes';
import { withCorrectDec, auditArchetypes } from './utils/dataIntegrity';
import FilterBar from './components/FilterBar';
import CardGrid from './components/CardGrid';
import ArchetypeModal from './components/ArchetypeModal';
import CliffordView from './components/CliffordView';
import styles from './App.module.css';

const AXIS_COLOR = {
  ME: '#3b82f6', WE: '#22c55e', YOU: '#eab308', THEY: '#a855f7',
};

function App() {
  const archetypes = useMemo(() => {
    const fixed = withCorrectDec(rawArchetypes);
    if (import.meta.env.DEV) {
      const audit = auditArchetypes(rawArchetypes);
      const issues = audit.wrongDec.length + audit.dupDec.length + audit.dupPhil.length;
      if (issues === 0) console.log('[SUBIT] ✅ All 256 archetypes pass integrity checks.');
      else {
        audit.wrongDec.forEach(e => console.warn(`[SUBIT] ⚠️ dec id:${e.id} ${e.stored}→${e.correct}`));
        audit.dupDec.forEach(e => console.warn(`[SUBIT] ⚠️ dup dec:${e.dec} ids:${e.ids}`));
        audit.dupPhil.forEach(e => console.warn(`[SUBIT] ⚠️ dup phil:"${e.philosopher}" ids:${e.ids}`));
      }
    }
    return fixed;
  }, []);

  const [filters, setFilters] = useState({ who: 'all', where: 'all', when: 'all', why: 'all' });
  const [search, setSearch]   = useState('');
  const [groupBy, setGroupBy] = useState('none');
  const [geoFilter, setGeoFilter]       = useState(null);
  const [selectedArchetype, setSelectedArchetype] = useState(null);

  const filteredArchetypes = useMemo(() => archetypes.filter((arch) => {
    if (filters.who   !== 'all' && arch.who   !== filters.who)   return false;
    if (filters.where !== 'all' && arch.where !== filters.where) return false;
    if (filters.when  !== 'all' && arch.when  !== filters.when)  return false;
    if (filters.why   !== 'all' && arch.why   !== filters.why)   return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        arch.philosopher.toLowerCase().includes(q) ||
        arch.title.toLowerCase().includes(q) ||
        arch.who.toLowerCase().includes(q) ||
        arch.where.toLowerCase().includes(q) ||
        arch.when.toLowerCase().includes(q) ||
        arch.why.toLowerCase().includes(q)
      );
    }
    return true;
  }), [archetypes, filters, search]);

  const resetFilters = () => {
    setFilters({ who: 'all', where: 'all', when: 'all', why: 'all' });
    setSearch('');
  };

  const hasActiveFilters = filters.who !== 'all' || filters.where !== 'all' ||
                           filters.when !== 'all' || filters.why !== 'all' || search.trim();

  return (
    <div className={styles.container}>
      {/* ── Шапка ── */}
      <header className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.titleText}>SUBIT</h1>
          <span className={styles.subtitle}>Атлас філософії</span>
        </div>
        <p className={styles.sub}>256 модусів буття · WHO × WHERE × WHEN × WHY</p>

        {/* Компактна легенда — 4 кольори */}
        <div className={styles.legend}>
          {[
            { key: 'ME',   uk: 'Я',    emoji: '🧘', label: "суб'єкт" },
            { key: 'WE',   uk: 'Ми',   emoji: '🤝', label: 'колектив' },
            { key: 'YOU',  uk: 'Ти',   emoji: '💬', label: 'діалог' },
            { key: 'THEY', uk: 'Воно', emoji: '🌌', label: 'структура' },
          ].map(({ key, uk, emoji, label }) => (
            <button
              key={key}
              className={styles.legendChip}
              style={{
                borderColor: filters.who === key ? AXIS_COLOR[key] : 'rgba(255,255,255,0.1)',
                background: filters.who === key ? `${AXIS_COLOR[key]}22` : 'transparent',
                color: AXIS_COLOR[key],
              }}
              onClick={() => setFilters(f => ({ ...f, who: f.who === key ? 'all' : key }))}
            >
              <span className={styles.legendDot} style={{ background: AXIS_COLOR[key] }} />
              <span style={{ color: '#fff', fontWeight: 700 }}>{uk}</span>
              <span style={{ color: '#6b7280', fontSize: '0.75rem' }}>{label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* ── 3D Візуалізація ── */}
      <CliffordView filters={filters} onSelectArchetype={setSelectedArchetype} />

      {/* ── Фільтри ── */}
      <div id="filter-bar">
        <FilterBar
          filters={filters}
          setFilters={setFilters}
          search={search}
          setSearch={setSearch}
          resetFilters={resetFilters}
          hasActiveFilters={hasActiveFilters}
          groupBy={groupBy}
          setGroupBy={(v) => { setGroupBy(v); setGeoFilter(null); }}
        />
      </div>

      {/* ── Сітка карток ── */}
      <CardGrid
        archetypes={filteredArchetypes}
        onSelectArchetype={setSelectedArchetype}
        groupBy={groupBy}
        geoFilter={geoFilter}
        setGeoFilter={setGeoFilter}
      />

      {/* ── Модалка ── */}
      {selectedArchetype && (
        <ArchetypeModal
          archetype={selectedArchetype}
          onClose={() => setSelectedArchetype(null)}
          onSelectArchetype={setSelectedArchetype}
          setFilters={setFilters}
          setSearch={setSearch}
        />
      )}
    </div>
  );
}

export default App;
