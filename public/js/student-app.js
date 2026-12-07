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
    }

    const nameInput = document.getElementById("student-name-input");
    if (nameInput) {
      nameInput.addEventListener("change", () => window.QuizUI.onStudentNameChange());
      nameInput.addEventListener("blur", () => window.QuizUI.onStudentNameChange());
      nameInput.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          e.preventDefault();
          nameInput.blur();
        }
      });
    }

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

    // Charger les éventuelles questions ajoutées/modifiées côté serveur (D1)
    const synced = await window.Store.loadServerQuestionOverrides();
    const pill = document.getElementById("sync-status-pill");
    if (pill) {
      pill.textContent = synced ? "Suivi connecté" : "Mode local";
    }

    window.QuizUI.renderHome();
  }

  window.StudentApp = { showToast };
  document.addEventListener("DOMContentLoaded", init);
})();
