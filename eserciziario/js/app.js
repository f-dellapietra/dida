/* Eserciziario di Istituzioni di Matematica.
 * Pagina statica: indice delle schede, pagine delle schede con i filtri, singolo esercizio,
 * ricerca, simulazioni a tempo, guida. I progressi restano nel localStorage del browser.
 * I dati (data/*.js) sono generati da strumenti/genera_eserciziario.py a partire dalle schede LaTeX.
 */
(function () {
  "use strict";

  var IDX = window.INDICE;
  var CHIAVE_ARCHIVIO = "istmat-eserciziario-v1";
  var LIVELLI = { 1: "base", 2: "standard", 3: "impegnativo" };
  var FILTRI = [
    ["tutti", "Tutti"],
    ["base", "●○○ Base"],
    ["standard", "●●○ Standard"],
    ["impegnativi", "●●● Impegnativi"],
    ["dafare", "Da fare"],
    ["rivedere", "Da rivedere"],
    ["risolti", "Risolti"]
  ];
  var MACRO = {
    "\\R": "\\mathbb R", "\\N": "\\mathbb N", "\\Z": "\\mathbb Z", "\\Q": "\\mathbb Q",
    "\\eps": "\\varepsilon", "\\de": "\\partial", "\\ds": "\\displaystyle",
    "\\abs": "\\left\\vert#1\\right\\vert", "\\norm": "\\left\\Vert#1\\right\\Vert"
  };

  var app = document.getElementById("app");
  var timerSim = null;

  // ------------------------------------------------------------ archivio locale
  function leggiArchivio() {
    try {
      var x = JSON.parse(localStorage.getItem(CHIAVE_ARCHIVIO) || "{}");
      return { stato: x.stato || {}, note: x.note || {} };
    } catch (e) { return { stato: {}, note: {} }; }
  }
  var ARCH = leggiArchivio();
  function salva() {
    try { localStorage.setItem(CHIAVE_ARCHIVIO, JSON.stringify(ARCH)); } catch (e) { /* niente */ }
  }
  function stato(id) { return ARCH.stato[id] || ""; }
  function impostaStato(id, v) {
    if (v) ARCH.stato[id] = v; else delete ARCH.stato[id];
    salva();
  }

  // ------------------------------------------------------------ utilità
  function el(tag, attr, html) {
    var e = document.createElement(tag);
    if (attr) Object.keys(attr).forEach(function (k) {
      if (k === "class") e.className = attr[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attr[k]);
      else e.setAttribute(k, attr[k]);
    });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function rendiMath(nodo) {
    if (window.renderMathInElement) {
      window.renderMathInElement(nodo, {
        delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
        macros: MACRO, throwOnError: false, strict: "ignore"
      });
    }
  }
  function capitoloDa(chiave) {
    for (var i = 0; i < IDX.capitoli.length; i++) if (IDX.capitoli[i].key === chiave) return IDX.capitoli[i];
    return null;
  }
  function esercizio(id) {
    var p = id.lastIndexOf("-");
    var cap = id.slice(0, p), n = +id.slice(p + 1);
    var lista = window.ESERCIZI[cap] || [];
    return lista[n - 1] || null;
  }
  function capDiId(id) { return id.slice(0, id.lastIndexOf("-")); }
  function etichetta(id) { var p = id.lastIndexOf("-"); return id.slice(0, p) + "." + id.slice(p + 1); }
  function dots(k) {
    if (!k) return "";
    return '<span class="dots" title="livello ' + LIVELLI[k] + '">' + "●".repeat(k) + "○".repeat(3 - k) + "</span>";
  }
  function contaRisolti(lista) {
    var r = 0; lista.forEach(function (e) { if (stato(e.id) === "ok") r++; }); return r;
  }
  function barra(fatti, tot) {
    var p = tot ? Math.round(100 * fatti / tot) : 0;
    return '<div class="bar" role="progressbar" aria-valuenow="' + p + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + p + '%"></span></div>';
  }
  function testoPiano(html) {
    return html.replace(/<[^>]+>/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/[{}$^_]/g, " ")
      .replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").toLowerCase();
  }
  function scorriIn(alto) { if (alto) window.scrollTo(0, 0); }
  function fermaTimer() { if (timerSim) { clearInterval(timerSim); timerSim = null; } }

  // promemoria e avvertenze della sezione di un esercizio (e quelli della scheda, se la sezione non ne ha)
  function promemoriaDi(id) {
    var cap = capitoloDa(capDiId(id)), e = esercizio(id);
    if (!cap || !e) return [];
    var out = [];
    if (e.sec > 0) {
      cap.sections[e.sec - 1].items.forEach(function (it) {
        if (it.k === "box" || it.k === "attenzione") out.push(it);
      });
    }
    if (!out.length) cap.intro.forEach(function (it) {
      if (it.k === "box" && /Promemoria/i.test(it.title)) out.push(it);
    });
    return out;
  }
  function boxHtml(it) {
    if (it.k === "attenzione") return '<aside class="box warn">' + it.html + "</aside>";
    return '<aside class="box"><h3>' + it.title + "</h3>" + it.html + "</aside>";
  }

  // ------------------------------------------------------------ scheda dell'esercizio
  /* modo: "studio" (normale), "sim" (simulazione: niente soluzione fino alla consegna) */
  function cardEsercizio(id, opz) {
    opz = opz || {};
    var e = esercizio(id);
    var st = stato(id);
    var art = el("article", { class: "card ex" + (st ? " st-" + st : ""), id: "ex-" + id });
    var testa = '<header class="ex-head">' +
      (opz.etichettaSim ? '<span class="sim-lab">' + esc(opz.etichettaSim) + "</span>" : "") +
      '<a class="ex-num" href="#es/' + id + '">Esercizio ' + etichetta(id) + "</a>" + dots(e.level) +
      (e.sub ? '<span class="pill">' + e.sub + "</span>" : "") +
      '<span class="status">' + (st === "ok" ? "✓ risolto" : st === "ko" ? "da rivedere" : "") + "</span></header>";
    art.innerHTML = testa + '<div class="ex-text">' + e.text + "</div>";
    var strumenti = el("div", { class: "tools" });
    var aree = el("div", { class: "aree" });
    art.appendChild(strumenti);
    art.appendChild(aree);

    // la tua risposta
    var areaRisp = el("div", { class: "risposta", hidden: "" });
    var ta = el("textarea", { rows: "3", placeholder: "Scrivi qui il tuo risultato. Per le formule si può usare la notazione LaTeX fra dollari, per esempio $\\frac{1}{2}$ oppure $x\\le 3$." });
    ta.value = ARCH.note[id] || "";
    var anteprima = el("div", { class: "anteprima" });
    function aggiornaAnteprima() {
      anteprima.textContent = ta.value;
      if (ta.value.trim()) rendiMath(anteprima);
    }
    ta.addEventListener("input", function () {
      if (ta.value.trim()) ARCH.note[id] = ta.value; else delete ARCH.note[id];
      salva(); aggiornaAnteprima();
    });
    areaRisp.appendChild(el("label", { class: "lab-risp" }, "La tua risposta (resta salvata in questo browser):"));
    areaRisp.appendChild(ta);
    areaRisp.appendChild(anteprima);
    aree.appendChild(areaRisp);
    var bRisp = el("button", { type: "button", class: "btn ghost", onclick: function () {
      areaRisp.hidden = !areaRisp.hidden;
      if (!areaRisp.hidden) { aggiornaAnteprima(); ta.focus(); }
    } }, "✎ La tua risposta");
    strumenti.appendChild(bRisp);
    if (ta.value.trim()) { areaRisp.hidden = false; aggiornaAnteprima(); }

    // promemoria
    var prom = promemoriaDi(id);
    if (prom.length) {
      var areaProm = el("div", { class: "prom", hidden: "" });
      aree.appendChild(areaProm);
      strumenti.appendChild(el("button", { type: "button", class: "btn ghost", onclick: function () {
        if (!areaProm.innerHTML) { areaProm.innerHTML = prom.map(boxHtml).join(""); rendiMath(areaProm); }
        areaProm.hidden = !areaProm.hidden;
      } }, "Promemoria"));
    }

    // soluzione
    var passi = e.steps || [];
    var areaSol = el("div", { class: "sol", hidden: "" });
    var lista = el("ol", { class: passi.length > 1 ? "passi" : "passi uno" });
    areaSol.appendChild(el("h4", null, "Soluzione"));
    areaSol.appendChild(lista);
    var bAvanti = el("button", { type: "button", class: "btn" });
    var autoval = el("div", { class: "autoval", hidden: "" });
    autoval.innerHTML = "<span>Com'è andata?</span>";
    var bOk = el("button", { type: "button", class: "btn ok", onclick: function () { segna("ok"); } }, "L'ho risolto");
    var bKo = el("button", { type: "button", class: "btn ko", onclick: function () { segna("ko"); } }, "Devo rivederlo");
    autoval.appendChild(bOk); autoval.appendChild(bKo);
    areaSol.appendChild(bAvanti);
    areaSol.appendChild(autoval);
    aree.appendChild(areaSol);
    var mostrati = 0;
    function segna(v) {
      impostaStato(id, v);
      art.className = "card ex st-" + v;
      art.querySelector(".status").textContent = v === "ok" ? "✓ risolto" : "da rivedere";
      if (opz.dopoSegna) opz.dopoSegna();
    }
    function mostra(fino) {
      areaSol.hidden = false;
      while (mostrati < Math.min(fino, passi.length)) {
        var li = el("li", null, passi[mostrati]);
        lista.appendChild(li);
        rendiMath(li);
        mostrati++;
      }
      if (mostrati < passi.length) {
        bAvanti.hidden = false;
        bAvanti.textContent = "Passo successivo (" + (mostrati + 1) + "/" + passi.length + ")";
      } else {
        bAvanti.hidden = true;
        autoval.hidden = false;
        if (!stato(id)) { impostaStato(id, "seen"); }
      }
    }
    bAvanti.addEventListener("click", function () { mostra(mostrati + 1); });
    var bPasso = null, bTutta = null;
    if (passi.length) {
      if (passi.length > 1) {
        bPasso = el("button", { type: "button", class: "btn", onclick: function () { mostra(Math.max(1, mostrati)); bPasso.hidden = true; } }, "Soluzione passo passo");
        strumenti.appendChild(bPasso);
      }
      bTutta = el("button", { type: "button", class: "btn", onclick: function () {
        mostra(passi.length); if (bPasso) bPasso.hidden = true; bTutta.hidden = true;
      } }, passi.length > 1 ? "Soluzione completa" : "Mostra la soluzione");
      strumenti.appendChild(bTutta);
    }
    if (opz.modo === "sim") {
      if (bPasso) bPasso.hidden = true;
      if (bTutta) bTutta.hidden = true;
      art._rivela = function () { mostra(passi.length); };
    }
    rendiMath(art.querySelector(".ex-head"));
    rendiMath(art.querySelector(".ex-text"));
    return art;
  }

  // ------------------------------------------------------------ pagine
  function paginaIndice() {
    var tutti = [];
    IDX.capitoli.forEach(function (c) { tutti = tutti.concat(window.ESERCIZI[c.key] || []); });
    var ris = contaRisolti(tutti);
    var h = '<section class="hero"><h1>Eserciziario di Istituzioni di Matematica</h1>' +
      '<p class="subt">Corso di Laurea in Scienze per la Natura e per l\'Ambiente · a.a. 2026/27 · ' + IDX.totale + ' esercizi con soluzione passo passo</p>' +
      '<p>Gli esercizi sono quelli delle schede settimanali, una ogni tre lezioni, e delle schede di recupero. ' +
      'Svolgete l\'esercizio per iscritto, scrivete il risultato in <b>La tua risposta</b>, poi confrontatelo con la soluzione, ' +
      'anche <b>un passo alla volta</b>. Alla fine segnate se l\'avete risolto: i progressi restano salvati solo in questo browser.</p>' +
      '<div class="prog-tot"><span>' + ris + " / " + tutti.length + ' risolti</span>' + barra(ris, tutti.length) + "</div>" +
      '<p class="azioni"><a class="btn" href="#caso">Un esercizio a caso</a> <a class="btn ghost" href="#caso/dafare">Uno da fare</a> <a class="btn ghost" href="#caso/rivedere">Uno da rivedere</a></p></section>';
    h += '<h2>Simulazioni d\'esame</h2><div class="grid sims">';
    IDX.simulazioni.forEach(function (s) {
      h += '<a class="card simcard" href="#sim/' + s.key + '"><span class="kick">Simulazione · ' + s.minuti + " min</span><b>" + s.title + "</b><span class=\"muted\">" + s.slots.length + " esercizi · " + s.desc + "</span></a>";
    });
    h += "</div><h2>Schede</h2><div class=\"grid caps\">";
    IDX.capitoli.forEach(function (c) {
      var lista = window.ESERCIZI[c.key] || [];
      var r = contaRisolti(lista);
      h += '<a class="card capcard' + (c.key.charAt(0) === "R" ? " rec" : "") + '" href="#cap/' + c.key + '"><span class="kick">' + c.label + "</span><b>" + c.title + "</b>" +
        (c.topics && c.topics.length ? '<span class="topics">' + c.topics.join(" · ") + "</span>" : "") +
        '<span class="muted">' + c.count + " esercizi · ●○○ " + c.levels[0] + " · ●●○ " + c.levels[1] + " · ●●● " + c.levels[2] + "</span>" +
        barra(r, lista.length) + '<span class="muted small">' + r + " / " + lista.length + " risolti</span></a>";
    });
    h += '</div><p class="azzera"><button type="button" class="btn ghost" id="azzera">Azzera i progressi</button></p>';
    app.innerHTML = h;
    document.getElementById("azzera").addEventListener("click", function () {
      if (confirm("Cancellare tutti i progressi e le risposte salvati in questo browser?")) {
        ARCH = { stato: {}, note: {} }; salva(); paginaIndice();
      }
    });
    rendiMath(app);
  }

  function passaFiltro(e, f) {
    var st = stato(e.id);
    switch (f) {
      case "base": return e.level === 1;
      case "standard": return e.level === 2;
      case "impegnativi": return e.level === 3;
      case "dafare": return st !== "ok";
      case "rivedere": return st === "ko";
      case "risolti": return st === "ok";
      default: return true;
    }
  }

  function paginaScheda(chiave, filtro) {
    var c = capitoloDa(chiave);
    if (!c) return paginaNonTrovata();
    filtro = filtro || "tutti";
    var lista = window.ESERCIZI[chiave] || [];
    var r = contaRisolti(lista);
    var pos = IDX.capitoli.indexOf(c);
    var prec = IDX.capitoli[pos - 1], succ = IDX.capitoli[pos + 1];
    var h = '<nav class="crumb"><a href="#/">Indice</a> / ' + c.label + "</nav>" +
      "<h1><span class=\"kick\">" + c.label + "</span> " + c.title + "</h1>" +
      '<div class="prog-tot"><span>' + r + " / " + lista.length + " risolti</span>" + barra(r, lista.length) + "</div>";
    c.intro.forEach(function (it, k) {
      if (it.k === "box") {
        h += "<details class=\"box intro\"><summary>" + it.title + "</summary>" + it.html + "</details>";
      } else if (it.k === "attenzione") h += boxHtml(it);
      else if (it.k === "testo") h += '<div class="testo">' + it.html + "</div>";
    });
    h += '<div class="chips" role="group" aria-label="Filtri">';
    FILTRI.forEach(function (f) {
      h += '<a class="chip' + (f[0] === filtro ? " on" : "") + '" href="#cap/' + chiave + "/" + f[0] + '">' + f[1] + "</a>";
    });
    h += "</div>";
    app.innerHTML = h;
    var corpo = el("div", { class: "corpo" });
    app.appendChild(corpo);
    var visibili = 0;
    c.sections.forEach(function (s, si) {
      var blocco = el("section", { class: "sez" });
      blocco.appendChild(el("h2", null, '<span class="secnum">' + (si + 1) + "</span> " + s.title));
      var n = 0;
      var pendenti = [];
      s.items.forEach(function (it) {
        if (it.k === "es") {
          var e = lista[it.n - 1];
          if (!passaFiltro(e, filtro)) return;
          pendenti.forEach(function (p) { blocco.appendChild(p); });
          pendenti = [];
          blocco.appendChild(cardEsercizio(e.id));
          n++;
        } else {
          var nodo = el("div", null, it.k === "sotto" ? "<h3 class=\"sotto\">" + it.html + "</h3>" :
            it.k === "testo" ? '<div class="testo">' + it.html + "</div>" : boxHtml(it));
          nodo = nodo.firstChild;
          if (filtro === "tutti") blocco.appendChild(nodo); else pendenti.push(nodo);
        }
      });
      if (n) { corpo.appendChild(blocco); visibili += n; }
    });
    if (!visibili) corpo.appendChild(el("p", { class: "vuoto" }, "Nessun esercizio con questo filtro."));
    var pager = el("nav", { class: "pager" },
      (prec ? '<a href="#cap/' + prec.key + '">← ' + prec.label + "</a>" : "<span></span>") +
      '<a href="#/">Indice</a>' +
      (succ ? '<a href="#cap/' + succ.key + '">' + succ.label + " →</a>" : "<span></span>"));
    app.appendChild(pager);
    rendiMath(app.querySelector("h1"));
    app.querySelectorAll(".box, .testo, h2, .sotto").forEach(rendiMath);
  }

  function paginaEsercizio(id) {
    var e = esercizio(id);
    if (!e) return paginaNonTrovata();
    var chiave = capDiId(id), c = capitoloDa(chiave), lista = window.ESERCIZI[chiave];
    var prec = lista[e.n - 2], succ = lista[e.n];
    app.innerHTML = '<nav class="crumb"><a href="#/">Indice</a> / <a href="#cap/' + chiave + '">' + c.label + "</a>" +
      (e.sec ? " / " + c.sections[e.sec - 1].title : "") + "</nav>";
    rendiMath(app.querySelector(".crumb"));
    app.appendChild(cardEsercizio(id));
    app.appendChild(el("nav", { class: "pager" },
      (prec ? '<a href="#es/' + prec.id + '">← Esercizio ' + etichetta(prec.id) + "</a>" : "<span></span>") +
      '<a href="#cap/' + chiave + '">' + c.label + "</a>" +
      (succ ? '<a href="#es/' + succ.id + '">Esercizio ' + etichetta(succ.id) + " →</a>" : "<span></span>")));
  }

  function tuttiGliEsercizi() {
    var t = [];
    IDX.capitoli.forEach(function (c) { t = t.concat(window.ESERCIZI[c.key] || []); });
    return t;
  }

  function aCaso(filtro) {
    var cand = tuttiGliEsercizi().filter(function (e) { return passaFiltro(e, filtro || "tutti"); });
    if (!cand.length) {
      app.innerHTML = '<nav class="crumb"><a href="#/">Indice</a></nav><p class="vuoto">Non ci sono esercizi ' +
        (filtro === "rivedere" ? "da rivedere" : "da fare") + ".</p>";
      return;
    }
    var e = cand[Math.floor(Math.random() * cand.length)];
    location.replace("#es/" + e.id);
  }

  var INDICE_RICERCA = null;
  function paginaRicerca(q) {
    q = (q || "").trim();
    document.getElementById("cerca-q").value = q;
    if (!INDICE_RICERCA) {
      INDICE_RICERCA = tuttiGliEsercizi().map(function (e) {
        var c = capitoloDa(capDiId(e.id));
        var sez = e.sec ? c.sections[e.sec - 1].title : "";
        return { id: e.id, t: testoPiano(e.text + " " + sez + " " + (e.sub || "")) };
      });
    }
    var parole = q.toLowerCase().split(/\s+/).filter(Boolean);
    var trovati = parole.length ? INDICE_RICERCA.filter(function (r) {
      return parole.every(function (p) { return r.t.indexOf(p) >= 0; });
    }) : [];
    app.innerHTML = '<nav class="crumb"><a href="#/">Indice</a> / Ricerca</nav><h1>Ricerca: «' + esc(q) + "»</h1>" +
      '<p class="muted">' + trovati.length + " esercizi" + (trovati.length > 40 ? " (si mostrano i primi 40)" : "") + "</p>";
    trovati.slice(0, 40).forEach(function (r) { app.appendChild(cardEsercizio(r.id)); });
  }

  // ------------------------------------------------------------ simulazioni
  function eserciziDelPool(pool) {
    var out = [];
    pool.forEach(function (p) {
      (window.ESERCIZI[p.cap] || []).forEach(function (e) {
        if (e.sec !== p.sec) return;
        if (p.sub && (e.sub || "").replace(/<[^>]+>/g, "") !== p.sub) return;
        out.push(e.id);
      });
    });
    return out;
  }

  function paginaSimulazione(chiave) {
    var s = null;
    IDX.simulazioni.forEach(function (x) { if (x.key === chiave) s = x; });
    if (!s) return paginaNonTrovata();
    var scelti = [];
    s.slots.forEach(function (slot) {
      var cand = eserciziDelPool(slot.pool).filter(function (id) { return scelti.indexOf(id) < 0; });
      if (cand.length) scelti.push({ id: cand[Math.floor(Math.random() * cand.length)], label: slot.label });
    });
    var fine = Date.now() + s.minuti * 60000;
    app.innerHTML = '<nav class="crumb"><a href="#/">Indice</a> / Simulazione</nav><h1><span class="kick">Simulazione · ' + s.minuti + " min</span> " + s.title + "</h1>" +
      '<p>' + s.desc + " Gli esercizi sono scelti a caso fra quelli delle schede; le soluzioni si vedono solo quando premete <b>Consegna</b>. " +
      "Scrivete lo svolgimento su carta, come nella prova, e il risultato in <b>La tua risposta</b>.</p>";
    var barraSim = el("div", { class: "simbar" },
      '<span>Tempo rimasto: <b class="tempo"></b></span>');
    var bNuova = el("button", { type: "button", class: "btn ghost", onclick: function () {
      if (confirm("Cominciare una nuova simulazione con altri esercizi?")) paginaSimulazione(chiave);
    } }, "↻ Nuova simulazione");
    var bConsegna = el("button", { type: "button", class: "btn", onclick: function () { consegna(false); } }, "Consegna");
    barraSim.appendChild(bNuova); barraSim.appendChild(bConsegna);
    app.appendChild(barraSim);
    var cards = [];
    var esito = el("div", { class: "esito", hidden: "" });
    function aggiornaEsito() {
      var ok = 0, ko = 0;
      scelti.forEach(function (x) { var st = stato(x.id); if (st === "ok") ok++; else if (st === "ko") ko++; });
      esito.innerHTML = "<b>Risultato:</b> " + ok + " esercizi risolti su " + scelti.length +
        (ko ? " · " + ko + " da rivedere" : "") + ". Per ogni esercizio, confrontate il vostro svolgimento con la soluzione e segnate com'è andata.";
    }
    scelti.forEach(function (x, k) {
      var card = cardEsercizio(x.id, { modo: "sim", etichettaSim: (k + 1) + ". " + x.label, dopoSegna: aggiornaEsito });
      cards.push(card);
      app.appendChild(card);
    });
    app.appendChild(esito);
    var tempo = barraSim.querySelector(".tempo");
    var consegnato = false;
    function tick() {
      var resto = Math.max(0, fine - Date.now());
      var m = Math.floor(resto / 60000), sec = Math.floor((resto % 60000) / 1000);
      tempo.textContent = m + ":" + (sec < 10 ? "0" : "") + sec;
      barraSim.classList.toggle("poco", resto < 10 * 60000);
      if (resto <= 0) consegna(true);
    }
    function consegna(scaduto) {
      if (consegnato) return;
      if (!scaduto && !confirm("Consegnare? Si vedranno le soluzioni di tutti gli esercizi.")) return;
      consegnato = true;
      fermaTimer();
      tempo.textContent = scaduto ? "tempo scaduto" : "consegnato";
      bConsegna.hidden = true;
      cards.forEach(function (c) { c._rivela(); });
      esito.hidden = false;
      aggiornaEsito();
      esito.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    fermaTimer();
    tick();
    timerSim = setInterval(tick, 1000);
  }

  // ------------------------------------------------------------ guida
  function paginaGuida() {
    app.innerHTML = '<nav class="crumb"><a href="#/">Indice</a> / Come si usa</nav>' +
      "<h1>Come si usa l'eserciziario</h1>" +
      '<div class="card guida">' +
      "<h2>Gli esercizi</h2>" +
      "<p>Gli esercizi sono quelli delle <b>schede settimanali</b> (una ogni tre lezioni) e delle <b>schede di recupero</b>, con la stessa numerazione del <a href=\"../esercizi.pdf\">volume in PDF</a>: l'Esercizio 9.13 è il tredicesimo della Scheda 9. " +
      "Il livello di difficoltà è indicato con ●○○ (di base), ●●○ (standard), ●●● (più impegnativo).</p>" +
      "<h2>Come lavorare</h2><ol>" +
      "<li>Svolgete l'esercizio per iscritto, giustificando i passaggi.</li>" +
      "<li>Scrivete il risultato in <b>✎ La tua risposta</b>: resta salvato in questo browser. Per le formule si può usare la notazione LaTeX fra dollari, per esempio <code>$\\frac{1}{2}$</code>, <code>$x\\le 3$</code>, <code>$\\sqrt{2}$</code>; sotto la casella compare l'anteprima.</li>" +
      "<li>Se vi serve, aprite il <b>Promemoria</b> della sezione: le formule e l'errore da evitare.</li>" +
      "<li>Confrontate con la <b>Soluzione passo passo</b> (una parte alla volta) o con la <b>Soluzione completa</b>.</li>" +
      "<li>Alla fine segnate <b>L'ho risolto</b> o <b>Devo rivederlo</b>. Con i filtri <i>Da fare</i> e <i>Da rivedere</i> ritrovate gli esercizi su cui tornare.</li></ol>" +
      "<h2>Le simulazioni</h2><p>Una simulazione sceglie a caso un esercizio per ciascun tipo di quesito della prova e fa partire il conto alla rovescia. " +
      "Le soluzioni si vedono solo quando premete <b>Consegna</b> (o allo scadere del tempo). Lavorate su carta, come nella prova vera, senza guardare gli appunti.</p>" +
      "<h2>Ricerca e link</h2><p>La casella in alto cerca nel testo degli esercizi (per esempio <i>asintoti</i>, <i>logaritmo</i>, <i>Cramer</i>). " +
      "Il numero di ogni esercizio è un link: si può copiare e mandare a un compagno.</p>" +
      "<h2>I vostri dati</h2><p>Il sito non raccoglie dati: risposte e progressi restano nel browser che state usando (su un altro dispositivo non si vedono). " +
      "Il pulsante <b>Azzera i progressi</b>, in fondo all'indice, li cancella.</p></div>";
    rendiMath(app);
  }

  function paginaNonTrovata() {
    app.innerHTML = '<nav class="crumb"><a href="#/">Indice</a></nav><p class="vuoto">Pagina non trovata.</p>';
  }

  // ------------------------------------------------------------ router
  function instrada() {
    fermaTimer();
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    var p = h.split("/");
    var vecchia = document.body.getAttribute("data-pagina");
    if (!h) paginaIndice();
    else if (p[0] === "cap") paginaScheda(p[1], p[2]);
    else if (p[0] === "es") paginaEsercizio(p.slice(1).join("/"));
    else if (p[0] === "sim") paginaSimulazione(p[1]);
    else if (p[0] === "cerca") paginaRicerca(p.slice(1).join("/"));
    else if (p[0] === "caso") aCaso(p[1]);
    else if (p[0] === "guida") paginaGuida();
    else paginaNonTrovata();
    document.body.setAttribute("data-pagina", p[0] || "indice");
    if (!(p[0] === "cap" && vecchia === "cap" && p[2])) scorriIn(true);
  }

  document.getElementById("cerca").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var q = document.getElementById("cerca-q").value.trim();
    if (q) location.hash = "#cerca/" + encodeURIComponent(q);
  });

  function avvia() {
    window.DATI_PRONTI.then(function () {
      window.addEventListener("hashchange", instrada);
      instrada();
    }, function (err) {
      app.innerHTML = '<p class="vuoto">' + esc(err.message) + "</p>";
    });
  }
  // KaTeX è caricato con defer: si parte quando il documento è pronto
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { window.addEventListener("load", avvia); });
  else if (document.readyState === "interactive") window.addEventListener("load", avvia);
  else avvia();
})();
