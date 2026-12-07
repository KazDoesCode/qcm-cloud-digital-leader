/**
 * Gestion des données partagée (côté étudiant et côté Espace prof) :
 * - Charge les questions de base (public/data/questions/d1.js..d6.js) + surcharges D1
 * - Synchronise les réponses étudiantes avec le Worker Cloudflare (/api/student/*)
 * - Calcule les statistiques par domaine, les notions bloquantes et génère le CSV sécurisé
 */
(function () {
  const STORAGE_KEY = "gcp_cdl_student_v3";
  const isRemoteMode = window.location.protocol === "http:" || window.location.protocol === "https:";

  function defaultState() {
    return {
      currentStudentId: "",
      students: {},
      questionOverrides: {
        updated: {},
        added: [],
        deletedIds: []
      }
    };
  }

  let state = loadState();
  let serverOverridesLoaded = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...defaultState(),
          ...parsed,
          students: parsed.students || {},
          questionOverrides: {
            updated: (parsed.questionOverrides && parsed.questionOverrides.updated) || {},
            added: (parsed.questionOverrides && parsed.questionOverrides.added) || [],
            deletedIds: (parsed.questionOverrides && parsed.questionOverrides.deletedIds) || []
          }
        };
      }
    } catch {}
    return defaultState();
  }

  function persistLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function slugifyName(name) {
    return (
      String(name || "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 64) || "etudiant-local"
    );
  }

  /* ========================================================================
     Synchronisation serveur (Cloudflare Worker + D1)
     ======================================================================== */

  async function loadServerQuestionOverrides() {
    if (!isRemoteMode) return false;
    try {
      const res = await fetch("/api/questions/overrides", { cache: "no-store" });
      if (!res.ok) return false;
      const data = await res.json();
      state.questionOverrides = {
        updated: data.updated || {},
        added: data.added || [],
        deletedIds: data.deletedIds || []
      };
      serverOverridesLoaded = true;
      return true;
    } catch {
      return false;
    }
  }

  function hydrateFromServer(studentsMap, questionOverrides) {
    state.students = studentsMap || {};
    if (questionOverrides) {
      state.questionOverrides = {
        updated: questionOverrides.updated || {},
        added: questionOverrides.added || [],
        deletedIds: questionOverrides.deletedIds || []
      };
    }
  }

  async function authJsonFetch(url, options) {
    const res = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...((options && options.headers) || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || "Erreur serveur (" + res.status + ")");
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function setAuthenticatedStudent(student) {
    if (!student || !student.id) return null;
    state.students[student.id] = {
      id: student.id,
      username: student.username || null,
      firstName: student.firstName || null,
      lastName: student.lastName || null,
      name: student.name,
      isDemo: false,
      lastActivity: student.lastActivity || null,
      bestDomainScores: student.bestDomainScores || {},
      questionResults: student.questionResults || {},
      attempts: student.attempts || []
    };
    state.currentStudentId = student.id;
    persistLocal();
    return state.students[student.id];
  }

  async function checkStudentSession() {
    if (!isRemoteMode) return getCurrentStudent();
    try {
      const data = await authJsonFetch("/api/student/me", { method: "GET" });
      if (data && data.authenticated && data.student) {
        return setAuthenticatedStudent(data.student);
      }
    } catch (err) {
      if (err && err.status === 401) {
        state.currentStudentId = "";
        persistLocal();
      }
    }
    return null;
  }

  async function registerStudent(payload) {
    const data = await authJsonFetch("/api/student/register", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    return setAuthenticatedStudent(data.student);
  }

  async function loginStudent(payload) {
    const data = await authJsonFetch("/api/student/login", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    return setAuthenticatedStudent(data.student);
  }

  async function logoutStudent() {
    if (isRemoteMode) {
      try {
        await authJsonFetch("/api/student/logout", { method: "POST" });
      } catch {}
    }
    state.currentStudentId = "";
    persistLocal();
  }

  async function syncSingleAnswerToServer(question, userAnswer) {
    if (!isRemoteMode) return false;
    try {
      const res = await fetch("/api/student/answer", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: question.id,
          userAnswer,
          isCorrect: userAnswer === question.answer
        })
      });
      if (res.status === 401) {
        state.currentStudentId = "";
        persistLocal();
      }
      return res.ok;
    } catch {
      return false;
    }
  }

  async function syncSessionToServer(sessionPayload) {
    if (!isRemoteMode) return false;
    try {
      const items = sessionPayload.questions.map((q, i) => ({
        qId: q.id,
        userAnswer: sessionPayload.answers[i],
        isCorrect: sessionPayload.answers[i] === q.answer,
        alreadyRecordedLive: Boolean(sessionPayload.recordedLive && sessionPayload.recordedLive[i])
      }));
      const res = await fetch("/api/student/session", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: sessionPayload.type,
          domainId: sessionPayload.domainId,
          title: sessionPayload.title,
          scorePct: sessionPayload.scorePct,
          correctCount: sessionPayload.correctCount,
          elapsedSec: sessionPayload.elapsedSec,
          items
        })
      });
      if (res.status === 401) {
        state.currentStudentId = "";
        persistLocal();
      }
      return res.ok;
    } catch {
      return false;
    }
  }

  /* ========================================================================
     Banque de questions
     ======================================================================== */

  function getBaseQuestions() {
    const files = window.QUESTION_BANK_FILES || {};
    const list = [];
    (window.APP_CONFIG.domains || []).forEach(d => {
      const arr = files[d.id];
      if (Array.isArray(arr)) {
        arr.forEach(q => {
          list.push({
            id: Number(q.id),
            domain: q.domain || d.id,
            notion: q.notion || d.title,
            q: q.q,
            options: Array.isArray(q.options) ? q.options.slice() : [],
            answer: Number(q.answer),
            explanation: q.explanation || ""
          });
        });
      }
    });
    return list;
  }

  function getAllQuestions() {
    const deleted = new Set(state.questionOverrides.deletedIds || []);
    const updated = state.questionOverrides.updated || {};
    const base = getBaseQuestions()
      .filter(q => !deleted.has(q.id))
      .map(q => (updated[q.id] ? { ...updated[q.id] } : q));

    const added = (state.questionOverrides.added || [])
      .filter(q => !deleted.has(q.id))
      .map(q => (updated[q.id] ? { ...updated[q.id] } : { ...q }));

    return base.concat(added).sort((a, b) => a.id - b.id);
  }

  function getQuestionById(id) {
    const numId = Number(id);
    return getAllQuestions().find(q => q.id === numId) || null;
  }

  function getQuestionsByDomain(domainId) {
    return getAllQuestions().filter(q => q.domain === domainId);
  }

  function hasLocalQuestionEdits() {
    const o = state.questionOverrides;
    return (
      Object.keys(o.updated || {}).length > 0 ||
      (o.added || []).length > 0 ||
      (o.deletedIds || []).length > 0
    );
  }

  function buildDomainJsFileContent(domainId) {
    const dom = window.APP_CONFIG.domains.find(d => d.id === domainId);
    const title = dom ? `Domaine ${dom.num} - ${dom.title}` : domainId;
    const list = getQuestionsByDomain(domainId);
    return `/**
 * ${title}
 *
 * Pour ajouter ou modifier une question, éditez simplement un objet ci-dessous :
 * - id          : identifiant numérique unique
 * - domain      : "${domainId}"
 * - notion      : thème pédagogique (utilisé dans le suivi prof)
 * - q           : énoncé de la question
 * - options     : tableau de 4 propositions [A, B, C, D]
 * - answer      : index de la bonne réponse (0 = A, 1 = B, 2 = C, 3 = D)
 * - explanation : explication affichée lors de la correction
 */
window.QUESTION_BANK_FILES.${domainId} = ${JSON.stringify(list, null, 2)};
`;
  }

  /* ========================================================================
     Gestion des profils étudiants (cache local + sync Worker D1)
     ======================================================================== */

  function ensureStudent(nameInput) {
    const cleanName = String(nameInput || "").trim().replace(/\s+/g, " ");
    const id = slugifyName(cleanName);
    if (!state.students[id]) {
      state.students[id] = {
        id,
        name: cleanName,
        isDemo: false,
        lastActivity: null,
        bestDomainScores: {},
        questionResults: {},
        attempts: []
      };
    } else {
      state.students[id].name = cleanName;
      state.students[id].isDemo = false;
    }
    state.currentStudentId = id;
    persistLocal();
    return state.students[id];
  }

  function setCurrentStudentByName(name) {
    const trimmed = String(name || "").trim();
    if (!trimmed) {
      state.currentStudentId = "";
      persistLocal();
      return null;
    }
    return ensureStudent(trimmed);
  }

  function getCurrentStudent() {
    if (state.currentStudentId && state.students[state.currentStudentId]) {
      return state.students[state.currentStudentId];
    }
    return null;
  }

  function getStudentById(id) {
    return state.students[id] || null;
  }

  function getAllStudents() {
    return Object.values(state.students);
  }

  function getStudentWrongQuestionIds(student) {
    if (!student || !student.questionResults) return [];
    return Object.entries(student.questionResults)
      .filter(([, rec]) => !rec.isCorrect)
      .map(([qId]) => Number(qId));
  }

  function recordSingleAnswer(studentOrName, question, userAnswer) {
    const student = getCurrentStudent() || ensureStudent(studentOrName);
    const now = new Date().toISOString();
    const isCorrect = userAnswer === question.answer;
    const prev = student.questionResults[question.id] || { attempts: 0, wrongCount: 0 };

    student.questionResults[question.id] = {
      lastAnswer: userAnswer,
      isCorrect,
      attempts: prev.attempts + 1,
      wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
      lastAt: now
    };
    student.lastActivity = now;
    persistLocal();

    return syncSingleAnswerToServer(question, userAnswer);
  }

  function recordCompletedSession(studentOrName, sessionPayload) {
    const student = getCurrentStudent() || ensureStudent(studentOrName);
    const now = new Date().toISOString();

    sessionPayload.questions.forEach((q, i) => {
      const userAnswer = sessionPayload.answers[i];
      const isCorrect = userAnswer === q.answer;
      if (!sessionPayload.recordedLive || !sessionPayload.recordedLive[i]) {
        const prev = student.questionResults[q.id] || { attempts: 0, wrongCount: 0 };
        student.questionResults[q.id] = {
          lastAnswer: userAnswer,
          isCorrect,
          attempts: prev.attempts + 1,
          wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
          lastAt: now
        };
      }
    });

    if (sessionPayload.type === "domain" && sessionPayload.domainId) {
      const prevBest = student.bestDomainScores[sessionPayload.domainId] || 0;
      if (sessionPayload.scorePct > prevBest) {
        student.bestDomainScores[sessionPayload.domainId] = sessionPayload.scorePct;
      }
    }

    student.attempts.unshift({
      id: "att_" + Date.now(),
      date: now,
      type: sessionPayload.type,
      domainId: sessionPayload.domainId,
      title: sessionPayload.title,
      scorePct: sessionPayload.scorePct,
      correctCount: sessionPayload.correctCount,
      total: sessionPayload.total,
      elapsedSec: sessionPayload.elapsedSec
    });
    if (student.attempts.length > 50) student.attempts = student.attempts.slice(0, 50);
    student.lastActivity = now;
    persistLocal();

    return syncSessionToServer(sessionPayload);
  }

  /* ========================================================================
     Calculs statistiques (Espace étudiant & Espace prof)
     ======================================================================== */

  function computeStudentStats(student) {
    const allQs = getAllQuestions();
    const results = (student && student.questionResults) || {};
    const passThreshold = window.APP_CONFIG.passThreshold || 85;

    const domainMap = {};
    window.APP_CONFIG.domains.forEach(d => {
      domainMap[d.id] = {
        id: d.id,
        num: d.num,
        shortLabel: d.shortLabel || d.id,
        title: d.title,
        total: 0,
        answered: 0,
        correct: 0,
        wrong: 0,
        progressPct: 0,
        scorePct: null
      };
    });

    const notionMap = {};
    const answerDetails = [];

    allQs.forEach(q => {
      if (domainMap[q.domain]) domainMap[q.domain].total++;
      const rec = results[q.id];
      if (!rec) return;

      if (domainMap[q.domain]) {
        domainMap[q.domain].answered++;
        if (rec.isCorrect) domainMap[q.domain].correct++;
        else domainMap[q.domain].wrong++;
      }

      const notionKey = `${q.domain}::${q.notion || "Général"}`;
      if (!notionMap[notionKey]) {
        notionMap[notionKey] = {
          domain: q.domain,
          notion: q.notion || "Général",
          answered: 0,
          correct: 0,
          wrong: 0,
          wrongOccurrences: 0,
          scorePct: 0
        };
      }
      notionMap[notionKey].answered++;
      if (rec.isCorrect) notionMap[notionKey].correct++;
      else notionMap[notionKey].wrong++;
      notionMap[notionKey].wrongOccurrences += rec.wrongCount || (rec.isCorrect ? 0 : 1);

      answerDetails.push({
        q,
        userAnswer: rec.lastAnswer,
        isCorrect: Boolean(rec.isCorrect),
        attempts: rec.attempts || 1,
        wrongCount: rec.wrongCount || 0,
        lastAt: rec.lastAt || student.lastActivity
      });
    });

    const domainStats = window.APP_CONFIG.domains.map(d => {
      const ds = domainMap[d.id];
      ds.progressPct = ds.total > 0 ? Math.round((ds.answered / ds.total) * 100) : 0;
      ds.scorePct = ds.answered > 0 ? Math.round((ds.correct / ds.answered) * 100) : null;
      return ds;
    });

    const globalTotal = allQs.length;
    const globalAnswered = answerDetails.length;
    const globalCorrect = answerDetails.filter(a => a.isCorrect).length;
    const globalWrong = globalAnswered - globalCorrect;
    const globalProgressPct = globalTotal > 0 ? Math.round((globalAnswered / globalTotal) * 100) : 0;
    const globalScorePct = globalAnswered > 0 ? Math.round((globalCorrect / globalAnswered) * 100) : null;

    const notionStats = Object.values(notionMap).map(n => {
      n.scorePct = n.answered > 0 ? Math.round((n.correct / n.answered) * 100) : 0;
      return n;
    });

    const blockingNotions = notionStats
      .filter(n => n.wrong > 0 || n.scorePct < 75)
      .sort((a, b) => (a.scorePct !== b.scorePct ? a.scorePct - b.scorePct : b.wrong - a.wrong));

    const blockingDomains = domainStats
      .filter(d => d.answered > 0 && d.scorePct < 75)
      .sort((a, b) => a.scorePct - b.scorePct);

    let status;
    if (globalAnswered === 0) {
      status = { code: "idle", label: "Non commencé", badgeClass: "" };
    } else if (globalProgressPct >= 60 && globalScorePct >= passThreshold) {
      status = { code: "ready", label: "Prêt", badgeClass: "badge-ok" };
    } else if (globalScorePct < 70) {
      status = { code: "at_risk", label: "À renforcer", badgeClass: "badge-ko" };
    } else {
      status = { code: "progress", label: "En cours", badgeClass: "badge-warn" };
    }

    answerDetails.sort((a, b) => (a.isCorrect !== b.isCorrect ? (a.isCorrect ? 1 : -1) : a.q.id - b.q.id));

    return {
      student,
      domainStats,
      domainById: domainMap,
      globalTotal,
      globalAnswered,
      globalCorrect,
      globalWrong,
      globalProgressPct,
      globalScorePct,
      status,
      blockingDomains,
      blockingNotions,
      answerDetails,
      attemptCount: (student.attempts || []).length,
      lastActivity: student.lastActivity
    };
  }

  /* ========================================================================
     Export JSON / CSV sécurisé (protection anti-injection de formules Excel)
     ======================================================================== */

  function exportStudentJson(student) {
    return JSON.stringify(
      {
        format: "gcp-cdl-student-v2",
        exportedAt: new Date().toISOString(),
        student
      },
      null,
      2
    );
  }

  function escapeCsvCell(val) {
    let str = String(val === null || val === undefined ? "" : val);
    // Neutralise les formules Excel/Calc (CSV Formula Injection)
    if (/^[=+\-@\t\r]/.test(str)) {
      str = "'" + str;
    }
    if (/[;"\n\r]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function buildTeacherCsv(studentStatsList) {
    const domains = window.APP_CONFIG.domains;
    const headers = [
      "Étudiant",
      ...domains.map(d => `Avancement ${d.shortLabel} (%)`),
      "Avancement global (%)",
      "Score (%)",
      "Bonnes réponses",
      "Questions vues",
      "Statut",
      "Notions à renforcer",
      "Dernière activité"
    ];

    const rows = studentStatsList.map(st => {
      const topBlockers = st.blockingNotions
        .slice(0, 3)
        .map(n => `${n.notion} (${n.scorePct}%)`)
        .join(" | ");

      return [
        st.student.name,
        ...domains.map(d => st.domainById[d.id].progressPct),
        st.globalProgressPct,
        st.globalScorePct !== null ? st.globalScorePct : "",
        st.globalCorrect,
        st.globalAnswered,
        st.status.label,
        topBlockers,
        st.lastActivity ? formatDateTime(st.lastActivity) : ""
      ];
    });

    const lines = [headers, ...rows].map(r => r.map(escapeCsvCell).join(";"));
    return "\uFEFF" + lines.join("\r\n");
  }

  /* ========================================================================
     Générateur de données d'exemple (utilisé par Espace prof -> D1)
     ======================================================================== */

  function hasDemoStudents() {
    return getAllStudents().some(s => s.isDemo);
  }

  function buildDemoStudentsPayload() {
    const allQs = getAllQuestions();
    const byDom = {};
    window.APP_CONFIG.domains.forEach(d => {
      byDom[d.id] = allQs.filter(q => q.domain === d.id);
    });

    const profiles = [
      {
        name: "Camille Laurent",
        hoursAgo: 2,
        coverage: { D1: 30, D2: 30, D3: 30, D4: 26, D5: 24, D6: 20 },
        accuracy: { D1: 0.93, D2: 0.9, D3: 0.87, D4: 0.88, D5: 0.92, D6: 0.85 },
        attemptsCount: 6
      },
      {
        name: "Lucas Moreau",
        hoursAgo: 5,
        coverage: { D1: 30, D2: 24, D3: 18, D4: 12, D5: 6, D6: 0 },
        accuracy: { D1: 0.83, D2: 0.75, D3: 0.72, D4: 0.67, D5: 0.67, D6: 0 },
        attemptsCount: 4
      },
      {
        name: "Inès Benali",
        hoursAgo: 18,
        coverage: { D1: 28, D2: 20, D3: 14, D4: 10, D5: 10, D6: 8 },
        accuracy: { D1: 0.71, D2: 0.55, D3: 0.64, D4: 0.5, D5: 0.4, D6: 0.5 },
        attemptsCount: 3
      },
      {
        name: "Thomas Girard",
        hoursAgo: 42,
        coverage: { D1: 30, D2: 30, D3: 24, D4: 30, D5: 18, D6: 12 },
        accuracy: { D1: 0.9, D2: 0.83, D3: 0.79, D4: 0.8, D5: 0.78, D6: 0.75 },
        attemptsCount: 5
      },
      {
        name: "Sarah Lefèvre",
        hoursAgo: 96,
        coverage: { D1: 15, D2: 10, D3: 0, D4: 0, D5: 0, D6: 0 },
        accuracy: { D1: 0.6, D2: 0.5, D3: 0, D4: 0, D5: 0, D6: 0 },
        attemptsCount: 1
      }
    ];

    return profiles.map((p, pIdx) => {
      const id = slugifyName(p.name);
      const ts = new Date(Date.now() - p.hoursAgo * 3600 * 1000).toISOString();
      const questionResults = {};
      const bestDomainScores = {};

      window.APP_CONFIG.domains.forEach(d => {
        const list = byDom[d.id] || [];
        const count = Math.min(p.coverage[d.id] || 0, list.length);
        const targetOk = Math.round(count * (p.accuracy[d.id] || 0));
        let okLeft = targetOk;
        let koLeft = count - targetOk;

        for (let i = 0; i < count; i++) {
          const q = list[i];
          let isOk;
          if (koLeft > 0 && ((i + pIdx) % 3 === 1 || okLeft === 0)) {
            isOk = false;
            koLeft--;
          } else if (okLeft > 0) {
            isOk = true;
            okLeft--;
          } else {
            isOk = false;
            koLeft--;
          }
          const wrongAns = (q.answer + 1 + (i % 3)) % q.options.length;
          questionResults[q.id] = {
            lastAnswer: isOk ? q.answer : wrongAns,
            isCorrect: isOk,
            attempts: isOk ? 1 : 2,
            wrongCount: isOk ? 0 : 1,
            lastAt: ts
          };
        }

        if (count > 0) bestDomainScores[d.id] = Math.round((targetOk / count) * 100);
      });

      const attempts = [];
      for (let k = 0; k < p.attemptsCount; k++) {
        attempts.push({
          id: `demo_${id}_${k}`,
          date: new Date(Date.now() - (p.hoursAgo + k * 14) * 3600 * 1000).toISOString(),
          type: "domain",
          domainId: `D${(k % 6) + 1}`,
          title: `Entraînement Domaine ${(k % 6) + 1}`,
          scorePct: bestDomainScores[`D${(k % 6) + 1}`] || 70,
          correctCount: 0,
          total: 30,
          elapsedSec: 980
        });
      }

      return {
        id,
        name: p.name,
        isDemo: true,
        lastActivity: ts,
        bestDomainScores,
        questionResults,
        attempts
      };
    });
  }

  /* ========================================================================
     Utilitaires communs
     ======================================================================== */

  function formatDateTime(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "-";
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
  }

  function downloadTextFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function escapeHtml(str) {
    return String(str === null || str === undefined ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyTheme(theme) {
    const val = theme === "dark" ? "dark" : "light";
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.setAttribute("data-theme", val);
    }
    return val;
  }

  function initSiteLogo(imgId) {
    const img = document.getElementById(imgId);
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) {
      img.classList.remove("hidden");
      return;
    }
    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) img.classList.remove("hidden");
    });
  }

  applyTheme("dark");

  window.Store = {
    isRemoteMode: () => isRemoteMode,
    isServerSynced: () => serverOverridesLoaded,
    loadServerQuestionOverrides,
    hydrateFromServer,
    checkStudentSession,
    registerStudent,
    loginStudent,
    logoutStudent,
    getAllQuestions,
    getQuestionById,
    getQuestionsByDomain,
    hasLocalQuestionEdits,
    buildDomainJsFileContent,
    ensureStudent,
    setCurrentStudentByName,
    getCurrentStudent,
    getStudentById,
    getAllStudents,
    getStudentWrongQuestionIds,
    recordSingleAnswer,
    recordCompletedSession,
    computeStudentStats,
    exportStudentJson,
    buildTeacherCsv,
    hasDemoStudents,
    buildDemoStudentsPayload,
    formatDateTime,
    downloadTextFile,
    escapeHtml,
    initSiteLogo
  };
})();
