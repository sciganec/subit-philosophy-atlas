import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.resolve(__dirname, '../src/data/archetypes.js');
let content = fs.readFileSync(dataPath, 'utf-8');

// Dictionary mapping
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

const getTitle = (who, where, when, why) => {
  const key = `${who}-${where}-${when}-${why}`;
  if (special[key]) return special[key];

  let title = `${states[when]} ${roots[who]} ${essences[why]}`;
  
  // Random variation to make it more diverse instead of 100% rigid formula
  // Since we execute this once in Node, we can just mix & match depending on indices or random
  // Actually a deterministic formula is better.
  
  // Variation based on string length of parameters to pseudorandomly pick structure
  const switchFormat = (who.length + where.length + when.length + why.length) % 3;
  
  if (switchFormat === 0) {
    title = `${states[when]} ${roots[who]} ${essences[why]}`;
  } else if (switchFormat === 1) {
    title = `${roots[who]} ${domains[where]} (${essences[why]})`;
  } else {
    // "Ентропійне Відлуння Космосу"
    title = `${states[when]} ${essences[why]} ${domains[where]}`;
  }

  // Adjust noun/adjective forms somewhat naively or just map carefully
  // Because Ukrainian grammar can be tricky, let's use a very reliable mapping:
  const dictA = {
    ME: "Індивід", WE: "Хор", YOU: "Храм", THEY: "Левіафан"
  };
  const dictB = {
    EAST: "Сходу", SOUTH: "Сонця", WEST: "Заходу", NORTH: "Льоду"
  };
  const dictC = {
    SPRING: "Народження", SUMMER: "Зеніту", AUTUMN: "Присмерку", WINTER: "Тиші"
  };
  const dictD = {
    TRUE: "Істини", GOOD: "Блага", BEAUTY: "Краси", POWER: "Сили"
  };

  return `${dictA[who]} ${dictC[when]} (${dictD[why]})`;
};

// Use RegExp to find and replace titles.
// The structure in archetypes.js is:
// dec: 170, title: "PRIME-Схід · Першоджерело", philosopher: "Чжуан-цзи", colorSeq: "🔵🔵🔵🔵"

const regex = /who:\s*"([^"]+)",\s*where:\s*"([^"]+)",\s*when:\s*"([^"]+)",\s*why:\s*"([^"]+)".*?title:\s*"([^"]+)"/g;

let matchCount = 0;
const newContent = content.replace(/who:\s*"([^"]+)",\s*where:\s*"([^"]+)",\s*when:\s*"([^"]+)",\s*why:\s*"([^"]+)"(.*?)title:\s*"([^"]+)"/gs, 
  (match, who, where, when, why, inBetween, oldTitle) => {
    matchCount++;
    const newTitle = getTitle(who, where, when, why);
    return `who: "${who}", where: "${where}", when: "${when}", why: "${why}"${inBetween}title: "${newTitle}"`;
});

fs.writeFileSync(dataPath, newContent, 'utf-8');
console.log(`Updated ${matchCount} titles successfully.`);
