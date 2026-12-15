/* Atlante per i docenti · Matematica e Musica nel Liceo Matematico
   Una sola pagina con indirizzi a cancelletto:
   #/                mappa            #/anno/2        pagina dell'anno
   #/u/a1-3          un incontro      #/lab, #/lab/ritmi   laboratori
   #/p/esperimenti   pagina di servizio   #/esercizi  tutti gli esercizi
   I contenuti stanno in js/dati.js, generato da strumenti/genera.py. */
(function () {
  'use strict';
  const D = window.ATLANTE;
  const LAB = window.LAB || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const ROMANI = ['', 'I', 'II', 'III', 'IV'];
  const U = {}; D.unita.forEach(u => { U[u.id] = u; });

  /* ---------- memoria locale: svolto e note del docente ---------- */
  const CHIAVE = 'atlante-lm-musica-v1';
  let mem = { fatto: {}, note: {}, tema: '' };
  try { Object.assign(mem, JSON.parse(localStorage.getItem(CHIAVE) || '{}')); } catch (e) {}
  const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(mem)); } catch (e) {} };
  if (mem.tema) document.documentElement.dataset.theme = mem.tema;

  /* ---------- testata ---------- */
  const vista = $('#vista');
  let pulizia = null;
  function chips(attivo) {
    $('#chips').innerHTML = [1, 2, 3, 4].map(n => {
      const a = D.anni[n - 1];
      return `<a class="chip anno-${n}" href="#/anno/${n}" ${attivo === n ? 'aria-current="page"' : ''}><b>${ROMANI[n]}</b>${a.titolo}</a>`;
    }).join('') + `<a class="chip semplice" href="#/p/guida">Come usare l'atlante</a>`;
  }
  function navAttiva(k) { $$('nav.main a').forEach(a => a.toggleAttribute('aria-current', a.dataset.nav === k)); $$('nav.main a[aria-current]').forEach(a => a.setAttribute('aria-current', 'page')); }
  function aggiornaConteggio() {
    const ess = D.unita.filter(u => u.tipo !== 'opzione');
    const n = D.unita.filter(u => mem.fatto[u.id]).length;
    $('#conteggio').textContent = n ? `${n} svolti` : '';
  }

  /* ---------- ricerca ---------- */
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const INDICE = [];
  D.unita.forEach(u => INDICE.push({ t: u.titolo, s: `Anno ${ROMANI[u.anno]} · ${u.etichetta}`, url: `#/u/${u.id}`, h: norm(u.titolo + ' ' + u.breve + ' ' + u.parole + ' ' + u.testo), ht: norm(u.titolo + ' ' + u.parole), anno: u.anno }));
  Object.entries(D.pagine).forEach(([k, p]) => INDICE.push({ t: p.titolo, s: 'Pagina', url: `#/p/${k}`, h: norm(p.titolo + ' ' + p.testo), ht: norm(p.titolo) }));
  Object.values(LAB).forEach(l => INDICE.push({ t: l.titolo, s: 'Laboratorio · Anno ' + ROMANI[l.anno], url: `#/lab/${l.id}`, h: norm(l.titolo + ' ' + l.breve + ' ' + (l.parole || '')), ht: norm(l.titolo), anno: l.anno }));
  (D.glossario || []).forEach(g => INDICE.push({ t: g.voce, s: 'Glossario', url: `#/p/glossario?${encodeURIComponent(g.id)}`, h: norm(g.voce + ' ' + g.testo), ht: norm(g.voce) }));
  function cerca(q) {
    const w = norm(q).split(/\s+/).filter(x => x.length > 1);
    if (!w.length) return [];
    return INDICE.map(x => ({ x, ok: w.every(t => x.h.includes(t)), p: w.filter(t => x.ht.includes(t)).length }))
      .filter(r => r.ok).sort((a, b) => b.p - a.p).slice(0, 25).map(r => r.x);
  }
  const campo = $('#q'), box = $('#risultati');
  campo.addEventListener('input', () => {
    const r = cerca(campo.value);
    if (!campo.value.trim()) { box.classList.remove('on'); return; }
    box.innerHTML = r.length ? r.map(x => `<a href="${x.url}" class="${x.anno ? 'anno-' + x.anno : ''}"><b>${x.t}</b><br><span class="mini">${x.s}</span></a>`).join('')
      : '<div class="mini" style="padding:12px">Nessun risultato.</div>';
    box.classList.add('on');
  });
  campo.addEventListener('keydown', e => {
    if (e.key === 'Escape') { campo.value = ''; box.classList.remove('on'); }
    if (e.key === 'Enter') { const a = $('a', box); if (a) { location.hash = a.getAttribute('href'); } }
  });
  box.addEventListener('click', () => { box.classList.remove('on'); campo.value = ''; });
  document.addEventListener('click', e => { if (!e.target.closest('.cerca')) box.classList.remove('on'); });

  /* ---------- matematica ---------- */
  function mate(el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false, strict: 'ignore',
        macros: { '\\Z': '\\mathbb{Z}', '\\N': '\\mathbb{N}', '\\Hz': '\\,\\mathrm{Hz}' }
      });
    } else setTimeout(() => mate(el), 150);
  }

  /* ---------- tooltip ---------- */
  const tip = $('#tip');
  function mostraTip(e, html) { tip.innerHTML = html; tip.classList.add('on'); muoviTip(e); }
  function muoviTip(e) {
    const x = Math.min(e.clientX + 14, innerWidth - 310), y = e.clientY + 16;
    tip.style.left = x + 'px'; tip.style.top = (y + 120 > innerHeight ? e.clientY - 90 : y) + 'px';
  }
  const nascondiTip = () => tip.classList.remove('on');

  /* =========================================================
     MAPPA: quattro pentagrammi, uno per anno; ogni incontro è una nota.
     Le note piene sono il percorso consigliato, quelle vuote le opzioni,
     scritte sopra l'incontro in cui si inseriscono.
     ========================================================= */
  function svgMappa() {
    const W = 1120, x0 = 150, x1 = W - 30, gap = 9, H1 = 150;
    const anni = [1, 2, 3, 4];
    let s = `<svg viewBox="0 0 ${W} ${anni.length * H1 + 20}" role="img" aria-label="Mappa dei quattro anni: ogni nota è un incontro">`;
    anni.forEach((n, k) => {
      const top = 34 + k * H1, col = `var(--a${n})`;
      const ess = D.unita.filter(u => u.anno === n && u.tipo !== 'opzione').sort((a, b) => a.ordine - b.ordine);
      const opz = D.unita.filter(u => u.anno === n && u.tipo === 'opzione');
      // righe
      for (let i = 0; i < 5; i++) s += `<line x1="${x0 - 20}" x2="${x1}" y1="${top + 30 + i * gap}" y2="${top + 30 + i * gap}" stroke="var(--line)" stroke-width="1.2"/>`;
      s += `<line x1="${x0 - 20}" x2="${x0 - 20}" y1="${top + 30}" y2="${top + 30 + 4 * gap}" stroke="var(--line)" stroke-width="1.2"/>`;
      s += `<line x1="${x1}" x2="${x1}" y1="${top + 30}" y2="${top + 30 + 4 * gap}" stroke="var(--mute)" stroke-width="3"/>`;
      s += `<a href="#/anno/${n}"><text x="8" y="${top + 38}" font-size="13" font-weight="700" fill="${col}" letter-spacing=".06em">ANNO ${ROMANI[n]}</text>`;
      s += `<text x="8" y="${top + 56}" font-size="12.5" fill="var(--mute)">${D.anni[n - 1].titoloBreve || ''}</text></a>`;
      const dx = (x1 - x0 - 40) / Math.max(ess.length, 1);
      const pos = {};
      ess.forEach((u, i) => {
        const x = x0 + 20 + dx * (i + .5);
        // le note salgono come una scala: un gradino per incontro, poi ridiscendono all'ultimo
        const passo = [0, 1, 2, 3, 4, 3, 5, 6][i] ?? i;
        const y = top + 30 + 4 * gap + 4 - passo * (gap / 2) - 4;
        pos[u.id] = { x, y };
        s += nota(u, x, y, false, col, top);
      });
      // opzioni: sopra l'incontro a cui si agganciano
      const perAncora = {};
      opz.forEach(u => { (perAncora[u.dopo] = perAncora[u.dopo] || []).push(u); });
      Object.entries(perAncora).forEach(([anc, lista]) => {
        const p = pos[anc]; if (!p) return;
        lista.forEach((u, j) => {
          const x = p.x + (j - (lista.length - 1) / 2) * 30;
          const y = top + 6 - j % 2 * 0;
          s += `<line x1="${p.x}" x2="${x}" y1="${p.y - 8}" y2="${y + 8}" stroke="${col}" stroke-width="1" stroke-dasharray="2 3" opacity=".6"/>`;
          s += nota(u, x, y, true, col, top);
        });
      });
      if (k < anni.length - 1) {
        const ponte = D.anni[n - 1].ponte;
        if (ponte) s += `<text x="${x0 + 20}" y="${top + H1 - 8}" font-size="13" font-style="italic" fill="var(--mute)">${ROMANI[n]} → ${ROMANI[n + 1]} · ${ponte}</text>`;
      }
    });
    return s + '</svg>';
  }
  function nota(u, x, y, vuota, col, top) {
    const fatto = mem.fatto[u.id];
    const fill = vuota ? 'var(--bg)' : col;
    let g = `<g class="nota-m" tabindex="0" role="link" data-id="${u.id}" aria-label="${attr(u.titolo)}">`;
    g += `<rect x="${x - 15}" y="${y - 16}" width="30" height="32" fill="transparent"/>`;
    g += `<ellipse class="testa" cx="${x}" cy="${y}" rx="8.4" ry="6" transform="rotate(-20 ${x} ${y})" fill="${fill}" stroke="${col}" stroke-width="2"/>`;
    if (!vuota) g += `<line x1="${x + 7.6}" x2="${x + 7.6}" y1="${y - 2}" y2="${y - 30}" stroke="${col}" stroke-width="1.6"/>`;
    if (fatto) g += `<circle cx="${x + 12}" cy="${y + 10}" r="6.5" fill="var(--ok)"/><path d="M${x + 9} ${y + 10} l2.2 2.3 4-4.4" stroke="var(--bg)" stroke-width="1.8" fill="none"/>`;
    if (!vuota) g += `<text class="lab" x="${x}" y="${top + 92}" text-anchor="middle" font-size="12.5" fill="var(--mute)">${spezza(u.corto || u.titolo, x, top + 92)}</text>`;
    else g += `<text class="lab" x="${x}" y="${y - 12}" text-anchor="middle" font-size="11" fill="${col}">○</text>`;
    return g + '</g>';
  }
  function spezza(t, x, y) {
    const parole = t.split(' '); const righe = []; let r = '';
    parole.forEach(p => { if ((r + ' ' + p).trim().length > 15 && r) { righe.push(r); r = p; } else r = (r + ' ' + p).trim(); });
    if (r) righe.push(r);
    return righe.slice(0, 3).map((q, i) => `<tspan x="${x}" dy="${i ? 14 : 0}">${q}</tspan>`).join('');
  }
  const attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  function vistaMappa() {
    navAttiva('mappa'); chips(0);
    const p = D.pagine.home;
    vista.innerHTML = `<div class="wrap">
      <section class="intro">
        <div><span class="kick">Liceo Matematico · un modulo per anno, dalla prima alla quarta</span>
        <h1>Matematica e Musica<br><em>atlante per i docenti</em></h1>
        <div class="lead">${p.html}</div></div>
        <div><div class="legenda"><span><svg width="18" height="14"><ellipse cx="9" cy="7" rx="7" ry="5" fill="var(--ink)" transform="rotate(-20 9 7)"/></svg>incontro del percorso consigliato</span>
          <span><svg width="18" height="14"><ellipse cx="9" cy="7" rx="7" ry="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2" transform="rotate(-20 9 7)"/></svg>opzione, al posto di una parte dell'incontro sotto</span>
          <span><svg width="16" height="16"><circle cx="8" cy="8" r="7" fill="var(--ok)"/></svg>segnato come svolto da voi</span></div>
          <p class="mini muted">Passate sopra una nota per leggere di che cosa si tratta; un clic apre l'incontro.</p></div>
      </section>
      <div class="mappabox">${svgMappa()}</div>
      <h2 style="color:var(--ink)">I quattro moduli</h2>
      <div class="griglia g2">${D.anni.map(a => `<a class="card anno anno-${a.n}" href="#/anno/${a.n}">
        <span class="kick">Anno ${ROMANI[a.n]} · ${a.meta.classe || ''}</span><h3>${a.titolo}</h3><p>${a.domanda}</p>
        <span class="mini">${a.meta.prodotto ? 'Prodotto: ' + a.meta.prodotto : ''}</span>
        <span class="stato">${contaFatti(a.n)}</span></a>`).join('')}</div>
      <h2 style="color:var(--ink)">Per cominciare</h2>
      <div class="griglia g3">
        <a class="card" href="#/p/guida"><h3>Come usare l'atlante</h3><p>Che cosa c'è in ogni pagina e come portarlo in classe.</p></a>
        <a class="card" href="#/p/progetto"><h3>Il progetto</h3><p>L'idea, la spirale dei quattro anni, le regole del decreto.</p></a>
        <a class="card anno-1" href="#/u/a1-1"><h3>Il primo incontro</h3><p>Quest'anno le scuole hanno solo classi prime: si parte da qui.</p></a>
        <a class="card" href="#/lab"><h3>Laboratori</h3><p>Suoni e simulazioni da proiettare, con le casse dell'aula.</p></a>
      </div></div>`;
    collegaNote(vista);
  }
  function contaFatti(n) {
    const tutte = D.unita.filter(u => u.anno === n);
    const f = tutte.filter(u => mem.fatto[u.id]).length;
    return f ? `${f} di ${tutte.length} pagine segnate come svolte` : '';
  }
  function collegaNote(el) {
    $$('.nota-m', el).forEach(g => {
      const u = U[g.dataset.id];
      const html = `<b>${u.titolo}</b>${u.etichetta} · ${u.durata || ''}<br>${u.breve}`;
      g.addEventListener('mouseenter', e => mostraTip(e, html));
      g.addEventListener('mousemove', muoviTip);
      g.addEventListener('mouseleave', nascondiTip);
      g.addEventListener('click', () => { nascondiTip(); location.hash = `#/u/${u.id}`; });
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); location.hash = `#/u/${u.id}`; } });
    });
  }

  /* ---------- pagina dell'anno ---------- */
  function vistaAnno(n) {
    const a = D.anni[n - 1]; if (!a) return vistaMappa();
    navAttiva(''); chips(n);
    const ess = D.unita.filter(u => u.anno === n && u.tipo !== 'opzione').sort((x, y) => x.ordine - y.ordine);
    const opz = D.unita.filter(u => u.anno === n && u.tipo === 'opzione');
    const voce = (u, o) => `<li class="${o ? 'opz' : ''}"><a href="#/u/${u.id}"><span class="num">${o ? '○' : u.ordine}</span>
       <span><span class="tipo">${u.etichetta}${u.durata ? ' · ' + u.durata : ''}</span><br><span class="tit">${u.titolo}</span></span>
       <span class="fatto">${mem.fatto[u.id] ? '✓ svolto' : ''}</span><span class="sub">${u.breve}</span></a></li>`;
    let lista = '';
    ess.forEach(u => { lista += voce(u, false); opz.filter(o => o.dopo === u.id).forEach(o => { lista += voce(o, true); }); });
    const labs = Object.values(LAB).filter(l => l.anno === n);
    const m = a.meta;
    vista.innerHTML = `<div class="anno-${n}"><div class="testata-anno"><div class="wrap">
       <div class="briciole"><a href="#/">Mappa</a> › Anno ${ROMANI[n]}</div>
       <span class="kick">Anno ${ROMANI[n]} · ${m.classe || ''}</span><h1>${a.titolo}</h1>
       <p class="domanda">${a.domanda}</p>
       <dl class="schedina">${[['Durata', m.durata], ['Matematica', m.matematica], ['Esperienze', m.esperienze], ['Prodotto', m.prodotto], ['Discipline', m.discipline], ['Allegato B', m.allegato], ['Prerequisiti', m.prerequisiti]]
         .filter(r => r[1]).map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl></div></div>
       <div class="wrap"><div class="testo">${a.html}</div>
       <h2 id="percorso">Gli incontri</h2>
       <p class="mini muted">I numeri pieni sono il percorso consigliato; i cerchi vuoti sono le opzioni, che prendono il posto di una parte dell'incontro sopra di loro.</p>
       <ol class="percorso">${lista}</ol>
       ${labs.length || n === 1 ? `<h2 id="lab">Laboratori dell'anno</h2><div class="griglia g3">${n === 1 ? cardSuoniAnno1() : ''}${labs.map(cardLab).join('')}</div>` : ''}
       </div></div>`;
    mate(vista);
  }
  function cardSuoniAnno1() {
    return `<a class="card labcard anno-1" href="anno1/suoni-anno1.html" target="_blank" rel="noopener"><span class="kick">Anno I · pagina a sé</span><h3>I suoni dell'Anno I</h3><p>Monocordo, intervalli, tavoletta, scala per quinte, comma, fabbro, tetracordi, test d'ascolto e taratura, regolati sulla vostra corda.</p></a>
      <a class="card labcard anno-1" href="anno1/apertura-incontro1.html" target="_blank" rel="noopener"><span class="kick">Anno I · slide</span><h3>Le slide del primo incontro</h3><p>La Scuola di Atene con i nomi, Pitagora, la tavoletta e la tetraktys.</p></a>`;
  }
  const cardLab = l => `<a class="card labcard anno-${l.anno}" href="#/lab/${l.id}"><span class="kick">Anno ${ROMANI[l.anno]}</span><h3>${l.titolo}</h3><p>${l.breve}</p></a>`;

  /* ---------- pagina di un incontro ---------- */
  function vistaUnita(id) {
    const u = U[id]; if (!u) return vistaMappa();
    navAttiva(''); chips(u.anno);
    const fratelli = D.unita.filter(x => x.anno === u.anno);
    const ordine = []; fratelli.filter(x => x.tipo !== 'opzione').sort((a, b) => a.ordine - b.ordine)
      .forEach(x => { ordine.push(x); fratelli.filter(o => o.tipo === 'opzione' && o.dopo === x.id).forEach(o => ordine.push(o)); });
    const i = ordine.indexOf(u), prima = ordine[i - 1], dopo = ordine[i + 1];
    const meta = [];
    meta.push(`<span class="m ${u.tipo === 'opzione' ? '' : 'ess'}"><b>${u.tipo === 'opzione' ? 'Opzione' : 'Percorso'}</b>${(u.percorso || '').replace(/^percorso\s*/i, '')}</span>`);
    if (u.durata) meta.push(`<span class="m"><b>Tempo</b>${u.durata}</span>`);
    if (u.dopo && U[u.dopo]) meta.push(`<span class="m"><b>Dentro</b><a href="#/u/${u.dopo}">${U[u.dopo].etichetta}</a></span>`);
    if (u.prerequisiti) meta.push(`<span class="m"><b>Serve</b>${u.prerequisiti}</span>`);
    const opzioniQui = D.unita.filter(o => o.dopo === u.id);
    if (opzioniQui.length) meta.push(`<span class="m"><b>Opzioni</b>${opzioniQui.map(o => `<a href="#/u/${o.id}">${o.corto || o.titolo}</a>`).join(' · ')}</span>`);
    const labs = (u.lab || []).map(l => LAB[l] ? `<a href="#/lab/${l}"><span class="ico">♪</span><span>${LAB[l].titolo}<small>laboratorio</small></span></a>` : '').join('');
    vista.innerHTML = `<div class="wrap anno-${u.anno}">
      <div class="briciole"><a href="#/">Mappa</a> › <a href="#/anno/${u.anno}">Anno ${ROMANI[u.anno]} · ${D.anni[u.anno - 1].titolo}</a></div>
      <div class="unita"><article id="art">
        <span class="kick">Anno ${ROMANI[u.anno]} · ${u.etichetta}</span>
        <h1>${u.titolo}</h1>
        <p class="lead">${u.breve}</p>
        <div class="metabar">${meta.join('')}</div>
        <div class="registro noprint">
          <label><input type="checkbox" id="fatto" ${mem.fatto[u.id] ? 'checked' : ''}> Svolto in classe</label>
          <span class="azioni"><button class="btn grigio piccolo" id="bnote">Le mie note${mem.note[u.id] ? ' ●' : ''}</button>
          <button class="btn grigio piccolo" id="bsol">Apri le soluzioni</button>
          <button class="btn grigio piccolo" id="bstampa">Stampa</button></span>
          <div class="notedoc-box" id="notebox"><textarea class="notedoc" id="note" placeholder="Appunti per voi: com'è andata, che cosa cambiare la prossima volta. Restano solo in questo browser.">${(mem.note[u.id] || '').replace(/</g, '&lt;')}</textarea></div>
        </div>
        <div id="corpo">${u.html}</div>
        ${labs ? `<div class="noprint"><h2 id="vai-lab">Laboratori collegati</h2><div class="materiali">${labs}</div></div>` : ''}
        <nav class="vicini noprint">${prima ? `<a href="#/u/${prima.id}"><span>← ${prima.etichetta}</span>${prima.titolo}</a>` : '<span></span>'}
          ${dopo ? `<a class="dopo" href="#/u/${dopo.id}"><span>${dopo.etichetta} →</span>${dopo.titolo}</a>` : ''}</nav>
      </article><aside class="indice noprint" id="indice"></aside></div></div>`;
    preparaArticolo($('#art'));
    $('#fatto').addEventListener('change', e => { if (e.target.checked) mem.fatto[u.id] = Date.now(); else delete mem.fatto[u.id]; salva(); aggiornaConteggio(); });
    $('#bnote').addEventListener('click', () => { $('#notebox').classList.toggle('on'); $('#note').focus(); });
    $('#note').addEventListener('input', e => { if (e.target.value.trim()) mem.note[u.id] = e.target.value; else delete mem.note[u.id]; salva(); });
    if (mem.note[u.id]) $('#notebox').classList.add('on');
    $('#bsol').addEventListener('click', e => {
      const sol = $$('details.sol', $('#corpo')); const apri = sol.some(d => !d.open);
      sol.forEach(d => { d.open = apri; }); e.target.textContent = apri ? 'Chiudi le soluzioni' : 'Apri le soluzioni';
    });
    $('#bstampa').addEventListener('click', () => { $$('details', $('#corpo')).forEach(d => { d.open = true; }); setTimeout(() => print(), 100); });
  }
  function preparaArticolo(art) {
    mate(art);
    const h2 = $$('h2', art);
    const usati = new Set();
    h2.forEach(h => {
      if (!h.id) { let b = norm(h.textContent).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'sez'; let k = b, j = 2; while (usati.has(k)) k = b + '-' + j++; h.id = k; }
      usati.add(h.id);
    });
    const ind = $('#indice');
    if (ind && h2.length > 1) {
      ind.innerHTML = '<b>In questa pagina</b>' + h2.map(h => `<a href="#${h.id}" data-ancora="${h.id}">${h.textContent}</a>`).join('');
      $$('a', ind).forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.dataset.ancora).scrollIntoView({ behavior: 'smooth' }); }));
      const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { $$('a', ind).forEach(a => a.classList.toggle('qui', a.dataset.ancora === x.target.id)); } }), { rootMargin: '-80px 0px -70% 0px' });
      h2.forEach(h => io.observe(h));
      pulizia = () => io.disconnect();
    }
    // i collegamenti interni a un'ancora della stessa pagina non devono cambiare la rotta
    $$('a[href^="#"]:not([href^="#/"])', art).forEach(a => a.addEventListener('click', e => {
      const t = document.getElementById(a.getAttribute('href').slice(1)); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    }));
  }

  /* ---------- laboratori ---------- */
  function vistaLabIndice() {
    navAttiva('lab'); chips(0);
    let html = '';
    [1, 2, 3, 4].forEach(n => {
      const l = Object.values(LAB).filter(x => x.anno === n);
      html += `<h2 class="anno-${n}" style="color:var(--a${n})">Anno ${ROMANI[n]} · ${D.anni[n - 1].titolo}</h2><div class="griglia g3">${n === 1 ? cardSuoniAnno1() : ''}${l.map(cardLab).join('')}</div>`;
    });
    vista.innerHTML = `<div class="wrap"><div class="briciole"><a href="#/">Mappa</a> › Laboratori</div>
      <h1>Laboratori</h1><div class="testo">${D.pagine.laboratori ? D.pagine.laboratori.html : ''}</div>${html}</div>`;
    mate(vista);
  }
  function vistaLab(id) {
    const l = LAB[id]; if (!l) return vistaLabIndice();
    navAttiva('lab'); chips(l.anno);
    const info = (D.labinfo || {})[id];
    const unita = (l.unita || []).filter(x => U[x]).map(x => `<a href="#/u/${x}">${U[x].etichetta} · ${U[x].titolo}</a>`).join(' · ');
    vista.innerHTML = `<div class="wrap anno-${l.anno}"><div class="labpagina">
      <div class="briciole"><a href="#/">Mappa</a> › <a href="#/lab">Laboratori</a></div>
      <span class="kick">Laboratorio · Anno ${ROMANI[l.anno]}</span><h1>${l.titolo}</h1>
      <p class="lead">${l.breve}</p>
      ${unita ? `<p class="mini muted">Si usa in: ${unita}</p>` : ''}
      <div class="labbox" id="labbox"></div>
      <div class="testo" id="labinfo">${info ? info.html : (l.istruzioni || '')}</div></div></div>`;
    try { const r = l.monta($('#labbox')); if (typeof r === 'function') pulizia = r; }
    catch (e) { $('#labbox').innerHTML = `<p>Il laboratorio non si è avviato: ${e.message}</p>`; console.error(e); }
    mate(vista);
  }

  /* ---------- pagine di servizio ---------- */
  function vistaPagina(nome, ancora) {
    const p = D.pagine[nome]; if (!p) return vistaMappa();
    navAttiva(nome); chips(0);
    vista.innerHTML = `<div class="wrap"><div class="briciole"><a href="#/">Mappa</a> › ${p.titolo}</div>
      <div class="unita"><article id="art"><h1>${p.titolo}</h1><p class="noprint"><button class="btn grigio piccolo" id="bstampa">Stampa questa pagina</button></p>${p.html}</article><aside class="indice noprint" id="indice"></aside></div></div>`;
    preparaArticolo($('#art'));
    $('#bstampa').addEventListener('click', () => { $$('details', $('#art')).forEach(d => { d.open = true; }); setTimeout(() => print(), 100); });
    if (ancora) { const t = document.getElementById(decodeURIComponent(ancora)); if (t) { t.scrollIntoView(); t.classList.add('evidenzia'); } }
  }

  /* ---------- tutti gli esercizi ---------- */
  function vistaEsercizi(filtro) {
    navAttiva('esercizi'); chips(0);
    const f = Number(filtro) || 0;
    let html = '';
    [1, 2, 3, 4].filter(n => !f || n === f).forEach(n => {
      let blocco = '';
      D.unita.filter(u => u.anno === n).sort((a, b) => (a.ordine - b.ordine) || (a.tipo === 'opzione') - (b.tipo === 'opzione')).forEach(u => {
        const t = document.createElement('template'); t.innerHTML = u.html;
        const es = $$('.es', t.content);
        if (!es.length) return;
        blocco += `<h3><a href="#/u/${u.id}">${u.etichetta} · ${u.titolo}</a></h3>` + es.map(e => e.outerHTML).join('');
      });
      if (blocco) html += `<section class="anno-${n}"><h2>Anno ${ROMANI[n]} · ${D.anni[n - 1].titolo}</h2>${blocco}</section>`;
    });
    vista.innerHTML = `<div class="wrap"><div class="briciole"><a href="#/">Mappa</a> › Esercizi</div><article id="art" class="testo" style="max-width:50rem">
      <h1>Tutti gli esercizi</h1><p class="lead">Gli esercizi delle pagine degli incontri, raccolti per anno. Ogni esercizio ha la sua soluzione, chiusa: si apre con un clic.</p>
      <div class="filtri noprint"><a class="chip semplice" href="#/esercizi" ${!f ? 'aria-current="page"' : ''}>Tutti</a>${[1, 2, 3, 4].map(n => `<a class="chip anno-${n}" href="#/esercizi?${n}" ${f === n ? 'aria-current="page"' : ''}><b>${ROMANI[n]}</b>${D.anni[n - 1].titolo}</a>`).join('')}
      <button class="btn grigio piccolo" id="bstampa">Stampa</button></div>${html}</article></div>`;
    mate(vista);
    $('#bstampa').addEventListener('click', () => print());
  }

  /* ---------- tema ---------- */
  $('#tema').addEventListener('click', () => {
    const scuro = matchMedia('(prefers-color-scheme: dark)').matches;
    const ora = document.documentElement.dataset.theme || (scuro ? 'dark' : 'light');
    const nuovo = ora === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nuovo; mem.tema = nuovo; salva();
  });
  $('#ferma').addEventListener('click', () => window.Suono && Suono.ferma());

  /* ---------- rotte ---------- */
  function vai() {
    if (pulizia) { try { pulizia(); } catch (e) {} pulizia = null; }
    if (window.Suono) Suono.ferma();
    nascondiTip();
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const [percorso, query] = h.split('?');
    const p = percorso.split('/');
    if (!p[0]) vistaMappa();
    else if (p[0] === 'anno') vistaAnno(Number(p[1]));
    else if (p[0] === 'u') vistaUnita(p[1]);
    else if (p[0] === 'lab') (p[1] ? vistaLab(p[1]) : vistaLabIndice());
    else if (p[0] === 'p') vistaPagina(p[1], query);
    else if (p[0] === 'esercizi') vistaEsercizi(query);
    else if (document.getElementById(h)) { document.getElementById(h).scrollIntoView(); return; }
    else vistaMappa();
    if (!query || p[0] !== 'p') window.scrollTo(0, 0);
    aggiornaConteggio();
    const tit = $('h1', vista);
    document.title = (tit && p[0] ? tit.textContent + ' · ' : '') + 'Matematica e Musica · atlante per i docenti';
  }
  window.addEventListener('hashchange', vai);
  vai();
})();
