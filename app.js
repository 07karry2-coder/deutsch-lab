const MENTOR_LINES = {
  ok: [
    { a: "Ф", name: "Фан Уцзю", text: "Точно, лучик. Ни единой ошибки." },
    { a: "Б", name: "Сё Биань", text: "Красиво! Так держать, Сей." },
    { a: "И", name: "Иллин", text: "Записал результат. Отличный темп." }
  ],
  err: [
    { a: "Ф", name: "Фан Уцзю", text: "Ничего страшного, лучик. Попробуем ещё раз." },
    { a: "Б", name: "Сё Биань", text: "Не беда, Сейко. В следующий раз точно попадёшь." }
  ]
};

const GACHA_POOL = [
  // Легендарное (6)
  { icon: "🐱", name: "Фан с кошачьими ушками", rarity: "Легендарное", cls: "r-legendary", desc: "Главный раритет: строгий взгляд, чёрные перчатки и ушки, которые позволено трогать только Сейко." },
  { icon: "👑", name: "Владыка ночи Вив'о", rarity: "Легендарное", cls: "r-legendary", desc: "Фан Уцзю в парадном тёмно-фиолетовом мундире с серебряным шитьём." },
  { icon: "🩸", name: "Алый обет Сё Бианя", rarity: "Легендарное", cls: "r-legendary", desc: "Сё Биань в свете ночных огней, когда маска беззаботности спадает." },
  { icon: "🌌", name: "Звёздный вальс на крыше", rarity: "Легендарное", cls: "r-legendary", desc: "Редчайшая сцена над спящим городом в бархатной ночи." },
  { icon: "⚗️", name: "Эликсир бессмертной ночи", rarity: "Легендарное", cls: "r-legendary", desc: "Секретная формула, выведенная Фаном лично для защиты Сейко." },
  { icon: "🗝️", name: "Мастер-ключ от всех дверей Вив'о", rarity: "Легендарное", cls: "r-legendary", desc: "Символ полного доверия и власти внутри организации." },

  // Редкое (16)
  { icon: "👕", name: "Сё Биань в домашнем", rarity: "Редкое", cls: "r-rare", desc: "Футболка и шорты вместо костюма — тихий вечер без дел." },
  { icon: "🧪", name: "Фан в лаборатории", rarity: "Редкое", cls: "r-rare", desc: "Стеклянные колбы, формулы и безупречная концентрация." },
  { icon: "💚", name: "Зелёное исцеление", rarity: "Редкое", cls: "r-rare", desc: "Тёплое изумрудное свечение силы Сё Бианя." },
  { icon: "🃏", name: "Сделка с Бианем", rarity: "Редкое", cls: "r-rare", desc: "Закрытая договорённость за ночным столом при свете лампы." },
  { icon: "🧥", name: "Пальто Фана на плечах", rarity: "Редкое", cls: "r-rare", desc: "Тяжёлый чёрный плащ, накинутый на Сейко в холодный ветер." },
  { icon: "🗡️", name: "Скрытый клинок Иллина", rarity: "Редкое", cls: "r-rare", desc: "Безупречная страховка из тени." },
  { icon: "🌙", name: "Поездка по ночному шоссе", rarity: "Редкое", cls: "r-rare", desc: "Чёрный седан Бианя на пустой трассе и огни фонарей." },
  { icon: "🍵", name: "Чайная церемония в полночь", rarity: "Редкое", cls: "r-rare", desc: "Редкий сорт улуна, заваренный Фаном строго по секундам." },
  { icon: "🩺", name: "Личный осмотр доктора Фана", rarity: "Редкое", cls: "r-rare", desc: "Придирчивая проверка пульса и заботливый контроль." },
  { icon: "📜", name: "Засекреченный архив Вив'о", rarity: "Редкое", cls: "r-rare", desc: "Папка с грифом «Только для Сейко»." },
  { icon: "🕶️", name: "Ночной рейд с Бианем", rarity: "Редкое", cls: "r-rare", desc: "Тёмные очки и быстрый шаг по ночным улицам." },
  { icon: "🕯️", name: "Кабинет при свечах", rarity: "Редкое", cls: "r-rare", desc: "Тихий вечер с книгами и формулами." },
  { icon: "♟️", name: "Партия в шахматы с Фаном", rarity: "Редкое", cls: "r-rare", desc: "Холодный расчёт против дерзких ходов." },
  { icon: "🔮", name: "Осколок тёмного космоса", rarity: "Редкое", cls: "r-rare", desc: "Фиолетовый кристалл, переливающийся в темноте." },
  { icon: "🎧", name: "Плейлист ночного города", rarity: "Редкое", cls: "r-rare", desc: "Треки, которые Сё Биань включает на обратном пути." },
  { icon: "💌", name: "Письмо без подписи", rarity: "Редкое", cls: "r-rare", desc: "Короткая записка на плотной бумаге." },

  // Обычное (33)
  { icon: "🚗", name: "Машина Бианя", rarity: "Обычное", cls: "", desc: "Быстрый ход по ночным улицам." },
  { icon: "🧤", name: "Чёрные перчатки Фана", rarity: "Обычное", cls: "", desc: "Строгий элемент образа и точность." },
  { icon: "📁", name: "Досье от Иллина", rarity: "Обычное", cls: "", desc: "Аккуратная записка от помощника." },
  { icon: "☕", name: "Кружка крепкого чая", rarity: "Обычное", cls: "", desc: "Горячий чай вовремя." },
  { icon: "🔑", name: "Связка запасных ключей", rarity: "Обычное", cls: "", desc: "Металлическая связка от кабинетов." },
  { icon: "🖋️", name: "Перьевая ручка Фана", rarity: "Обычное", cls: "", desc: "Чёрная ручка с серебряным пером." },
  { icon: "📓", name: "Блокнот с формулами", rarity: "Обычное", cls: "", desc: "Записи аккуратным почерком." },
  { icon: "🕶️", name: "Солнцезащитные очки Бианя", rarity: "Обычное", cls: "", desc: "Стильный аксессуар на каждый день." },
  { icon: "🧣", name: "Тёмно-фиолетовый шарф", rarity: "Обычное", cls: "", desc: "Мягкий кашемир для прохладных вечеров." },
  { icon: "🕯️", name: "Ароматическая свеча «Полночь»", rarity: "Обычное", cls: "", desc: "Запах сандала и тишины." },
  { icon: "⌚", name: "Карманные часы с гравировкой", rarity: "Обычное", cls: "", desc: "Точный ход без сбоя." },
  { icon: "🧴", name: "Флакон с антисептиком", rarity: "Обычное", cls: "", desc: "В кармане доктора Фана." },
  { icon: "🩹", name: "Аккуратный пластырь", rarity: "Обычное", cls: "", desc: "На всякий случай для Сейко." },
  { icon: "🗺️", name: "Ночная карта города", rarity: "Обычное", cls: "", desc: "Схема переулков и маршрутов." },
  { icon: "🎫", name: "Билет на ночной экспресс", rarity: "Обычное", cls: "", desc: "Место у окна в пустом вагоне." },
  { icon: "🔦", name: "Тактический фонарик", rarity: "Обычное", cls: "", desc: "Холодный луч для тёмных коридоров." },
  { icon: "📱", name: "Зашифрованный пейджер", rarity: "Обычное", cls: "", desc: "Короткие сообщения от своих." },
  { icon: "♟️", name: "Чёрный шахматный ферзь", rarity: "Обычное", cls: "", desc: "Тяжёлая фигура из обсидиана." },
  { icon: "🍵", name: "Пиала с жасминовым чаем", rarity: "Обычное", cls: "", desc: "Лёгкий аромат для спокойствия." },
  { icon: "🍬", name: "Мятная конфета от Бианя", rarity: "Обычное", cls: "", desc: "Сладкая мелочь между делом." },
  { icon: "📎", name: "Серебряная скрепка для бумаг", rarity: "Обычное", cls: "", desc: "Порядок в документах." },
  { icon: "🕯️", name: "Подсвечник из тёмного металла", rarity: "Обычное", cls: "", desc: "Строгий силуэт в полумраке." },
  { icon: "🪶", name: "Закладка с серебряным пером", rarity: "Обычное", cls: "", desc: "Чтобы не потерять страницу." },
  { icon: "🎲", name: "Игральная кость на удачу", rarity: "Обычное", cls: "", desc: "Талисман для смелых ставок." },
  { icon: "🧤", name: "Запасная пара перчаток", rarity: "Обычное", cls: "", desc: "Аккуратно сложены в ящике." },
  { icon: "📬", name: "Конверт с сургучной печатью", rarity: "Обычное", cls: "", desc: "Тёмно-фиолетовый оттиск." },
  { icon: "🧪", name: "Пустая стеклянная пробирка", rarity: "Обычное", cls: "", desc: "Чистое лабораторное стекло." },
  { icon: "🔑", name: "Брелок со звездой ✦", rarity: "Обычное", cls: "", desc: "Небольшой талисман." },
  { icon: "🛋️", name: "Мягкий плед в гостиной", rarity: "Обычное", cls: "", desc: "Тёплый бархат цвета ночи." },
  { icon: "🌧️", name: "Зонт для дождливой ночи", rarity: "Обычное", cls: "", desc: "Большой чёрный купол." },
  { icon: "📻", name: "Старый приёмник в кабинете", rarity: "Обычное", cls: "", desc: "Тихая музыка на ночной волне." },
  { icon: "🪙", name: "Редкая коллекционная монета", rarity: "Обычное", cls: "", desc: "Старинное серебро." },
  { icon: "📘", name: "Карманный разговорник", rarity: "Обычное", cls: "", desc: "Немецкие фразы на каждый день." }
];

const STORAGE_KEY = "deutsch_lab_v8";
const todayKey = new Date().toISOString().slice(0, 10);

let state = loadState();
let currentMode = "article";
let currentDictFilter = "all";
let currentWord = null;
let fcWord = null;
let fcFlipped = false;
let tilePieces = [];
let pickedTiles = [];
let selectedPairDe = null;
let selectedPairRu = null;
let matchedPairIds = new Set();
let currentPairs = [];

function defaultState() {
  return {
    level: "A1",
    theme: "fan",
    known: [],
    wordHits: {},
    wordMisses: {},
    correctSinceKey: 0,
    learnedSinceKey: 0,
    keys: 2,
    combo: 0,
    pity90: 0,
    pity10: 0,
    inventory: [],
    dailyDate: todayKey,
    dailyIds: []
  };
}

function loadState() {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem("deutsch_lab_v7") ||
      localStorage.getItem("deutsch_lab_v6");
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateTopbar();
}

function applyTheme() {
  document.body.className = state.theme === "bian" ? "theme-bian" : "theme-fan";
}

function getPool(lvl = state.level) {
  if (typeof WORDS !== "undefined" && Array.isArray(WORDS[lvl]) && WORDS[lvl].length > 0) {
    return WORDS[lvl];
  }
  return [
    { type: "noun", art: "der", word: "Tisch", plural: "Tische", ru: "стол" },
    { type: "noun", art: "die", word: "Lampe", plural: "Lampen", ru: "лампа" },
    { type: "noun", art: "das", word: "Buch", plural: "Bücher", ru: "книга" },
    { type: "noun", art: "der", word: "Stuhl", plural: "Stühle", ru: "стул" }
  ];
}

function wordId(lvl, w) {
  return `${lvl}:${w.word}`;
}

function formatFullWord(w) {
  return w.art ? `${w.art} ${w.word}` : w.word;
}

function speakGerman(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "de-DE";
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function setMentorMood(type) {
  const pool = MENTOR_LINES[type];
  if (!pool) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  document.getElementById("mentorAvatar").textContent = pick.a;
  document.getElementById("mentorName").textContent = pick.name;
  document.getElementById("mentorQuote").textContent = pick.text;
}

function updateTopbar() {
  const streak = (state.correctSinceKey || 0) % 2;
  document.getElementById("keyCount").textContent = state.keys;
  document.getElementById("comboText").textContent = `x${1 + Math.floor(state.combo / 3)} · ${streak}/2`;
  const pct = Math.min(100, (state.combo % 6) * (100 / 6));
  document.getElementById("comboBar").style.width = `${pct}%`;
}

function rewardCorrectAnswer() {
  state.correctSinceKey = (state.correctSinceKey || 0) + 1;
  if (state.correctSinceKey >= 2) {
    state.keys += 1;
    state.correctSinceKey = 0;
  }
}

function grantLearnedKey() {
  state.learnedSinceKey = (state.learnedSinceKey || 0) + 1;
  if (state.learnedSinceKey >= 2) {
    state.keys += 1;
    state.learnedSinceKey = 0;
  }
}

function markWordKnown(lvl, w) {
  const id = wordId(lvl, w);
  if (!state.known.includes(id)) {
    state.known.push(id);
    state.wordHits[id] = 5;
    state.wordMisses[id] = 0;
    grantLearnedKey();
    setMentorMood("ok");
    saveState();
    renderAllWordViews();
  }
}

function unmarkWordKnown(lvl, w) {
  const id = wordId(lvl, w);
  state.known = state.known.filter(x => x !== id);
  state.wordHits[id] = 0;
  state.wordMisses[id] = 0;
  saveState();
  renderAllWordViews();
}

function recordWordHit(lvl, w) {
  const id = wordId(lvl, w);
  state.combo += 1;
  rewardCorrectAnswer();
  setMentorMood("ok");

  if (!state.known.includes(id)) {
    const nextHits = (state.wordHits[id] || 0) + 1;
    state.wordHits[id] = nextHits;
    if (nextHits >= 5) {
      state.known.push(id);
      state.wordMisses[id] = 0;
      grantLearnedKey();
      renderAllWordViews();
    }
  }
  saveState();
  return state.wordHits[id] || 0;
}

function recordWordMiss(lvl, w) {
  const id = wordId(lvl, w);
  state.combo = 0;
  state.correctSinceKey = 0;
  setMentorMood("err");

  if (!state.known.includes(id)) {
    const nextMiss = (state.wordMisses[id] || 0) + 1;
    if (nextMiss >= 2) {
      state.wordHits[id] = Math.max(0, (state.wordHits[id] || 0) - 1);
      state.wordMisses[id] = 0;
    } else {
      state.wordMisses[id] = nextMiss;
    }
  }
  saveState();
  return state.wordHits[id] || 0;
}

function flashCard(ok) {
  const card = document.getElementById("trainCard");
  card.classList.remove("flash-ok", "flash-err");
  void card.offsetWidth;
  card.classList.add(ok ? "flash-ok" : "flash-err");
}

function buildWordItem(w, isKnown, allowRemove) {
  const id = wordId(state.level, w);
  const hits = isKnown ? 5 : (state.wordHits[id] || 0);
  const artHtml = w.art ? `<span class="art-${w.art}-txt">${w.art}</span> ` : "";
  const plHtml = w.plural ? ` · ${w.plural}` : "";

  const el = document.createElement("div");
  el.className = "word-row" + (isKnown ? " known" : "");
  el.innerHTML = `
    <div>
      <div class="word-de">${artHtml}${w.word}</div>
      <div class="word-meta">${w.ru}${plHtml} · ${hits}/5</div>
    </div>
    <button class="word-action" type="button">${isKnown ? (allowRemove ? "Убрать" : "5/5") : "Знаю"}</button>
  `;

  el.onclick = () => speakGerman(formatFullWord(w));
  const actBtn = el.querySelector(".word-action");
  actBtn.onclick = (e) => {
    e.stopPropagation();
    if (isKnown && allowRemove) {
      unmarkWordKnown(state.level, w);
    } else if (!isKnown) {
      markWordKnown(state.level, w);
    }
  };
  return el;
}

function ensureDailyWords() {
  const pool = getPool();
  if (state.dailyDate !== todayKey || state.dailyIds.length === 0) {
    const candidates = pool.filter(w => !state.known.includes(wordId(state.level, w)));
    const src = candidates.length >= 5 ? candidates : pool;
    state.dailyIds = src.slice(0, 5).map(w => wordId(state.level, w));
    state.dailyDate = todayKey;
    saveState();
  }
}

function renderDaily() {
  ensureDailyWords();
  const list = document.getElementById("dailyList");
  list.innerHTML = "";
  const pool = getPool();
  const items = pool.filter(w => state.dailyIds.includes(wordId(state.level, w)));
  let knownCount = 0;

  items.forEach(w => {
    const isKnown = state.known.includes(wordId(state.level, w));
    if (isKnown) knownCount += 1;
    list.appendChild(buildWordItem(w, isKnown, false));
  });

  document.getElementById("dailyCounter").textContent = `${knownCount}/${items.length}`;
}

function renderDictionary() {
  const pool = getPool();
  const target = (typeof LEVEL_TARGETS !== "undefined" && LEVEL_TARGETS[state.level]) ? LEVEL_TARGETS[state.level] : pool.length;
  const knownCount = pool.filter(w => state.known.includes(wordId(state.level, w))).length;

  document.getElementById("dictHeader").textContent = `${state.level}: изучено ${knownCount}/${target}`;
  document.getElementById("dictLoadedBadge").textContent = `Загружено слов: ${pool.length}`;

  const q = document.getElementById("dictSearch").value.trim().toLowerCase();
  const filtered = pool.filter(w => {
    const isKnown = state.known.includes(wordId(state.level, w));
    if (currentDictFilter === "known" && !isKnown) return false;
    if (currentDictFilter === "unknown" && isKnown) return false;
    if (!q) return true;
    return `${w.art} ${w.word} ${w.plural} ${w.ru}`.toLowerCase().includes(q);
  });

  const list = document.getElementById("dictList");
  list.innerHTML = "";
  if (filtered.length === 0) {
    list.innerHTML = `<div class="subtext">Ничего не найдено.</div>`;
    return;
  }

  filtered.forEach(w => {
    const isKnown = state.known.includes(wordId(state.level, w));
    list.appendChild(buildWordItem(w, isKnown, true));
  });
}

function renderAllWordViews() {
  renderDaily();
  renderDictionary();
}

/* QUIZLET КАРТОЧКИ */
function nextFlashcard() {
  const pool = getPool();
  const unknown = pool.filter(w => !state.known.includes(wordId(state.level, w)));
  const src = unknown.length > 0 ? unknown : pool;
  fcWord = src[Math.floor(Math.random() * src.length)];
  fcFlipped = false;
  renderFlashcard();
}

function renderFlashcard() {
  if (!fcWord) return;
  const card = document.getElementById("flashcard");
  card.classList.toggle("flipped", fcFlipped);
  document.getElementById("cardCounter").textContent = state.level;

  if (!fcFlipped) {
    document.getElementById("fcFaceBadge").textContent = "DEUTSCH";
    document.getElementById("fcMain").textContent = formatFullWord(fcWord);
    document.getElementById("fcSub").textContent = fcWord.plural ? `Форма: ${fcWord.plural}` : "";
    document.getElementById("fcHint").textContent = "Нажми, чтобы открыть перевод ✦";
  } else {
    document.getElementById("fcFaceBadge").textContent = "ПЕРЕВОД";
    document.getElementById("fcMain").textContent = fcWord.ru;
    document.getElementById("fcSub").textContent = formatFullWord(fcWord);
    document.getElementById("fcHint").textContent = "Нажми, чтобы вернуть немецкую сторону";
  }
}

/* СБОРКА ИЗ ПЛАШЕК (DUOLINGO) */
function splitIntoTiles(text) {
  const clean = text.trim();
  if (clean.includes(" ")) {
    return clean.split(/\s+/);
  }
  const parts = [];
  for (let i = 0; i < clean.length; i += 3) {
    parts.push(clean.slice(i, i + 3));
  }
  return parts;
}

function setupTilesMode() {
  const target = formatFullWord(currentWord);
  tilePieces = splitIntoTiles(target);
  pickedTiles = [];

  const shuffled = [...tilePieces].sort(() => Math.random() - 0.5);
  if (shuffled.join("") === tilePieces.join("") && shuffled.length > 1) {
    shuffled.reverse();
  }

  document.getElementById("tilePrompt").textContent = currentWord.ru;
  document.getElementById("tileSub").textContent = currentWord.art
    ? "Собери артикль и слово"
    : "Собери слово";

  renderTiles(shuffled);
}

function renderTiles(bankSource = null) {
  const slot = document.getElementById("tileAnswerSlot");
  const bank = document.getElementById("tileBank");
  slot.innerHTML = "";

  pickedTiles.forEach((piece, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tile-chip";
    b.textContent = piece;
    b.onclick = () => {
      pickedTiles.splice(idx, 1);
      renderTiles();
    };
    slot.appendChild(b);
  });

  if (bankSource) {
    bank.innerHTML = "";
    bankSource.forEach((piece) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tile-chip";
      b.textContent = piece;
      b.onclick = () => {
        if (b.disabled) return;
        b.disabled = true;
        b.style.opacity = "0.35";
        pickedTiles.push(piece);
        renderTiles();
      };
      bank.appendChild(b);
    });
  }
}

function checkTilesMode() {
  if (!currentWord || pickedTiles.length === 0) return;
  const attempt = pickedTiles.join(currentWord.art ? " " : "").replace(/\s+/g, " ").trim().toLowerCase();
  const expected = formatFullWord(currentWord).toLowerCase();
  const fb = document.getElementById("trainFeedback");

  if (attempt === expected) {
    const hits = recordWordHit(state.level, currentWord);
    document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
    fb.textContent = `✓ Верно (${hits}/5): ${formatFullWord(currentWord)}`;
    flashCard(true);
    setTimeout(pickNextWord, 850);
  } else {
    const hits = recordWordMiss(state.level, currentWord);
    document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
    fb.textContent = `✕ Нужно: ${formatFullWord(currentWord)} (${hits}/5)`;
    flashCard(false);
  }
}

/* ПАРЫ (DUOLINGO) */
function setupPairsMode() {
  const pool = getPool();
  const sample = [...pool].sort(() => Math.random() - 0.5).slice(0, 4);
  currentPairs = sample.map((w, i) => ({ id: i, de: formatFullWord(w), ru: w.ru, raw: w }));
  selectedPairDe = null;
  selectedPairRu = null;
  matchedPairIds.clear();
  document.getElementById("trainFeedback").textContent = "";
  renderPairs();
}

function renderPairs() {
  const colDe = document.getElementById("pairsDe");
  const colRu = document.getElementById("pairsRu");
  colDe.innerHTML = "";
  colRu.innerHTML = "";

  const ruOrder = [...currentPairs].sort(() => Math.random() - 0.5);

  currentPairs.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pair-btn" +
      (matchedPairIds.has(item.id) ? " matched" : "") +
      (selectedPairDe === item.id ? " selected" : "");
    btn.textContent = item.de;
    btn.onclick = () => {
      selectedPairDe = item.id;
      speakGerman(item.de);
      evaluatePairSelection();
      renderPairs();
    };
    colDe.appendChild(btn);
  });

  ruOrder.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pair-btn" +
      (matchedPairIds.has(item.id) ? " matched" : "") +
      (selectedPairRu === item.id ? " selected" : "");
    btn.textContent = item.ru;
    btn.onclick = () => {
      selectedPairRu = item.id;
      evaluatePairSelection();
      renderPairs();
    };
    colRu.appendChild(btn);
  });
}

function evaluatePairSelection() {
  if (selectedPairDe === null || selectedPairRu === null) return;
  const fb = document.getElementById("trainFeedback");

  if (selectedPairDe === selectedPairRu) {
    const pair = currentPairs.find(p => p.id === selectedPairDe);
    matchedPairIds.add(selectedPairDe);
    const hits = recordWordHit(state.level, pair.raw);
    document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
    fb.textContent = `✓ Пара найдена (${hits}/5)`;
    flashCard(true);
    if (matchedPairIds.size === currentPairs.length) {
      setTimeout(setupPairsMode, 750);
    }
  } else {
    const pair = currentPairs.find(p => p.id === selectedPairDe);
    if (pair) recordWordMiss(state.level, pair.raw);
    fb.textContent = "✕ Не та пара · серия сброшена";
    flashCard(false);
  }

  selectedPairDe = null;
  selectedPairRu = null;
}

/* ОСНОВНОЙ ТРЕНАЖЁР */
function pickNextWord() {
  let pool = getPool();
  if (currentMode === "article" || currentMode === "plural") {
    const nouns = pool.filter(w => w.art);
    if (nouns.length > 0) pool = nouns;
  }

  const unknown = pool.filter(w => !state.known.includes(wordId(state.level, w)));
  const src = unknown.length > 0 ? unknown : pool;
  currentWord = src[Math.floor(Math.random() * src.length)];

  const id = wordId(state.level, currentWord);
  const hits = state.known.includes(id) ? 5 : (state.wordHits[id] || 0);

  document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
  document.getElementById("trainFeedback").textContent = "";
  document.getElementById("answerInput").value = "";

  const bArt = document.getElementById("boxArticle");
  const bTiles = document.getElementById("boxTiles");
  const bPairs = document.getElementById("boxPairs");
  const bInput = document.getElementById("boxInput");
  const label = document.getElementById("trainModeLabel");

  [bArt, bTiles, bPairs, bInput].forEach(el => el.classList.add("hidden"));

  if (currentMode === "article") {
    bArt.classList.remove("hidden");
    label.textContent = "Артикль существительного";
    document.getElementById("artPrompt").textContent = `___ ${currentWord.word}`;
    document.getElementById("artSub").textContent = currentWord.ru;
  } else if (currentMode === "tiles") {
    bTiles.classList.remove("hidden");
    label.textContent = "Сборка слова";
    setupTilesMode();
  } else if (currentMode === "pairs") {
    bPairs.classList.remove("hidden");
    label.textContent = "Подбор пар";
    setupPairsMode();
  } else if (currentMode === "full") {
    bInput.classList.remove("hidden");
    label.textContent = "Написание целиком";
    document.getElementById("inputPrompt").textContent = currentWord.ru;
    document.getElementById("inputSub").textContent = currentWord.art ? "Введи артикль и слово" : "Введи слово";
  } else if (currentMode === "plural") {
    bInput.classList.remove("hidden");
    label.textContent = "Множественное число";
    document.getElementById("inputPrompt").textContent = formatFullWord(currentWord);
    document.getElementById("inputSub").textContent = "Введи форму множественного числа";
  }
}

function checkTextMode() {
  const raw = document.getElementById("answerInput").value.trim().toLowerCase();
  const fb = document.getElementById("trainFeedback");
  if (!raw || !currentWord) return;

  let ok = false;
  let rightText = "";

  if (currentMode === "full") {
    rightText = formatFullWord(currentWord);
    ok = raw === rightText.toLowerCase();
  } else if (currentMode === "plural") {
    rightText = `die ${currentWord.plural}`;
    ok = raw === currentWord.plural.toLowerCase() || raw === rightText.toLowerCase();
  }

  if (ok) {
    const hits = recordWordHit(state.level, currentWord);
    document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
    fb.textContent = `✓ Верно (${hits}/5): ${rightText}`;
    flashCard(true);
    setTimeout(pickNextWord, 850);
  } else {
    const hits = recordWordMiss(state.level, currentWord);
    document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
    fb.textContent = `✕ Правильно: ${rightText} (${hits}/5)`;
    flashCard(false);
  }
}

/* ГАЧА */
function updateGachaButton() {
  const btn = document.getElementById("pullGachaBtn");
  if (btn) btn.textContent = `✦ Крутить за 1 ключ (гарант: ${state.pity90}/90)`;
}

function pullGacha() {
  const stage = document.getElementById("gachaStage");
  if (state.keys < 1) {
    stage.className = "gacha-box";
    document.getElementById("gachaRarity").textContent = `ГАРАНТ ${state.pity90}/90 · ДО РЕДКОГО ${10 - state.pity10}`;
    document.getElementById("gachaIcon").textContent = "🔒";
    document.getElementById("gachaTitle").textContent = "Ключей пока нет";
    document.getElementById("gachaDesc").textContent = "Дай 2 правильных ответа подряд или выучи слова, чтобы получить ключ.";
    return;
  }

  state.keys -= 1;
  state.pity90 += 1;
  state.pity10 += 1;

  const roll = Math.random();
  let rarity = "Обычное";
  if (state.pity90 >= 90 || roll < 0.008) {
    rarity = "Легендарное";
    state.pity90 = 0;
    state.pity10 = 0;
  } else if (state.pity10 >= 10 || roll < 0.128) {
    rarity = "Редкое";
    state.pity10 = 0;
  }

  const pool = GACHA_POOL.filter(x => x.rarity === rarity);
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  const label = `${chosen.icon} ${chosen.name}`;
  if (!state.inventory.includes(label)) state.inventory.push(label);

  stage.className = `gacha-box ${chosen.cls}`;
  document.getElementById("gachaRarity").textContent = `${chosen.rarity.toUpperCase()} · ГАРАНТ ${state.pity90}/90`;
  document.getElementById("gachaIcon").textContent = chosen.icon;
  document.getElementById("gachaTitle").textContent = chosen.name;
  document.getElementById("gachaDesc").textContent = chosen.desc;

  saveState();
  updateGachaButton();
  renderInventory();
}

function renderInventory() {
  document.getElementById("invCount").textContent = `${state.inventory.length}/${GACHA_POOL.length}`;
  const box = document.getElementById("inventoryList");
  box.innerHTML = "";
  state.inventory.forEach(item => {
    const d = document.createElement("div");
    d.className = "inv-card";
    d.textContent = item;
    box.appendChild(d);
  });
}

/* СОБЫТИЯ */
document.querySelectorAll(".dock-item").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".dock-item").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  };
});

document.getElementById("themeToggleBtn").onclick = () => {
  state.theme = state.theme === "fan" ? "bian" : "fan";
  applyTheme();
  saveState();
};

document.getElementById("levelSelect").value = state.level;
document.getElementById("levelSelect").onchange = (e) => {
  state.level = e.target.value;
  state.dailyIds = [];
  saveState();
  renderAllWordViews();
  nextFlashcard();
  pickNextWord();
};

document.getElementById("flashcard").onclick = () => {
  fcFlipped = !fcFlipped;
  renderFlashcard();
};

document.getElementById("fcAudioBtn").onclick = () => {
  if (fcWord) speakGerman(formatFullWord(fcWord));
};
document.getElementById("fcNextBtn").onclick = nextFlashcard;
document.getElementById("fcKnowBtn").onclick = () => {
  if (fcWord) {
    markWordKnown(state.level, fcWord);
    nextFlashcard();
  }
};

document.querySelectorAll("#modePills .pill-tab").forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll("#modePills .pill-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentMode = tab.dataset.mode;
    pickNextWord();
  };
});

document.querySelectorAll(".choice-btn[data-art]").forEach(btn => {
  btn.onclick = () => {
    if (!currentWord) return;
    const picked = btn.dataset.art;
    const fb = document.getElementById("trainFeedback");
    const expected = currentWord.art || "plural";

    if (picked === expected) {
      const hits = recordWordHit(state.level, currentWord);
      document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
      fb.textContent = `✓ ${formatFullWord(currentWord)} (${hits}/5)`;
      flashCard(true);
      setTimeout(pickNextWord, 800);
    } else {
      const hits = recordWordMiss(state.level, currentWord);
      document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
      fb.textContent = `✕ Правильно: ${formatFullWord(currentWord)} (${hits}/5)`;
      flashCard(false);
    }
  };
});

document.getElementById("tileClearBtn").onclick = () => {
  pickedTiles = [];
  setupTilesMode();
};
document.getElementById("tileCheckBtn").onclick = checkTilesMode;
document.getElementById("pairsNewBtn").onclick = setupPairsMode;
document.getElementById("checkBtn").onclick = checkTextMode;
document.getElementById("speakTrainBtn").onclick = () => {
  if (currentWord) speakGerman(formatFullWord(currentWord));
};
document.getElementById("knowBtn").onclick = () => {
  if (currentWord) {
    markWordKnown(state.level, currentWord);
    pickNextWord();
  }
};
document.getElementById("nextTrainBtn").onclick = pickNextWord;

document.getElementById("dictSearch").oninput = renderDictionary;
document.getElementById("clearSearchBtn").onclick = () => {
  document.getElementById("dictSearch").value = "";
  renderDictionary();
};
document.querySelectorAll("#dictFilters .seg-item").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("#dictFilters .seg-item").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentDictFilter = btn.dataset.filter;
    renderDictionary();
  };
});

document.getElementById("pullGachaBtn").onclick = pullGacha;

applyTheme();
updateTopbar();
updateGachaButton();
renderAllWordViews();
nextFlashcard();
pickNextWord();
renderInventory();
 
