/**
 * Page HTML et script client de l'Espace prof.
 * Servis UNIQUEMENT par le Worker sur la route secrète env.TEACHER_PATH.
 * Jamais présents dans public/ et jamais référencés côté étudiant.
 */

export function renderTeacherHtml(teacherPath) {
  const safePath = String(teacherPath).replace(/"/g, "&quot;");
  return `<!DOCTYPE html>
<html lang="fr" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Espace prof - QCM Google Cloud Digital Leader</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>

  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <img id="site-logo" class="site-logo" src="/images/header_logo.png" alt="Google Cloud">
        <div>
          <div class="site-title">Espace prof - Google Cloud Digital Leader</div>
          <div class="site-sub">Suivi centralisé des étudiants et gestion de la banque de questions</div>
        </div>
      </div>
      <div class="top-nav" style="align-items: center; gap: 8px;">
        <a href="/" class="btn btn-secondary btn-sm" style="text-decoration: none;">Vue étudiant</a>
        <button type="button" id="btn-teacher-refresh" class="btn btn-secondary btn-sm hidden">Actualiser</button>
        <button type="button" id="btn-teacher-logout" class="btn btn-ghost btn-sm hidden">Déconnexion</button>
      </div>
    </div>
  </header>

  <main class="main">

    <!-- Écran connexion mot de passe (aucun accès rapide, vérification serveur uniquement) -->
    <section id="teacher-login-gate" class="pin-box">
      <h1>Connexion Espace prof</h1>
      <p class="lead">Saisissez votre mot de passe enseignant pour accéder au suivi de la classe.</p>
      <form id="teacher-login-form" class="pin-form">
        <input
          type="password"
          id="teacher-password-input"
          class="input"
          placeholder="Mot de passe"
          autocomplete="current-password"
          required
        >
        <button type="submit" id="btn-login-submit" class="btn btn-primary">Connexion</button>
      </form>
      <div id="teacher-login-error" class="pin-error hidden"></div>
      <div class="muted" style="font-size: 12px; margin-top: 8px;">
        Session protégée par cookie sécurisé (12 h).
      </div>
    </section>

    <!-- Contenu authentifié -->
    <section id="teacher-content" class="hidden">

      <div class="subtabs">
        <div class="subtab-group">
          <button type="button" id="subtab-students" class="subtab-btn active">Suivi étudiants</button>
          <button type="button" id="subtab-questions" class="subtab-btn">Banque de questions</button>
        </div>
        <span class="muted" id="teacher-sync-info"></span>
      </div>

      <!-- 1. Tableau de bord étudiants -->
      <div id="teacher-students-view">
        <div class="kpi-strip">
          <div class="kpi-cell">
            <div class="kpi-label">Étudiants</div>
            <div class="kpi-value" id="kpi-student-count">0</div>
            <div class="kpi-sub" id="kpi-student-sub"></div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">Score moyen</div>
            <div class="kpi-value" id="kpi-avg-score">-</div>
            <div class="kpi-sub">Sur les étudiants actifs</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">Avancement moyen</div>
            <div class="kpi-value" id="kpi-avg-progress">-</div>
            <div class="kpi-sub">Part de la banque couverte</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">À renforcer</div>
            <div class="kpi-value" id="kpi-at-risk">0</div>
            <div class="kpi-sub">Score inférieur à 70 %</div>
          </div>
        </div>

        <div class="panel">
          <div class="filter-bar">
            <div class="filter-group">
              <input
                type="search"
                id="teacher-search"
                class="input"
                placeholder="Rechercher un étudiant…"
              >
              <select id="teacher-status-filter" class="select" aria-label="Filtrer par statut">
                <option value="all">Tous les statuts</option>
                <option value="ready">Prêt</option>
                <option value="progress">En cours</option>
                <option value="at_risk">À renforcer</option>
                <option value="idle">Non commencé</option>
              </select>
              <select id="teacher-sort" class="select" aria-label="Trier par">
                <option value="activity_desc">Tri : Dernière activité</option>
                <option value="name_asc">Tri : Nom (A → Z)</option>
                <option value="score_asc">Tri : Score croissant</option>
                <option value="score_desc">Tri : Score décroissant</option>
                <option value="progress_desc">Tri : Avancement décroissant</option>
              </select>
            </div>
            <div class="filter-group">
              <button type="button" id="btn-toggle-demo" class="btn btn-secondary btn-sm">Charger des exemples</button>
              <button type="button" id="btn-import-json" class="btn btn-secondary btn-sm">Importer copies (.json)</button>
              <input type="file" id="teacher-import-input" class="hidden" accept=".json" multiple>
              <button type="button" id="btn-export-csv" class="btn btn-primary btn-sm">Exporter CSV</button>
            </div>
          </div>

          <div id="students-empty" class="empty-state hidden"></div>

          <div id="students-table-wrap">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr id="students-thead-row"></tr>
                </thead>
                <tbody id="students-tbody"></tbody>
              </table>
            </div>
            <div class="legend-line" id="domains-legend"></div>
          </div>
        </div>
      </div>

      <!-- 2. Fiche détaillée d'un étudiant -->
      <div id="teacher-detail-view" class="hidden">
        <div class="panel">
          <div class="panel-header">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <button type="button" id="btn-back-students" class="btn btn-secondary btn-sm">← Retour à la liste</button>
              <h1 id="detail-student-name" style="margin:0;">Étudiant</h1>
              <span id="detail-student-badge" class="badge">-</span>
            </div>
            <button type="button" id="btn-delete-student" class="btn btn-danger-outline btn-sm">Supprimer l'étudiant</button>
          </div>

          <div class="kpi-strip">
            <div class="kpi-cell">
              <div class="kpi-label">Avancement global</div>
              <div class="kpi-value" id="detail-kpi-progress">0 %</div>
              <div class="kpi-sub" id="detail-kpi-progress-sub">0 / 600 questions</div>
            </div>
            <div class="kpi-cell">
              <div class="kpi-label">Score global</div>
              <div class="kpi-value" id="detail-kpi-score">-</div>
              <div class="kpi-sub">Sur les questions répondues</div>
            </div>
            <div class="kpi-cell">
              <div class="kpi-label">Bonnes / Mauvaises</div>
              <div class="kpi-value" id="detail-kpi-ok-ko">0 / 0</div>
              <div class="kpi-sub">Dernière réponse par question</div>
            </div>
            <div class="kpi-cell">
              <div class="kpi-label">Dernière activité</div>
              <div class="kpi-value" id="detail-kpi-activity" style="font-size:15px; padding-top:4px;">-</div>
              <div class="kpi-sub" id="detail-kpi-attempts">0 session(s)</div>
            </div>
          </div>

          <div class="detail-grid">
            <div style="border:1px solid var(--border-light); border-radius:var(--radius); padding:14px 16px;">
              <h2>Réussite par domaine</h2>
              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Domaine</th>
                      <th class="num">Vues</th>
                      <th class="num">Score</th>
                      <th>État</th>
                    </tr>
                  </thead>
                  <tbody id="detail-domains-tbody"></tbody>
                </table>
              </div>
            </div>

            <div style="border:1px solid var(--border-light); border-radius:var(--radius); padding:14px 16px;">
              <h2>Notions où l'étudiant bloque</h2>
              <p class="muted" style="margin-bottom:8px;">Triées du taux de réussite le plus bas au plus élevé.</p>
              <ul class="blocker-list" id="detail-blockers-list"></ul>
            </div>
          </div>

          <div id="detail-answers-section" style="margin-top: 18px;">
            <div class="panel-header" style="margin-bottom: 12px;">
              <div>
                <h2 style="margin-bottom: 2px;">Bonnes et mauvaises réponses</h2>
                <span class="muted" id="detail-answers-count">0 réponse(s)</span>
              </div>
              <div class="filter-group">
                <button type="button" id="btn-det-res-all" class="btn btn-primary btn-sm">Toutes</button>
                <button type="button" id="btn-det-res-wrong" class="btn btn-secondary btn-sm">Mauvaises</button>
                <button type="button" id="btn-det-res-correct" class="btn btn-secondary btn-sm">Bonnes</button>
                <select id="detail-filter-domain" class="select" aria-label="Filtrer par domaine"></select>
                <select id="detail-filter-notion" class="select" aria-label="Filtrer par notion"></select>
              </div>
            </div>

            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th class="num">ID</th>
                    <th>Question &amp; notion</th>
                    <th>Réponse de l'étudiant</th>
                    <th>Bonne réponse</th>
                    <th>Résultat</th>
                  </tr>
                </thead>
                <tbody id="detail-answers-tbody"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Banque de questions (synchronisée dans D1 + export .js) -->
      <div id="teacher-questions-view" class="hidden">

        <div id="question-list-panel" class="panel">
          <div class="panel-header">
            <div>
              <h1>Banque de questions</h1>
              <p class="lead">Toute question ajoutée ou modifiée ici est enregistrée en base D1 et immédiatement visible pour les étudiants. Vous pouvez aussi exporter le fichier <code>.js</code> du domaine.</p>
            </div>
            <div class="nav-group">
              <button type="button" id="btn-reset-q-edits" class="btn btn-danger-outline btn-sm hidden">Réinitialiser sur fichiers d*.js</button>
              <button type="button" id="btn-export-domain-js" class="btn btn-secondary btn-sm">Exporter le fichier .js</button>
              <button type="button" id="btn-add-question" class="btn btn-primary btn-sm">+ Ajouter une question</button>
            </div>
          </div>

          <div class="filter-bar">
            <div class="filter-group">
              <input type="search" id="qbank-search" class="input" placeholder="Rechercher une question ou notion…">
              <select id="qbank-domain-filter" class="select" aria-label="Filtrer par domaine"></select>
            </div>
            <span class="muted num" id="qbank-count">0 question(s)</span>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th class="num">ID</th>
                  <th>Domaine</th>
                  <th>Notion</th>
                  <th>Énoncé</th>
                  <th class="center">Rép.</th>
                  <th class="num">Actions</th>
                </tr>
              </thead>
              <tbody id="qbank-tbody"></tbody>
            </table>
          </div>
        </div>

        <div id="question-editor-panel" class="panel hidden main-narrow">
          <div class="panel-header">
            <h1 id="q-editor-title">Ajouter une question</h1>
            <button type="button" id="btn-cancel-q-edit" class="btn btn-secondary btn-sm">Annuler</button>
          </div>

          <form id="question-editor-form">
            <div class="form-grid">
              <div class="form-field">
                <label for="qe-domain">Domaine</label>
                <select id="qe-domain" class="select"></select>
              </div>
              <div class="form-field">
                <label for="qe-notion">Notion pédagogique (suivi des blocages)</label>
                <input type="text" id="qe-notion" class="input" placeholder="Ex : Cloud Storage & Classes de stockage">
              </div>
            </div>

            <div class="form-field">
              <label for="qe-question">Énoncé de la question</label>
              <textarea id="qe-question" class="textarea" required></textarea>
            </div>

            <div class="form-field">
              <label>Propositions de réponse</label>
              <div class="option-edit-row">
                <strong>A.</strong>
                <input type="text" id="qe-opt-0" class="input" required>
              </div>
              <div class="option-edit-row">
                <strong>B.</strong>
                <input type="text" id="qe-opt-1" class="input" required>
              </div>
              <div class="option-edit-row">
                <strong>C.</strong>
                <input type="text" id="qe-opt-2" class="input" required>
              </div>
              <div class="option-edit-row">
                <strong>D.</strong>
                <input type="text" id="qe-opt-3" class="input" required>
              </div>
            </div>

            <div class="form-grid">
              <div class="form-field">
                <label for="qe-answer">Bonne réponse</label>
                <select id="qe-answer" class="select">
                  <option value="0">A</option>
                  <option value="1">B</option>
                  <option value="2">C</option>
                  <option value="3">D</option>
                </select>
              </div>
            </div>

            <div class="form-field">
              <label for="qe-explanation">Explication affichée à la correction</label>
              <textarea id="qe-explanation" class="textarea"></textarea>
            </div>

            <div class="nav-group">
              <button type="submit" class="btn btn-primary">Enregistrer dans D1</button>
            </div>
          </form>
        </div>

      </div>

    </section>

  </main>

  <div id="app-toast" class="toast hidden" role="status" aria-live="polite"></div>

  <script src="/data/config.js"></script>
  <script src="/data/questions/d1.js"></script>
  <script src="/data/questions/d2.js"></script>
  <script src="/data/questions/d3.js"></script>
  <script src="/data/questions/d4.js"></script>
  <script src="/data/questions/d5.js"></script>
  <script src="/data/questions/d6.js"></script>
  <script src="/js/store.js"></script>
  <script src="${safePath}/app.js"></script>
</body>
</html>`;
}

export const TEACHER_APP_JS = `/**
 * Client Espace prof - connecté aux endpoints authentifiés /api/teacher/* (Cloudflare Worker + D1).
 */
(function () {
  const LETTERS = ["A", "B", "C", "D"];

  let authenticated = false;
  let activeSubTab = "students";
  let selectedStudentId = null;

  let searchQuery = "";
  let statusFilter = "all";
  let sortBy = "activity_desc";

  let detailResultFilter = "all";
  let detailDomainFilter = "all";
  let detailNotionFilter = "all";

  let qSearch = "";
  let qDomainFilter = "all";
  let editingQuestionId = null;
  let toastTimer = null;

  function showToast(message) {
    const el = document.getElementById("app-toast");
    if (!el) return;
    el.textContent = message;
    el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 3400);
  }

  async function apiFetch(url, options) {
    const res = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...((options && options.headers) || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 && url !== "/api/teacher/login") {
      authenticated = false;
      render();
      throw new Error("Session expirée. Veuillez vous reconnecter.");
    }
    if (!res.ok) {
      throw new Error(data.error || "Erreur serveur (" + res.status + ")");
    }
    return data;
  }

  async function refreshFromServer() {
    const data = await apiFetch("/api/teacher/students", { method: "GET" });
    window.Store.hydrateFromServer(data.students || {}, data.questionOverrides || null);
    const syncInfo = document.getElementById("teacher-sync-info");
    if (syncInfo) {
      syncInfo.textContent = "Synchronisé à " + new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    }
    render();
  }

  async function checkExistingSession() {
    try {
      await apiFetch("/api/teacher/me", { method: "GET" });
      authenticated = true;
      await refreshFromServer();
    } catch {
      authenticated = false;
      render();
    }
  }

  async function submitLogin(e) {
    e.preventDefault();
    const input = document.getElementById("teacher-password-input");
    const errEl = document.getElementById("teacher-login-error");
    const submitBtn = document.getElementById("btn-login-submit");

    errEl.classList.add("hidden");
    submitBtn.disabled = true;

    try {
      await apiFetch("/api/teacher/login", {
        method: "POST",
        body: JSON.stringify({
          path: window.location.pathname,
          password: input.value
        })
      });
      input.value = "";
      authenticated = true;
      await refreshFromServer();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove("hidden");
      input.select();
    } finally {
      submitBtn.disabled = false;
    }
  }

  async function logout() {
    try {
      await apiFetch("/api/teacher/logout", { method: "POST" });
    } catch {}
    authenticated = false;
    selectedStudentId = null;
    editingQuestionId = null;
    window.Store.hydrateFromServer({}, null);
    render();
    showToast("Déconnecté.");
  }

  function render() {
    const gate = document.getElementById("teacher-login-gate");
    const content = document.getElementById("teacher-content");
    const refreshBtn = document.getElementById("btn-teacher-refresh");
    const logoutBtn = document.getElementById("btn-teacher-logout");

    if (!authenticated) {
      gate.classList.remove("hidden");
      content.classList.add("hidden");
      refreshBtn.classList.add("hidden");
      logoutBtn.classList.add("hidden");
      return;
    }

    gate.classList.add("hidden");
    content.classList.remove("hidden");
    refreshBtn.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");

    document.getElementById("subtab-students").classList.toggle("active", activeSubTab === "students");
    document.getElementById("subtab-questions").classList.toggle("active", activeSubTab === "questions");

    document.getElementById("teacher-students-view").classList.add("hidden");
    document.getElementById("teacher-detail-view").classList.add("hidden");
    document.getElementById("teacher-questions-view").classList.add("hidden");

    if (activeSubTab === "questions") {
      document.getElementById("teacher-questions-view").classList.remove("hidden");
      renderQuestionsView();
    } else if (selectedStudentId) {
      document.getElementById("teacher-detail-view").classList.remove("hidden");
      renderStudentDetailView(selectedStudentId);
    } else {
      document.getElementById("teacher-students-view").classList.remove("hidden");
      renderStudentsDashboard();
    }
  }

  /* ---- 1. Tableau de bord étudiants ---- */

  function getFilteredSortedStats() {
    const allStats = window.Store.getAllStudents().map(s => window.Store.computeStudentStats(s));
    const q = searchQuery.trim().toLowerCase();
    const filtered = allStats.filter(st => {
      if (q && !st.student.name.toLowerCase().includes(q)) return false;
      if (statusFilter !== "all" && st.status.code !== statusFilter) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === "name_asc") return a.student.name.localeCompare(b.student.name, "fr");
      if (sortBy === "score_asc") return (a.globalScorePct ?? -1) - (b.globalScorePct ?? -1);
      if (sortBy === "score_desc") return (b.globalScorePct ?? -1) - (a.globalScorePct ?? -1);
      if (sortBy === "progress_desc") return b.globalProgressPct - a.globalProgressPct;
      return String(b.lastActivity || "").localeCompare(String(a.lastActivity || ""));
    });

    return { allStats, filtered };
  }

  function renderStudentsDashboard() {
    const { allStats, filtered } = getFilteredSortedStats();
    const totalCount = allStats.length;
    const activeStats = allStats.filter(s => s.globalAnswered > 0);
    const avgScore =
      activeStats.length > 0
        ? Math.round(activeStats.reduce((sum, s) => sum + s.globalScorePct, 0) / activeStats.length)
        : null;
    const avgProgress =
      totalCount > 0
        ? Math.round(allStats.reduce((sum, s) => sum + s.globalProgressPct, 0) / totalCount)
        : 0;
    const atRiskCount = allStats.filter(s => s.status.code === "at_risk").length;

    document.getElementById("kpi-student-count").textContent = String(totalCount);
    document.getElementById("kpi-student-sub").textContent =
      totalCount > 0 ? activeStats.length + " actif(s)" : "Aucun étudiant enregistré";
    document.getElementById("kpi-avg-score").textContent = avgScore !== null ? avgScore + " %" : "-";
    document.getElementById("kpi-avg-progress").textContent = totalCount > 0 ? avgProgress + " %" : "-";

    const riskEl = document.getElementById("kpi-at-risk");
    riskEl.textContent = String(atRiskCount);
    riskEl.className = "kpi-value " + (atRiskCount > 0 ? "text-ko" : "");

    const demoBtn = document.getElementById("btn-toggle-demo");
    demoBtn.textContent = window.Store.hasDemoStudents() ? "Effacer les exemples" : "Charger des exemples";
    document.getElementById("btn-export-csv").disabled = filtered.length === 0;

    const domains = window.APP_CONFIG.domains;
    document.getElementById("students-thead-row").innerHTML =
      "<th>Étudiant</th>" +
      domains
        .map(d => '<th class="num" title="Domaine ' + d.num + " - " + window.Store.escapeHtml(d.title) + '">' + window.Store.escapeHtml(d.shortLabel) + "</th>")
        .join("") +
      '<th class="num">Global</th><th class="num">Score</th><th>Statut</th><th class="num">Dernière activité</th>';

    const tbody = document.getElementById("students-tbody");
    const emptyBox = document.getElementById("students-empty");
    const tableWrap = document.getElementById("students-table-wrap");

    if (totalCount === 0) {
      tableWrap.classList.add("hidden");
      emptyBox.classList.remove("hidden");
      emptyBox.innerHTML =
        "<p>Aucun étudiant n'a encore répondu au QCM.</p>" +
        '<div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-empty-demo">Charger 5 étudiants d&#39;exemple</button>' +
        '<button type="button" class="btn btn-secondary btn-sm" id="btn-empty-import">Importer des copies (.json)</button>' +
        "</div>";
      document.getElementById("btn-empty-demo").addEventListener("click", toggleDemoData);
      document.getElementById("btn-empty-import").addEventListener("click", triggerImportFiles);
      return;
    }

    tableWrap.classList.remove("hidden");
    emptyBox.classList.add("hidden");

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="' + (domains.length + 5) + '" class="center muted" style="padding:24px;">Aucun étudiant ne correspond aux filtres.</td></tr>';
      return;
    }

    tbody.innerHTML = "";
    filtered.forEach(st => {
      const tr = document.createElement("tr");
      tr.className = "clickable";
      tr.title = "Cliquer pour voir le détail des réponses et les notions bloquantes";

      const domCells = domains
        .map(d => {
          const ds = st.domainById[d.id];
          const tip = "Domaine " + d.num + " : " + ds.answered + "/" + ds.total + " vues (" + ds.progressPct + " %)" +
            (ds.scorePct !== null ? " • Score " + ds.scorePct + " %" : "");
          const cls = ds.answered === 0 ? "muted" : ds.scorePct !== null && ds.scorePct < 65 ? "text-ko" : "";
          return '<td class="num ' + cls + '" title="' + window.Store.escapeHtml(tip) + '">' + ds.progressPct + " %</td>";
        })
        .join("");

      const scoreText = st.globalScorePct !== null ? st.globalScorePct + " %" : "-";
      const scoreClass =
        st.globalScorePct === null
          ? "muted"
          : st.globalScorePct >= (window.APP_CONFIG.passThreshold || 85)
          ? "text-ok"
          : st.globalScorePct < 70
          ? "text-ko"
          : "";
      const demoTag = st.student.isDemo ? ' <span class="badge" style="font-size:11px; font-weight:500;">Exemple</span>' : "";
      const userHandle = st.student.username ? ' <span class="muted" style="font-weight:400;">(@' + window.Store.escapeHtml(st.student.username) + ")</span>" : "";

      tr.innerHTML =
        '<td><div class="cell-main">' + window.Store.escapeHtml(st.student.name) + userHandle + demoTag + '</div>' +
        '<div class="cell-sub">' + st.globalAnswered + "/" + st.globalTotal + " questions vues • " + st.attemptCount + " test(s)</div></td>" +
        domCells +
        '<td class="num"><strong>' + st.globalProgressPct + " %</strong></td>" +
        '<td class="num ' + scoreClass + '">' + scoreText + "</td>" +
        '<td><span class="badge ' + st.status.badgeClass + '">' + window.Store.escapeHtml(st.status.label) + "</span></td>" +
        '<td class="num muted">' + window.Store.formatDateTime(st.lastActivity) + "</td>";

      tr.addEventListener("click", () => {
        selectedStudentId = st.student.id;
        detailResultFilter = "all";
        detailDomainFilter = "all";
        detailNotionFilter = "all";
        render();
      });
      tbody.appendChild(tr);
    });

    document.getElementById("domains-legend").innerHTML = domains
      .map(d => "<span><strong>" + window.Store.escapeHtml(d.shortLabel) + "</strong> : " + window.Store.escapeHtml(d.title) + "</span>")
      .join("");
  }

  /* ---- 2. Fiche étudiant ---- */

  function renderStudentDetailView(studentId) {
    const student = window.Store.getStudentById(studentId);
    if (!student) {
      selectedStudentId = null;
      render();
      return;
    }
    const st = window.Store.computeStudentStats(student);

    document.getElementById("detail-student-name").textContent = student.username
      ? student.name + " (@" + student.username + ")"
      : student.name;
    const badgeEl = document.getElementById("detail-student-badge");
    badgeEl.textContent = st.status.label;
    badgeEl.className = "badge " + st.status.badgeClass;

    document.getElementById("detail-kpi-progress").textContent = st.globalProgressPct + " %";
    document.getElementById("detail-kpi-progress-sub").textContent = st.globalAnswered + " / " + st.globalTotal + " questions";

    const scEl = document.getElementById("detail-kpi-score");
    scEl.textContent = st.globalScorePct !== null ? st.globalScorePct + " %" : "-";
    scEl.className =
      "kpi-value " +
      (st.globalScorePct === null ? "" : st.globalScorePct >= 85 ? "text-ok" : st.globalScorePct < 70 ? "text-ko" : "");

    document.getElementById("detail-kpi-ok-ko").innerHTML =
      '<span class="text-ok">' + st.globalCorrect + '</span> / <span class="text-ko">' + st.globalWrong + "</span>";
    document.getElementById("detail-kpi-activity").textContent = window.Store.formatDateTime(st.lastActivity);
    document.getElementById("detail-kpi-attempts").textContent = st.attemptCount + " session(s) terminée(s)";

    document.getElementById("detail-domains-tbody").innerHTML = st.domainStats
      .map(ds => {
        const scoreDisplay = ds.scorePct !== null ? ds.scorePct + " %" : "-";
        const barCls = ds.scorePct === null ? "" : ds.scorePct >= 85 ? "ok" : ds.scorePct < 70 ? "ko" : "";
        let stateBadge = '<span class="muted">Non commencé</span>';
        if (ds.answered > 0) {
          if (ds.scorePct >= 85) stateBadge = '<span class="badge badge-ok">Maîtrisé</span>';
          else if (ds.scorePct < 70) stateBadge = '<span class="badge badge-ko">Bloquant</span>';
          else stateBadge = '<span class="badge badge-warn">À consolider</span>';
        }
        return (
          '<tr><td><div class="cell-main">' + window.Store.escapeHtml(ds.shortLabel) + " - " + window.Store.escapeHtml(ds.title) + "</div></td>" +
          '<td class="num">' + ds.answered + "/" + ds.total + "</td>" +
          '<td class="num"><span class="mini-bar"><span class="mini-bar-fill ' + barCls + '" style="width:' + (ds.scorePct || 0) + '%"></span></span>' + scoreDisplay + "</td>" +
          "<td>" + stateBadge + "</td></tr>"
        );
      })
      .join("");

    const blockersList = document.getElementById("detail-blockers-list");
    if (st.blockingNotions.length === 0) {
      blockersList.innerHTML =
        '<li class="muted" style="padding:12px 0;">' +
        (st.globalAnswered === 0 ? "Aucune réponse enregistrée." : "Aucun point de blocage détecté sur les notions évaluées.") +
        "</li>";
    } else {
      blockersList.innerHTML = "";
      st.blockingNotions.slice(0, 10).forEach(bn => {
        const li = document.createElement("li");
        li.className = "blocker-item";
        const scoreCls = bn.scorePct < 60 ? "text-ko" : "text-warn";
        li.innerHTML =
          '<div><div class="blocker-name">' + window.Store.escapeHtml(bn.notion) + "</div>" +
          '<div class="blocker-meta">Domaine ' + window.Store.escapeHtml(bn.domain.replace("D", "")) + " • " + bn.wrong + " erreur(s) sur " + bn.answered + " question(s)</div></div>" +
          '<div style="display:flex; align-items:center; gap:10px;"><span class="num ' + scoreCls + '">' + bn.scorePct + ' %</span><button type="button" class="btn btn-secondary btn-sm">Voir</button></div>';
        li.querySelector("button").addEventListener("click", () => {
          detailResultFilter = "wrong";
          detailDomainFilter = bn.domain;
          detailNotionFilter = bn.notion;
          renderStudentAnswersTable(st);
          document.getElementById("detail-answers-section").scrollIntoView({ behavior: "smooth", block: "start" });
        });
        blockersList.appendChild(li);
      });
    }

    const domSelect = document.getElementById("detail-filter-domain");
    domSelect.innerHTML =
      '<option value="all">Tous les domaines</option>' +
      window.APP_CONFIG.domains
        .map(d => '<option value="' + d.id + '">' + d.shortLabel + " - " + window.Store.escapeHtml(d.title) + "</option>")
        .join("");
    domSelect.value = detailDomainFilter;

    renderStudentAnswersTable(st);
  }

  function renderStudentAnswersTable(st) {
    document.getElementById("detail-filter-domain").value = detailDomainFilter;

    const notionSet = new Set();
    st.answerDetails.forEach(a => {
      if (detailDomainFilter === "all" || a.q.domain === detailDomainFilter) {
        notionSet.add(a.q.notion || "Général");
      }
    });
    const notionSelect = document.getElementById("detail-filter-notion");
    const notions = Array.from(notionSet).sort((a, b) => a.localeCompare(b, "fr"));
    if (detailNotionFilter !== "all" && !notionSet.has(detailNotionFilter)) detailNotionFilter = "all";
    notionSelect.innerHTML =
      '<option value="all">Toutes les notions</option>' +
      notions.map(n => '<option value="' + window.Store.escapeHtml(n) + '">' + window.Store.escapeHtml(n) + "</option>").join("");
    notionSelect.value = detailNotionFilter;

    ["all", "wrong", "correct"].forEach(mode => {
      const btn = document.getElementById("btn-det-res-" + mode);
      btn.className = "btn btn-sm " + (detailResultFilter === mode ? "btn-primary" : "btn-secondary");
    });

    const filtered = st.answerDetails.filter(a => {
      if (detailResultFilter === "wrong" && a.isCorrect) return false;
      if (detailResultFilter === "correct" && !a.isCorrect) return false;
      if (detailDomainFilter !== "all" && a.q.domain !== detailDomainFilter) return false;
      if (detailNotionFilter !== "all" && (a.q.notion || "Général") !== detailNotionFilter) return false;
      return true;
    });

    document.getElementById("detail-answers-count").textContent = filtered.length + " réponse(s) affichée(s)";
    const tbody = document.getElementById("detail-answers-tbody");
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="center muted" style="padding:20px;">Aucune réponse pour ces critères.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered
      .map(a => {
        const userOpt =
          a.userAnswer !== null && a.userAnswer !== undefined && a.q.options[a.userAnswer] !== undefined
            ? LETTERS[a.userAnswer] + ". " + window.Store.escapeHtml(a.q.options[a.userAnswer])
            : '<span class="muted">Non répondue</span>';
        const correctOpt = LETTERS[a.q.answer] + ". " + window.Store.escapeHtml(a.q.options[a.q.answer] || "");
        const badge = a.isCorrect ? '<span class="badge badge-ok">Correct</span>' : '<span class="badge badge-ko">Incorrect</span>';
        return (
          '<tr><td class="num muted">#' + a.q.id + "</td>" +
          '<td><div class="cell-main" style="font-weight:500;">' + window.Store.escapeHtml(a.q.q) + "</div>" +
          '<div class="cell-sub">' + window.Store.escapeHtml(a.q.domain) + " • " + window.Store.escapeHtml(a.q.notion || "Général") + "</div></td>" +
          '<td class="' + (a.isCorrect ? "text-ok" : "text-ko") + '" style="font-weight:400;">' + userOpt + "</td>" +
          "<td>" + correctOpt + "</td><td>" + badge + "</td></tr>"
        );
      })
      .join("");
  }

  async function deleteCurrentStudent() {
    if (!selectedStudentId) return;
    const st = window.Store.getStudentById(selectedStudentId);
    if (!st) return;
    if (!confirm("Supprimer toutes les données enregistrées pour « " + st.name + " » ?")) return;
    try {
      await apiFetch("/api/teacher/students/" + encodeURIComponent(selectedStudentId), { method: "DELETE" });
      selectedStudentId = null;
      await refreshFromServer();
      showToast("Étudiant supprimé.");
    } catch (err) {
      alert(err.message);
    }
  }

  /* ---- 3. Banque de questions ---- */

  function renderQuestionsView() {
    const formWrap = document.getElementById("question-editor-panel");
    const listWrap = document.getElementById("question-list-panel");

    if (editingQuestionId !== null) {
      formWrap.classList.remove("hidden");
      listWrap.classList.add("hidden");
      renderQuestionEditor();
      return;
    }

    formWrap.classList.add("hidden");
    listWrap.classList.remove("hidden");

    const domSelect = document.getElementById("qbank-domain-filter");
    domSelect.innerHTML =
      '<option value="all">Tous les domaines</option>' +
      window.APP_CONFIG.domains
        .map(d => '<option value="' + d.id + '">' + d.shortLabel + " - " + window.Store.escapeHtml(d.title) + "</option>")
        .join("");
    domSelect.value = qDomainFilter;

    document.getElementById("btn-reset-q-edits").classList.toggle("hidden", !window.Store.hasLocalQuestionEdits());

    const allQs = window.Store.getAllQuestions();
    const term = qSearch.trim().toLowerCase();
    const filtered = allQs.filter(q => {
      if (qDomainFilter !== "all" && q.domain !== qDomainFilter) return false;
      if (term) {
        const hay = (q.id + " " + q.q + " " + q.notion + " " + q.explanation).toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });

    document.getElementById("qbank-count").textContent = filtered.length + " / " + allQs.length + " question(s)";
    const tbody = document.getElementById("qbank-tbody");
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="center muted" style="padding:20px;">Aucune question trouvée.</td></tr>';
      return;
    }

    tbody.innerHTML = "";
    filtered.forEach(q => {
      const tr = document.createElement("tr");
      const shortQ = q.q.length > 110 ? q.q.slice(0, 110) + "…" : q.q;
      tr.innerHTML =
        '<td class="num muted">#' + q.id + "</td>" +
        '<td><span class="badge">' + window.Store.escapeHtml(q.domain) + "</span></td>" +
        "<td>" + window.Store.escapeHtml(q.notion || "Général") + "</td>" +
        "<td>" + window.Store.escapeHtml(shortQ) + "</td>" +
        '<td class="center"><strong>' + (LETTERS[q.answer] || "?") + "</strong></td>" +
        '<td class="num" style="white-space:nowrap;">' +
        '<button type="button" class="btn btn-secondary btn-sm" data-edit-q="' + q.id + '">Modifier</button> ' +
        '<button type="button" class="btn btn-danger-outline btn-sm" data-del-q="' + q.id + '">Suppr.</button>' +
        "</td>";

      tr.querySelector("[data-edit-q]").addEventListener("click", () => {
        editingQuestionId = q.id;
        render();
      });
      tr.querySelector("[data-del-q]").addEventListener("click", async () => {
        if (!confirm("Supprimer la question #" + q.id + " ?")) return;
        try {
          await apiFetch("/api/teacher/questions/" + q.id, { method: "DELETE" });
          await refreshFromServer();
          showToast("Question #" + q.id + " supprimée.");
        } catch (err) {
          alert(err.message);
        }
      });
      tbody.appendChild(tr);
    });
  }

  function renderQuestionEditor() {
    const isNew = editingQuestionId === "new";
    const existing = isNew ? null : window.Store.getQuestionById(editingQuestionId);
    document.getElementById("q-editor-title").textContent = isNew
      ? "Ajouter une nouvelle question"
      : "Modifier la question #" + existing.id;

    const domSelect = document.getElementById("qe-domain");
    domSelect.innerHTML = window.APP_CONFIG.domains
      .map(d => '<option value="' + d.id + '">' + d.shortLabel + " - " + window.Store.escapeHtml(d.title) + "</option>")
      .join("");
    domSelect.value = existing ? existing.domain : qDomainFilter !== "all" ? qDomainFilter : "D1";
    document.getElementById("qe-notion").value = existing ? existing.notion || "" : "";
    document.getElementById("qe-question").value = existing ? existing.q : "";
    document.getElementById("qe-opt-0").value = existing ? existing.options[0] || "" : "";
    document.getElementById("qe-opt-1").value = existing ? existing.options[1] || "" : "";
    document.getElementById("qe-opt-2").value = existing ? existing.options[2] || "" : "";
    document.getElementById("qe-opt-3").value = existing ? existing.options[3] || "" : "";
    document.getElementById("qe-answer").value = existing ? String(existing.answer) : "0";
    document.getElementById("qe-explanation").value = existing ? existing.explanation || "" : "";
  }

  async function submitQuestionForm(e) {
    e.preventDefault();
    const isNew = editingQuestionId === "new";
    const payload = {
      isNew,
      id: isNew ? null : editingQuestionId,
      domain: document.getElementById("qe-domain").value,
      notion: document.getElementById("qe-notion").value,
      q: document.getElementById("qe-question").value,
      options: [
        document.getElementById("qe-opt-0").value,
        document.getElementById("qe-opt-1").value,
        document.getElementById("qe-opt-2").value,
        document.getElementById("qe-opt-3").value
      ],
      answer: Number(document.getElementById("qe-answer").value),
      explanation: document.getElementById("qe-explanation").value
    };

    try {
      const res = await apiFetch("/api/teacher/questions", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      editingQuestionId = null;
      await refreshFromServer();
      showToast("Question #" + res.question.id + " enregistrée dans D1 (active pour les étudiants).");
    } catch (err) {
      alert(err.message);
    }
  }

  /* ---- Actions CSV, Import JSON, Exemples ---- */

  function exportCsv() {
    const { filtered } = getFilteredSortedStats();
    if (filtered.length === 0) return;
    const csv = window.Store.buildTeacherCsv(filtered);
    window.Store.downloadTextFile("suivi_cdl_etudiants_" + new Date().toISOString().slice(0, 10) + ".csv", csv, "text/csv;charset=utf-8");
    showToast("Export CSV généré (" + filtered.length + " étudiant(s)).");
  }

  function triggerImportFiles() {
    const el = document.getElementById("teacher-import-input");
    el.value = "";
    el.click();
  }

  async function handleImportFiles(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    try {
      const texts = await Promise.all(files.map(f => f.text()));
      const studentsToImport = [];
      texts.forEach(raw => {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.student && parsed.student.name) studentsToImport.push(parsed.student);
        else if (parsed && Array.isArray(parsed.students)) studentsToImport.push(...parsed.students);
      });
      if (studentsToImport.length === 0) throw new Error("Aucune copie étudiante valide trouvée.");
      const res = await apiFetch("/api/teacher/import", {
        method: "POST",
        body: JSON.stringify({ students: studentsToImport })
      });
      await refreshFromServer();
      showToast(res.importedCount + " copie(s) importée(s) dans D1.");
    } catch (err) {
      alert("Erreur d'import : " + err.message);
    }
  }

  async function toggleDemoData() {
    try {
      if (window.Store.hasDemoStudents()) {
        await apiFetch("/api/teacher/demo", { method: "DELETE" });
        selectedStudentId = null;
        await refreshFromServer();
        showToast("Données d'exemple supprimées.");
      } else {
        const demoStudents = window.Store.buildDemoStudentsPayload();
        await apiFetch("/api/teacher/import", {
          method: "POST",
          body: JSON.stringify({ students: demoStudents })
        });
        await refreshFromServer();
        showToast("5 étudiants d'exemple ajoutés dans D1.");
      }
    } catch (err) {
      alert(err.message);
    }
  }

  function exportSelectedDomainJs() {
    const domId = qDomainFilter !== "all" ? qDomainFilter : "D1";
    const content = window.Store.buildDomainJsFileContent(domId);
    const filename = domId.toLowerCase() + ".js";
    window.Store.downloadTextFile(filename, content, "application/javascript;charset=utf-8");
    showToast("Fichier " + filename + " exporté.");
  }

  function init() {
    if (window.Store && window.Store.initSiteLogo) {
      window.Store.initSiteLogo("site-logo");
    }
    document.getElementById("teacher-login-form").addEventListener("submit", submitLogin);
    document.getElementById("btn-teacher-logout").addEventListener("click", logout);
    document.getElementById("btn-teacher-refresh").addEventListener("click", async () => {
      try {
        await refreshFromServer();
        showToast("Données actualisées.");
      } catch (err) {
        alert(err.message);
      }
    });

    document.getElementById("subtab-students").addEventListener("click", () => {
      activeSubTab = "students";
      selectedStudentId = null;
      editingQuestionId = null;
      render();
    });
    document.getElementById("subtab-questions").addEventListener("click", () => {
      activeSubTab = "questions";
      selectedStudentId = null;
      editingQuestionId = null;
      render();
    });

    document.getElementById("teacher-search").addEventListener("input", e => {
      searchQuery = e.target.value;
      renderStudentsDashboard();
    });
    document.getElementById("teacher-status-filter").addEventListener("change", e => {
      statusFilter = e.target.value;
      renderStudentsDashboard();
    });
    document.getElementById("teacher-sort").addEventListener("change", e => {
      sortBy = e.target.value;
      renderStudentsDashboard();
    });

    document.getElementById("btn-export-csv").addEventListener("click", exportCsv);
    document.getElementById("btn-import-json").addEventListener("click", triggerImportFiles);
    document.getElementById("teacher-import-input").addEventListener("change", handleImportFiles);
    document.getElementById("btn-toggle-demo").addEventListener("click", toggleDemoData);

    document.getElementById("btn-back-students").addEventListener("click", () => {
      selectedStudentId = null;
      render();
    });
    document.getElementById("btn-delete-student").addEventListener("click", deleteCurrentStudent);

    ["all", "wrong", "correct"].forEach(mode => {
      document.getElementById("btn-det-res-" + mode).addEventListener("click", () => {
        detailResultFilter = mode;
        const s = window.Store.getStudentById(selectedStudentId);
        if (s) renderStudentAnswersTable(window.Store.computeStudentStats(s));
      });
    });

    document.getElementById("detail-filter-domain").addEventListener("change", e => {
      detailDomainFilter = e.target.value;
      detailNotionFilter = "all";
      const s = window.Store.getStudentById(selectedStudentId);
      if (s) renderStudentAnswersTable(window.Store.computeStudentStats(s));
    });
    document.getElementById("detail-filter-notion").addEventListener("change", e => {
      detailNotionFilter = e.target.value;
      const s = window.Store.getStudentById(selectedStudentId);
      if (s) renderStudentAnswersTable(window.Store.computeStudentStats(s));
    });

    document.getElementById("qbank-search").addEventListener("input", e => {
      qSearch = e.target.value;
      renderQuestionsView();
    });
    document.getElementById("qbank-domain-filter").addEventListener("change", e => {
      qDomainFilter = e.target.value;
      renderQuestionsView();
    });
    document.getElementById("btn-add-question").addEventListener("click", () => {
      editingQuestionId = "new";
      render();
    });
    document.getElementById("btn-export-domain-js").addEventListener("click", exportSelectedDomainJs);
    document.getElementById("btn-reset-q-edits").addEventListener("click", async () => {
      if (!confirm("Réinitialiser la banque sur les fichiers d1.js à d6.js ?")) return;
      try {
        await apiFetch("/api/teacher/questions/reset", { method: "POST" });
        await refreshFromServer();
        showToast("Banque réinitialisée.");
      } catch (err) {
        alert(err.message);
      }
    });
    document.getElementById("question-editor-form").addEventListener("submit", submitQuestionForm);
    document.getElementById("btn-cancel-q-edit").addEventListener("click", () => {
      editingQuestionId = null;
      render();
    });

    checkExistingSession();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
`;
