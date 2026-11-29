const MENTOR_LINES = {
  ok: [
    { a: "Ф", name: "Фан Уцзю", text: "Точно, лучик. Ни единой ошибки." },
    { a: "Б", name: "Сё Биань", text: "Красиво! Так держать, Сей." },
    { a: "И", name: "Иллин", text: "Записал результат. Отличный темп." },
    { a: "Ф", name: "Фан Уцзю", text: "Спокойно и безошибочно, солнышко." }
  ],
  err: [
    { a: "Ф", name: "Фан Уцзю", text: "Ничего страшного, лучик. Попробуем ещё раз." },
    { a: "Б", name: "Сё Биань", text: "Не беда, Сейко. В следующий раз точно попадёшь." }
  ]
};

const TEXTS = [
  {
    title: "Фан и тишина",
    de: "Fan öffnet die Tür leise. Er trägt schwarze Handschuhe und trinkt einen warmen Tee.",
    ru: "Фан тихо открывает дверь. На нём чёрные перчатки, и он пьёт тёплый чай."
  },
  {
    title: "Биань в городе",
    de: "Xie Bian fährt schnell durch die Stadt, aber neben Seiko bleibt er ruhig und aufmerksam.",
    ru: "Сё Биань быстро едет по городу, но рядом с Сейко остаётся спокойным и внимательным."
  },
  {
    title: "Отчёт Иллина",
    de: "Illin bringt einen kurzen Bericht mit. Das Geheimnis bleibt sicher.",
    ru: "Иллин приносит короткий отчёт. Тайна остаётся в безопасности."
  }
];

const GACHA_POOL = [
  // ЛЕГЕНДАРНОЕ (6)
  { icon: "🐱", name: "Фан с кошачьими ушками", rarity: "Легендарное", cls: "r-legendary", desc: "Абсолютный раритет! Строгий взгляд, перчатки и ушки, которые позволено трогать только Сейко." },
  { icon: "👑", name: "Владыка ночи Вив'о", rarity: "Легендарное", cls: "r-legendary", desc: "Фан Уцзю в парадном тёмно-фиолетовом мундире с серебряным шитьём." },
  { icon: "🩸", name: "Алый обет Сё Бианя", rarity: "Легендарное", cls: "r-legendary", desc: "Сё Биань в свете ночных огней, когда маска беззаботности спадает." },
  { icon: "🌌", name: "Звёздный вальс на крыше", rarity: "Легендарное", cls: "r-legendary", desc: "Редчайшая сцена: Фан, Биань и Сейко над спящим городом в бархатной ночи." },
  { icon: "⚗️", name: "Эликсир бессмертной ночи", rarity: "Легендарное", cls: "r-legendary", desc: "Секретная формула, выведенная Фаном лично для защиты Сейко." },
  { icon: "🗝️", name: "Мастер-ключ от всех дверей Вив'о", rarity: "Легендарное", cls: "r-legendary", desc: "Символ полного доверия и власти внутри организации." },

  // РЕДКОЕ (16)
  { icon: "👕", name: "Сё Биань в домашнем", rarity: "Редкое", cls: "r-rare", desc: "Футболка и шорты вместо костюма — тихий вечер без дел." },
  { icon: "🧪", name: "Фан в лаборатории", rarity: "Редкое", cls: "r-rare", desc: "Стеклянные колбы, формулы и безупречная концентрация химика и врача." },
  { icon: "💚", name: "Зелёное исцеление", rarity: "Редкое", cls: "r-rare", desc: "Тёплое изумрудное свечение силы Сё Бианя, снимающее любую усталость." },
  { icon: "🃏", name: "Сделка с Бианем", rarity: "Редкое", cls: "r-rare", desc: "Закрытая договорённость за ночным столом при свете одной лампы." },
  { icon: "🧥", name: "Пальто Фана на плечах", rarity: "Редкое", cls: "r-rare", desc: "Тяжёлый чёрный плащ, накинутый на Сейко в холодный ветер." },
  { icon: "🗡️", name: "Скрытый клинок Иллина", rarity: "Редкое", cls: "r-rare", desc: "Безупречная страховка из тени, когда кажется, что рядом никого нет." },
  { icon: "🌙", name: "Поездка по ночному шоссе", rarity: "Редкое", cls: "r-rare", desc: "Чёрный седан Бианя на пустой трассе, тихая музыка и огни фонарей." },
  { icon: "🍵", name: "Чайная церемония в полночь", rarity: "Редкое", cls: "r-rare", desc: "Редкий сорт улуна, заваренный Фаном строго по секундам." },
  { icon: "🩺", name: "Личный осмотр доктора Фана", rarity: "Редкое", cls: "r-rare", desc: "Придирчивая проверка пульса и строгое «тебе нужно отдохнуть, лучик»." },
  { icon: "📜", name: "Засекреченный архив Вив'о", rarity: "Редкое", cls: "r-rare", desc: "Папка с грифом «Только для Сейко»." },
  { icon: "🕶️", name: "Ночной рейд с Бианем", rarity: "Редкое", cls: "r-rare", desc: "Тёмные очки, быстрый шаг и абсолютная уверенность в исходе." },
  { icon: "🕯️", name: "Кабинет при свечах", rarity: "Редкое", cls: "r-rare", desc: "Тихий вечер с книгами, формулами и шелестом страниц." },
  { icon: "♟️", name: "Партия в шахматы с Фаном", rarity: "Редкое", cls: "r-rare", desc: "Холодный расчёт против дерзких ходов без права на ничью." },
  { icon: "🔮", name: "Осколок тёмного космоса", rarity: "Редкое", cls: "r-rare", desc: "Фиолетовый кристалл, переливающийся в темноте комнаты." },
  { icon: "🎧", name: "Плейлист ночного города", rarity: "Редкое", cls: "r-rare", desc: "Треки, которые Сё Биань включает в машине на обратном пути." },
  { icon: "💌", name: "Письмо без подписи", rarity: "Редкое", cls: "r-rare", desc: "Короткая записка на плотной бумаге, оставленная на подушке." },

  // ОБЫЧНОЕ (33)
  { icon: "🚗", name: "Машина Бианя", rarity: "Обычное", cls: "", desc: "Быстрый ход по ночным улицам и аккуратная езда рядом с Сейко." },
  { icon: "🧤", name: "Чёрные перчатки Фана", rarity: "Обычное", cls: "", desc: "Строгий элемент образа, холодная точность и порядок." },
  { icon: "📁", name: "Досье от Иллина", rarity: "Обычное", cls: "", desc: "Аккуратная записка от помощника с новыми деталями." },
  { icon: "☕", name: "Кружка крепкого чая", rarity: "Обычное", cls: "", desc: "Горячий чай, который всегда оказывается под рукой вовремя." },
  { icon: "🔑", name: "Связка запасных ключей", rarity: "Обычное", cls: "", desc: "Тяжёлая металлическая связка от кабинетов и гаража." },
  { icon: "🖋️", name: "Перьевая ручка Фана", rarity: "Обычное", cls: "", desc: "Тяжёлая чёрная ручка с серебряным пером." },
  { icon: "📓", name: "Блокнот с формулами", rarity: "Обычное", cls: "", desc: "Записи аккуратным почерком на плотной бумаге." },
  { icon: "🕶️", name: "Солнцезащитные очки Бианя", rarity: "Обычное", cls: "", desc: "Стильный аксессуар, который он носит даже в пасмурный день." },
  { icon: "🧣", name: "Тёмно-фиолетовый шарф", rarity: "Обычное", cls: "", desc: "Мягкий кашемир для прохладных вечеров." },
  { icon: "🕯️", name: "Ароматическая свеча «Полночь»", rarity: "Обычное", cls: "", desc: "Запах сандала, ночного дождя и тишины." },
  { icon: "⌚", name: "Карманные часы с гравировкой", rarity: "Обычное", cls: "", desc: "Точный ход без единого сбоя." },
  { icon: "🧴", name: "Флакон с антисептиком", rarity: "Обычное", cls: "", desc: "Обязательный предмет в кармане доктора Фана." },
  { icon: "🩹", name: "Аккуратный пластырь", rarity: "Обычное", cls: "", desc: "На всякий случай, если Сейко снова куда-то залезет." },
  { icon: "🗺️", name: "Ночная карта города", rarity: "Обычное", cls: "", desc: "Схема переулков и коротких маршрутов." },
  { icon: "🎫", name: "Билет на ночной экспресс", rarity: "Обычное", cls: "", desc: "Место у окна в пустом вагоне." },
  { icon: "🔦", name: "Тактический фонарик", rarity: "Обычное", cls: "", desc: "Яркий холодный луч для тёмных коридоров." },
  { icon: "📱", name: "Зашифрованный пейджер", rarity: "Обычное", cls: "", desc: "Короткие сообщения только от своих." },
  { icon: "♟️", name: "Чёрный шахматный ферзь", rarity: "Обычное", cls: "", desc: "Тяжёлая фигура из обсидиана." },
  { icon: "🍵", name: "Пиала с жасминовым чаем", rarity: "Обычное", cls: "", desc: "Лёгкий цветочный аромат для спокойствия." },
  { icon: "🍬", name: "Мятная конфета от Бианя", rarity: "Обычное", cls: "", desc: "Сладкая мелочь, сунутая в ладонь между делом." },
  { icon: "📎", name: "Серебряная скрепка для бумаг", rarity: "Обычное", cls: "", desc: "Идеальный порядок в документах." },
  { icon: "🕯️", name: "Подсвечник из тёмного металла", rarity: "Обычное", cls: "", desc: "Строгий силуэт в полумраке комнаты." },
  { icon: "🪶", name: "Закладка с серебряным пером", rarity: "Обычное", cls: "", desc: "Чтобы не потерять нужную страницу." },
  { icon: "🎲", name: "Игральная кость на удачу", rarity: "Обычное", cls: "", desc: "Талисман Сё Бианя для рискованных ставок." },
  { icon: "🧤", name: "Запасная пара перчаток", rarity: "Обычное", cls: "", desc: "Идеально выглаженные и сложенные в ящике стола." },
  { icon: "📬", name: "Конверт с сургучной печатью", rarity: "Обычное", cls: "", desc: "Тёмно-фиолетовый оттиск без лишних слов." },
  { icon: "🧪", name: "Пустая стеклянная пробирка", rarity: "Обычное", cls: "", desc: "Чистое лабораторное стекло." },
  { icon: "🔑", name: "Брелок со звездой ✦", rarity: "Обычное", cls: "", desc: "Небольшой металлический талисман." },
  { icon: "🛋️", name: "Мягкий плед в гостиной", rarity: "Обычное", cls: "", desc: "Тёплый бархат цвета ночного неба." },
  { icon: "🌧️", name: "Зонт для дождливой ночи", rarity: "Обычное", cls: "", desc: "Большой чёрный купол над головой." },
  { icon: "📻", name: "Старый приёмник в кабинете", rarity: "Обычное", cls: "", desc: "Тихий джаз на ночной волне." },
  { icon: "🪙", name: "Редкая коллекционная монета", rarity: "Обычное", cls: "", desc: "Старинное серебро с тусклым блеском." },
  { icon: "📘", name: "Карманный разговорник", rarity: "Обычное", cls: "", desc: "Немецкие фразы на каждый день." }
];

const STORAGE_KEY = "deutsch_lab_v7";
const todayKey = new Date().toISOString().slice(0, 10);

let state = loadState();
let currentMode = "article";
let currentDictFilter = "all";
let currentWord = null;
let currentTextIdx = 0;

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
      localStorage.getItem("deutsch_lab_v6") ||
      localStorage.getItem("deutsch_lab_v5") ||
      localStorage.getItem("deutsch_lab_v4");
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

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playTone(freq, duration = 0.14, type = "sine") {
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {}
}

function sfxOk() {
  playTone(587.33, 0.11, "triangle");
  setTimeout(() => playTone(880, 0.16, "sine"), 70);
  if (navigator.vibrate) navigator.vibrate(25);
}

function sfxErr() {
  playTone(150, 0.22, "sawtooth");
  if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
}

function setMentorMood(type) {
  const pool = MENTOR_LINES[type];
  if (!pool) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  document.getElementById("mentorAvatar").textContent = pick.a;
  document.getElementById("mentorName").textContent = pick.name;
  document.getElementById("mentorQuote").textContent = pick.text;
}

function speakGerman(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "de-DE";
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function wordId(lvl, w) {
  return `${lvl}:${w.word}`;
}

function formatFullWord(w) {
  return w.art ? `${w.art} ${w.word}` : w.word;
}

function rewardCorrectAnswer() {
  state.correctSinceKey = (state.correctSinceKey || 0) + 1;
  if (state.correctSinceKey >= 2) {
    state.keys += 1;
    state.correctSinceKey = 0;
  }
}

function resetKeyStreak() {
  state.correctSinceKey = 0;
}

function grantLearnedProgress() {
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
    grantLearnedProgress();
    sfxOk();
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
  sfxOk();
  setMentorMood("ok");

  if (!state.known.includes(id)) {
    const nextHits = (state.wordHits[id] || 0) + 1;
    state.wordHits[id] = nextHits;
    if (nextHits >= 5) {
      state.known.push(id);
      state.wordMisses[id] = 0;
      grantLearnedProgress();
      renderAllWordViews();
    }
  }
  saveState();
  return state.wordHits[id] || 0;
}

function recordWordMiss(lvl, w) {
  const id = wordId(lvl, w);
  state.combo = 0;
  resetKeyStreak();
  sfxErr();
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

function renderAllWordViews() {
  renderDaily();
  renderDictionary();
}

function ensureDailyWords() {
  const pool = (typeof WORDS !== "undefined" && WORDS[state.level]) ? WORDS[state.level] : [];
  if (pool.length === 0) return;
  if (state.dailyDate !== todayKey || state.dailyIds.length === 0) {
    const candidates = pool.filter(w => !state.known.includes(wordId(state.level, w)));
    const source = candidates.length >= 5 ? candidates : pool;
    state.dailyIds = source.slice(0, 5).map(w => wordId(state.level, w));
    state.dailyDate = todayKey;
    saveState();
  }
}

function updateTopbar() {
  const streak = (state.correctSinceKey || 0) % 2;
  document.getElementById("keyCount").textContent = state.keys;
  document.getElementById("comboText").textContent =
    `x${1 + Math.floor(state.combo / 3)} · серия ${streak}/2`;
  const pct = Math.min(100, (state.combo % 6) * (100 / 6));
  document.getElementById("comboBar").style.width = `${pct}%`;
}

function flashCard(ok) {
  const card = document.getElementById("trainCard");
  card.classList.remove("flash-ok", "flash-err");
  void card.offsetWidth;
  card.classList.add(ok ? "flash-ok" : "flash-err");
}

function renderWordCard(w, isKnown, allowRemove = false) {
  const id = wordId(state.level, w);
  const hits = isKnown ? 5 : (state.wordHits[id] || 0);
  const artHtml = w.art ? `<span class="art-${w.art}-txt">${w.art}</span> ` : "";
  const extraHtml = w.plural ? `<span class="muted">· ${w.plural}</span>` : "";
  const actionBtn = isKnown
    ? (allowRemove
        ? `<button class="mini-btn" data-remove="${w.word}">✕ Убрать</button>`
        : `<button class="mini-btn ok-btn" disabled>✓ 5/5</button>`)
    : `<button class="mini-btn ok-btn" data-word="${w.word}">Знаю</button>`;

  const row = document.createElement("div");
  row.className = "word-card" + (isKnown ? " known" : "");
  row.innerHTML = `
    <div>
      <div class="word-title">${artHtml}${w.word} ${extraHtml}</div>
      <div class="word-ru">${w.ru} · <small>${hits}/5</small></div>
    </div>
    <div class="card-btns">
      <button class="mini-btn" data-speak="${formatFullWord(w)}">🔊</button>
      ${actionBtn}
    </div>
  `;
  return row;
}

function bindListEvents(container, pool) {
  container.querySelectorAll("[data-speak]").forEach(btn => {
    btn.onclick = () => speakGerman(btn.dataset.speak);
  });
  container.querySelectorAll("[data-word]").forEach(btn => {
    btn.onclick = () => {
      const found = pool.find(item => item.word === btn.dataset.word);
      if (found) markWordKnown(state.level, found);
    };
  });
  container.querySelectorAll("[data-remove]").forEach(btn => {
    btn.onclick = () => {
      const found = pool.find(item => item.word === btn.dataset.remove);
      if (found) unmarkWordKnown(state.level, found);
    };
  });
}

function renderDaily() {
  ensureDailyWords();
  const list = document.getElementById("dailyList");
  list.innerHTML = "";
  const pool = (typeof WORDS !== "undefined" && WORDS[state.level]) ? WORDS[state.level] : [];
  const items = pool.filter(w => state.dailyIds.includes(wordId(state.level, w)));
  let knownCount = 0;

  items.forEach(w => {
    const isKnown = state.known.includes(wordId(state.level, w));
    if (isKnown) knownCount += 1;
    list.appendChild(renderWordCard(w, isKnown, false));
  });

  document.getElementById("dailyCounter").textContent = `${knownCount}/${items.length}`;
  bindListEvents(list, pool);
}

function renderDictionary() {
  const pool = (typeof WORDS !== "undefined" && WORDS[state.level]) ? WORDS[state.level] : [];
  const targets = typeof LEVEL_TARGETS !== "undefined" ? LEVEL_TARGETS : {};
  const targetCount = targets[state.level] || pool.length;
  const knownInLevel = pool.filter(w => state.known.includes(wordId(state.level, w))).length;

  document.getElementById("dictHeader").textContent =
    `${state.level}: изучено ${knownInLevel}/${targetCount}`;
  document.getElementById("dictLoadedBadge").textContent =
    `Загружено: ${pool.length}/${targetCount} · до ключа за слова: ${2 - (state.learnedSinceKey || 0)}`;

  const query = document.getElementById("dictSearch").value.trim().toLowerCase();
  const filtered = pool.filter(w => {
    const isKnown = state.known.includes(wordId(state.level, w));
    if (currentDictFilter === "known" && !isKnown) return false;
    if (currentDictFilter === "unknown" && isKnown) return false;
    if (!query) return true;
    const hay = `${w.art} ${w.word} ${w.plural} ${w.ru}`.toLowerCase();
    return hay.includes(query);
  });

  const list = document.getElementById("dictList");
  list.innerHTML = "";

  if (filtered.length === 0) {
    list.innerHTML = `<div class="muted">Ничего не найдено по запросу.</div>`;
    return;
  }

  filtered.forEach(w => {
    const isKnown = state.known.includes(wordId(state.level, w));
    list.appendChild(renderWordCard(w, isKnown, true));
  });

  bindListEvents(list, pool);
}

function pickNextWord() {
  let pool = (typeof WORDS !== "undefined" && WORDS[state.level]) ? WORDS[state.level] : [];
  if (pool.length === 0) return;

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

  const artGrid = document.getElementById("articleChoices");
  const inputBox = document.getElementById("inputBox");

  if (currentMode === "article") {
    artGrid.classList.remove("hidden");
    inputBox.classList.add("hidden");
    document.getElementById("trainPrompt").textContent = `___ ${currentWord.word}`;
    document.getElementById("trainSub").textContent = currentWord.ru;
  } else if (currentMode === "full") {
    artGrid.classList.add("hidden");
    inputBox.classList.remove("hidden");
    document.getElementById("trainPrompt").textContent = currentWord.ru;
    document.getElementById("trainSub").textContent = currentWord.art
      ? "Введи артикль и слово (напр.: der Tisch)"
      : "Введи слово на немецком";
  } else if (currentMode === "translate") {
    artGrid.classList.add("hidden");
    inputBox.classList.remove("hidden");
    document.getElementById("trainPrompt").textContent = formatFullWord(currentWord);
    document.getElementById("trainSub").textContent = "Введи перевод на русском";
  } else if (currentMode === "plural") {
    artGrid.classList.add("hidden");
    inputBox.classList.remove("hidden");
    document.getElementById("trainPrompt").textContent = formatFullWord(currentWord);
    document.getElementById("trainSub").textContent = "Введи множественное число";
  }
}

function checkTextAnswer() {
  const raw = document.getElementById("answerInput").value.trim().toLowerCase();
  const fb = document.getElementById("trainFeedback");
  if (!raw || !currentWord) return;

  let ok = false;
  let rightText = "";

  if (currentMode === "full") {
    rightText = formatFullWord(currentWord);
    ok = raw === rightText.toLowerCase();
  } else if (currentMode === "translate") {
    rightText = currentWord.ru;
    const variants = currentWord.ru.toLowerCase().split("/").map(s => s.trim());
    ok = variants.includes(raw);
  } else if (currentMode === "plural") {
    rightText = `die ${currentWord.plural}`;
    ok = raw === currentWord.plural.toLowerCase() || raw === rightText.toLowerCase();
  }

  if (ok) {
    const hits = recordWordHit(state.level, currentWord);
    document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
    fb.textContent = hits >= 5
      ? `✦ Выучено (5/5)! (${rightText})`
      : `✓ Верно (${hits}/5)! (${rightText})`;
    flashCard(true);
    setTimeout(pickNextWord, 900);
  } else {
    const hits = recordWordMiss(state.level, currentWord);
    document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
    fb.textContent = `✕ Правильно: ${rightText} (прогресс: ${hits}/5, серия сброшена)`;
    flashCard(false);
  }
}

function renderText() {
  const t = TEXTS[currentTextIdx % TEXTS.length];
  document.getElementById("readTitle").textContent = t.title;
  document.getElementById("readText").innerHTML = t.de
    .split(/\s+/)
    .map(w => `<span class="word-tok">${w}</span>`)
    .join(" ");
  document.getElementById("readTranslation").textContent = t.ru;
  document.getElementById("spokenResult").textContent = "";
}

function startSpeechCheck() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const statusEl = document.getElementById("micStatus");
  const outEl = document.getElementById("spokenResult");

  if (!SR) {
    outEl.textContent = "Распознавание речи не поддерживается в этом браузере.";
    return;
  }

  const rec = new SR();
  rec.lang = "de-DE";
  rec.interimResults = false;
  statusEl.textContent = "Слушаю...";

  rec.onresult = (e) => {
    const heard = e.results[0][0].transcript.toLowerCase();
    const tokens = Array.from(document.querySelectorAll("#readText .word-tok"));
    let hit = 0;

    tokens.forEach(tok => {
      const clean = tok.textContent.replace(/[.,!?;:]/g, "").toLowerCase();
      tok.classList.remove("ok", "miss");
      if (heard.includes(clean)) {
        tok.classList.add("ok");
        hit += 1;
      } else {
        tok.classList.add("miss");
      }
    });

    outEl.textContent = `Распознано: ${hit}/${tokens.length} слов. Сказано: «${e.results[0][0].transcript}»`;
    statusEl.textContent = "Готово";
    if (hit > 0) {
      sfxOk();
      setMentorMood("ok");
    }
  };

  rec.onerror = () => {
    statusEl.textContent = "Ошибка микрофона";
    sfxErr();
  };

  rec.onend = () => {
    if (statusEl.textContent === "Слушаю...") statusEl.textContent = "Готово";
  };

  rec.start();
}

function updateGachaPityHint() {
  const btn = document.getElementById("pullGachaBtn");
  if (btn) {
    btn.textContent = `✦ Крутить за 1 ключ (гарант: ${state.pity90}/90)`;
  }
}

function pullGacha() {
  const stage = document.getElementById("gachaStage");
  if (state.keys < 1) {
    stage.className = "gacha-hero";
    document.getElementById("gachaIcon").textContent = "🔒";
    document.getElementById("gachaRarity").textContent = `ГАРАНТ: ${state.pity90}/90 · ДО РЕДКОГО: ${10 - state.pity10}`;
    document.getElementById("gachaTitle").textContent = "Ключей пока нет";
    document.getElementById("gachaDesc").textContent =
      `Ответь правильно 2 раза подряд или выучи слова, чтобы получить ключ.`;
    sfxErr();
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
  if (!state.inventory.includes(label)) {
    state.inventory.push(label);
  }

  stage.className = `gacha-hero ${chosen.cls}`;
  document.getElementById("gachaIcon").textContent = chosen.icon;
  document.getElementById("gachaRarity").textContent =
    `${chosen.rarity.toUpperCase()} · ГАРАНТ ${state.pity90}/90`;
  document.getElementById("gachaTitle").textContent = chosen.name;
  document.getElementById("gachaDesc").textContent = chosen.desc;

  sfxOk();
  saveState();
  updateGachaPityHint();
  renderInventory();
}

function renderInventory() {
  document.getElementById("invCount").textContent = `${state.inventory.length}/${GACHA_POOL.length}`;
  const box = document.getElementById("inventoryList");
  box.innerHTML = "";
  state.inventory.forEach(item => {
    const chip = document.createElement("div");
    chip.className = "inv-card";
    chip.textContent = item;
    box.appendChild(chip);
  });
}

document.querySelectorAll(".dock-btn").forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll(".dock-btn").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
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
  pickNextWord();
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

document.querySelectorAll("#modePills .mode-chip").forEach(pill => {
  pill.onclick = () => {
    document.querySelectorAll("#modePills .mode-chip").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    currentMode = pill.dataset.mode;
    pickNextWord();
  };
});

document.querySelectorAll(".art-key").forEach(btn => {
  btn.onclick = () => {
    if (!currentWord) return;
    const picked = btn.dataset.art;
    const fb = document.getElementById("trainFeedback");
    if (picked === currentWord.art) {
      const hits = recordWordHit(state.level, currentWord);
      document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
      fb.textContent = hits >= 5
        ? `✦ Выучено (5/5)! ${currentWord.art} ${currentWord.word}`
        : `✓ ${currentWord.art} ${currentWord.word} (${hits}/5)`;
      flashCard(true);
      setTimeout(pickNextWord, 850);
    } else {
      const hits = recordWordMiss(state.level, currentWord);
      document.getElementById("trainLevelBadge").textContent = `${state.level} · ${hits}/5`;
      fb.textContent = `✕ Правильно: ${currentWord.art} ${currentWord.word} (${hits}/5, серия сброшена)`;
      flashCard(false);
    }
  };
});

document.getElementById("checkBtn").onclick = checkTextAnswer;
document.getElementById("speakTrainBtn").onclick = () => {
  if (currentWord) speakGerman(formatFullWord(currentWord));
};
document.getElementById("speakStoryBtn").onclick = () => {
  const t = TEXTS[currentTextIdx % TEXTS.length];
  speakGerman(t.de);
};

document.getElementById("knowBtn").onclick = () => {
  if (!currentWord) return;
  markWordKnown(state.level, currentWord);
  pickNextWord();
};

document.getElementById("nextTrainBtn").onclick = pickNextWord;
document.getElementById("nextTextBtn").onclick = () => {
  currentTextIdx += 1;
  renderText();
};
document.getElementById("micBtn").onclick = startSpeechCheck;
document.getElementById("pullGachaBtn").onclick = pullGacha;

applyTheme();
updateTopbar();
updateGachaPityHint();
renderAllWordViews();
pickNextWord();
renderText();
renderInventory();
 
