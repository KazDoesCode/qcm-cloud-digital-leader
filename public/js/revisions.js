/**
 * Interface de révision et lexique bilingue (Fiches express + Sigles officiels).
 */
window.RevisionsUI = (function () {
  let activeTab = "domains";
  let searchTerm = "";
  let domainFilter = "ALL";
  let initialized = false;

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function matchesQuery(fields, query) {
    if (!query) return true;
    const q = normalizeText(query);
    return fields.some(f => normalizeText(f).includes(q));
  }

  function renderNotice() {
    const data = window.REVISIONS_DATA;
    const box = document.getElementById("rev-bilingual-alert");
    if (!box || !data || !data.bilingualNotice) return;
    box.replaceChildren();
    box.appendChild(createEl("strong", null, data.bilingualNotice.title));
    box.appendChild(createEl("span", null, data.bilingualNotice.text));
  }

  function renderDomainsTab(container, data) {
    const sheets = (data.domainSheets || []).filter(s => {
      if (domainFilter !== "ALL" && s.id !== domainFilter) return false;
      const corpus = [
        s.title,
        s.goldenRule,
        s.classicTrap,
        ...s.concepts.map(c => c.label + " " + c.text),
        ...s.products.map(p => p.label + " " + p.text)
      ];
      return matchesQuery(corpus, searchTerm);
    });

    if (sheets.length === 0) {
      container.appendChild(createEl("div", "empty-state", "Aucune fiche ne correspond à votre filtre."));
      return;
    }

    for (const sheet of sheets) {
      const card = createEl("div", "rev-card");
      card.appendChild(createEl("div", "rev-card-title", sheet.title));

      card.appendChild(createEl("div", "rev-section-label", "Concepts clés"));
      const conceptList = createEl("ul", "rev-list");
      for (const item of sheet.concepts) {
        const li = createEl("li");
        li.appendChild(createEl("strong", null, item.label + " : "));
        li.appendChild(document.createTextNode(item.text));
        conceptList.appendChild(li);
      }
      card.appendChild(conceptList);

      if (sheet.hierarchyDiagram) {
        card.appendChild(createEl("pre", "rev-diagram", sheet.hierarchyDiagram));
      }

      card.appendChild(createEl("div", "rev-section-label", "Produits & Notions Google Cloud"));
      const prodList = createEl("ul", "rev-list");
      for (const item of sheet.products) {
        const li = createEl("li");
        li.appendChild(createEl("strong", null, item.label + " : "));
        li.appendChild(document.createTextNode(item.text));
        prodList.appendChild(li);
      }
      card.appendChild(prodList);

      const goldenBox = createEl("div", "rev-golden-box");
      const r1 = createEl("div");
      r1.appendChild(createEl("strong", null, "Règle d'or : "));
      r1.appendChild(document.createTextNode(sheet.goldenRule));
      const r2 = createEl("div");
      r2.appendChild(createEl("strong", null, "Piège classique : "));
      r2.appendChild(document.createTextNode(sheet.classicTrap));
      goldenBox.appendChild(r1);
      goldenBox.appendChild(r2);
      card.appendChild(goldenBox);

      container.appendChild(card);
    }
  }

  function renderDuelsTab(container, data) {
    const duels = (data.duels || []).filter(d =>
      matchesQuery([d.a, d.b, d.diff], searchTerm)
    );
    if (duels.length === 0) {
      container.appendChild(createEl("div", "empty-state", "Aucun duel ne correspond à votre recherche."));
      return;
    }

    const grid = createEl("div", "rev-duel-grid");
    for (const duel of duels) {
      const card = createEl("div", "rev-duel-card");
      const head = createEl("div", "rev-duel-head");
      head.appendChild(createEl("span", "rev-sigle-badge", "#" + duel.num));
      head.appendChild(createEl("span", null, duel.a));
      head.appendChild(createEl("span", "rev-duel-vs", "VS"));
      head.appendChild(createEl("span", null, duel.b));
      card.appendChild(head);
      card.appendChild(createEl("div", "muted", duel.diff));
      grid.appendChild(card);
    }
    container.appendChild(grid);
  }

  function renderReflexesTab(container, data) {
    const items = (data.reflexes || []).filter(r =>
      matchesQuery([r.clue, r.target], searchTerm)
    );
    if (items.length === 0) {
      container.appendChild(createEl("div", "empty-state", "Aucun réflexe ne correspond à votre recherche."));
      return;
    }

    const wrap = createEl("div", "table-wrap");
    const table = createEl("table", "data-table");
    const thead = createEl("thead");
    const hr = createEl("tr");
    hr.appendChild(createEl("th", null, "Indice / Mot-clé dans l'énoncé"));
    hr.appendChild(createEl("th", null, "Produit ou Concept à sélectionner"));
    thead.appendChild(hr);
    table.appendChild(thead);

    const tbody = createEl("tbody");
    for (const item of items) {
      const tr = createEl("tr");
      tr.appendChild(createEl("td", null, item.clue));
      const tdTarget = createEl("td");
      tdTarget.appendChild(createEl("strong", null, item.target));
      tr.appendChild(tdTarget);
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    wrap.appendChild(table);
    container.appendChild(wrap);
  }

  function renderTablesTab(container, data) {
    const tables = (data.comparisonTables || []).filter(t => {
      const corpus = [t.title, ...t.headers, ...t.rows.flat()];
      return matchesQuery(corpus, searchTerm);
    });
    if (tables.length === 0) {
      container.appendChild(createEl("div", "empty-state", "Aucun tableau ne correspond à votre recherche."));
      return;
    }

    for (const tblData of tables) {
      const card = createEl("div", "rev-card");
      card.appendChild(createEl("div", "rev-card-title", tblData.title));
      const wrap = createEl("div", "table-wrap");
      const table = createEl("table", "data-table");

      const thead = createEl("thead");
      const hr = createEl("tr");
      for (const h of tblData.headers) hr.appendChild(createEl("th", null, h));
      thead.appendChild(hr);
      table.appendChild(thead);

      const tbody = createEl("tbody");
      for (const row of tblData.rows) {
        const tr = createEl("tr");
        row.forEach((cell, idx) => {
          const td = createEl("td");
          if (idx === 0) td.appendChild(createEl("strong", null, cell));
          else td.textContent = cell;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      wrap.appendChild(table);
      card.appendChild(wrap);
      container.appendChild(card);
    }
  }

  function renderAcronymsTab(container, data) {
    const items = (data.acronyms || []).filter(a => {
      if (domainFilter !== "ALL" && a.domain !== domainFilter) return false;
      return matchesQuery([a.sigle, a.en, a.fr, a.desc, a.domain], searchTerm);
    });

    if (items.length === 0) {
      container.appendChild(createEl("div", "empty-state", "Aucun sigle ne correspond à votre recherche."));
      return;
    }

    const countNote = createEl("div", "muted", items.length + " sigle(s) affiché(s)");
    countNote.style.marginBottom = "10px";
    container.appendChild(countNote);

    const wrap = createEl("div", "table-wrap");
    const table = createEl("table", "data-table");
    const thead = createEl("thead");
    const hr = createEl("tr");
    hr.appendChild(createEl("th", null, "Dom."));
    hr.appendChild(createEl("th", null, "Sigle"));
    hr.appendChild(createEl("th", null, "Signification Anglais"));
    hr.appendChild(createEl("th", null, "Traduction Française"));
    hr.appendChild(createEl("th", null, "Définition & Exemple d'examen"));
    thead.appendChild(hr);
    table.appendChild(thead);

    const tbody = createEl("tbody");
    for (const item of items) {
      const tr = createEl("tr");
      tr.appendChild(createEl("td", "num", item.domain));
      const tdSigle = createEl("td");
      tdSigle.appendChild(createEl("span", "rev-sigle-badge", item.sigle));
      tr.appendChild(tdSigle);
      tr.appendChild(createEl("td", null, item.en));
      tr.appendChild(createEl("td", null, item.fr));
      tr.appendChild(createEl("td", null, item.desc));
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    wrap.appendChild(table);
    container.appendChild(wrap);
  }

  function renderGlossaryTab(container, data) {
    const items = (data.glossary || []).filter(g =>
      matchesQuery([g.term, g.def], searchTerm)
    );
    if (items.length === 0) {
      container.appendChild(createEl("div", "empty-state", "Aucun terme ne correspond à votre recherche."));
      return;
    }

    const grid = createEl("div", "rev-glossary-grid");
    for (const item of items) {
      const row = createEl("div", "rev-glossary-item");
      row.appendChild(createEl("strong", null, item.term + " : "));
      row.appendChild(document.createTextNode(item.def));
      grid.appendChild(row);
    }
    container.appendChild(grid);
  }

  function render() {
    const data = window.REVISIONS_DATA;
    const container = document.getElementById("revisions-content");
    const domainSelect = document.getElementById("rev-domain-filter");
    if (!container || !data) return;

    if (domainSelect) {
      const showDomainFilter = activeTab === "domains" || activeTab === "acronyms";
      domainSelect.classList.toggle("hidden", !showDomainFilter);
    }

    container.replaceChildren();
    if (activeTab === "domains") renderDomainsTab(container, data);
    else if (activeTab === "duels") renderDuelsTab(container, data);
    else if (activeTab === "reflexes") renderReflexesTab(container, data);
    else if (activeTab === "tables") renderTablesTab(container, data);
    else if (activeTab === "acronyms") renderAcronymsTab(container, data);
    else if (activeTab === "glossary") renderGlossaryTab(container, data);
  }

  function setTab(tab) {
    activeTab = tab;
    const btns = document.querySelectorAll("#rev-subtabs .subtab-btn");
    btns.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-rev-tab") === tab);
    });
    render();
  }

  function init() {
    if (initialized) {
      render();
      return;
    }
    initialized = true;
    renderNotice();

    const tabBtns = document.querySelectorAll("#rev-subtabs .subtab-btn");
    tabBtns.forEach(btn => {
      btn.addEventListener("click", () => setTab(btn.getAttribute("data-rev-tab") || "domains"));
    });

    const searchInput = document.getElementById("rev-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchTerm = searchInput.value || "";
        render();
      });
    }

    const domainSelect = document.getElementById("rev-domain-filter");
    if (domainSelect) {
      domainSelect.addEventListener("change", () => {
        domainFilter = domainSelect.value || "ALL";
        render();
      });
    }

    render();
  }

  return { init, render, setTab };
})();
