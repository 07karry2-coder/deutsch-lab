const LEVEL_TARGETS = {
  A1: 150,
  A2: 200,
  B1: 250,
  B2: 300,
  C1: 350
};

const WORDS = {
  A1: [
    { art: "der", word: "Tisch", plural: "Tische", ru: "стол" },
    { art: "die", word: "Lampe", plural: "Lampen", ru: "лампа" },
    { art: "das", word: "Buch", plural: "Bücher", ru: "книга" },
    { art: "der", word: "Stuhl", plural: "Stühle", ru: "стул" },
    { art: "die", word: "Tür", plural: "Türen", ru: "дверь" },
    { art: "das", word: "Fenster", plural: "Fenster", ru: "окно" },
    { art: "der", word: "Tee", plural: "Tees", ru: "чай" },
    { art: "die", word: "Stadt", plural: "Städte", ru: "город" },
    { art: "das", word: "Wasser", plural: "Wässer", ru: "вода" },
    { art: "die", word: "Nacht", plural: "Nächte", ru: "ночь" },
    { art: "der", word: "Tag", plural: "Tage", ru: "день" },
    { art: "die", word: "Zeit", plural: "Zeiten", ru: "время" },
    { art: "das", word: "Haus", plural: "Häuser", ru: "дом" },
    { art: "der", word: "Name", plural: "Namen", ru: "имя" },
    { art: "die", word: "Frau", plural: "Frauen", ru: "женщина" },
    { art: "der", word: "Mann", plural: "Männer", ru: "мужчина" },
    { art: "das", word: "Kind", plural: "Kinder", ru: "ребёнок" },
    { art: "die", word: "Hand", plural: "Hände", ru: "рука" },
    { art: "der", word: "Kaffee", plural: "Kaffees", ru: "кофе" },
    { art: "das", word: "Brot", plural: "Brote", ru: "хлеб" }
  ],
  A2: [
    { art: "der", word: "Schlüssel", plural: "Schlüssel", ru: "ключ" },
    { art: "die", word: "Antwort", plural: "Antworten", ru: "ответ" },
    { art: "das", word: "Geschenk", plural: "Geschenke", ru: "подарок" },
    { art: "der", word: "Mantel", plural: "Mäntel", ru: "пальто / плащ" },
    { art: "die", word: "Gefahr", plural: "Gefahren", ru: "опасность" },
    { art: "das", word: "Geheimnis", plural: "Geheimnisse", ru: "тайна" },
    { art: "der", word: "Wagen", plural: "Wagen", ru: "машина" },
    { art: "die", word: "Stimme", plural: "Stimmen", ru: "голос" },
    { art: "das", word: "Licht", plural: "Lichter", ru: "свет" },
    { art: "der", word: "Plan", plural: "Pläne", ru: "план" },
    { art: "die", word: "Reise", plural: "Reisen", ru: "поездка" },
    { art: "das", word: "Zimmer", plural: "Zimmer", ru: "комната" },
    { art: "der", word: "Blick", plural: "Blicke", ru: "взгляд" },
    { art: "die", word: "Frage", plural: "Fragen", ru: "вопрос" },
    { art: "das", word: "Ziel", plural: "Ziele", ru: "цель" },
    { art: "der", word: "Grund", plural: "Gründe", ru: "причина" }
  ],
  B1: [
    { art: "die", word: "Entscheidung", plural: "Entscheidungen", ru: "решение" },
    { art: "der", word: "Eindruck", plural: "Eindrücke", ru: "впечатление" },
    { art: "das", word: "Vertrauen", plural: "Vertrauen", ru: "доверие" },
    { art: "die", word: "Bedingung", plural: "Bedingungen", ru: "условие" },
    { art: "der", word: "Zufall", plural: "Zufälle", ru: "случайность" },
    { art: "das", word: "Verhalten", plural: "Verhalten", ru: "поведение" },
    { art: "die", word: "Spur", plural: "Spuren", ru: "след" },
    { art: "der", word: "Vorteil", plural: "Vorteile", ru: "преимущество" },
    { art: "die", word: "Absicht", plural: "Absichten", ru: "намерение" },
    { art: "das", word: "Ergebnis", plural: "Ergebnisse", ru: "результат" },
    { art: "der", word: "Einfluss", plural: "Einflüsse", ru: "влияние" },
    { art: "die", word: "Erfahrung", plural: "Erfahrungen", ru: "опыт" }
  ],
  B2: [
    { art: "die", word: "Wahrnehmung", plural: "Wahrnehmungen", ru: "восприятие" },
    { art: "der", word: "Zusammenhang", plural: "Zusammenhänge", ru: "взаимосвязь" },
    { art: "das", word: "Misstrauen", plural: "Misstrauen", ru: "недоверие" },
    { art: "die", word: "Folge", plural: "Folgen", ru: "последствие" },
    { art: "der", word: "Anspruch", plural: "Ansprüche", ru: "притязание / требование" },
    { art: "das", word: "Vorhaben", plural: "Vorhaben", ru: "замысел / план" },
    { art: "die", word: "Haltung", plural: "Haltungen", ru: "позиция / отношение" },
    { art: "der", word: "Verdacht", plural: "Verdachte", ru: "подозрение" }
  ],
  C1: [
    { art: "die", word: "Gelassenheit", plural: "Gelassenheiten", ru: "невозмутимость" },
    { art: "das", word: "Verhängnis", plural: "Verhängnisse", ru: "роковое обстоятельство" },
    { art: "der", word: "Abgrund", plural: "Abgründe", ru: "бездна" },
    { art: "die", word: "Ohnmacht", plural: "Ohnmachten", ru: "бессилие / обморок" },
    { art: "das", word: "Wagnis", plural: "Wagnisse", ru: "рискованное дело" },
    { art: "der", word: "Umgang", plural: "Umgänge", ru: "обращение / взаимодействие" }
  ]
};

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
  { icon: "🚗", name: "Машина Бианя", rarity: "Обычное", cls: "", desc: "Быстрый ход по ночным улицам и аккуратная езда рядом с Сейко." },
  { icon: "🧤", name: "Чёрные перчатки Фана", rarity: "Обычное", cls: "", desc: "Строгий элемент образа, холодная точность и порядок." },
  { icon: "📁", name: "Досье от Иллина", rarity: "Обычное", cls: "", desc: "Аккуратная записка от помощника с новыми деталями." },
  { icon: "👕", name: "Сё Биань в домашнем", rarity: "Редкое", cls: "r-rare", desc: "Футболка и шорты вместо парадного костюма — редкий спокойный момент." },
  { icon: "💚", name: "Зелёное исцеление", rarity: "Редкое", cls: "r-rare", desc: "Мягкий зелёный отблеск силы Бианя." },
  { icon: "🧪", name: "Фан в лаборатории", rarity: "Эпическое", cls: "r-epic", desc: "Реактивы, формулы и абсолютная концентрация химика и врача." },
  { icon: "🃏", name: "Сделка с Бианем", rarity: "Эпическое", cls: "r-epic", desc: "Особый трофей за упорную практику." },
  { icon: "🐱", name: "Фан с кошачьими ушками", rarity: "Легендарное", cls: "r-legendary", desc: "Абсолютный раритет! Самый редкий образ в твоей коллекции." }
];

const STORAGE_KEY = "deutsch_lab_v3";
const todayKey = new Date().toISOString().slice(0, 10);

let state = loadState();
let currentMode = "article";
let currentDictFilter = "all";
let currentWord = null;
let currentTextIdx = 0;

function defaultState() {
  return {
    level: "A2",
    theme: "fan",
    known: [],
    keys: 2,
    combo: 0,
    correctSinceKey: 0,
    inventory: [],
    dailyDate: todayKey,
    dailyIds: []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("deutsch_lab_v1");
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

function markWordKnown(lvl, w) {
  const id = wordId(lvl, w);
  if (!state.known.includes(id)) {
    state.known.push(id);
    state.keys += 1;
    sfxOk();
    setMentorMood("ok");
    saveState();
    renderAllWordViews();
  }
}

function renderAllWordViews() {
  renderDaily();
  renderDictionary();
}

function ensureDailyWords() {
  const pool = WORDS[state.level] || WORDS.A2;
  if (state.dailyDate !== todayKey || state.dailyIds.length === 0) {
    const candidates = pool.filter(w => !state.known.includes(wordId(state.level, w)));
    const source = candidates.length >= 5 ? candidates : pool;
    state.dailyIds = source.slice(0, 5).map(w => wordId(state.level, w));
    state.dailyDate = todayKey;
    saveState();
  }
}

function updateTopbar() {
  document.getElementById("keyCount").textContent = state.keys;
  document.getElementById("comboText").textContent = `x${1 + Math.floor(state.combo / 3)}`;
  const pct = Math.min(100, (state.combo % 6) * (100 / 6));
  document.getElementById("comboBar").style.width = `${pct}%`;
}

function rewardCorrect() {
  state.combo += 1;
  state.correctSinceKey += 1;
  if (state.correctSinceKey >= 2) {
    state.keys += 1;
    state.correctSinceKey = 0;
  }
  sfxOk();
  setMentorMood("ok");
  saveState();
}

function penalizeWrong() {
  state.combo = 0;
  sfxErr();
  setMentorMood("err");
  saveState();
}

function flashCard(ok) {
  const card = document.getElementById("trainCard");
  card.classList.remove("flash-ok", "flash-err");
  void card.offsetWidth;
  card.classList.add(ok ? "flash-ok" : "flash-err");
}

function renderDaily() {
  ensureDailyWords();
  const list = document.getElementById("dailyList");
  list.innerHTML = "";
  const pool = WORDS[state.level] || WORDS.A2;
  const items = pool.filter(w => state.dailyIds.includes(wordId(state.level, w)));
  let knownCount = 0;

  items.forEach(w => {
    const id = wordId(state.level, w);
    const isKnown = state.known.includes(id);
    if (isKnown) knownCount += 1;

    const row = document.createElement("div");
    row.className = "word-card" + (isKnown ? " known" : "");
    row.innerHTML = `
      <div>
        <div class="word-title"><span class="art-${w.art}-txt">${w.art}</span> ${w.word} <span class="muted">(${w.plural})</span></div>
        <div class="word-ru">${w.ru}</div>
      </div>
      <div class="card-btns">
        <button class="mini-btn" data-speak="${w.art} ${w.word}">🔊</button>
        <button class="mini-btn ok-btn" data-word="${w.word}">${isKnown ? "✓" : "Знаю"}</button>
      </div>
    `;
    list.appendChild(row);
  });

  document.getElementById("dailyCounter").textContent = `${knownCount}/${items.length}`;

  list.querySelectorAll("[data-speak]").forEach(btn => {
    btn.onclick = () => speakGerman(btn.dataset.speak);
  });

  list.querySelectorAll("[data-word]").forEach(btn => {
    btn.onclick = () => {
      const found = pool.find(item => item.word === btn.dataset.word);
      if (found) markWordKnown(state.level, found);
    };
  });
}

function renderDictionary() {
  const pool = WORDS[state.level] || WORDS.A2;
  const targetCount = LEVEL_TARGETS[state.level] || pool.length;
  const knownInLevel = pool.filter(w => state.known.includes(wordId(state.level, w))).length;

  document.getElementById("dictHeader").textContent =
    `${state.level}: изучено ${knownInLevel}/${targetCount}`;
  document.getElementById("dictLoadedBadge").textContent =
    `В базе сейчас: ${pool.length} слов`;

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
    const id = wordId(state.level, w);
    const isKnown = state.known.includes(id);

    const row = document.createElement("div");
    row.className = "word-card" + (isKnown ? " known" : "");
    row.innerHTML = `
      <div>
        <div class="word-title">
          <span class="art-${w.art}-txt">${w.art}</span> ${w.word}
          <span class="muted">· Pl.: ${w.plural}</span>
        </div>
        <div class="word-ru">${w.ru}</div>
      </div>
      <div class="card-btns">
        <button class="mini-btn" data-speak="${w.art} ${w.word}">🔊</button>
        <button class="mini-btn ok-btn" data-word="${w.word}">${isKnown ? "✓" : "Знаю"}</button>
      </div>
    `;
    list.appendChild(row);
  });

  list.querySelectorAll("[data-speak]").forEach(btn => {
    btn.onclick = () => speakGerman(btn.dataset.speak);
  });

  list.querySelectorAll("[data-word]").forEach(btn => {
    btn.onclick = () => {
      const found = pool.find(item => item.word === btn.dataset.word);
      if (found) markWordKnown(state.level, found);
    };
  });
}

function pickNextWord() {
  const pool = WORDS[state.level] || WORDS.A2;
  const unknown = pool.filter(w => !state.known.includes(wordId(state.level, w)));
  const src = unknown.length > 0 ? unknown : pool;
  currentWord = src[Math.floor(Math.random() * src.length)];

  document.getElementById("trainLevelBadge").textContent = state.level;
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
    document.getElementById("trainSub").textContent = "Введи артикль и слово (напр.: der Tisch)";
  } else if (currentMode === "translate") {
    artGrid.classList.add("hidden");
    inputBox.classList.remove("hidden");
    document.getElementById("trainPrompt").textContent = `${currentWord.art} ${currentWord.word}`;
    document.getElementById("trainSub").textContent = "Введи перевод на русском";
  } else if (currentMode === "plural") {
    artGrid.classList.add("hidden");
    inputBox.classList.remove("hidden");
    document.getElementById("trainPrompt").textContent = `${currentWord.art} ${currentWord.word}`;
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
    rightText = `${currentWord.art} ${currentWord.word}`;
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
    fb.textContent = `✓ Верно! (${rightText})`;
    flashCard(true);
    rewardCorrect();
    setTimeout(pickNextWord, 900);
  } else {
    fb.textContent = `✕ Правильно: ${rightText}`;
    flashCard(false);
    penalizeWrong();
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
      state.keys += 1;
      sfxOk();
      setMentorMood("ok");
      saveState();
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

function pullGacha() {
  const stage = document.getElementById("gachaStage");
  if (state.keys < 1) {
    stage.className = "gacha-hero";
    document.getElementById("gachaIcon").textContent = "🔒";
    document.getElementById("gachaRarity").textContent = "НУЖЕН КЛЮЧ";
    document.getElementById("gachaTitle").textContent = "Ключей пока нет";
    document.getElementById("gachaDesc").textContent = "Ответь правильно 2 раза или нажми «Знаю» на слове.";
    sfxErr();
    return;
  }

  state.keys -= 1;
  const roll = Math.random();
  let chosen;
  if (roll < 0.05) {
    chosen = GACHA_POOL.find(x => x.rarity === "Легендарное");
  } else if (roll < 0.22) {
    const epics = GACHA_POOL.filter(x => x.rarity === "Эпическое");
    chosen = epics[Math.floor(Math.random() * epics.length)];
  } else if (roll < 0.52) {
    const rares = GACHA_POOL.filter(x => x.rarity === "Редкое");
    chosen = rares[Math.floor(Math.random() * rares.length)];
  } else {
    const commons = GACHA_POOL.filter(x => x.rarity === "Обычное");
    chosen = commons[Math.floor(Math.random() * commons.length)];
  }

  const label = `${chosen.icon} ${chosen.name}`;
  if (!state.inventory.includes(label)) {
    state.inventory.push(label);
  }

  stage.className = `gacha-hero ${chosen.cls}`;
  document.getElementById("gachaIcon").textContent = chosen.icon;
  document.getElementById("gachaRarity").textContent = chosen.rarity.toUpperCase();
  document.getElementById("gachaTitle").textContent = chosen.name;
  document.getElementById("gachaDesc").textContent = chosen.desc;

  sfxOk();
  saveState();
  renderInventory();
}

function renderInventory() {
  document.getElementById("invCount").textContent = `${state.inventory.length} шт.`;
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
      fb.textContent = `✓ ${currentWord.art} ${currentWord.word} — ${currentWord.ru}`;
      flashCard(true);
      rewardCorrect();
      setTimeout(pickNextWord, 850);
    } else {
      fb.textContent = `✕ Правильно: ${currentWord.art} ${currentWord.word}`;
      flashCard(false);
      penalizeWrong();
    }
  };
});

document.getElementById("checkBtn").onclick = checkTextAnswer;
document.getElementById("speakTrainBtn").onclick = () => {
  if (currentWord) speakGerman(`${currentWord.art} ${currentWord.word}`);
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
renderAllWordViews();
pickNextWord();
renderText();
renderInventory();
