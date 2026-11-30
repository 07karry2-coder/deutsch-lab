const MENTOR_LINES = {
  ok: [
    { a: "Ф", name: "Фан Уцзю", text: "Точно, лучик. Ни единой ошибки." },
    { a: "Б", name: "Сё Биань", text: "Красиво! Так держать, Сей." },
    { a: "И", name: "Иллин", text: "Записал результат. Отличный темп." }
  ],
  err: [
    { a: "Ф", name: "Фан Уцзю", text: "Ничего страшного, лучик. Попробуем ещё раз." },
    { a: "Б", name: "Сё Биань", text: "Не беда, Сейко. В следующий раз попадёшь." }
  ],
  fresh: [
    { a: "Ф", name: "Фан Уцзю", text: "Новые пять слов готовы, лучик. Продолжаем." },
    { a: "Б", name: "Сё Биань", text: "Отлично закрыла прошлую пятёрку! Держи свежие слова, Сей." }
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

const STORAGE_KEY = "deutsch_lab_v9";
const todayKey = new Date().toISOString().slice(0, 10);

let state = loadState();
let trainScope = "daily";   // daily | level | review
let trainMode = "mix";      // mix | article | mc_ru | mc_de | input | plural | listen
let activeTestType = "article";
let currentDictFilter = "all";
let currentWord = null;
let lastWordKey = null;
let lastTestType = null;
let questionLocked = false;
let emptyBtnAction = "daily"; // new_daily | review | to_daily

function defaultState() {
  return {
    level: "A1",
    theme: "fan",
    known: [],
    wordHits: {},
    wordMisses: {},
    reviewCounts: {},
    correctSinceKey: 0,
    learnedSinceKey: 0,
    keys: 2,
    combo: 0,
    pity90: 0,
    pity10: 0,
    inventory: [],
    dailyDate: todayKey,
    dailyLevel: "A1",
    dailyIds: []
  };
}

function loadState() {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem("deutsch_lab_v8") ||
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

/* ЗВУК */
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playTone(freq, duration = 0.12, type = "sine") {
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.09, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {}
}

function sfxOk() {
  playTone(587, 0.1, "triangle");
  setTimeout(() => playTone(880, 0.14, "sine"), 65);
}

function sfxErr() {
  playTone(155, 0.18, "sawtooth");
}

function speakGerman(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "de-DE";
  utter.rate = 0.94;
  window.speechSynthesis.speak(utter);
}

/* БАЗА СЛОВ */
function getPool(lvl = state.level) {
  if (typeof WORDS !== "undefined" && Array.isArray(WORDS[lvl]) && WORDS[lvl].length > 0) {
    return WORDS[lvl];
  }
  return [
    { type: "noun", art: "der", word: "Tisch", plural: "Tische", ru: "стол" },
    { type: "noun", art: "die", word: "Lampe", plural: "Lampen", ru: "лампа" },
    { type: "noun", art: "das", word: "Buch", plural: "Bücher", ru: "книга" },
    { type: "noun", art: "der", word: "Stuhl", plural: "Stühle", ru: "стул" },
    { type: "noun", art: "die", word: "Tür", plural: "Türen", ru: "дверь" }
  ];
}

function wordId(lvl, w) {
  return `${lvl}:${w.word}`;
}

function formatFull(w) {
  return w.art ? `${w.art} ${w.word}` : w.word;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ШАПКА И МЕНТОР */
function setMentor(type) {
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
  document.getElementById("comboText").textContent = `${streak}/2`;
  const pct = Math.min(100, (state.combo % 6) * (100 / 6));
  document.getElementById("comboBar").style.width = `${pct}%`;
}

function switchTab(tabName) {
  document.querySelectorAll(".dock-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".panel").forEach(p => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
}

/* ПРОГРЕСС И КЛЮЧИ */
function rewardAnswerKey() {
  state.correctSinceKey = (state.correctSinceKey || 0) + 1;
  if (state.correctSinceKey >= 2) {
    state.keys += 1;
    state.correctSinceKey = 0;
  }
}

function rewardLearnedKey() {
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
    rewardLearnedKey();
    sfxOk();
    setMentor("ok");
    saveState();
    renderAllViews();
  }
}

function unmarkWordKnown(lvl, w) {
  const id = wordId(lvl, w);
  state.known = state.known.filter(x => x !== id);
  state.wordHits[id] = 0;
  state.wordMisses[id] = 0;
  saveState();
  renderAllViews();
}

function recordHit(lvl, w) {
  const id = wordId(lvl, w);
  state.combo += 1;
  rewardAnswerKey();
  sfxOk();
  setMentor("ok");

  if (trainScope === "review" && state.known.includes(id)) {
    state.reviewCounts[id] = (state.reviewCounts[id] || 0) + 1;
    state.wordMisses[id] = 0;
    saveState();
    return { hits: 5, justLearned: false, reviewCount: state.reviewCounts[id] };
  }

  let justLearned = false;
  if (!state.known.includes(id)) {
    const next = (state.wordHits[id] || 0) + 1;
    state.wordHits[id] = next;
    if (next >= 5) {
      state.known.push(id);
      state.wordMisses[id] = 0;
      rewardLearnedKey();
      justLearned = true;
      renderAllViews();
    }
  }
  saveState();
  return { hits: state.wordHits[id] || 0, justLearned, reviewCount: 0 };
}

function recordMiss(lvl, w) {
  const id = wordId(lvl, w);
  state.combo = 0;
  state.correctSinceKey = 0;
  sfxErr();
  setMentor("err");

  if (trainScope === "review" && state.known.includes(id)) {
    const misses = (state.wordMisses[id] || 0) + 1;
    if (misses >= 2) {
      state.known = state.known.filter(x => x !== id);
      state.wordHits[id] = 4;
      state.wordMisses[id] = 0;
      saveState();
      renderAllViews();
      return { hits: 4, demoted: true };
    }
    state.wordMisses[id] = misses;
    saveState();
    return { hits: 5, demoted: false };
  }

  if (!state.known.includes(id)) {
    const misses = (state.wordMisses[id] || 0) + 1;
    if (misses >= 2) {
      state.wordHits[id] = Math.max(0, (state.wordHits[id] || 0) - 1);
      state.wordMisses[id] = 0;
    } else {
      state.wordMisses[id] = misses;
    }
  }
  saveState();
  return { hits: state.wordHits[id] || 0, demoted: false };
}

/* 5 СЛОВ ДНЯ */
function ensureDailyWords(forceNew = false) {
  const pool = getPool();
  const needRefresh =
    forceNew ||
    state.dailyDate !== todayKey ||
    state.dailyLevel !== state.level ||
    !Array.isArray(state.dailyIds) ||
    state.dailyIds.length === 0;

  if (!needRefresh) return true;

  const unlearned = pool.filter(w => !state.known.includes(wordId(state.level, w)));
  if (unlearned.length === 0) {
    state.dailyIds = shuffle(pool).slice(0, 5).map(w => wordId(state.level, w));
    state.dailyDate = todayKey;
    state.dailyLevel = state.level;
    saveState();
    return false;
  }

  const prevIds = Array.isArray(state.dailyIds) ? state.dailyIds : [];
  const fresh = forceNew
    ? unlearned.filter(w => !prevIds.includes(wordId(state.level, w)))
    : unlearned;
  const base = fresh.length > 0 ? fresh : unlearned;

  const nouns = shuffle(base.filter(w => w.art));
  const others = shuffle(base.filter(w => !w.art));

  const picked = [];
  while (picked.length < 4 && nouns.length > 0) picked.push(nouns.shift());
  const rest = shuffle([...nouns, ...others]);
  while (picked.length < 5 && rest.length > 0) picked.push(rest.shift());

  state.dailyIds = picked.map(w => wordId(state.level, w));
  state.dailyDate = todayKey;
  state.dailyLevel = state.level;
  saveState();
  return true;
}

function getDailyWords() {
  ensureDailyWords(false);
  const pool = getPool();
  return pool.filter(w => state.dailyIds.includes(wordId(state.level, w)));
}

/* РЕНДЕР КАРТОЧЕК СЛОВ */
function buildWordRow(w, isKnown, allowRemove) {
  const id = wordId(state.level, w);
  const hits = isKnown ? 5 : (state.wordHits[id] || 0);
  const artHtml = w.art ? `<span class="art-${w.art}">${w.art}</span> ` : "";
  const extra = w.plural ? ` · ${w.plural}` : "";
  const dots = Array.from({ length: 5 }, (_, i) =>
    `<span class="mini-dot${i < hits ? " on" : ""}"></span>`
  ).join("");

  const row = document.createElement("div");
  row.className = "word-item" + (isKnown ? " known" : "");
  row.innerHTML = `
    <div>
      <div class="word-main">${artHtml}${w.word}</div>
      <div class="word-sub">${w.ru}${extra}</div>
      <div class="mini-dots">${dots}</div>
    </div>
    <button class="row-btn" type="button">${isKnown ? (allowRemove ? "Убрать" : "Выучено") : "Знаю"}</button>
  `;

  row.onclick = () => speakGerman(formatFull(w));
  row.querySelector(".row-btn").onclick = (e) => {
    e.stopPropagation();
    if (isKnown && allowRemove) {
      unmarkWordKnown(state.level, w);
    } else if (!isKnown) {
      markWordKnown(state.level, w);
    }
  };
  return row;
}

function renderDaily() {
  const items = getDailyWords();
  const list = document.getElementById("dailyList");
  list.innerHTML = "";
  let knownCount = 0;

  items.forEach(w => {
    const isKnown = state.known.includes(wordId(state.level, w));
    if (isKnown) knownCount += 1;
    list.appendChild(buildWordRow(w, isKnown, false));
  });

  document.getElementById("dailyCounter").textContent = `${knownCount}/${items.length}`;

  const pool = getPool();
  const totalKnown = pool.filter(w => state.known.includes(wordId(state.level, w))).length;
  const hasMoreUnlearned = pool.some(w => !state.known.includes(wordId(state.level, w)));

  const drillBtn = document.getElementById("startDailyDrillBtn");
  const allDailyDone = items.length > 0 && knownCount === items.length;
  if (allDailyDone && hasMoreUnlearned) {
    drillBtn.textContent = "Получить новые 5 слов ✦";
    drillBtn.dataset.action = "new_daily";
  } else if (allDailyDone && !hasMoreUnlearned) {
    drillBtn.textContent = "Весь уровень выучен · Повторить ✦";
    drillBtn.dataset.action = "review";
  } else {
    drillBtn.textContent = "Учить эти 5 слов ✦";
    drillBtn.dataset.action = "drill";
  }

  const revBtn = document.getElementById("startReviewFromHomeBtn");
  revBtn.textContent = totalKnown > 0 ? `Повторить (${totalKnown})` : "Повторение";
}

function renderDictionary() {
  const pool = getPool();
  const targets = typeof LEVEL_TARGETS !== "undefined" ? LEVEL_TARGETS : {};
  const targetCount = targets[state.level] || pool.length;
  const knownItems = pool.filter(w => state.known.includes(wordId(state.level, w)));

  document.getElementById("dictHeader").textContent =
    `${state.level}: изучено ${knownItems.length}/${targetCount}`;
  document.getElementById("dictLoadedBadge").textContent =
    `В базе: ${pool.length} слов`;

  const banner = document.getElementById("dictReviewBanner");
  if (knownItems.length > 0) {
    banner.classList.remove("hidden");
    document.getElementById("rbSub").textContent = `Выучено слов на ${state.level}: ${knownItems.length}`;
  } else {
    banner.classList.add("hidden");
  }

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
    list.innerHTML = `<div class="hint">Ничего не найдено.</div>`;
    return;
  }

  filtered.forEach(w => {
    const isKnown = state.known.includes(wordId(state.level, w));
    list.appendChild(buildWordRow(w, isKnown, true));
  });
}

function renderAllViews() {
  renderDaily();
  renderDictionary();
}

/* ТРЕНИРОВКА (5 СЛОВ / УРОВЕНЬ / ПОВТОРЕНИЕ + МИКС ТЕСТОВ) */
function setScope(scope, preferredMode = null) {
  trainScope = scope;
  document.querySelectorAll("#scopePills .seg-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.scope === scope);
  });
  if (preferredMode) {
    trainMode = preferredMode;
    document.querySelectorAll("#modePills .mode-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.mode === preferredMode);
    });
  }
  lastWordKey = null;
  pickNextQuestion();
}

function getTrainingSource() {
  const fullPool = getPool();
  if (trainScope === "daily") {
    const daily = getDailyWords();
    return daily.filter(w => !state.known.includes(wordId(state.level, w)));
  }
  if (trainScope === "review") {
    return fullPool.filter(w => state.known.includes(wordId(state.level, w)));
  }
  return fullPool.filter(w => !state.known.includes(wordId(state.level, w)));
}

function renderDots(hits, isKnown) {
  const bar = document.getElementById("masteryDots");
  bar.innerHTML = Array.from({ length: 5 }, (_, i) => {
    const cls = isKnown ? "dot-seg done" : (i < hits ? "dot-seg on" : "dot-seg");
    return `<span class="${cls}"></span>`;
  }).join("");
}

function flashStage(ok) {
  const card = document.getElementById("trainCard");
  card.classList.remove("flash-ok", "flash-err");
  void card.offsetWidth;
  card.classList.add(ok ? "flash-ok" : "flash-err");
}

function setFeedback(text, kind = "") {
  const fb = document.getElementById("trainFeedback");
  fb.textContent = text;
  fb.className = "feedback" + (kind ? ` ${kind}` : "");
}

function chooseTestTypeForWord(w) {
  if (trainMode !== "mix") {
    if (trainMode === "article" && !w.art) return "mc_ru";
    if (trainMode === "plural" && (!w.art || !w.plural)) return "input";
    return trainMode;
  }

  const options = ["mc_ru", "mc_de", "input", "listen"];
  if (w.art) {
    options.push("article", "article");
    if (w.plural && w.plural !== w.word) options.push("plural");
  }

  const filtered = options.filter(t => t !== lastTestType);
  const src = filtered.length > 0 ? filtered : options;
  return src[Math.floor(Math.random() * src.length)];
}

function getDistractors(targetWord, count = 3) {
  const pool = getPool().filter(w => w.word !== targetWord.word && w.ru !== targetWord.ru);
  return shuffle(pool).slice(0, count);
}

function pickNextQuestion() {
  questionLocked = false;
  let source = getTrainingSource();

  if ((trainMode === "article" || trainMode === "plural") && source.some(w => w.art)) {
    source = source.filter(w => w.art);
  }

  const emptyBox = document.getElementById("trainEmptyState");
  const activeArea = document.getElementById("trainActiveArea");
  const bottomActions = document.getElementById("trainBottomActions");

  if (source.length === 0) {
    emptyBox.classList.remove("hidden");
    activeArea.classList.add("hidden");
    bottomActions.classList.add("hidden");

    const fullPool = getPool();
    const hasMoreUnlearned = fullPool.some(w => !state.known.includes(wordId(state.level, w)));
    const titleEl = document.getElementById("emptyTitle");
    const descEl = document.getElementById("emptyDesc");
    const btnEl = document.getElementById("emptyActionBtn");

    if (trainScope === "daily") {
      if (hasMoreUnlearned) {
        titleEl.textContent = "Все 5 слов дня выучены ✦";
        descEl.textContent = "Можно сразу получить новую пятёрку слов и продолжить тренировку.";
        btnEl.textContent = "Получить новые 5 слов ✦";
        emptyBtnAction = "new_daily";
      } else {
        titleEl.textContent = `Весь уровень ${state.level} выучен ✦`;
        descEl.textContent = "Все слова этого уровня уже в «Выученных». Перейди в повторение или выбери следующий уровень.";
        btnEl.textContent = "Перейти к повторению";
        emptyBtnAction = "review";
      }
    } else if (trainScope === "level") {
      titleEl.textContent = `Весь уровень ${state.level} выучен ✦`;
      descEl.textContent = "Отличный результат. Можно закрепить слова в повторении или переключить уровень.";
      btnEl.textContent = "Перейти к повторению";
      emptyBtnAction = "review";
    } else {
      titleEl.textContent = "Пока нет выученных слов";
      descEl.textContent = `Выучи слова на уровне ${state.level} (5/5 или «Знаю»), и они появятся в повторении.`;
      btnEl.textContent = "Перейти к 5 словам дня";
      emptyBtnAction = "to_daily";
    }
    return;
  }

  emptyBox.classList.add("hidden");
  activeArea.classList.remove("hidden");
  bottomActions.classList.remove("hidden");

  const candidates = source.length > 1
    ? source.filter(w => wordId(state.level, w) !== lastWordKey)
    : source;

  currentWord = candidates[Math.floor(Math.random() * candidates.length)];
  const id = wordId(state.level, currentWord);
  lastWordKey = id;

  activeTestType = chooseTestTypeForWord(currentWord);
  lastTestType = activeTestType;

  const isKnown = state.known.includes(id);
  const hits = isKnown ? 5 : (state.wordHits[id] || 0);
  renderDots(hits, isKnown);
  setFeedback("");
  document.getElementById("answerInput").value = "";

  const knowBtn = document.getElementById("knowBtn");
  knowBtn.textContent = trainScope === "review" ? "Дальше" : "Уже знаю";

  const boxArt = document.getElementById("boxArticle");
  const boxChoices = document.getElementById("boxChoices");
  const boxInput = document.getElementById("boxInput");
  [boxArt, boxChoices, boxInput].forEach(el => el.classList.add("hidden"));

  const labelEl = document.getElementById("trainModeLabel");
  const subEl = document.getElementById("trainSub");
  const promptEl = document.getElementById("trainPrompt");
  const scopeTag = trainScope === "daily" ? "5 слов дня · " : (trainScope === "review" ? "Повторение · " : "");

  if (activeTestType === "article") {
    labelEl.textContent = `${scopeTag}Артикль`;
    subEl.textContent = currentWord.ru;
    promptEl.textContent = `___ ${currentWord.word}`;
    boxArt.classList.remove("hidden");
  } else if (activeTestType === "mc_ru") {
    labelEl.textContent = `${scopeTag}Выбери перевод`;
    subEl.textContent = currentWord.plural ? `Форма: ${currentWord.plural}` : "Что означает это слово?";
    promptEl.textContent = formatFull(currentWord);
    renderChoices("ru");
    boxChoices.classList.remove("hidden");
  } else if (activeTestType === "mc_de") {
    labelEl.textContent = `${scopeTag}Выбери немецкое слово`;
    subEl.textContent = "Найди верный вариант с артиклем";
    promptEl.textContent = currentWord.ru;
    renderChoices("de");
    boxChoices.classList.remove("hidden");
  } else if (activeTestType === "listen") {
    labelEl.textContent = `${scopeTag}На слух`;
    subEl.textContent = "Прослушай и выбери перевод";
    promptEl.textContent = "🔊 Слушай слово";
    renderChoices("ru");
    boxChoices.classList.remove("hidden");
    setTimeout(() => speakGerman(formatFull(currentWord)), 180);
  } else if (activeTestType === "plural") {
    labelEl.textContent = `${scopeTag}Множественное число`;
    subEl.textContent = `${currentWord.ru} — введи форму мн. числа`;
    promptEl.textContent = formatFull(currentWord);
    document.getElementById("answerInput").placeholder = "Например: Tische";
    boxInput.classList.remove("hidden");
  } else {
    labelEl.textContent = `${scopeTag}Написание`;
    subEl.textContent = currentWord.art ? "Напиши артикль и слово" : "Напиши слово по-немецки";
    promptEl.textContent = currentWord.ru;
    document.getElementById("answerInput").placeholder = currentWord.art ? "Например: der Tisch" : "Введи слово";
    boxInput.classList.remove("hidden");
  }
}

function renderChoices(kind) {
  const box = document.getElementById("boxChoices");
  box.innerHTML = "";
  const distractors = getDistractors(currentWord, 3);
  const options = shuffle([currentWord, ...distractors]);

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-opt";
    btn.textContent = kind === "ru" ? opt.ru : formatFull(opt);
    btn.onclick = () => {
      if (questionLocked) return;
      const isRight = opt.word === currentWord.word;
      if (isRight) {
        btn.classList.add("ok");
        handleSuccess(`${formatFull(currentWord)} — ${currentWord.ru}`);
      } else {
        btn.classList.add("err");
        handleFailure(kind === "ru" ? currentWord.ru : formatFull(currentWord));
      }
    };
    box.appendChild(btn);
  });
}

function handleSuccess(detail) {
  questionLocked = true;
  const res = recordHit(state.level, currentWord);
  const isKnown = state.known.includes(wordId(state.level, currentWord));
  renderDots(res.hits, isKnown);
  flashStage(true);

  if (trainScope === "review") {
    setFeedback(`✓ Верно (повторено: ${res.reviewCount}) · ${detail}`, "ok");
  } else if (res.justLearned) {
    setFeedback(`✦ Выучено 5/5! ${detail}`, "ok");
  } else {
    setFeedback(`✓ Верно (${res.hits}/5) · ${detail}`, "ok");
  }

  setTimeout(pickNextQuestion, 850);
}

function handleFailure(correctText) {
  const res = recordMiss(state.level, currentWord);
  const isKnown = state.known.includes(wordId(state.level, currentWord));
  renderDots(res.hits, isKnown);
  flashStage(false);

  if (res.demoted) {
    setFeedback(`✕ 2 ошибки — вернулось на доучивание (4/5): ${correctText}`, "err");
  } else {
    setFeedback(`✕ Правильно: ${correctText}`, "err");
  }
}

function checkTextAnswer() {
  if (questionLocked || !currentWord) return;
  const raw = document.getElementById("answerInput").value.trim().toLowerCase();
  if (!raw) return;

  let ok = false;
  let right = "";

  if (activeTestType === "plural") {
    right = `die ${currentWord.plural}`;
    ok = raw === currentWord.plural.toLowerCase() || raw === right.toLowerCase();
  } else {
    right = formatFull(currentWord);
    ok = raw === right.toLowerCase();
  }

  if (ok) {
    handleSuccess(right);
  } else {
    handleFailure(right);
  }
}

/* ГАЧА */
function updateGachaUI(updateStageHeader = false) {
  const btn = document.getElementById("pullGachaBtn");
  if (btn) btn.textContent = `Открыть за 1 ключ ✦ (гарант ${state.pity90}/90)`;
  document.getElementById("invCount").textContent = `${state.inventory.length}/${GACHA_POOL.length}`;
  if (updateStageHeader) {
    document.getElementById("gachaRarity").textContent =
      `ГАРАНТ ${state.pity90}/90 · ДО РЕДКОГО ${10 - state.pity10}`;
  }
}

function pullGacha() {
  const stage = document.getElementById("gachaStage");
  if (state.keys < 1) {
    stage.className = "gacha-stage";
    document.getElementById("gachaRarity").textContent =
      `ГАРАНТ ${state.pity90}/90 · ДО РЕДКОГО ${10 - state.pity10}`;
    document.getElementById("gachaIcon").textContent = "🔒";
    document.getElementById("gachaTitle").textContent = "Ключей пока нет";
    document.getElementById("gachaDesc").textContent =
      "Ответь правильно 2 раза подряд или выучи 2 слова, чтобы получить ключ.";
    sfxErr();
    return;
  }

  state.keys -= 1;
  state.pity90 += 1;
  state.pity10 += 1;

  const roll = Math.random();
  let rarity = "Обычное";

  // 0.8% шанс легендарки на любой крутке + гарант на 90-й
  // 12% шанс редкого на любой крутке + гарант каждые 10 круток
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

  stage.className = `gacha-stage ${chosen.cls}`;
  document.getElementById("gachaRarity").textContent =
    `${chosen.rarity.toUpperCase()} · ГАРАНТ ${state.pity90}/90`;
  document.getElementById("gachaIcon").textContent = chosen.icon;
  document.getElementById("gachaTitle").textContent = chosen.name;
  document.getElementById("gachaDesc").textContent = chosen.desc;

  sfxOk();
  saveState();
  updateGachaUI(false);
  renderInventory();
}

function renderInventory() {
  updateGachaUI(false);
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
document.querySelectorAll(".dock-btn").forEach(btn => {
  btn.onclick = () => switchTab(btn.dataset.tab);
});

document.getElementById("themeToggleBtn").onclick = () => {
  state.theme = state.theme === "fan" ? "bian" : "fan";
  applyTheme();
  saveState();
};

document.getElementById("levelSelect").value = state.level;
document.getElementById("levelSelect").onchange = (e) => {
  state.level = e.target.value;
  ensureDailyWords(true);
  saveState();
  renderAllViews();
  pickNextQuestion();
};

document.getElementById("startDailyDrillBtn").onclick = () => {
  const action = document.getElementById("startDailyDrillBtn").dataset.action;
  if (action === "new_daily") {
    ensureDailyWords(true);
    sfxOk();
    setMentor("fresh");
    renderAllViews();
    if (trainScope === "daily") pickNextQuestion();
  } else if (action === "review") {
    switchTab("train");
    setScope("review", "mix");
  } else {
    switchTab("train");
    setScope("daily", "mix");
  }
};

document.getElementById("startReviewFromHomeBtn").onclick = () => {
  switchTab("train");
  setScope("review", "mix");
};

document.getElementById("startReviewFromDictBtn").onclick = () => {
  switchTab("train");
  setScope("review", "mix");
};

document.getElementById("refreshDailyBtn").onclick = () => {
  ensureDailyWords(true);
  sfxOk();
  setMentor("fresh");
  renderAllViews();
  if (trainScope === "daily") pickNextQuestion();
};

document.getElementById("emptyActionBtn").onclick = () => {
  if (emptyBtnAction === "new_daily") {
    ensureDailyWords(true);
    sfxOk();
    setMentor("fresh");
    renderAllViews();
    lastWordKey = null;
    pickNextQuestion();
  } else if (emptyBtnAction === "review") {
    setScope("review", "mix");
  } else {
    setScope("daily", "mix");
  }
};

document.querySelectorAll("#scopePills .seg-btn").forEach(btn => {
  btn.onclick = () => setScope(btn.dataset.scope);
});

document.querySelectorAll("#modePills .mode-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("#modePills .mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    trainMode = btn.dataset.mode;
    pickNextQuestion();
  };
});

document.querySelectorAll(".art-btn").forEach(btn => {
  btn.onclick = () => {
    if (questionLocked || !currentWord) return;
    if (btn.dataset.art === currentWord.art) {
      handleSuccess(formatFull(currentWord));
    } else {
      handleFailure(formatFull(currentWord));
    }
  };
});

document.querySelectorAll(".umlaut-btn").forEach(btn => {
  btn.onclick = () => {
    const inp = document.getElementById("answerInput");
    inp.value += btn.dataset.char;
    inp.focus();
  };
});

document.getElementById("checkBtn").onclick = checkTextAnswer;
document.getElementById("answerInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkTextAnswer();
});

document.getElementById("speakTrainBtn").onclick = () => {
  if (currentWord) speakGerman(formatFull(currentWord));
};

document.getElementById("skipTrainBtn").onclick = () => {
  if (!currentWord) return;
  if (!questionLocked) {
    handleFailure(`${formatFull(currentWord)} — ${currentWord.ru}`);
    questionLocked = true;
    setTimeout(pickNextQuestion, 1000);
  }
};

document.getElementById("knowBtn").onclick = () => {
  if (!currentWord) return;
  if (trainScope !== "review") {
    markWordKnown(state.level, currentWord);
  }
  pickNextQuestion();
};

document.getElementById("dictSearch").oninput = renderDictionary;
document.getElementById("clearSearchBtn").onclick = () => {
  document.getElementById("dictSearch").value = "";
  renderDictionary();
};

document.querySelectorAll("#dictFilters .seg-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("#dictFilters .seg-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentDictFilter = btn.dataset.filter;
    renderDictionary();
  };
});

document.getElementById("pullGachaBtn").onclick = pullGacha;

applyTheme();
updateTopbar();
renderAllViews();
renderInventory();
updateGachaUI(true);
pickNextQuestion();
 
