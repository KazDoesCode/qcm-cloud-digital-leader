/**
 * Point d'entrée de l'interface d'entraînement QCM.
 */
(function () {
  let toastTimer = null;

  function showToast(message) {
    const el = document.getElementById("app-toast");
    if (!el) return;
    el.textContent = message;
    el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 3200);
  }

  function setAuthMode(mode) {
    const loginTab = document.getElementById("tab-student-login");
    const regTab = document.getElementById("tab-student-register");
    const loginForm = document.getElementById("student-login-form");
    const regForm = document.getElementById("student-register-form");
    const errEl = document.getElementById("student-auth-error");

    const isLogin = mode === "login";
    if (loginTab) loginTab.classList.toggle("active", isLogin);
    if (regTab) regTab.classList.toggle("active", !isLogin);
    if (loginForm) loginForm.classList.toggle("hidden", !isLogin);
    if (regForm) regForm.classList.toggle("hidden", isLogin);
    if (errEl) errEl.classList.add("hidden");
  }

  function showAuthError(msg) {
    const errEl = document.getElementById("student-auth-error");
    if (!errEl) return;
    errEl.textContent = msg;
    errEl.classList.remove("hidden");
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    const userEl = document.getElementById("login-username");
    const pinEl = document.getElementById("login-pin");
    const btn = document.getElementById("btn-student-login");
    const errEl = document.getElementById("student-auth-error");

    if (errEl) errEl.classList.add("hidden");
    if (btn) btn.disabled = true;

    try {
      await window.Store.loginStudent({
        username: userEl ? userEl.value : "",
        pin: pinEl ? pinEl.value : ""
      });
      if (pinEl) pinEl.value = "";
      window.QuizUI.renderHome();
      showToast("Connexion réussie.");
    } catch (err) {
      showAuthError(err.message);
      if (pinEl) {
        pinEl.value = "";
        pinEl.focus();
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    const userEl = document.getElementById("reg-username");
    const firstEl = document.getElementById("reg-firstname");
    const lastEl = document.getElementById("reg-lastname");
    const pinEl = document.getElementById("reg-pin");
    const btn = document.getElementById("btn-student-register");
    const errEl = document.getElementById("student-auth-error");

    if (errEl) errEl.classList.add("hidden");
    if (btn) btn.disabled = true;

    try {
      await window.Store.registerStudent({
        username: userEl ? userEl.value : "",
        firstName: firstEl ? firstEl.value : "",
        lastName: lastEl ? lastEl.value : "",
        pin: pinEl ? pinEl.value : ""
      });
      if (pinEl) pinEl.value = "";
      window.QuizUI.renderHome();
      showToast("Compte créé. Vous êtes connecté.");
    } catch (err) {
      showAuthError(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function handleLogout() {
    if (window.QuizUI.hasActiveSession()) {
      if (!confirm("Se déconnecter et quitter le test en cours ?")) return;
      window.QuizUI.goHome(true);
    }
    await window.Store.logoutStudent();
    window.QuizUI.renderHome();
    showToast("Déconnecté.");
  }

  function setMainView(view) {
    const viewStudent = document.getElementById("view-student");
    const viewRevisions = document.getElementById("view-revisions");
    const tabQcm = document.getElementById("nav-tab-qcm");
    const tabRev = document.getElementById("nav-tab-revisions");
    const isRevisions = view === "revisions";

    if (viewStudent) viewStudent.classList.toggle("hidden", isRevisions);
    if (viewRevisions) viewRevisions.classList.toggle("hidden", !isRevisions);
    if (tabQcm) tabQcm.classList.toggle("active", !isRevisions);
    if (tabRev) tabRev.classList.toggle("active", isRevisions);

    if (isRevisions && window.RevisionsUI) {
      window.RevisionsUI.init();
    }
  }

  async function init() {
    if (window.Store && window.Store.initSiteLogo) {
      window.Store.initSiteLogo("site-logo");
    }

    if (window.APP_CONFIG) {
      document.title = window.APP_CONFIG.appTitle || document.title;
      const titleEl = document.getElementById("site-title");
      const subEl = document.getElementById("site-sub");
      if (titleEl) titleEl.textContent = window.APP_CONFIG.appTitle;
      if (subEl) subEl.textContent = window.APP_CONFIG.appSubtitle;
      if (window.APP_CONFIG.certificationUrl) {
        ["certif-header-link", "certif-badge-link", "certif-rev-link"].forEach(id => {
          const link = document.getElementById(id);
          if (link) link.href = window.APP_CONFIG.certificationUrl;
        });
      }
    }

    document.getElementById("nav-tab-qcm").addEventListener("click", () => setMainView("qcm"));
    document.getElementById("nav-tab-revisions").addEventListener("click", () => setMainView("revisions"));

    document.getElementById("tab-student-login").addEventListener("click", () => setAuthMode("login"));
    document.getElementById("tab-student-register").addEventListener("click", () => setAuthMode("register"));
    document.getElementById("student-login-form").addEventListener("submit", handleLoginSubmit);
    document.getElementById("student-register-form").addEventListener("submit", handleRegisterSubmit);
    document.getElementById("btn-student-logout").addEventListener("click", handleLogout);

    document.getElementById("btn-export-student-copy").addEventListener("click", () => {
      window.QuizUI.exportCurrentStudentCopy();
    });

    document.getElementById("btn-start-exam").addEventListener("click", () => window.QuizUI.startFullExam());
    document.getElementById("btn-mix-toggle-all").addEventListener("click", () => window.QuizUI.toggleAllMixDomains());
    document.getElementById("btn-start-custom-mix").addEventListener("click", () => window.QuizUI.startCustomMix());
    document.getElementById("btn-retry-wrong").addEventListener("click", () => window.QuizUI.startWrongPool());
    document.getElementById("btn-quiz-quit").addEventListener("click", () => window.QuizUI.goHome(false));
    document.getElementById("btn-flag").addEventListener("click", () => window.QuizUI.toggleFlag());
    document.getElementById("btn-prev").addEventListener("click", () => window.QuizUI.moveQuestion(-1));
    document.getElementById("btn-next").addEventListener("click", () => window.QuizUI.moveQuestion(1));
    document.getElementById("btn-check").addEventListener("click", () => window.QuizUI.checkCurrent());
    document.getElementById("btn-submit").addEventListener("click", () => window.QuizUI.finishQuiz(false));
    document.getElementById("btn-restart-same").addEventListener("click", () => window.QuizUI.restartSame());
    document.getElementById("btn-results-home").addEventListener("click", () => window.QuizUI.goHome(true));
    document.getElementById("btn-results-export").addEventListener("click", () => window.QuizUI.exportCurrentStudentCopy());
    document.getElementById("btn-rev-all").addEventListener("click", () => window.QuizUI.filterReview("all"));
    document.getElementById("btn-rev-wrong").addEventListener("click", () => window.QuizUI.filterReview("wrong"));

    // Charger les éventuelles questions ajoutées/modifiées côté serveur (D1) et vérifier la session étudiant
    await Promise.all([
      window.Store.loadServerQuestionOverrides(),
      window.Store.checkStudentSession()
    ]);

    window.QuizUI.renderHome();
  }

  window.StudentApp = { showToast };
  document.addEventListener("DOMContentLoaded", init);
})();
