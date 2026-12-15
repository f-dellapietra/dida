/* Laboratorio «Sistemi a n note»: la migliore quinta e la migliore terza in un'ottava divisa in n parti uguali. */
(function () {
  'use strict';
  const Q = Math.log2(3 / 2), T3 = Math.log2(5 / 4);
  const DO = 261.63;
  /** Nel sistema a n parti uguali: passi e errori (cent) della migliore quinta e della migliore terza maggiore. */
  function sistema(n) {
    const k = Math.round(n * Q), h = Math.round(n * T3);
    return { n, k, h, passo: 1200 / n, eq: 1200 * (k / n - Q), et: 1200 * (h / n - T3) };
  }
  const NOTI = [12, 19, 31, 53];

  registraLab({
    id: 'temperamenti',
    titolo: 'Sistemi a n note',
    anno: 3,
    breve: 'Si divide l\'ottava in n parti uguali e si cerca la quinta e la terza migliori: con 12 la quinta è quasi perfetta e la terza no, con 19, 31 e 53 la classifica cambia. Poi si ascolta.',
    unita: ['a3-4', 'a3-5'],
    parole: 'temperamento equabile, sistemi a 19, 31, 53 note, cent, quinta, terza maggiore, errore, battimenti, perché 12 note, divisione dell\'ottava, logaritmi',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Sistemi">
          ${NOTI.map(n => `<button class="btn grigio" data-n="${n}">${n} note</button>`).join('')}
        </div>
        <div class="controlli">
          <div class="campo"><label for="e-n">Note per ottava n</label><input type="range" id="e-n" min="5" max="60" step="1" value="12"><output id="e-nout">12</output></div>
        </div>
        <div class="lettura" id="e-lett" aria-live="polite"></div>
        <div id="e-tela"></div>
        <div class="tabella"><table class="dati" id="e-tab"></table></div>
        <h3>Ascoltare</h3>
        <div class="controlli">
          <div class="campo"><label for="e-int">Intervallo</label><select id="e-int"><option value="q">la quinta Do-Sol</option><option value="t">la terza maggiore Do-Mi</option><option value="a">l'accordo Do-Mi-Sol</option></select></div>
        </div>
        <div class="controlli">
          <button class="btn" id="e-pura">▶ Naturale (3/2, 5/4)</button>
          <button class="btn" id="e-pit">▶ Pitagorica (3/2, 81/64)</button>
          <button class="btn pieno" id="e-sis">▶ Nel sistema scelto</button>
        </div>
        <div class="controlli">
          <button class="btn" id="e-step">▶ Un passo del sistema</button>
          <button class="btn" id="e-scala">▶ La scala del sistema</button>
          <button class="btn" id="e-comma">▶ Do e Si♯ insieme (il comma)</button>
        </div>
        <div class="controlli">
          <span class="mini muted">Alla cieca, due accordi Do-Mi-Sol: uno naturale (4 : 5 : 6), l'altro nel sistema scelto. Quale è fermo?</span>
          <button class="btn grigio" id="e-a">▶ A</button>
          <button class="btn grigio" id="e-b">▶ B</button>
          <button class="btn grigio" id="e-svela">Svela</button>
          <button class="btn grigio" id="e-nuova">Nuova prova</button>
        </div>
        <div class="lettura" id="e-cieca" hidden></div>`;
      const $ = s => el.querySelector(s);
      const fmt = Disegno.fmt;
      const st = { n: 12, A: Math.random() < 0.5 };
      const tela = $('#e-tela');
      const segno = (x, d) => (x > 0 ? '+' : x < 0 ? '−' : '') + fmt(Math.abs(x), d);
      const p2 = v => v.toFixed(1);

      function battimenti(s) {
        const fSol = DO * Math.pow(2, s.k / s.n), fMi = DO * Math.pow(2, s.h / s.n);
        return { q: Math.abs(3 * DO - 2 * fSol), t: Math.abs(5 * DO - 4 * fMi) };
      }
      function lettura() {
        const s = sistema(st.n), b = battimenti(s);
        $('#e-lett').innerHTML = `Con <b>${st.n}</b> note per ottava il passo vale 1200/${st.n} = ${fmt(s.passo, 2)} cent.<br>`
          + `Migliore quinta: ${s.k} passi = ${fmt(s.k * s.passo, 2)} cent, errore <b>${segno(s.eq, 2)}</b> cent rispetto a 3/2 (701,96).<br>`
          + `Migliore terza maggiore: ${s.h} passi = ${fmt(s.h * s.passo, 2)} cent, errore <b>${segno(s.et, 2)}</b> cent rispetto a 5/4 (386,31).<br>`
          + `<span class="mini">Con il Do a 262 Hz la quinta batte circa ${fmt(b.q, b.q < 1 ? 2 : 1)} volte al secondo, la terza ${fmt(b.t, b.t < 1 ? 2 : 1)}. Nessun errore può superare mezzo passo, ${fmt(600 / st.n, 1)} cent.</span>`;
      }
      function tabella() {
        const righe = NOTI.includes(st.n) ? NOTI : NOTI.concat([st.n]).sort((a, b) => a - b);
        $('#e-tab').innerHTML = '<thead><tr><th class="n">note</th><th class="n">quinta: passi</th><th class="n">errore (cent)</th><th class="n">terza: passi</th><th class="n">errore (cent)</th></tr></thead><tbody>'
          + righe.map(n => { const s = sistema(n), on = n === st.n; const b = x => on ? `<b>${x}</b>` : x; return `<tr><td class="n">${b(n)}</td><td class="n">${s.k}</td><td class="n">${b(segno(s.eq, 2))}</td><td class="n">${s.h}</td><td class="n">${b(segno(s.et, 2))}</td></tr>`; }).join('') + '</tbody>';
      }
      function grafico() {
        const W = Math.max(260, Math.round(tela.clientWidth || 600)), H = W < 500 ? 260 : 310;
        const m = { l: 44, r: 14, t: 30, b: 40 }, Y0 = 60;
        const X = n => m.l + (W - m.l - m.r) * (n - 5) / 55, Y = e => m.t + (H - m.t - m.b) * (Y0 - Math.max(-Y0, Math.min(Y0, e))) / (2 * Y0);
        let s = `<rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="var(--bg)" stroke="var(--line)"/>`;
        for (let e = -60; e <= 60; e += 20) s += `<line x1="${m.l}" y1="${p2(Y(e))}" x2="${W - m.r}" y2="${p2(Y(e))}" stroke="${e ? 'var(--line)' : 'var(--mute)'}"/><text x="${m.l - 5}" y="${p2(Y(e))}" text-anchor="end" dominant-baseline="central" font-size="12.5" fill="var(--mute)">${e > 0 ? '+' + e : String(e).replace('-', '−')}</text>`;
        for (let n = 10; n <= 60; n += 10) s += `<text x="${p2(X(n))}" y="${H - m.b + 17}" text-anchor="middle" font-size="12.5" fill="var(--mute)">${n}</text>`;
        s += `<text x="${W - m.r}" y="${H - 5}" text-anchor="end" font-size="12.5" fill="var(--mute)">note per ottava n</text><text x="${m.l}" y="${m.t - 10}" font-size="12.5" fill="var(--mute)">errore (cent)</text>`;
        // l'errore massimo possibile, mezzo passo
        const inv = [], inv2 = []; for (let n = 5; n <= 60; n += 0.5) { inv.push(p2(X(n)) + ',' + p2(Y(600 / n))); inv2.push(p2(X(n)) + ',' + p2(Y(-600 / n))); }
        s += `<polyline points="${inv.join(' ')}" fill="none" stroke="var(--mute)" stroke-dasharray="4 4"/><polyline points="${inv2.join(' ')}" fill="none" stroke="var(--mute)" stroke-dasharray="4 4"/>`;
        s += `<line x1="${p2(X(st.n))}" y1="${m.t}" x2="${p2(X(st.n))}" y2="${H - m.b}" stroke="var(--ink)" stroke-width="2"/>`;
        const r = W < 500 ? 3.2 : 4;
        for (let n = 5; n <= 60; n++) {
          const sy = sistema(n), big = n === st.n || NOTI.includes(n);
          s += `<circle cx="${p2(X(n))}" cy="${p2(Y(sy.eq))}" r="${big ? r + 2 : r}" fill="var(--col)"/>`;
          s += `<rect x="${p2(X(n) - (big ? r + 2 : r))}" y="${p2(Y(sy.et) - (big ? r + 2 : r))}" width="${2 * (big ? r + 2 : r)}" height="${2 * (big ? r + 2 : r)}" fill="var(--a2)"/>`;
        }
        s += `<circle cx="${m.l + 12}" cy="${m.t + 14}" r="5" fill="var(--col)"/><text x="${m.l + 22}" y="${m.t + 14}" dominant-baseline="central" font-size="12.5" fill="var(--ink)">quinta</text>`
          + `<rect x="${m.l + 82}" y="${m.t + 9}" width="10" height="10" fill="var(--a2)"/><text x="${m.l + 98}" y="${m.t + 14}" dominant-baseline="central" font-size="12.5" fill="var(--ink)">terza maggiore</text>`;
        tela.innerHTML = `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Errori della migliore quinta e della migliore terza al variare del numero di note" font-family="Inter Tight, system-ui, sans-serif">${s}</svg>`;
      }
      function aggiorna() {
        $('#e-n').value = st.n; $('#e-nout').textContent = st.n;
        el.querySelectorAll('[data-n]').forEach(b => { b.className = +b.dataset.n === st.n ? 'btn on' : 'btn grigio'; });
        lettura(); grafico(); tabella();
      }
      el.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { st.n = +b.dataset.n; $('#e-cieca').hidden = true; aggiorna(); }));
      $('#e-n').addEventListener('input', e => { st.n = +e.target.value; $('#e-cieca').hidden = true; aggiorna(); });

      /* ---------- ascolto ---------- */
      const opz = { timbro: 'corda', amp: 0.3, att: 0.03 };
      /** Le frequenze da suonare: tipo 'n' naturale, 'p' pitagorica, 's' nel sistema a n note. */
      function note(tipo) {
        const s = sistema(st.n);
        const sol = tipo === 's' ? Math.pow(2, s.k / st.n) : 3 / 2;
        const mi = tipo === 's' ? Math.pow(2, s.h / st.n) : tipo === 'p' ? 81 / 64 : 5 / 4;
        const v = $('#e-int').value;
        return v === 'q' ? [DO, DO * sol] : v === 't' ? [DO, DO * mi] : [DO, DO * mi, DO * sol];
      }
      [['#e-pura', 'n'], ['#e-pit', 'p'], ['#e-sis', 's']].forEach(([id, t]) => $(id).addEventListener('click', () => { Suono.ferma(); Suono.insieme(note(t), 3, opz); }));
      $('#e-comma').addEventListener('click', () => { Suono.ferma(); Suono.insieme([DO, DO * 531441 / 524288], 4, opz); });
      $('#e-step').addEventListener('click', () => { Suono.ferma(); const f1 = DO * Math.pow(2, 1 / st.n); Suono.fila([DO, f1, DO, f1], 0.6, 0.55, { timbro: 'organo', amp: 0.22 }); });
      $('#e-scala').addEventListener('click', () => {
        Suono.ferma();
        const passo = Math.min(0.32, 6 / (st.n + 1));
        Suono.fila([...Array(st.n + 1).keys()].map(i => DO * Math.pow(2, i / st.n)), passo, passo * 0.95, { timbro: 'organo', amp: 0.2 });
      });
      function accordo(puro) {
        const s = sistema(st.n);
        Suono.ferma();
        Suono.insieme(puro ? [DO, DO * 5 / 4, DO * 3 / 2] : [DO, DO * Math.pow(2, s.h / st.n), DO * Math.pow(2, s.k / st.n)], 3, opz);
      }
      $('#e-a').addEventListener('click', () => accordo(st.A));
      $('#e-b').addEventListener('click', () => accordo(!st.A));
      $('#e-svela').addEventListener('click', () => { const c = $('#e-cieca'); c.hidden = false; c.innerHTML = `L'accordo naturale era <b>${st.A ? 'A' : 'B'}</b>; l'altro era nel sistema a ${st.n} note.`; });
      $('#e-nuova').addEventListener('click', () => { st.A = Math.random() < 0.5; $('#e-cieca').hidden = true; });

      const smetti = Disegno.osserva(el, grafico);
      aggiorna();
      return () => smetti();
    },
    calcoli: { sistema }
  });
})();
