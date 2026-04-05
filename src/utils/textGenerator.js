export const generateDescription = (archetype) => {
  const { who, where, when, why, philosopher } = archetype;

  const whoDesc = {
    ME: "сфокусована на внутрішньому світі та індивідуальному суб'єкті",
    WE: "розглядає соціальні колективи, родові зв'язки та спільноти як єдине ціле",
    YOU: "базується на діалозі, зустрічі з Іншим та міжособистісній взаємодії",
    THEY: "зосереджена на безособових структурах, космосі, системі та об'єктивних процесах"
  };

  const whereDesc = {
    EAST: "спираючись на східну парадигму циклічності та недвоїстості",
    SOUTH: "у руслі південно-античної традиції полісу та космології",
    WEST: "з точки зору західного раціоналізму, аналітики та критичної теорії",
    NORTH: "відображаючи північно-модерну та постгуманістичну технологічну перспективу"
  };

  const whenDesc = {
    SPRING: "фаза зародження: початковий імпульс та встановлення нових принципів.",
    SUMMER: "фаза зрілості: максимальний розвиток та розквіт системи.",
    AUTUMN: "фаза рефлексії: критичний перегляд, деконструкція та розсіювання сенсів.",
    WINTER: "фаза тиші: згортання, редукція до нуля та очікування нового циклу."
  };

  const whyDesc = {
    TRUE: "Головною метою є досягнення істини (TRUE), що розкриває об'єктивний стан речей.",
    GOOD: "Головною метою є встановлення блага (GOOD), синхронізація та гармонія.",
    BEAUTY: "Головною метою є осягнення краси (BEAUTY), рефлексія та естетичний вимір.",
    POWER: "Головною метою є накопичення влади та потенціалу (POWER), воля до дії."
  };

  const text = `Ця філософська позиція ${whoDesc[who]}, ${whereDesc[where]}. 
Вона представляє темпоральність цієї традиції як "${whenDesc[when]}". 
${whyDesc[why]} У сукупності це формує унікальний концепт, що найяскравіше виражений у працях такого мислителя як ${philosopher}.`;

  return text;
};

export const generateKeywords = (archetype) => {
  const { who, where, when, why } = archetype;
  const keywords = [];

  const axesKw = {
    ME: ["Індивід", "Екзистенційність", "Суб'єкт", "Самопізнання", "Его"],
    WE: ["Колектив", "Спільнота", "Родина", "Суспільство", "Множинність"],
    YOU: ["Діалог", "Інший", "Зустріч", "Міністерство", "Співзалежність"],
    THEY: ["Система", "Трансцендентність", "Структура", "Космос", "Об'єктивність"],
    EAST: ["Недвоїстість", "Потік", "Дао", "Циклічність", "Мудрість"],
    SOUTH: ["Поліс", "Логос", "Форма", "Світло", "Космос"],
    WEST: ["Раціо", "Критика", "Модерн", "Деконструкція", "Суб'єкт-об'єкт"],
    NORTH: ["Кібернетика", "Постгуманізм", "Інформація", "Холод", "Мережа"],
    SPRING: ["Генеза", "Стихія", "Світанок", "Основа"],
    SUMMER: ["Кульмінація", "Полудень", "Ствердження", "Імперія"],
    AUTUMN: ["Присмерк", "Деконструкція", "Меланхолія", "Криза"],
    WINTER: ["Ніч", "Зима", "Ніщо", "Мовчання"],
    TRUE: ["Істина", "Пізнання", "Алгоритм", "Чистота"],
    GOOD: ["Благо", "Синхронізація", "Гармонія", "Етика"],
    BEAUTY: ["Краса", "Естетика", "Рефлексія", "Відблиск"],
    POWER: ["Влада", "Потенціал", "Воля", "Ядро"]
  };

  const getDeterministicKw = (arr, seedStr) => {
    let sum = 0;
    for(let i=0; i<seedStr.length; i++) sum += seedStr.charCodeAt(i);
    return arr[sum % arr.length];
  };

  const seed = `${who}-${where}-${when}-${why}`;

  if (axesKw[who]) keywords.push(getDeterministicKw(axesKw[who], seed + '1'));
  if (axesKw[where]) keywords.push(getDeterministicKw(axesKw[where], seed + '2'));
  if (axesKw[when]) keywords.push(getDeterministicKw(axesKw[when], seed + '3'));
  if (axesKw[why]) keywords.push(getDeterministicKw(axesKw[why], seed + '4'));

  return keywords;
};

export const generateHistory = (archetype) => {
  const { where, when, philosopher } = archetype;
  
  const historyMap = {
    EAST: {
      SPRING: "У період ранньої східної античності та формування перших класичних текстів (Араньяки, ранній даосизм).",
      SUMMER: "Під час розквіту великих східних імперій та шкіл (Гупта, Хань, Тан), коли традиція системно оформилася.",
      AUTUMN: "Епоха пізніх коментаторів, розпаду старих імперських утворень та зародження дзен/чань парадоксів.",
      WINTER: "Період ізоляції, тиші, відходу від соціального до глибоких медитативних практик та 'нульового' досвіду."
    },
    SOUTH: {
      SPRING: "Досократики та ранній полісний період, коли міф щойно поступився місцем логосу.",
      SUMMER: "Золота доба античності (Класична Греція та розквіт Риму), пік філософських систем.",
      AUTUMN: "Пізня античність, еллінізм на спаді, гностицизм та деконструкція класичного полісу.",
      WINTER: "Темні віки та раннє середньовіччя, коли античний космос стирається перед обличчям абсолютного монотеїзму."
    },
    WEST: {
      SPRING: "Світанок Відродження та раннього Модерну (Ренесанс, Картезіанство), відкриття автономного суб'єкта.",
      SUMMER: "Епоха Просвітництва та Класичний німецький ідеалізм, побудова грандіозних систем раціональності.",
      AUTUMN: "Криза Модерну, філософія підозри, екзистенціалізм та початок постмодерну (XIX-XX ст).",
      WINTER: "Пізній постмодерн та деконструкція, повна втрата великих наративів, розчинення суб'єкта у дискурсах."
    },
    NORTH: {
      SPRING: "Зародження інформаційної епохи та кібернетики: відкриття коду, системи, зворотного зв'язку.",
      SUMMER: "Стрімкий розвиток мережевого суспільства, глобалізація інформаційних потоків та актор-мережева теорія.",
      AUTUMN: "Криза антропоцену, алгоритмічний капіталізм, усвідомлення межі технологічного зростання.",
      WINTER: "Постгуманістичний горизонт: штучний інтелект як темна екологія, втрата людського контролю."
    }
  };

  const context = historyMap[where]?.[when] || "Універсальний часо-просторовий зріз.";
  return `Історично ця позиція виникає або найкраще описується таким контекстом: ${context} Мислитель ${philosopher} є одним із найвідоміших репрезентантів цього топосу в атласі SUBIT.`;
};

export const getConnections = (archetype, allArchetypes) => {
  if (!archetype || !allArchetypes) return { antipode: null, neighbors: [] };

  const diffCount = (a, b) => {
    let count = 0;
    if (a.who !== b.who) count++;
    if (a.where !== b.where) count++;
    if (a.when !== b.when) count++;
    if (a.why !== b.why) count++;
    return count;
  };

  let antipode = null;
  const neighbors = [];

  for (const a of allArchetypes) {
    const dist = diffCount(archetype, a);
    if (dist === 4) antipode = a;
    if (dist === 1 && neighbors.length < 3) neighbors.push(a); // Just grab up to 3 neighbors
  }

  return { antipode, neighbors };
};

export const generateSymbolicTitle = (archetype) => {
  const { who, where, when, why } = archetype;
  
  const roots = {
    ME: "Дзеркало",
    WE: "Мережа",
    YOU: "Брама",
    THEY: "Безодня"
  };

  const domains = {
    EAST: "Дао",
    SOUTH: "Космосу",
    WEST: "Суб'єкта",
    NORTH: "Коду"
  };

  const states = {
    SPRING: "Світанкове",
    SUMMER: "Абсолютне",
    AUTUMN: "Ентропійне",
    WINTER: "Останнє"
  };

  const essences = {
    TRUE: "Істини",
    GOOD: "Синхронізації",
    BEAUTY: "Відлуння",
    POWER: "Прайму"
  };

  const special = {
    "ME-EAST-SPRING-TRUE": "Першоджерело",
    "THEY-NORTH-WINTER-POWER": "Ядро Буття",
    "WE-SOUTH-SUMMER-GOOD": "Золота Держава"
  };

  const key = `${who}-${where}-${when}-${why}`;
  if (special[key]) return special[key];

  let title = `${states[when]} ${roots[who]} ${essences[why]}`;
  const switchFormat = (who.length + where.length + when.length + why.length) % 3;
  
  if (switchFormat === 0) {
    title = `${states[when]} ${roots[who]} ${essences[why]}`;
  } else if (switchFormat === 1) {
    title = `${roots[who]} ${domains[where]} (${essences[why]})`;
  } else {
    title = `${states[when]} ${roots[who]} ${domains[where]}`;
  }
  
  return title;
};
