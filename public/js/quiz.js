/**
 * Moteur de QCM côté étudiant (simple, rapide, synchronisé vers le Worker Cloudflare + D1).
 */
(function () {
  const LETTERS = ["A", "B", "C", "D"];
  let session = null;
  let timerHandle = null;
  let selectedMixDomains = null;
  let selectedMixFormatId = "medium";

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function requireAuthenticatedStudent() {
    const cur = window.Store.getCurrentStudent();
    if (cur) return cur;

    const authBox = document.getElementById("student-auth-box");
    const loginUser = document.getElementById("login-username");
    const regUser = document.getElementById("reg-username");
    const loginForm = document.getElementById("student-login-form");
    if (authBox) {
      authBox.style.borderColor = "var(--ko)";
      setTimeout(() => {
        authBox.style.borderColor = "";
      }, 2000);
    }
    if (loginForm && !loginForm.classList.contains("hidden") && loginUser) {
      loginUser.focus();
    } else if (regUser) {
      regUser.focus();
    }
    if (window.StudentApp && window.StudentApp.showToast) {
      window.StudentApp.showToast("Connectez-vous ou inscrivez-vous en haut avant de commencer.");
    }
    return null;
  }

  function syncStudentBar() {
    const authBox = document.getElementById("student-auth-box");
    const sessionBar = document.getElementById("student-session-bar");
    const displayName = document.getElementById("student-display-name");
    const displayUser = document.getElementById("student-display-username");
    const exportBtn = document.getElementById("btn-export-student-copy");
    const statusNote = document.getElementById("student-progress-summary");

    const cur = window.Store.getCurrentStudent();
    if (authBox) authBox.classList.toggle("hidden", Boolean(cur));
    if (sessionBar) sessionBar.classList.toggle("hidden", !cur);

    if (cur) {
      if (displayName) displayName.textContent = cur.name || "";
      if (displayUser) displayUser.textContent = cur.username ? `(@${cur.username})` : "";
      const st = window.Store.computeStudentStats(cur);
      if (statusNote) {
        const scorePart = st.globalScorePct !== null ? ` • Score : ${st.globalScorePct} %` : "";
        statusNote.textContent = `Avancement : ${st.globalProgressPct} % (${st.globalAnswered}/${st.globalTotal})${scorePart}`;
      }
      if (exportBtn) exportBtn.disabled = st.globalAnswered === 0;
    } else {
      if (exportBtn) exportBtn.disabled = true;
    }
  }

  function showSubScreen(name) {
    ["student-home", "student-quiz", "student-results"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("hidden", id !== "student-" + name);
    });
  }

  function renderHome() {
    syncStudentBar();

    const cur = window.Store.getCurrentStudent();
    const stats = cur ? window.Store.computeStudentStats(cur) : null;
    const allQs = window.Store.getAllQuestions();

    const perDom = window.APP_CONFIG.examQuestionsPerDomain || 10;
    const examTotal = window.APP_CONFIG.domains.reduce((sum, d) => {
      const count = allQs.filter(q => q.domain === d.id).length;
      return sum + Math.min(perDom, count);
    }, 0);
    const examDesc = document.getElementById("exam-banner-desc");
    if (examDesc) {
      examDesc.textContent = `${examTotal} questions (${perDom} par domaine) • ${window.APP_CONFIG.examDurationMinutes} min • Correction complète en fin d'épreuve • Seuil ${window.APP_CONFIG.passThreshold} %`;
    }

    const tbody = document.getElementById("domains-tbody");
    if (tbody) {
      tbody.innerHTML = "";
      window.APP_CONFIG.domains.forEach(d => {
        const domQs = allQs.filter(q => q.domain === d.id);
        const domStat = stats ? stats.domainById[d.id] : null;
        const best = cur && cur.bestDomainScores ? cur.bestDomainScores[d.id] : undefined;

        const progText =
          domStat && domStat.answered > 0
            ? `${domStat.progressPct} % (${domStat.answered}/${domStat.total})`
            : "0 %";

        let scoreHtml = "-";
        if (best !== undefined) {
          const cls = best >= (window.APP_CONFIG.passThreshold || 85) ? "text-ok" : "";
          scoreHtml = `<span class="${cls}">${best} %</span>`;
        } else if (domStat && domStat.scorePct !== null) {
          scoreHtml = `${domStat.scorePct} %`;
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><div class="cell-main">Domaine ${d.num} - ${window.Store.escapeHtml(d.title)}</div></td>
          <td class="num">${domQs.length}</td>
          <td class="num">${d.duration} min</td>
          <td class="num">${progText}</td>
          <td class="num">${scoreHtml}</td>
          <td class="num">
            <button type="button" class="btn btn-primary btn-sm" ${domQs.length === 0 ? "disabled" : ""} data-start-domain="${d.id}">Commencer</button>
          </td>
        `;
        tbody.appendChild(tr);
      });

      tbody.querySelectorAll("[data-start-domain]").forEach(btn => {
        btn.addEventListener("click", () => startDomain(btn.dataset.startDomain));
      });
    }

    const wrongBtn = document.getElementById("btn-retry-wrong");
    if (wrongBtn) {
      const wrongIds = window.Store.getStudentWrongQuestionIds(cur);
      const existingWrong = wrongIds.filter(id => window.Store.getQuestionById(id));
      wrongBtn.textContent = `Réviser mes erreurs (${existingWrong.length})`;
      wrongBtn.disabled = existingWrong.length === 0;
    }

    renderMixBuilder(allQs);

    showSubScreen("home");
  }

  function ensureMixState() {
    if (!selectedMixDomains) {
      selectedMixDomains = new Set((window.APP_CONFIG.domains || []).map(d => d.id));
    }
    const formats = getCustomFormats();
    if (!formats.some(f => f.id === selectedMixFormatId) && formats.length > 0) {
      selectedMixFormatId = formats[0].id;
    }
  }

  function getCustomFormats() {
    if (Array.isArray(window.APP_CONFIG.customFormats) && window.APP_CONFIG.customFormats.length > 0) {
      return window.APP_CONFIG.customFormats;
    }
    return [
      { id: "fast", label: "Rapide", count: 15, durationMinutes: 15 },
      { id: "medium", label: "Moyen", count: 30, durationMinutes: 35 },
      { id: "long", label: "Long", count: 60, durationMinutes: 90 }
    ];
  }

  function renderMixBuilder(allQs) {
    ensureMixState();
    const domains = window.APP_CONFIG.domains || [];
    const formats = getCustomFormats();
    const listEl = document.getElementById("mix-domains-list");
    const formatsEl = document.getElementById("mix-formats-group");
    const toggleAllBtn = document.getElementById("btn-mix-toggle-all");
    const startBtn = document.getElementById("btn-start-custom-mix");
    const summaryEl = document.getElementById("mix-summary");

    if (!listEl || !formatsEl) return;

    listEl.innerHTML = "";
    domains.forEach(d => {
      const checked = selectedMixDomains.has(d.id);
      const label = document.createElement("label");
      label.className = "mix-domain-chip" + (checked ? " selected" : "");
      label.innerHTML = `
        <input type="checkbox" ${checked ? "checked" : ""} value="${d.id}">
        <span><strong>${window.Store.escapeHtml(d.shortLabel)}</strong> - ${window.Store.escapeHtml(d.title)}</span>
      `;
      label.querySelector("input").addEventListener("change", e => {
        if (e.target.checked) selectedMixDomains.add(d.id);
        else selectedMixDomains.delete(d.id);
        renderMixBuilder(window.Store.getAllQuestions());
      });
      listEl.appendChild(label);
    });

    formatsEl.innerHTML = "";
    formats.forEach(f => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mix-format-btn" + (f.id === selectedMixFormatId ? " active" : "");
      btn.innerHTML = `
        <span class="mix-format-label">${window.Store.escapeHtml(f.label)}</span>
        <span class="mix-format-meta">${f.count} Q • ${f.durationMinutes} min</span>
      `;
      btn.addEventListener("click", () => {
        selectedMixFormatId = f.id;
        renderMixBuilder(window.Store.getAllQuestions());
      });
      formatsEl.appendChild(btn);
    });

    const allSelected = domains.length > 0 && selectedMixDomains.size === domains.length;
    if (toggleAllBtn) {
      toggleAllBtn.textContent = allSelected ? "Tout désélectionner" : "Tout sélectionner";
    }

    const availablePool = allQs.filter(q => selectedMixDomains.has(q.domain));
    const activeFmt = formats.find(f => f.id === selectedMixFormatId) || formats[0];
    const effectiveCount = Math.min(activeFmt.count, availablePool.length);

    if (summaryEl) {
      if (selectedMixDomains.size === 0) {
        summaryEl.textContent = "Sélectionnez au moins un domaine pour lancer une série.";
      } else {
        const labels = domains.filter(d => selectedMixDomains.has(d.id)).map(d => d.shortLabel).join(", ");
        summaryEl.textContent = `${selectedMixDomains.size} domaine(s) (${labels}) • ${effectiveCount} questions tirées sur ${availablePool.length} disponibles.`;
      }
    }
    if (startBtn) {
      startBtn.disabled = effectiveCount === 0;
    }
  }

  function toggleAllMixDomains() {
    ensureMixState();
    const domains = window.APP_CONFIG.domains || [];
    if (selectedMixDomains.size === domains.length) {
      selectedMixDomains.clear();
    } else {
      domains.forEach(d => selectedMixDomains.add(d.id));
    }
    renderMixBuilder(window.Store.getAllQuestions());
  }

  function startCustomMix(overrideCfg) {
    const student = requireAuthenticatedStudent();
    if (!student) return;

    ensureMixState();
    const domains = window.APP_CONFIG.domains || [];
    const formats = getCustomFormats();
    const chosenDomainIds = overrideCfg
      ? overrideCfg.domainIds.slice()
      : domains.filter(d => selectedMixDomains.has(d.id)).map(d => d.id);

    if (chosenDomainIds.length === 0) {
      if (window.StudentApp && window.StudentApp.showToast) {
        window.StudentApp.showToast("Sélectionnez au moins un domaine à mixer.");
      }
      return;
    }

    const formatId = overrideCfg ? overrideCfg.formatId : selectedMixFormatId;
    const fmt = formats.find(f => f.id === formatId) || formats[0];
    const instant = overrideCfg
      ? overrideCfg.instantFeedback
      : Boolean(document.getElementById("opt-mix-instant").checked);

    // Tirage équilibré sur les domaines choisis, puis complétion aléatoire si besoin
    const buckets = {};
    let totalAvailable = 0;
    chosenDomainIds.forEach(dId => {
      buckets[dId] = shuffle(window.Store.getQuestionsByDomain(dId));
      totalAvailable += buckets[dId].length;
    });
    const targetCount = Math.min(fmt.count, totalAvailable);
    if (targetCount === 0) return;

    const picked = [];
    const baseQuota = Math.floor(targetCount / chosenDomainIds.length);
    let remainder = targetCount % chosenDomainIds.length;
    const shuffledDomains = shuffle(chosenDomainIds);

    shuffledDomains.forEach(dId => {
      const take = baseQuota + (remainder > 0 ? 1 : 0);
      if (remainder > 0) remainder--;
      picked.push(...buckets[dId].splice(0, take));
    });

    if (picked.length < targetCount) {
      let leftovers = [];
      chosenDomainIds.forEach(dId => {
        leftovers = leftovers.concat(buckets[dId]);
      });
      picked.push(...shuffle(leftovers).slice(0, targetCount - picked.length));
    }

    const shortList = chosenDomainIds.length === domains.length ? "Tous domaines" : chosenDomainIds.join("+");
    const durationMin =
      effectiveMinutes(fmt.durationMinutes, fmt.count, picked.length);

    launchSession({
      studentName: student.name,
      type: "custom",
      domainId: chosenDomainIds.length === domains.length ? "ALL" : chosenDomainIds.join(","),
      title: `Mix ${fmt.label} (${shortList} • ${picked.length} Q)`,
      questions: shuffle(picked),
      durationSec: durationMin * 60,
      instantFeedback: instant,
      customCfg: {
        domainIds: chosenDomainIds,
        formatId: fmt.id,
        instantFeedback: instant
      }
    });
  }

  function effectiveMinutes(baseMinutes, baseCount, actualCount) {
    if (!baseCount || actualCount >= baseCount) return baseMinutes;
    return Math.max(5, Math.round((baseMinutes * actualCount) / baseCount));
  }

  function hasActiveSession() {
    return Boolean(session && !session.finished);
  }

  function goHome(force) {
    if (!force && hasActiveSession()) {
      if (!confirm("Quitter le test en cours ? Les réponses non validées de cette session seront perdues.")) {
        return false;
      }
    }
    stopTimer();
    session = null;
    renderHome();
    return true;
  }

  function startDomain(domainId) {
    const student = requireAuthenticatedStudent();
    if (!student) return;

    const dom = window.APP_CONFIG.domains.find(d => d.id === domainId);
    const qs = shuffle(window.Store.getQuestionsByDomain(domainId));
    if (qs.length === 0) return;

    const instant = Boolean(document.getElementById("opt-instant").checked);

    launchSession({
      studentName: student.name,
      type: "domain",
      domainId,
      title: `Domaine ${dom.num} - ${dom.title}`,
      questions: qs,
      durationSec: (dom.duration || 30) * 60,
      instantFeedback: instant
    });
  }

  function startFullExam() {
    const student = requireAuthenticatedStudent();
    if (!student) return;

    const perDom = window.APP_CONFIG.examQuestionsPerDomain || 10;
    let pool = [];
    window.APP_CONFIG.domains.forEach(d => {
      const domQs = shuffle(window.Store.getQuestionsByDomain(d.id)).slice(0, perDom);
      pool = pool.concat(domQs);
    });
    if (pool.length === 0) return;

    launchSession({
      studentName: student.name,
      type: "exam",
      domainId: "ALL",
      title: `Examen blanc complet (${pool.length} questions)`,
      questions: shuffle(pool),
      durationSec: (window.APP_CONFIG.examDurationMinutes || 90) * 60,
      instantFeedback: false
    });
  }

  function startWrongPool() {
    const cur = requireAuthenticatedStudent();
    if (!cur) return;

    const wrongIds = new Set(window.Store.getStudentWrongQuestionIds(cur));
    const qs = shuffle(window.Store.getAllQuestions().filter(q => wrongIds.has(q.id)));
    if (qs.length === 0) return;

    launchSession({
      studentName: cur.name,
      type: "wrong",
      domainId: "WRONG",
      title: `Révision des erreurs (${qs.length} questions)`,
      questions: qs,
      durationSec: Math.max(10, qs.length) * 60,
      instantFeedback: true
    });
  }

  function restartSame() {
    if (!session) return goHome(true);
    if (session.type === "domain") startDomain(session.domainId);
    else if (session.type === "exam") startFullExam();
    else if (session.type === "custom") startCustomMix(session.customCfg);
    else startWrongPool();
  }

  function launchSession(cfg) {
    session = {
      ...cfg,
      index: 0,
      answers: new Array(cfg.questions.length).fill(null),
      checked: new Array(cfg.questions.length).fill(false),
      recordedLive: new Array(cfg.questions.length).fill(false),
      flagged: new Array(cfg.questions.length).fill(false),
      remainingSec: cfg.durationSec,
      startTime: Date.now(),
      finished: false
    };

    document.getElementById("quiz-title").textContent = session.title;
    document.getElementById("quiz-student-badge").textContent = session.studentName;

    startTimer();
    renderQuestion();
    showSubScreen("quiz");
  }

  function startTimer() {
    stopTimer();
    updateTimerUI();
    timerHandle = setInterval(() => {
      if (!session || session.finished) return;
      session.remainingSec--;
      updateTimerUI();
      if (session.remainingSec <= 0) {
        stopTimer();
        alert("Temps écoulé. Le test va maintenant être corrigé.");
        finishQuiz(true);
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function updateTimerUI() {
    if (!session) return;
    const sec = Math.max(0, session.remainingSec);
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    const el = document.getElementById("timer-display");
    if (!el) return;
    el.textContent = `${m}:${s}`;
    el.classList.toggle("low", sec <= 180);
  }

  function renderQuestion() {
    if (!session) return;
    const q = session.questions[session.index];
    const total = session.questions.length;
    const domObj = window.APP_CONFIG.domains.find(d => d.id === q.domain);

    document.getElementById("q-progress").textContent =
      `Question ${session.index + 1} sur ${total} • ${domObj ? "Domaine " + domObj.num : q.domain} - ${q.notion || ""}`;
    document.getElementById("question-text").textContent = q.q;

    const flagBtn = document.getElementById("btn-flag");
    flagBtn.textContent = session.flagged[session.index] ? "Marquée (retirer)" : "Marquer pour relecture";

    const grid = document.getElementById("q-grid");
    grid.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-num";
      btn.textContent = i + 1;
      if (i === session.index) btn.classList.add("active");
      if (session.flagged[i]) btn.classList.add("flagged");
      else if (session.checked[i]) {
        btn.classList.add(session.answers[i] === session.questions[i].answer ? "is-ok" : "is-ko");
      } else if (session.answers[i] !== null) {
        btn.classList.add("answered");
      }
      btn.addEventListener("click", () => {
        session.index = i;
        renderQuestion();
      });
      grid.appendChild(btn);
    }

    const choicesWrap = document.getElementById("choices-container");
    choicesWrap.innerHTML = "";
    const isChecked = session.checked[session.index];
    const userChoice = session.answers[session.index];

    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      if (userChoice === idx) btn.classList.add("selected");
      if (isChecked) {
        btn.disabled = true;
        if (idx === q.answer) btn.classList.add("correct");
        else if (idx === userChoice) btn.classList.add("wrong");
      }
      btn.innerHTML = `<span class="choice-key">${LETTERS[idx]}.</span><span>${window.Store.escapeHtml(opt)}</span>`;
      btn.addEventListener("click", () => {
        if (session.checked[session.index]) return;
        session.answers[session.index] = idx;
        renderQuestion();
      });
      choicesWrap.appendChild(btn);
    });

    const checkBtn = document.getElementById("btn-check");
    const instBox = document.getElementById("instant-box");

    if (session.instantFeedback && !isChecked) {
      checkBtn.classList.remove("hidden");
      checkBtn.disabled = userChoice === null;
    } else {
      checkBtn.classList.add("hidden");
    }

    if (session.instantFeedback && isChecked) {
      const ok = userChoice === q.answer;
      instBox.className = "explanation-box " + (ok ? "ok" : "ko");
      instBox.innerHTML = `<strong>${
        ok ? "Bonne réponse." : `Réponse incorrecte (bonne réponse : ${LETTERS[q.answer]}).`
      }</strong><br>${window.Store.escapeHtml(q.explanation)}`;
      instBox.classList.remove("hidden");
    } else {
      instBox.classList.add("hidden");
    }

    document.getElementById("btn-prev").disabled = session.index === 0;
    document.getElementById("btn-next").disabled = session.index === total - 1;
  }

  function selectChoice(idx) {
    if (!session || session.finished || session.checked[session.index]) return;
    if (idx >= session.questions[session.index].options.length) return;
    session.answers[session.index] = idx;
    renderQuestion();
  }

  function checkCurrent() {
    if (!session || session.answers[session.index] === null || session.checked[session.index]) return;
    session.checked[session.index] = true;
    session.recordedLive[session.index] = true;
    window.Store.recordSingleAnswer(
      session.studentName,
      session.questions[session.index],
      session.answers[session.index]
    );
    renderQuestion();
  }

  function toggleFlag() {
    if (!session) return;
    session.flagged[session.index] = !session.flagged[session.index];
    renderQuestion();
  }

  function moveQuestion(delta) {
    if (!session) return;
    const next = session.index + delta;
    if (next >= 0 && next < session.questions.length) {
      session.index = next;
      renderQuestion();
    }
  }

  async function finishQuiz(auto) {
    if (!session) return;
    const unanswered = session.answers.filter(a => a === null).length;
    if (!auto && unanswered > 0) {
      if (!confirm(`Il reste ${unanswered} question(s) sans réponse. Terminer et afficher la correction ?`)) {
        return;
      }
    }

    stopTimer();
    session.finished = true;

    const elapsedSec = Math.min(session.durationSec, Math.round((Date.now() - session.startTime) / 1000));
    const em = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
    const es = String(elapsedSec % 60).padStart(2, "0");

    let correctCount = 0;
    const domStats = {};
    window.APP_CONFIG.domains.forEach(d => {
      domStats[d.id] = { title: d.title, num: d.num, ok: 0, total: 0 };
    });

    session.questions.forEach((q, i) => {
      if (domStats[q.domain]) domStats[q.domain].total++;
      if (session.answers[i] === q.answer) {
        correctCount++;
        if (domStats[q.domain]) domStats[q.domain].ok++;
      }
    });

    const total = session.questions.length;
    const pct = Math.round((correctCount / total) * 100);
    const threshold = window.APP_CONFIG.passThreshold || 85;

    const synced = await window.Store.recordCompletedSession(session.studentName, {
      type: session.type,
      domainId: session.domainId,
      title: session.title,
      questions: session.questions,
      answers: session.answers,
      recordedLive: session.recordedLive,
      scorePct: pct,
      correctCount,
      total,
      elapsedSec
    });

    const syncNote = synced ? "Résultat enregistré en ligne." : "Résultat enregistré localement.";

    document.getElementById("res-title").textContent = `Résultat - ${session.title}`;
    document.getElementById("res-subtitle").textContent =
      pct >= threshold
        ? `${session.studentName} • Objectif atteint (seuil ${threshold} %). ${syncNote}`
        : `${session.studentName} • Score inférieur au seuil de ${threshold} %. ${syncNote}`;

    document.getElementById("res-pct").textContent = `${pct} %`;
    document.getElementById("res-raw").textContent = `${correctCount} / ${total}`;
    document.getElementById("res-time").textContent = `${em}:${es}`;

    const statusEl = document.getElementById("res-status");
    if (pct >= threshold) {
      statusEl.textContent = "Validé";
      statusEl.className = "kpi-value text-ok";
    } else {
      statusEl.textContent = "À revoir";
      statusEl.className = "kpi-value text-ko";
    }

    const activeDomains = window.APP_CONFIG.domains.filter(d => domStats[d.id].total > 0);
    const bdWrap = document.getElementById("res-breakdown-wrap");
    const bdBody = document.getElementById("res-breakdown-body");
    if (activeDomains.length > 1) {
      bdBody.innerHTML = activeDomains
        .map(d => {
          const st = domStats[d.id];
          const dpct = Math.round((st.ok / st.total) * 100);
          return `
            <tr>
              <td>Domaine ${st.num} - ${window.Store.escapeHtml(st.title)}</td>
              <td class="num">${st.ok} / ${st.total}</td>
              <td class="num ${dpct >= threshold ? "text-ok" : dpct < 70 ? "text-ko" : ""}">${dpct} %</td>
            </tr>
          `;
        })
        .join("");
      bdWrap.classList.remove("hidden");
    } else {
      bdWrap.classList.add("hidden");
    }

    const revList = document.getElementById("review-list");
    revList.innerHTML = "";
    session.questions.forEach((q, i) => {
      const userAns = session.answers[i];
      const isOk = userAns === q.answer;
      const domObj = window.APP_CONFIG.domains.find(d => d.id === q.domain);

      const optsHtml = q.options
        .map((optText, oIdx) => {
          let cls = "review-opt";
          let tag = "";
          if (oIdx === q.answer) {
            cls += " r-correct";
            tag = userAns === oIdx ? " (Votre réponse - Correct)" : " (Bonne réponse)";
          } else if (oIdx === userAns) {
            cls += " r-wrong";
            tag = " (Votre réponse)";
          }
          return `<div class="${cls}">${LETTERS[oIdx]}. ${window.Store.escapeHtml(optText)}${tag}</div>`;
        })
        .join("");

      const noAnsNote =
        userAns === null
          ? `<div class="muted" style="color: var(--warn); margin-bottom: 6px;">Aucune réponse sélectionnée.</div>`
          : "";

      const card = document.createElement("div");
      card.className = "review-item " + (isOk ? "rev-ok" : "rev-ko");
      card.dataset.correct = isOk ? "1" : "0";
      card.innerHTML = `
        <div class="review-header">
          <span>Question ${i + 1} • ${isOk ? "Correct" : "Incorrect"}</span>
          <span>Domaine ${domObj ? domObj.num : q.domain} • ${window.Store.escapeHtml(q.notion || "")}</span>
        </div>
        <div class="review-q">${window.Store.escapeHtml(q.q)}</div>
        ${noAnsNote}
        ${optsHtml}
        <div class="review-exp"><strong>Explication :</strong> ${window.Store.escapeHtml(q.explanation)}</div>
      `;
      revList.appendChild(card);
    });

    filterReview("all");
    showSubScreen("results");
  }

  function filterReview(mode) {
    document.querySelectorAll("#review-list .review-item").forEach(el => {
      if (mode === "all") el.classList.remove("hidden");
      else el.classList.toggle("hidden", el.dataset.correct === "1");
    });
    const btnAll = document.getElementById("btn-rev-all");
    const btnWrong = document.getElementById("btn-rev-wrong");
    if (btnAll && btnWrong) {
      btnAll.className = "btn btn-sm " + (mode === "all" ? "btn-primary" : "btn-secondary");
      btnWrong.className = "btn btn-sm " + (mode === "wrong" ? "btn-primary" : "btn-secondary");
    }
  }

  function exportCurrentStudentCopy() {
    const cur = window.Store.getCurrentStudent();
    if (!cur) return;
    const json = window.Store.exportStudentJson(cur);
    const filename = `copie_${cur.id}_${new Date().toISOString().slice(0, 10)}.json`;
    window.Store.downloadTextFile(filename, json, "application/json;charset=utf-8");
    if (window.StudentApp && window.StudentApp.showToast) {
      window.StudentApp.showToast("Copie JSON enregistrée.");
    }
  }

  document.addEventListener("keydown", e => {
    if (!session || session.finished) return;
    const tag = ((document.activeElement && document.activeElement.tagName) || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (document.getElementById("student-quiz").classList.contains("hidden")) return;

    if (e.key === "1" || e.key.toLowerCase() === "a") selectChoice(0);
    else if (e.key === "2" || e.key.toLowerCase() === "b") selectChoice(1);
    else if (e.key === "3" || e.key.toLowerCase() === "c") selectChoice(2);
    else if (e.key === "4" || e.key.toLowerCase() === "d") selectChoice(3);
    else if (e.key === "ArrowLeft") moveQuestion(-1);
    else if (e.key === "ArrowRight") moveQuestion(1);
    else if (e.key === "Enter" && session.instantFeedback && !session.checked[session.index]) {
      if (session.answers[session.index] !== null) checkCurrent();
    }
  });

  window.QuizUI = {
    renderHome,
    hasActiveSession,
    goHome,
    startDomain,
    startFullExam,
    startCustomMix,
    toggleAllMixDomains,
    startWrongPool,
    restartSame,
    checkCurrent,
    toggleFlag,
    moveQuestion,
    finishQuiz,
    filterReview,
    exportCurrentStudentCopy
  };
})();
