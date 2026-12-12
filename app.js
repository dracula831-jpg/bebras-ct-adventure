// ==========================================================================
// Bebras 國際運算思維大冒險 - 應用程式主邏輯 (app.js)
// ==========================================================================
(function () {
  "use strict";

  const ALL_QUESTIONS = window.BEBRAS_QUESTIONS || [];
  const STORAGE_KEY = "bebras_ct_adventure_v1";

  const state = {
    year: "all",
    category: "all",
    starredOnly: false,
    xp: 0,
    starredIds: new Set(),
    currentMode: "lobby",

    // Quiz
    quizList: [],
    quizIndex: 0,
    quizScore: 0,
    quizCombo: 0,
    quizCorrectCount: 0,
    quizMissed: [],
    quizLocked: false,

    // Blank
    blankList: [],
    blankIndex: 0,
    blankScore: 0,
    blankStreak: 0,
    blankCorrectCount: 0,
    blankMissed: [],
    blankLocked: false,

    // Match
    matchSelected: null,
    matchMatchedPairs: 0,
    matchTotalPairs: 6,
    matchStartTime: 0,
    matchTimerId: null,

    // Study
    fcIndex: 0,
    fcFlipped: false
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        state.xp = Number(saved.xp) || 0;
        state.starredIds = new Set(saved.starredIds || []);
      }
    } catch (e) {
      console.warn("無法讀取本機進度", e);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          xp: state.xp,
          starredIds: Array.from(state.starredIds)
        })
      );
    } catch (e) {
      console.warn("無法儲存本機進度", e);
    }
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getActiveQuestions() {
    if (state.starredOnly) {
      const starred = ALL_QUESTIONS.filter((q) => state.starredIds.has(q.id));
      if (starred.length > 0) return starred;
    }
    return ALL_QUESTIONS.filter((q) => {
      const matchYear = state.year === "all" || q.year === state.year;
      const matchCat = state.category === "all" || q.category === state.category;
      return matchYear && matchCat;
    });
  }

  function updateStatsUI() {
    document.getElementById("total-xp").textContent = state.xp;
    document.getElementById("starred-count").textContent = state.starredIds.size;

    const level = Math.floor(state.xp / 150) + 1;
    const progressPct = ((state.xp % 150) / 150) * 100;
    const titles = [
      "邏輯見習海狸",
      "模式辨識偵探",
      "資料結構工程師",
      "演算法架構師",
      "運算思維大師",
      "圖靈獎榮譽海狸"
    ];
    const titleName = titles[Math.min(level - 1, titles.length - 1)];

    document.getElementById("player-title").textContent = `Lv.${level} ${titleName}`;
    document.getElementById("xp-bar").style.width = `${progressPct}%`;

    const starBtn = document.getElementById("btn-starred-mode");
    starBtn.classList.toggle("active", state.starredOnly);

    const activeList = getActiveQuestions();
    const scopeEl = document.getElementById("scope-summary");
    if (state.starredOnly) {
      scopeEl.textContent = `⭐ 錯題特訓清單 (共 ${activeList.length} 題)`;
    } else {
      const yText = state.year === "all" ? "全部年度" : `${state.year} 年`;
      const cText = state.category === "all" ? "全部核心概念" : state.category;
      scopeEl.textContent = `${yText} · ${cText} (共 ${activeList.length} 題)`;
    }
  }

  function addXP(amount) {
    state.xp += amount;
    saveProgress();
    updateStatsUI();
  }

  function toggleStar(qId) {
    if (state.starredIds.has(qId)) {
      state.starredIds.delete(qId);
    } else {
      state.starredIds.add(qId);
    }
    saveProgress();
    updateStatsUI();
  }

  function switchView(viewName) {
    if (state.matchTimerId) {
      clearInterval(state.matchTimerId);
      state.matchTimerId = null;
    }
    state.currentMode = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");
  }

  function populateFilters() {
    const yearSelect = document.getElementById("year-select");
    const catSelect = document.getElementById("category-select");

    const years = [...new Set(ALL_QUESTIONS.map((q) => q.year))].sort();
    yearSelect.innerHTML =
      `<option value="all">全部年度 (${years[0]}–${years[years.length - 1]})</option>` +
      years.map((y) => `<option value="${y}">${y} 年題庫</option>`).join("");

    const cats = [...new Set(ALL_QUESTIONS.map((q) => q.category))];
    catSelect.innerHTML =
      `<option value="all">全部資訊科學領域</option>` +
      cats.map((c) => `<option value="${c}">${c}</option>`).join("");

    yearSelect.onchange = () => {
      state.starredOnly = false;
      state.year = yearSelect.value;
      updateStatsUI();
      refreshCurrentMode();
    };

    catSelect.onchange = () => {
      state.starredOnly = false;
      state.category = catSelect.value;
      updateStatsUI();
      refreshCurrentMode();
    };
  }

  function refreshCurrentMode() {
    if (state.currentMode === "quiz") startQuiz();
    else if (state.currentMode === "blank") startBlank();
    else if (state.currentMode === "match") startMatch();
    else if (state.currentMode === "study") startStudy();
  }

  // ========================================================================
  // 模式一：情境解謎快問快答 (Quiz)
  // ========================================================================
  function startQuiz() {
    const pool = getActiveQuestions();
    if (pool.length === 0) {
      alert("目前篩選條件下沒有題目，請切換其他年度或領域！");
      return;
    }
    state.quizList = shuffle(pool);
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizCombo = 0;
    state.quizCorrectCount = 0;
    state.quizMissed = [];
    switchView("quiz");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const total = state.quizList.length;
    if (state.quizIndex >= total) {
      showResult("quiz", state.quizScore, Math.round((state.quizCorrectCount / total) * 100), state.quizMissed);
      return;
    }

    state.quizLocked = false;
    const current = state.quizList[state.quizIndex];

    document.getElementById("quiz-progress-text").textContent = `第 ${state.quizIndex + 1} / ${total} 題`;
    document.getElementById("quiz-progress-bar").style.width = `${(state.quizIndex / total) * 100}%`;
    document.getElementById("quiz-score").textContent = state.quizScore;

    const comboBadge = document.getElementById("quiz-combo-badge");
    if (state.quizCombo >= 2) {
      comboBadge.textContent = `🔥 ${state.quizCombo} Combo!`;
      comboBadge.classList.remove("hidden");
    } else {
      comboBadge.classList.add("hidden");
    }

    document.getElementById("quiz-year").textContent = `${current.year} 年`;
    document.getElementById("quiz-category").textContent = current.category;
    document.getElementById("quiz-level").textContent = current.level;
    document.getElementById("quiz-title").textContent = current.title;
    document.getElementById("quiz-story").textContent = current.story;

    const diagramEl = document.getElementById("quiz-diagram");
    if (current.diagram) {
      diagramEl.innerHTML = current.diagram;
      diagramEl.classList.remove("hidden");
    } else {
      diagramEl.innerHTML = "";
      diagramEl.classList.add("hidden");
    }

    document.getElementById("quiz-prompt").textContent = current.prompt;

    const starBtn = document.getElementById("quiz-star");
    const isStar = state.starredIds.has(current.id);
    starBtn.textContent = isStar ? "★" : "☆";
    starBtn.classList.toggle("starred", isStar);
    starBtn.onclick = () => {
      toggleStar(current.id);
      const nowStar = state.starredIds.has(current.id);
      starBtn.textContent = nowStar ? "★" : "☆";
      starBtn.classList.toggle("starred", nowStar);
    };

    const optionsEl = document.getElementById("quiz-options");
    const feedbackEl = document.getElementById("quiz-feedback");
    feedbackEl.className = "feedback-banner hidden";
    optionsEl.innerHTML = "";

    current.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = optText;
      btn.onclick = () => handleQuizAnswer(btn, idx, current);
      optionsEl.appendChild(btn);
    });
  }

  function handleQuizAnswer(btnEl, selectedIdx, currentQ) {
    if (state.quizLocked) return;
    state.quizLocked = true;

    const allBtns = document.querySelectorAll("#quiz-options .option-btn");
    allBtns.forEach((b, i) => {
      b.disabled = true;
      if (i === currentQ.answerIndex) b.classList.add("correct");
    });

    const feedbackEl = document.getElementById("quiz-feedback");
    const isCorrect = selectedIdx === currentQ.answerIndex;

    if (isCorrect) {
      state.quizCombo += 1;
      state.quizCorrectCount += 1;
      const gained = 15 + Math.min(state.quizCombo * 3, 15);
      state.quizScore += gained;
      addXP(gained);

      feedbackEl.className = "feedback-banner success";
      feedbackEl.innerHTML = `
        <div class="fb-header">
          <strong>🎉 推理正確！(+${gained} 積分)</strong>
          <button class="btn-primary btn-sm" id="btn-quiz-next">下一題 →</button>
        </div>
        <div class="fb-detail"><strong>📖 參考詳解：</strong>${currentQ.explanation}</div>
        <div class="fb-cs"><strong>💻 資訊科學上的意義：</strong>${currentQ.csMeaning}</div>
      `;
    } else {
      btnEl.classList.add("wrong");
      state.quizCombo = 0;
      if (!state.quizMissed.some((m) => m.id === currentQ.id)) {
        state.quizMissed.push(currentQ);
        state.starredIds.add(currentQ.id);
        saveProgress();
        updateStatsUI();
      }
      feedbackEl.className = "feedback-banner error";
      feedbackEl.innerHTML = `
        <div class="fb-header">
          <strong>❌ 答錯囉！正確選項是：${currentQ.options[currentQ.answerIndex]}</strong>
          <button class="btn-primary btn-sm" id="btn-quiz-next">下一題 →</button>
        </div>
        <div class="fb-detail"><strong>📖 參考詳解：</strong>${currentQ.explanation}</div>
        <div class="fb-cs"><strong>💻 資訊科學上的意義：</strong>${currentQ.csMeaning}</div>
      `;
    }

    document.getElementById("quiz-score").textContent = state.quizScore;
    document.getElementById("btn-quiz-next").onclick = () => {
      state.quizIndex += 1;
      renderQuizQuestion();
    };
  }

  // ========================================================================
  // 模式二：運算思維概念填空 (Blank)
  // ========================================================================
  function startBlank() {
    const pool = getActiveQuestions().filter((q) => q.blankKeyword && q.csMeaning.includes(q.blankKeyword));
    const finalPool = pool.length > 0 ? pool : ALL_QUESTIONS.filter((q) => q.blankKeyword && q.csMeaning.includes(q.blankKeyword));
    state.blankList = shuffle(finalPool);
    state.blankIndex = 0;
    state.blankScore = 0;
    state.blankStreak = 0;
    state.blankCorrectCount = 0;
    state.blankMissed = [];
    switchView("blank");
    renderBlankQuestion();
  }

  function renderBlankQuestion() {
    const total = state.blankList.length;
    if (state.blankIndex >= total) {
      showResult("blank", state.blankScore, Math.round((state.blankCorrectCount / total) * 100), state.blankMissed);
      return;
    }

    state.blankLocked = false;
    const current = state.blankList[state.blankIndex];

    document.getElementById("blank-progress-text").textContent = `第 ${state.blankIndex + 1} / ${total} 題`;
    document.getElementById("blank-streak-text").textContent = `連續答對：${state.blankStreak}`;
    document.getElementById("blank-progress-bar").style.width = `${(state.blankIndex / total) * 100}%`;
    document.getElementById("blank-score").textContent = state.blankScore;

    document.getElementById("blank-year").textContent = `${current.year} 年`;
    document.getElementById("blank-category").textContent = current.category;
    document.getElementById("blank-title").textContent = current.title;

    const starBtn = document.getElementById("blank-star");
    const isStar = state.starredIds.has(current.id);
    starBtn.textContent = isStar ? "★" : "☆";
    starBtn.classList.toggle("starred", isStar);
    starBtn.onclick = () => {
      toggleStar(current.id);
      const nowStar = state.starredIds.has(current.id);
      starBtn.textContent = nowStar ? "★" : "☆";
      starBtn.classList.toggle("starred", nowStar);
    };

    const escapedKw = current.blankKeyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const maskPattern = new RegExp(`${escapedKw}(?:\\s*[\\(（][^\\)）]*[\\)）])?`);
    const masked = current.csMeaning.replace(
      maskPattern,
      `<span class="blank-slot-highlight">（ ？？？ ）</span>`
    );
    document.getElementById("blank-sentence").innerHTML = masked;

    const allKeywords = [...new Set(ALL_QUESTIONS.map((q) => q.blankKeyword).filter((k) => k && k !== current.blankKeyword))];
    const options = shuffle([current.blankKeyword, ...shuffle(allKeywords).slice(0, 3)]);

    const optionsEl = document.getElementById("blank-options");
    const feedbackEl = document.getElementById("blank-feedback");
    feedbackEl.className = "feedback-banner hidden";
    optionsEl.innerHTML = "";

    options.forEach((optText) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = optText;
      btn.onclick = () => handleBlankAnswer(btn, optText, current);
      optionsEl.appendChild(btn);
    });
  }

  function handleBlankAnswer(btnEl, selectedText, currentQ) {
    if (state.blankLocked) return;
    state.blankLocked = true;

    document.querySelectorAll("#blank-options .option-btn").forEach((b) => {
      b.disabled = true;
      if (b.textContent === currentQ.blankKeyword) b.classList.add("correct");
    });

    const feedbackEl = document.getElementById("blank-feedback");
    if (selectedText === currentQ.blankKeyword) {
      state.blankStreak += 1;
      state.blankCorrectCount += 1;
      const gained = 20;
      state.blankScore += gained;
      addXP(gained);

      feedbackEl.className = "feedback-banner success";
      feedbackEl.innerHTML = `
        <div class="fb-header">
          <strong>✍️ 觀念精準！【${currentQ.blankKeyword}】(+${gained} 積分)</strong>
          <button class="btn-primary btn-sm" id="btn-blank-next">下一題 →</button>
        </div>
        <div class="fb-detail">關鍵字標籤：${currentQ.keywords.join(" 、 ")}</div>
      `;
    } else {
      btnEl.classList.add("wrong");
      state.blankStreak = 0;
      if (!state.blankMissed.some((m) => m.id === currentQ.id)) {
        state.blankMissed.push(currentQ);
        state.starredIds.add(currentQ.id);
        saveProgress();
        updateStatsUI();
      }
      feedbackEl.className = "feedback-banner error";
      feedbackEl.innerHTML = `
        <div class="fb-header">
          <strong>❌ 正確核心概念是：【${currentQ.blankKeyword}】</strong>
          <button class="btn-primary btn-sm" id="btn-blank-next">下一題 →</button>
        </div>
        <div class="fb-detail">${currentQ.csMeaning}</div>
      `;
    }

    document.getElementById("blank-score").textContent = state.blankScore;
    document.getElementById("btn-blank-next").onclick = () => {
      state.blankIndex += 1;
      renderBlankQuestion();
    };
  }

  // ========================================================================
  // 模式三：題目×資訊概念配對 (Match)
  // ========================================================================
  function startMatch() {
    let pool = shuffle(getActiveQuestions()).slice(0, 6);
    if (pool.length < 4) pool = shuffle(ALL_QUESTIONS).slice(0, 6);

    state.matchTotalPairs = pool.length;
    state.matchMatchedPairs = 0;
    state.matchSelected = null;
    switchView("match");

    document.getElementById("match-pairs-count").textContent = `0 / ${state.matchTotalPairs}`;
    state.matchStartTime = performance.now();
    state.matchTimerId = setInterval(() => {
      const elapsed = ((performance.now() - state.matchStartTime) / 1000).toFixed(1);
      document.getElementById("match-timer").textContent = elapsed;
    }, 100);

    const cards = [];
    pool.forEach((item) => {
      cards.push({
        uid: `${item.id}-t`,
        qObj: item,
        type: "task",
        html: `[${item.year}] ${item.title}`
      });
      cards.push({
        uid: `${item.id}-c`,
        qObj: item,
        type: "concept",
        html: `💡 ${item.blankKeyword}<br/><small>${item.keywords.slice(0, 2).join(" / ")}</small>`
      });
    });

    const boardEl = document.getElementById("match-board");
    boardEl.innerHTML = "";

    shuffle(cards).forEach((card) => {
      const el = document.createElement("div");
      el.className = `match-card type-${card.type}`;
      el.innerHTML = card.html;
      el.onclick = () => handleMatchCardClick(el, card);
      boardEl.appendChild(el);
    });
  }

  function handleMatchCardClick(el, card) {
    if (el.classList.contains("matched") || el.classList.contains("selected")) return;

    if (!state.matchSelected) {
      state.matchSelected = { el, card };
      el.classList.add("selected");
      return;
    }

    const first = state.matchSelected;
    state.matchSelected = null;

    if (first.card.qObj.id === card.qObj.id && first.card.type !== card.type) {
      first.el.classList.remove("selected");
      first.el.classList.add("matched");
      el.classList.add("matched");
      state.matchMatchedPairs += 1;
      document.getElementById("match-pairs-count").textContent = `${state.matchMatchedPairs} / ${state.matchTotalPairs}`;

      if (state.matchMatchedPairs === state.matchTotalPairs) {
        const finalSec = ((performance.now() - state.matchStartTime) / 1000).toFixed(1);
        clearInterval(state.matchTimerId);
        state.matchTimerId = null;
        const gained = Math.max(30, Math.round(120 - Number(finalSec) * 1.2));
        addXP(gained);
        setTimeout(() => {
          showResult("match", gained, `${finalSec} 秒通關`, []);
        }, 400);
      }
    } else {
      first.el.classList.remove("selected");
      first.el.classList.add("wrong-flash");
      el.classList.add("wrong-flash");
      setTimeout(() => {
        first.el.classList.remove("wrong-flash");
        el.classList.remove("wrong-flash");
      }, 420);
    }
  }

  // ========================================================================
  // 模式四：題庫百科＆3D知識卡 (Study)
  // ========================================================================
  function startStudy() {
    switchView("study");
    state.fcIndex = 0;
    state.fcFlipped = false;
    renderFlashcard();
    renderStudyTable("");
  }

  function renderFlashcard() {
    const list = getActiveQuestions();
    if (list.length === 0) return;
    if (state.fcIndex >= list.length) state.fcIndex = 0;
    if (state.fcIndex < 0) state.fcIndex = list.length - 1;

    const current = list[state.fcIndex];
    const cardEl = document.getElementById("flashcard");
    state.fcFlipped = false;
    cardEl.classList.remove("flipped");

    document.getElementById("fc-meta").textContent = `${current.year} 年 · ${current.category}`;
    document.getElementById("fc-title").textContent = current.title;
    const fcStoryEl = document.getElementById("fc-story");
    fcStoryEl.innerHTML = current.story + (current.diagram ? `<div style="margin-top:10px;">${current.diagram}</div>` : "");

    document.getElementById("fc-back-title").textContent = `${current.year} · ${current.title}`;
    document.getElementById("fc-ans").textContent = `正解：${current.options[current.answerIndex]}`;
    document.getElementById("fc-explain").textContent = current.explanation;
    document.getElementById("fc-cs").textContent = `💻 資訊科學原理：${current.csMeaning}`;
    document.getElementById("fc-keywords").innerHTML = current.keywords
      .map((kw) => `<span>#${kw}</span>`)
      .join("");
    document.getElementById("fc-counter").textContent = `${state.fcIndex + 1} / ${list.length}`;

    const starBtn = document.getElementById("fc-star");
    const isStar = state.starredIds.has(current.id);
    starBtn.textContent = isStar ? "★" : "☆";
    starBtn.classList.toggle("starred", isStar);

    starBtn.onclick = (e) => {
      e.stopPropagation();
      toggleStar(current.id);
      renderFlashcard();
      renderStudyTable(document.getElementById("study-search").value);
    };
  }

  function renderStudyTable(keyword) {
    const q = keyword.trim().toLowerCase();
    const list = q
      ? ALL_QUESTIONS.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.year.includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.story.toLowerCase().includes(q) ||
            item.csMeaning.toLowerCase().includes(q) ||
            item.keywords.some((kw) => kw.toLowerCase().includes(q))
        )
      : getActiveQuestions();

    const tbody = document.getElementById("study-table-body");
    tbody.innerHTML = list
      .map((item) => {
        const isStar = state.starredIds.has(item.id);
        return `
          <tr>
            <td>
              <button class="btn-star-toggle ${isStar ? "starred" : ""}" style="width:32px;height:32px;font-size:1rem;margin:0" data-star-id="${item.id}">
                ${isStar ? "★" : "☆"}
              </button>
            </td>
            <td class="table-year">${item.year}</td>
            <td class="table-title">${item.title}</td>
            <td>${item.category}</td>
            <td>
              <div>${item.story}</div>
              <div class="table-ans">✓ 正解：${item.options[item.answerIndex]}</div>
              <div class="table-cs">💻 ${item.csMeaning}</div>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("[data-star-id]").forEach((btn) => {
      btn.onclick = () => {
        toggleStar(btn.dataset.starId);
        renderStudyTable(keyword);
        renderFlashcard();
      };
    });
  }

  // ========================================================================
  // 結算畫面
  // ========================================================================
  function showResult(mode, score, metricText, missedList) {
    switchView("result");
    document.getElementById("res-score").textContent = `+${score}`;
    document.getElementById("res-accuracy").textContent =
      typeof metricText === "number" ? `${metricText}%` : metricText;
    document.getElementById("res-missed").textContent = `${missedList.length} 題`;

    const missedBox = document.getElementById("res-missed-box");
    const missedTags = document.getElementById("res-missed-tags");
    if (missedList.length > 0) {
      missedBox.classList.remove("hidden");
      missedTags.innerHTML = missedList.map((q) => `<span>[${q.year}] ${q.title}</span>`).join("");
    } else {
      missedBox.classList.add("hidden");
    }

    document.getElementById("btn-play-again").onclick = () => {
      if (mode === "quiz") startQuiz();
      else if (mode === "blank") startBlank();
      else if (mode === "match") startMatch();
    };
  }

  function bindEvents() {
    document.getElementById("btn-home").addEventListener("click", () => switchView("lobby"));
    document.querySelectorAll("[data-back]").forEach((btn) => {
      btn.addEventListener("click", () => switchView("lobby"));
    });

    document.getElementById("btn-starred-mode").addEventListener("click", () => {
      if (!state.starredOnly && state.starredIds.size === 0) {
        alert("目前還沒有收藏任何錯題喔！在測驗或知識卡中點擊右上角「☆」即可加入特訓清單。");
        return;
      }
      state.starredOnly = !state.starredOnly;
      updateStatsUI();
      refreshCurrentMode();
    });

    document.querySelectorAll(".mode-card").forEach((card) => {
      card.addEventListener("click", () => {
        const mode = card.dataset.mode;
        if (mode === "quiz") startQuiz();
        else if (mode === "blank") startBlank();
        else if (mode === "match") startMatch();
        else if (mode === "study") startStudy();
      });
    });

    document.getElementById("btn-match-restart").addEventListener("click", startMatch);

    document.querySelectorAll("[data-study-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("[data-study-tab]").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const targetPane = tab.dataset.studyTab;
        document.querySelectorAll(".study-pane").forEach((p) => p.classList.remove("active"));
        document.getElementById(`study-${targetPane}-pane`).classList.add("active");
      });
    });

    document.getElementById("flashcard").addEventListener("click", () => {
      state.fcFlipped = !state.fcFlipped;
      document.getElementById("flashcard").classList.toggle("flipped", state.fcFlipped);
    });

    document.getElementById("fc-prev").addEventListener("click", () => {
      state.fcIndex -= 1;
      renderFlashcard();
    });

    document.getElementById("fc-next").addEventListener("click", () => {
      state.fcIndex += 1;
      renderFlashcard();
    });

    document.getElementById("study-search").addEventListener("input", (e) => {
      renderStudyTable(e.target.value);
    });
  }

  loadProgress();
  populateFilters();
  bindEvents();
  updateStatsUI();
})();
