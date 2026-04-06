import { PHILOSOPHER_BIOS } from '../data/philosopherBios';

// ── Кольори осей (узгоджені з усіма компонентами) ────────────────────────────
const AXIS_COLOR = {
  ME: '#3b82f6', WE: '#22c55e', YOU: '#eab308', THEY: '#a855f7',
  EAST: '#3b82f6', SOUTH: '#22c55e', WEST: '#eab308', NORTH: '#a855f7',
  SPRING: '#3b82f6', SUMMER: '#22c55e', AUTUMN: '#eab308', WINTER: '#a855f7',
  TRUE: '#3b82f6', GOOD: '#22c55e', BEAUTY: '#eab308', POWER: '#a855f7',
};

// ── generateDescription ───────────────────────────────────────────────────────
export const generateDescription = (archetype) => {
  const { who, where, when, why, philosopher } = archetype;

  // Специфічне вчення філософа (якщо є у словнику)
  const bio = PHILOSOPHER_BIOS[philosopher];
  const bioLine = bio
    ? `**${philosopher}** — ${bio}`
    : `Думка **${philosopher}** формує ядро цієї позиції.`;

  const whoDesc = {
    ME: "сфокусована на внутрішньому світі й автономному суб'єкті",
    WE: "розглядає колективи, спільноти та соціальні зв'язки як єдине ціле",
    YOU: "базується на діалозі, зустрічі з Іншим та міжособистісній взаємодії",
    THEY: "зосереджена на безособових структурах, системах та об'єктивних процесах",
  };
  const whereDesc = {
    EAST: "спираючись на східну парадигму циклічності та недвоїстості",
    SOUTH: "у руслі античної традиції полісу, логосу та космології",
    WEST: "крізь призму західного раціоналізму, критики та суб'єктивності",
    NORTH: "відображаючи постмодерну й постгуманістичну технологічну перспективу",
  };
  const whenDesc = {
    SPRING: "Фаза генези: початковий імпульс, встановлення нових принципів.",
    SUMMER: "Фаза повноти: максимальний розвиток та розквіт системи.",
    AUTUMN: "Фаза рефлексії: критичний перегляд, деконструкція та розсіювання.",
    WINTER: "Фаза нуля: згортання, редукція до тиші й очікування нового циклу.",
  };
  const whyDesc = {
    TRUE: "Головна мета — Істина: пізнання об'єктивного стану речей.",
    GOOD: "Головна мета — Благо: синхронізація, етика та гармонія.",
    BEAUTY: "Головна мета — Краса: естетичний вимір, рефлексія та відлуння.",
    POWER: "Головна мета — Сила: воля до дії, потенціал та накопичення.",
  };

  return [
    bioLine,
    `Ця позиція ${whoDesc[who]}, ${whereDesc[where]}.`,
    `${whenDesc[when]} ${whyDesc[why]}`,
  ].join('\n\n');
};

// ── generateKeywords — повертає об'єкти з метаданими для фільтрування ─────────
export const generateKeywords = (archetype) => {
  const { who, where, when, why } = archetype;

  const axesKw = {
    ME:     [{ label: 'Індивід', f: 'who', v: 'ME' }, { label: "Суб'єкт", f: 'who', v: 'ME' }, { label: 'Самопізнання', f: 'who', v: 'ME' }, { label: 'Его', f: 'who', v: 'ME' }],
    WE:     [{ label: 'Колектив', f: 'who', v: 'WE' }, { label: 'Спільнота', f: 'who', v: 'WE' }, { label: 'Суспільство', f: 'who', v: 'WE' }, { label: 'Множинність', f: 'who', v: 'WE' }],
    YOU:    [{ label: 'Діалог', f: 'who', v: 'YOU' }, { label: 'Інший', f: 'who', v: 'YOU' }, { label: 'Зустріч', f: 'who', v: 'YOU' }, { label: 'Співзалежність', f: 'who', v: 'YOU' }],
    THEY:   [{ label: 'Система', f: 'who', v: 'THEY' }, { label: 'Структура', f: 'who', v: 'THEY' }, { label: 'Космос', f: 'who', v: 'THEY' }, { label: 'Трансцендентне', f: 'who', v: 'THEY' }],
    EAST:   [{ label: 'Недвоїстість', f: 'where', v: 'EAST' }, { label: 'Потік', f: 'where', v: 'EAST' }, { label: 'Дао', f: 'where', v: 'EAST' }, { label: 'Мудрість', f: 'where', v: 'EAST' }],
    SOUTH:  [{ label: 'Логос', f: 'where', v: 'SOUTH' }, { label: 'Поліс', f: 'where', v: 'SOUTH' }, { label: 'Форма', f: 'where', v: 'SOUTH' }, { label: 'Космос', f: 'where', v: 'SOUTH' }],
    WEST:   [{ label: 'Раціо', f: 'where', v: 'WEST' }, { label: 'Критика', f: 'where', v: 'WEST' }, { label: 'Модерн', f: 'where', v: 'WEST' }, { label: 'Деконструкція', f: 'where', v: 'WEST' }],
    NORTH:  [{ label: 'Кібернетика', f: 'where', v: 'NORTH' }, { label: 'Постгуманізм', f: 'where', v: 'NORTH' }, { label: 'Мережа', f: 'where', v: 'NORTH' }, { label: 'Код', f: 'where', v: 'NORTH' }],
    SPRING: [{ label: 'Генеза', f: 'when', v: 'SPRING' }, { label: 'Зародження', f: 'when', v: 'SPRING' }, { label: 'Первень', f: 'when', v: 'SPRING' }, { label: 'Стихія', f: 'when', v: 'SPRING' }],
    SUMMER: [{ label: 'Кульмінація', f: 'when', v: 'SUMMER' }, { label: 'Повнота', f: 'when', v: 'SUMMER' }, { label: 'Ствердження', f: 'when', v: 'SUMMER' }, { label: 'Розквіт', f: 'when', v: 'SUMMER' }],
    AUTUMN: [{ label: 'Рефлексія', f: 'when', v: 'AUTUMN' }, { label: 'Присмерк', f: 'when', v: 'AUTUMN' }, { label: 'Меланхолія', f: 'when', v: 'AUTUMN' }, { label: 'Криза', f: 'when', v: 'AUTUMN' }],
    WINTER: [{ label: 'Тиша', f: 'when', v: 'WINTER' }, { label: 'Нуль', f: 'when', v: 'WINTER' }, { label: 'Мовчання', f: 'when', v: 'WINTER' }, { label: 'Редукція', f: 'when', v: 'WINTER' }],
    TRUE:   [{ label: 'Істина', f: 'why', v: 'TRUE' }, { label: 'Пізнання', f: 'why', v: 'TRUE' }, { label: 'Алгоритм', f: 'why', v: 'TRUE' }, { label: 'Чистота', f: 'why', v: 'TRUE' }],
    GOOD:   [{ label: 'Благо', f: 'why', v: 'GOOD' }, { label: 'Гармонія', f: 'why', v: 'GOOD' }, { label: 'Синхронізація', f: 'why', v: 'GOOD' }, { label: 'Етика', f: 'why', v: 'GOOD' }],
    BEAUTY: [{ label: 'Краса', f: 'why', v: 'BEAUTY' }, { label: 'Естетика', f: 'why', v: 'BEAUTY' }, { label: 'Відлуння', f: 'why', v: 'BEAUTY' }, { label: 'Рефлексія', f: 'why', v: 'BEAUTY' }],
    POWER:  [{ label: 'Влада', f: 'why', v: 'POWER' }, { label: 'Потенціал', f: 'why', v: 'POWER' }, { label: 'Воля', f: 'why', v: 'POWER' }, { label: 'Ядро', f: 'why', v: 'POWER' }],
  };

  const seed = `${who}-${where}-${when}-${why}`;
  const pick = (arr, sfx) => {
    let s = 0;
    for (let i = 0; i < (seed + sfx).length; i++) s += (seed + sfx).charCodeAt(i);
    return arr[s % arr.length];
  };

  return [
    { ...pick(axesKw[who], '1'),   color: AXIS_COLOR[who] },
    { ...pick(axesKw[where], '2'), color: AXIS_COLOR[where] },
    { ...pick(axesKw[when], '3'),  color: AXIS_COLOR[when] },
    { ...pick(axesKw[why], '4'),   color: AXIS_COLOR[why] },
  ];
};

// ── generateHistory ───────────────────────────────────────────────────────────
export const generateHistory = (archetype) => {
  const { where, when, philosopher } = archetype;

  const historyMap = {
    EAST: {
      SPRING: 'Рання східна античність: формування перших класичних текстів (Веди, ранній даосизм), ще не відокремлених від ритуалу та міту.',
      SUMMER: 'Розквіт великих східних шкіл і імперій (Гупта, Хань, Тан): традиція системно оформилася, класики канонізовані.',
      AUTUMN: 'Епоха пізніх коментаторів: розпад старих утворень і народження парадоксів чань/дзен — критика власної традиції зсередини.',
      WINTER: 'Час ізоляції й тиші: відхід від соціального до глибоких медитативних практик, «нульового» досвіду за межами форм.',
    },
    SOUTH: {
      SPRING: 'Досократики і ранній полісний період: міф щойно поступається місцем логосу, виникають перші натурфілософські системи.',
      SUMMER: 'Золота доба: класична Греція і розквіт Риму — вершина філософських систем від Платона до Стої й неоплатонізму.',
      AUTUMN: 'Пізня античність і еллінізм: деконструкція класичного космосу, гностицизм, синкретизм і перші монотеїстичні синтези.',
      WINTER: 'Темні віки й раннє Середньовіччя: античний космос зникає перед обличчям абсолюту, але зберігається у коментаторській традиції.',
    },
    WEST: {
      SPRING: "Відродження і ранній Модерн: відкриття автономного суб'єкта (Ренесанс, Картезіанство), розрив із схоластичною традицією.",
      SUMMER: 'Просвітництво і класичний ідеалізм: будівництво грандіозних раціональних систем від Канта до Геґеля.',
      AUTUMN: 'Криза Модерну: філософія підозри, екзистенціалізм і постструктуралізм розхитують великі наративи (XIX–XX ст.).',
      WINTER: "Пізній постмодерн: повна втрата великих наративів, розчинення суб'єкта у дискурсах і симулякрах.",
    },
    NORTH: {
      SPRING: "Зародження інформаційної епохи і кібернетики: відкриття коду, системи, зворотного зв'язку як нової онтології.",
      SUMMER: 'Розквіт мережевого суспільства: глобалізація інформаційних потоків, актор-мережева теорія, гіпертекст.',
      AUTUMN: 'Криза антропоцену: алгоритмічний капіталізм, усвідомлення межі технологічного зростання, постгуманізм як рефлексія.',
      WINTER: "Постлюдський горизонт: штучний інтелект як «темна екологія», питання про контроль і суб'єктивність поза людиною.",
    },
  };

  const ctx = historyMap[where]?.[when] ?? "Позиція охоплює кілька традицій і не прив'язана до одного культурно-часового зрізу.";
  return `${ctx}\n\n${philosopher} є одним із найяскравіших представників цього топосу в атласі SUBIT.`;
};

// ── getConnections ────────────────────────────────────────────────────────────
export const getConnections = (archetype, allArchetypes) => {
  if (!archetype || !allArchetypes) return { antipode: null, neighbors: [] };

  const diff = (a, b) =>
    (a.who !== b.who) + (a.where !== b.where) + (a.when !== b.when) + (a.why !== b.why);

  let antipode = null;
  const neighbors = [];

  for (const a of allArchetypes) {
    const d = diff(archetype, a);
    if (d === 4) antipode = a;
    if (d === 1 && neighbors.length < 4) neighbors.push(a);
  }

  return { antipode, neighbors };
};

// ── generateSymbolicTitle (legacy, unused in new titles) ─────────────────────
export const generateSymbolicTitle = (archetype) => {
  const { who, where, when, why } = archetype;
  const roots   = { ME: 'Дзеркало', WE: 'Мережа', YOU: 'Брама', THEY: 'Безодня' };
  const domains = { EAST: 'Дао', SOUTH: 'Космосу', WEST: "Суб'єкта", NORTH: 'Коду' };
  const states  = { SPRING: 'Світанкове', SUMMER: 'Абсолютне', AUTUMN: 'Ентропійне', WINTER: 'Останнє' };
  const ess     = { TRUE: 'Істини', GOOD: 'Синхронізації', BEAUTY: 'Відлуння', POWER: 'Прайму' };
  const special = { 'ME-EAST-SPRING-TRUE': 'Першоджерело', 'THEY-NORTH-WINTER-POWER': 'Ядро Буття', 'WE-SOUTH-SUMMER-GOOD': 'Золота Держава' };
  const key = `${who}-${where}-${when}-${why}`;
  if (special[key]) return special[key];
  const fmt = (who.length + where.length + when.length + why.length) % 3;
  if (fmt === 0) return `${states[when]} ${roots[who]} ${ess[why]}`;
  if (fmt === 1) return `${roots[who]} ${domains[where]} (${ess[why]})`;
  return `${states[when]} ${roots[who]} ${domains[where]}`;
};
