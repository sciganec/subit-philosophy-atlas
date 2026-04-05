import React, { useState } from 'react';
import { archetypes } from './data/archetypes';
import FilterBar from './components/FilterBar';
import CardGrid from './components/CardGrid';
import ArchetypeModal from './components/ArchetypeModal';
import CliffordView from './components/CliffordView';
import styles from './App.module.css';

function App() {
  const [filters, setFilters] = useState({
    who: 'all',
    where: 'all',
    when: 'all',
    why: 'all',
  });

  const [groupBy, setGroupBy] = useState('none');
  const [geoFilter, setGeoFilter] = useState(null);
  const [selectedArchetype, setSelectedArchetype] = useState(null);

  const filteredArchetypes = archetypes.filter((arch) => {
    if (filters.who !== 'all' && arch.who !== filters.who) return false;
    if (filters.where !== 'all' && arch.where !== filters.where) return false;
    if (filters.when !== 'all' && arch.when !== filters.when) return false;
    if (filters.why !== 'all' && arch.why !== filters.why) return false;
    return true;
  });

  const resetFilters = () => {
    setFilters({ who: 'all', where: 'all', when: 'all', why: 'all' });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleWrapper}>
          <h1 className={styles.titleText}>SUBIT</h1>
          <span className={styles.subtitle}>Атлас філософії</span>
        </div>
        <p className={styles.sub}>256 модусів буття · WHO × WHERE × WHEN × WHY</p>
      </header>

      <section className={styles.description}>
        <div className={styles.descInner}>
          <p className={styles.descText}>
            <strong>🗺️ SUBIT</strong> — простір філософських архетипів. Кожна позиція визначається чотирма осями: 
            <span className={styles.hl}> WHO</span> (суб'єкт),
            <span className={styles.hl}> WHERE</span> (традиція), 
            <span className={styles.hl}> WHEN</span> (фаза), 
            <span className={styles.hl}> WHY</span> (ціль). 
            4⁴ = 256 комбінацій.
          </p>
          
          <div className={styles.legend}>
            <div className={styles.legendBlock}>
              <div className={styles.legendTitle}>🧘 WHO</div>
              <div className={styles.legendItem}><span className={styles.badge} style={{boxShadow:'0 0 10px #3b82f6', background:'#3b82f6'}}></span> ME — індивід</div>
              <div className={styles.legendItem}><span className={styles.badge} style={{boxShadow:'0 0 10px #22c55e', background:'#22c55e'}}></span> WE — колектив</div>
              <div className={styles.legendItem}><span className={styles.badge} style={{boxShadow:'0 0 10px #eab308', background:'#eab308'}}></span> YOU — діалог</div>
              <div className={styles.legendItem}><span className={styles.badge} style={{boxShadow:'0 0 10px #a855f7', background:'#a855f7'}}></span> THEY — безособове</div>
            </div>
            <div className={styles.legendBlock}>
              <div className={styles.legendTitle}>🌍 WHERE</div>
              <div className={styles.legendItem}>⬆️ EAST (10)</div>
              <div className={styles.legendItem}>⬇️ SOUTH (11)</div>
              <div className={styles.legendItem}>⬅️ WEST (01)</div>
              <div className={styles.legendItem}>➡️ NORTH (00)</div>
            </div>
            <div className={styles.legendBlock}>
              <div className={styles.legendTitle}>🍃 WHEN</div>
              <div className={styles.legendItem}>🌱 SPRING (10)</div>
              <div className={styles.legendItem}>☀️ SUMMER (11)</div>
              <div className={styles.legendItem}>🍂 AUTUMN (01)</div>
              <div className={styles.legendItem}>❄️ WINTER (00)</div>
            </div>
            <div className={styles.legendBlock}>
              <div className={styles.legendTitle}>🎯 WHY</div>
              <div className={styles.legendItem}>🔵 TRUE (10)</div>
              <div className={styles.legendItem}>🟢 GOOD (11)</div>
              <div className={styles.legendItem}>🟡 BEAUTY (01)</div>
              <div className={styles.legendItem}>🟣 POWER (00)</div>
            </div>
          </div>
        </div>
      </section>

      <CliffordView filters={filters} onSelectArchetype={setSelectedArchetype} />

      <FilterBar 
        filters={filters} 
        setFilters={setFilters} 
        resetFilters={resetFilters} 
        groupBy={groupBy} 
        setGroupBy={(v) => { setGroupBy(v); setGeoFilter(null); }} 
      />
      <CardGrid 
        archetypes={filteredArchetypes} 
        onSelectArchetype={setSelectedArchetype} 
        groupBy={groupBy}
        geoFilter={geoFilter}
        setGeoFilter={setGeoFilter}
      />

      {selectedArchetype && (
        <ArchetypeModal 
          archetype={selectedArchetype} 
          onClose={() => setSelectedArchetype(null)} 
          onSelectArchetype={setSelectedArchetype}
        />
      )}
    </div>
  );
}

export default App;