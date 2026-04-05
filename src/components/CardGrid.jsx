import React from 'react';
import ArchetypeCard from './ArchetypeCard';
import styles from './CardGrid.module.css';

// Historical approximate years for each WHERE+WHEN combination
// Used to sort archetypes on the real chronological timeline
const HISTORICAL_ERAS = {
  'EAST-SPRING':  { year: -600, label: 'бл. VI ст. до н.е.',  era: '🌏 Схід · Зародження', desc: 'Лао-цзи, Конфуцій, ранні Упанішади, зародження буддизму' },
  'SOUTH-SPRING': { year: -550, label: 'бл. VI–V ст. до н.е.', era: '🏛️ Південь · Зародження', desc: 'Досократики, Піфагор, ранні полісні думки' },
  'EAST-SUMMER':  { year: -300, label: 'бл. III–II ст. до н.е.', era: '🌏 Схід · Розквіт', desc: 'Класичний буддизм, Чжуан-цзи, Мен-цзи, держава Хань' },
  'SOUTH-SUMMER': { year: -350, label: 'бл. IV–I ст. до н.е.', era: '🏛️ Південь · Розквіт', desc: 'Платон, Арістотель, Стоїки, Рим' },
  'EAST-AUTUMN':  { year: 500,  label: 'бл. V–IX ст. н.е.', era: '🌏 Схід · Рефлексія', desc: 'Мадхьяміка, Йогачара, буддизм Тан-доби' },
  'SOUTH-AUTUMN': { year: 200,  label: 'бл. II–IV ст. н.е.', era: '🏛️ Південь · Рефлексія', desc: 'Плотін, неоплатонізм, пізній еллінізм, гностицизм' },
  'EAST-WINTER':  { year: 800,  label: 'бл. IX–XIII ст.', era: '🌏 Схід · Тиша', desc: 'Дзен, Веданта, Суфізм, ісламська схоластика' },
  'SOUTH-WINTER': { year: 500,  label: 'бл. V–X ст.', era: '🏛️ Південь · Тиша', desc: 'Раннє Середньовіччя, Авґустин, ісламська-арабська філософія' },
  'WEST-SPRING':  { year: 1400, label: 'бл. XIV–XVI ст.', era: '🗼 Захід · Зародження', desc: 'Ренесанс, Макіавеллі, Еразм, Монтень, Коперник' },
  'WEST-SUMMER':  { year: 1680, label: 'бл. XVII–XVIII ст.', era: '🗼 Захід · Розквіт', desc: 'Декарт, Локк, Юм, Кант, Просвітництво, ідеалізм' },
  'WEST-AUTUMN':  { year: 1850, label: 'бл. XIX–XX ст.', era: '🗼 Захід · Рефлексія', desc: 'Ніцше, Маркс, Фройд, Гайдеґґер, екзистенціалізм' },
  'WEST-WINTER':  { year: 1970, label: 'бл. 1970–2000 рр.', era: '🗼 Захід · Тиша', desc: 'Деррида, Фуко, постмодернізм, кінець великих наративів' },
  'NORTH-SPRING': { year: 1940, label: 'бл. 1940–1960 рр.', era: '🧊 Північ · Зародження', desc: 'Кібернетика, Вінер, ранній ШІ, теорія інформації' },
  'NORTH-SUMMER': { year: 1980, label: 'бл. 1980–2000 рр.', era: '🧊 Північ · Розквіт', desc: 'Мережеве суспільство, Кастельс, Латур, акторно-мережева теорія' },
  'NORTH-AUTUMN': { year: 2005, label: 'бл. 2005–2020 рр.', era: '🧊 Північ · Рефлексія', desc: 'Алгоритмічний капіталізм, темна екологія, Антропоцен' },
  'NORTH-WINTER': { year: 2020, label: 'бл. 2020+', era: '🧊 Північ · Тиша', desc: 'Постгуманізм, ШІ як суб\'єкт, розчинення людини в коді' },
};

function getHistoricalYear(archetype) {
  const key = `${archetype.where}-${archetype.when}`;
  return HISTORICAL_ERAS[key]?.year ?? 0;
}

const GEO_META = {
  EAST:  { flag: '🌏', name: 'СХІД',   color: '#f97316', desc: 'Китай · Індія · Японія' },
  SOUTH: { flag: '🏛️', name: 'ПІВДЕНЬ', color: '#eab308', desc: 'Греція · Рим · Середземномор\'я' },
  WEST:  { flag: '🗼', name: 'ЗАХІД',   color: '#3b82f6', desc: 'Європа · Америка · Модерн' },
  NORTH: { flag: '🧊', name: 'ПІВНІЧ',  color: '#a855f7', desc: 'Скандинавія · Постгуманізм' },
};

const GROUP_CONFIGS = {
  when: {
    order: ['SPRING', 'SUMMER', 'AUTUMN', 'WINTER'],
    labels: {
      SPRING: { title: '🌱 ВЕСНА (SPRING)', subtitle: 'Епоха зародження · імпульс · архаїка · ранні вчителі', color: '#22c55e' },
      SUMMER: { title: '☀️ ЛІТО (SUMMER)', subtitle: 'Розквіт · класика · імперії · системи', color: '#eab308' },
      AUTUMN: { title: '🍂 ОСІНЬ (AUTUMN)', subtitle: 'Рефлексія · критика · аналіз · скепсис · екзистенціалізм', color: '#f97316' },
      WINTER: { title: '❄️ ЗИМА (WINTER)', subtitle: 'Тиша · містика · нігілізм · безмовність · потенціал', color: '#a855f7' },
    },
    key: 'when',
  },
  where: {
    order: ['EAST', 'SOUTH', 'WEST', 'NORTH'],
    labels: {
      EAST: { title: '🌏 СХІД (EAST)', subtitle: 'Китай · Індія · Японія · буддійський світ · даосизм', color: '#f97316' },
      SOUTH: { title: '🏛️ ПІВДЕНЬ (SOUTH)', subtitle: 'Антична Греція · Рим · Візантія · Середземномор\'я', color: '#eab308' },
      WEST: { title: '🗼 ЗАХІД (WEST)', subtitle: 'Європа · Америка · Ренесанс · Просвітництво · Модерн', color: '#3b82f6' },
      NORTH: { title: '🧊 ПІВНІЧ (NORTH)', subtitle: 'Скандинавія · Германія · абстрактне холодне мислення · постгуманізм', color: '#a855f7' },
    },
    key: 'where',
  },
  who: {
    order: ['ME', 'WE', 'YOU', 'THEY'],
    labels: {
      ME: { title: '🧘 Я (ME)', subtitle: 'Індивідуальна свідомість · суб\'єкт · Декарт · Кіркегор', color: '#3b82f6' },
      WE: { title: '🤝 МИ (WE)', subtitle: 'Колектив · спільнота · держава · Платон · Маркс · Конфуцій', color: '#22c55e' },
      YOU: { title: '💬 ТИ (YOU)', subtitle: 'Інший · діалог · Левінас · Бубер · феноменологія', color: '#eab308' },
      THEY: { title: '🌌 ВОНИ (THEY)', subtitle: 'Структура · мова · безособове · Дао · системна теорія', color: '#a855f7' },
    },
    key: 'who',
  },
  why: {
    order: ['TRUE', 'GOOD', 'BEAUTY', 'POWER'],
    labels: {
      TRUE: { title: '🔵 ІСТИНА (TRUE)', subtitle: 'Епістемологія · онтологія · пізнання · алетія', color: '#3b82f6' },
      GOOD: { title: '🟢 БЛАГО (GOOD)', subtitle: 'Етика · політика · гармонія · synchrony', color: '#22c55e' },
      BEAUTY: { title: '🟡 КРАСА (BEAUTY)', subtitle: 'Естетика · мистецтво · поезія · рефлексія', color: '#eab308' },
      POWER: { title: '🟣 ВЛАДА (POWER)', subtitle: 'Воля · сила · контроль · від Фрасимаха до Фуко', color: '#a855f7' },
    },
    key: 'why',
  },
};

const CardGrid = ({ archetypes, onSelectArchetype, groupBy, geoFilter, setGeoFilter }) => {

  // CHRONOLOGICAL: sort by real historical year and group by era
  if (groupBy === 'chronological') {
    const sorted = [...archetypes].sort((a, b) => getHistoricalYear(a) - getHistoricalYear(b));
    // Group into eras
    const eraMap = {};
    for (const a of sorted) {
      const key = `${a.where}-${a.when}`;
      if (!eraMap[key]) eraMap[key] = [];
      eraMap[key].push(a);
    }
    const eraKeys = Object.keys(eraMap).sort((a, b) => {
      const [wa, wna] = a.split('-');
      const [wb, wnb] = b.split('-');
      return (HISTORICAL_ERAS[a]?.year ?? 0) - (HISTORICAL_ERAS[b]?.year ?? 0);
    });

    return (
      <div>
        <div className={styles.stats}>{archetypes.length} / 256 архетипів</div>
        <div className={styles.timeline}>
          {eraKeys.map((key, idx) => {
            const group = eraMap[key];
            const meta = HISTORICAL_ERAS[key];
            if (!meta || group.length === 0) return null;
            return (
              <div key={key} className={styles.timelineSection}>
                <div className={styles.timelineMarker}>
                  <div className={styles.timelineDot}></div>
                  {idx < eraKeys.length - 1 && <div className={styles.timelineLine}></div>}
                </div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineDate}>{meta.label}</div>
                  <div className={styles.sectionHeader} style={{ borderLeftColor: '#a855f7' }}>
                    <h2 className={styles.sectionTitle}>{meta.era}</h2>
                    <p className={styles.sectionSubtitle}>{meta.desc}</p>
                    <span className={styles.sectionCount}>{group.length} архетипів</span>
                  </div>
                  <div className={styles.grid}>
                    {group.map(archetype => (
                      <ArchetypeCard
                        key={archetype.id}
                        archetype={archetype}
                        onClick={() => onSelectArchetype(archetype)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // GEOGRAPHIC: show region selector + filtered grid
  if (groupBy === 'geographic') {
    const activeRegion = geoFilter;
    const visibleArchetypes = activeRegion
      ? archetypes.filter(a => a.where === activeRegion)
      : archetypes;

    return (
      <div>
        <div className={styles.stats}>{visibleArchetypes.length} / 256 архетипів</div>
        <div className={styles.geoSelector}>
          <button
            className={`${styles.geoBtn} ${!activeRegion ? styles.geoBtnActive : ''}`}
            onClick={() => setGeoFilter(null)}
            style={{ '--geo-color': '#9ca3af' }}
          >
            <span className={styles.geoFlag}>🌐</span>
            <span className={styles.geoName}>Всі регіони</span>
          </button>
          {Object.entries(GEO_META).map(([key, geo]) => (
            <button
              key={key}
              className={`${styles.geoBtn} ${activeRegion === key ? styles.geoBtnActive : ''}`}
              style={{ '--geo-color': geo.color }}
              onClick={() => setGeoFilter(activeRegion === key ? null : key)}
            >
              <span className={styles.geoFlag}>{geo.flag}</span>
              <span className={styles.geoName}>{geo.name}</span>
              <span className={styles.geoDesc}>{geo.desc}</span>
            </button>
          ))}
        </div>

        {activeRegion && (
          <div className={styles.sectionHeader} style={{ borderLeftColor: GEO_META[activeRegion].color, marginBottom: '2rem' }}>
            <h2 className={styles.sectionTitle}>{GEO_META[activeRegion].flag} {GEO_META[activeRegion].name}</h2>
            <p className={styles.sectionSubtitle}>{GEO_META[activeRegion].desc}</p>
            <span className={styles.sectionCount}>{visibleArchetypes.length} архетипів</span>
          </div>
        )}

        <div className={styles.grid}>
          {visibleArchetypes.map(archetype => (
            <ArchetypeCard
              key={archetype.id}
              archetype={archetype}
              onClick={() => onSelectArchetype(archetype)}
            />
          ))}
        </div>
      </div>
    );
  }

  // DEFAULT or WHO/WHY grouping
  if (!groupBy || groupBy === 'none') {
    return (
      <div>
        <div className={styles.stats}>{archetypes.length} / 256 архетипів</div>
        <div className={styles.grid}>
          {archetypes.map(archetype => (
            <ArchetypeCard
              key={archetype.id}
              archetype={archetype}
              onClick={() => onSelectArchetype(archetype)}
            />
          ))}
        </div>
      </div>
    );
  }

  // WHO / WHY grouping
  const config = GROUP_CONFIGS[groupBy];
  if (!config) return null;
  const grouped = {};
  config.order.forEach(k => { grouped[k] = []; });
  archetypes.forEach(a => {
    if (grouped[a[config.key]] !== undefined) grouped[a[config.key]].push(a);
  });

  return (
    <div>
      <div className={styles.stats}>{archetypes.length} / 256 архетипів</div>
      {config.order.map(groupKey => {
        const group = grouped[groupKey];
        const label = config.labels[groupKey];
        if (group.length === 0) return null;
        return (
          <div key={groupKey} className={styles.section}>
            <div className={styles.sectionHeader} style={{ borderLeftColor: label.color }}>
              <h2 className={styles.sectionTitle}>{label.title}</h2>
              <p className={styles.sectionSubtitle}>{label.subtitle}</p>
              <span className={styles.sectionCount}>{group.length} архетипів</span>
            </div>
            <div className={styles.grid}>
              {group.map(archetype => (
                <ArchetypeCard
                  key={archetype.id}
                  archetype={archetype}
                  onClick={() => onSelectArchetype(archetype)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CardGrid;