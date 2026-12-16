/**
 * Vue "Mon suivi" côté étudiant : historique et pourcentages par domaine.
 */
window.ProgressUI = (function () {
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function formatElapsed(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function scoreTone(scorePct, threshold) {
    if (scorePct === null || scorePct === undefined) return "";
    if (scorePct >= threshold) return "is-ok";
    if (scorePct >= 70) return "is-warn";
    return "is-ko";
  }

  function render() {
    const guestEl = document.getElementById("progress-guest-state");
    const contentEl = document.getElementById("progress-content");
    const subtitleEl = document.getElementById("progress-subtitle");
    if (!guestEl || !contentEl) return;

    const cur = window.Store.getCurrentStudent();
    if (!cur) {
      guestEl.classList.remove("hidden");
      contentEl.classList.add("hidden");
      if (subtitleEl) {
        subtitleEl.textContent = "Consultez votre taux de réussite et votre avancement sur les 6 domaines.";
      }
      return;
    }

    guestEl.classList.add("hidden");
    contentEl.classList.remove("hidden");
    if (subtitleEl) {
      const userSuffix = cur.username ? ` (@${cur.username})` : "";
      subtitleEl.textContent = `Historique de ${cur.name || "l'étudiant"}${userSuffix} synchronisé avec votre session.`;
    }

    const st = window.Store.computeStudentStats(cur);
    const passThreshold = (window.APP_CONFIG && window.APP_CONFIG.passThreshold) || 85;

    const kpiScore = document.getElementById("prog-kpi-score");
    const kpiCov = document.getElementById("prog-kpi-coverage");
    const kpiSess = document.getElementById("prog-kpi-sessions");
    const kpiStatus = document.getElementById("prog-kpi-status");

    if (kpiScore) kpiScore.textContent = st.globalScorePct !== null ? `${st.globalScorePct} %` : "-";
    if (kpiCov) kpiCov.textContent = `${st.globalProgressPct} % (${st.globalAnswered}/${st.globalTotal})`;
    if (kpiSess) kpiSess.textContent = String(st.attemptCount);
    if (kpiStatus) {
      kpiStatus.replaceChildren();
      const cls = st.status.badgeClass ? `badge ${st.status.badgeClass}` : "badge";
      kpiStatus.appendChild(createEl("span", cls, st.status.label));
    }

    const tbody = document.getElementById("prog-domains-tbody");
    if (tbody) {
      tbody.replaceChildren();
      st.domainStats.forEach(ds => {
        const tr = document.createElement("tr");

        const tdName = document.createElement("td");
        tdName.appendChild(createEl("div", "cell-main", `Domaine ${ds.num} - ${ds.title}`));
        tr.appendChild(tdName);

        const tdProg = document.createElement("td");
        const barWrap = createEl("div", "prog-bar-cell");
        const track = createEl("div", "prog-bar-track");
        const fillTone = ds.answered > 0 ? scoreTone(ds.scorePct, passThreshold) : "";
        const fill = createEl("div", fillTone ? `mini-bar-fill prog-bar-fill ${fillTone}` : "prog-bar-fill");
        fill.style.width = `${ds.progressPct}%`;
        track.appendChild(fill);
        barWrap.appendChild(track);
        barWrap.appendChild(createEl("span", "num", `${ds.progressPct} % (${ds.answered}/${ds.total})`));
        tdProg.appendChild(barWrap);
        tr.appendChild(tdProg);

        const tdScore = createEl("td", "num");
        if (ds.answered > 0 && ds.scorePct !== null) {
          const textCls = ds.scorePct >= passThreshold ? "text-ok" : ds.scorePct >= 70 ? "text-warn" : "text-ko";
          tdScore.appendChild(createEl("div", textCls, `${ds.scorePct} %`));
          tdScore.appendChild(createEl("div", "cell-sub", `${ds.correct}/${ds.answered} bonnes`));
        } else {
          tdScore.textContent = "-";
        }
        tr.appendChild(tdScore);

        const tdStatus = createEl("td", "num");
        let badgeLabel = "Non commencé";
        let badgeCls = "badge";
        if (ds.answered > 0) {
          if (ds.scorePct >= passThreshold) {
            badgeLabel = "Maîtrisé";
            badgeCls = "badge badge-ok";
          } else if (ds.scorePct >= 70) {
            badgeLabel = "En cours";
            badgeCls = "badge badge-warn";
          } else {
            badgeLabel = "À renforcer";
            badgeCls = "badge badge-ko";
          }
        }
        tdStatus.appendChild(createEl("span", badgeCls, badgeLabel));
        tr.appendChild(tdStatus);

        tbody.appendChild(tr);
      });
    }

    const notionsList = document.getElementById("prog-notions-list");
    const notionsEmpty = document.getElementById("prog-notions-empty");
    if (notionsList && notionsEmpty) {
      notionsList.replaceChildren();
      const topNotions = (st.blockingNotions || []).slice(0, 6);
      if (topNotions.length === 0) {
        notionsEmpty.classList.remove("hidden");
      } else {
        notionsEmpty.classList.add("hidden");
        topNotions.forEach(n => {
          const li = createEl("li", "blocker-item");
          const left = document.createElement("div");
          left.appendChild(createEl("div", "blocker-name", n.notion));
          left.appendChild(createEl("div", "blocker-meta", `${n.domain} • ${n.correct}/${n.answered} réussies`));
          li.appendChild(left);
          const bCls = n.scorePct < 70 ? "badge badge-ko" : "badge badge-warn";
          li.appendChild(createEl("span", bCls, `${n.scorePct} %`));
          notionsList.appendChild(li);
        });
      }
    }

    const attemptsBody = document.getElementById("prog-attempts-tbody");
    const attemptsEmpty = document.getElementById("prog-attempts-empty");
    if (attemptsBody && attemptsEmpty) {
      attemptsBody.replaceChildren();
      const recent = (cur.attempts || []).slice(0, 15);
      if (recent.length === 0) {
        attemptsEmpty.classList.remove("hidden");
      } else {
        attemptsEmpty.classList.add("hidden");
        recent.forEach(a => {
          const tr = document.createElement("tr");
          tr.appendChild(createEl("td", "num", window.Store.formatDateTime(a.date)));
          tr.appendChild(createEl("td", null, a.title || "-"));

          const tdSc = createEl("td", "num");
          const cls = a.scorePct >= passThreshold ? "text-ok" : a.scorePct >= 70 ? "text-warn" : "text-ko";
          tdSc.appendChild(createEl("span", cls, `${a.scorePct} %`));
          tdSc.appendChild(createEl("span", "cell-sub", ` (${a.correctCount}/${a.total})`));
          tr.appendChild(tdSc);

          tr.appendChild(createEl("td", "num", formatElapsed(a.elapsedSec)));
          attemptsBody.appendChild(tr);
        });
      }
    }
  }

  return { render };
})();
