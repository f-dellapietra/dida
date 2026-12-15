/* Laboratorio «Tredici quinte in dodici cassetti»: parti frazionarie di m·log2(3/2), cassetti, frazioni continue. */
(function () {
  'use strict';
  const ALFA = Math.log2(3 / 2);
  const QUINTE = ['Do', 'Sol', 'Re', 'La', 'Mi', 'Si', 'Fa♯', 'Do♯', 'Sol♯', 'Re♯', 'La♯', 'Mi♯', 'Si♯'];
  const frac = x => x - Math.floor(x);
  /** Il cassetto della quinta m quando l'ottava è divisa in n parti. */
  const cassetto = (m, n) => Math.min(n - 1, Math.floor(n * frac(m * ALFA) + 1e-12));
  /** Le coppie (m1 < m2) nello stesso cassetto, fra le quinte 0…N; per ciascuna, quante ottave e lo scarto in cent. */
  function collisioni(N, n) {
    const per = new Map(), out = [];
    for (let m = 0; m <= N; m++) { const c = cassetto(m, n); if (!per.has(c)) per.set(c, []); per.get(c).push(m); }
    per.forEach((L, c) => { for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const d = L[j] - L[i], p = Math.floor(L[j] * ALFA) - Math.floor(L[i] * ALFA);
      out.push({ c, m1: L[i], m2: L[j], d, p, scarto: 1200 * (d * ALFA - p) });
    } });
    return out.sort((a, b) => a.m2 - b.m2 || a.m1 - b.m1);
  }
  /** Frazione continua: i passaggi «parte intera, sottrai, inverti» e i convergenti. */
  function frazioneContinua(x, passi) {
    const out = []; let pm2 = 0, pm1 = 1, qm2 = 1, qm1 = 0;
    for (let k = 0; k < passi; k++) {
      const a = Math.floor(x + 1e-12);
      const p = a * pm1 + pm2, q = a * qm1 + qm2;
      out.push({ k, x, a, p, q, det: k ? p * qm1 - pm1 * q : null });
      pm2 = pm1; pm1 = p; qm2 = qm1; qm1 = q;
      x = 1 / (x - a);
    }
    return out;
  }

  registraLab({
    id: 'cassetti',
    titolo: 'Tredici quinte in dodici cassetti',
    anno: 3,
    breve: 'Si mettono le quinte una alla volta nei dodici cassetti dell\'ottava: alla tredicesima due cadono insieme, e la differenza dice che 12 quinte fanno quasi 7 ottave. Poi le frazioni continue trovano 5, 12, 41, 53.',
    unita: ['a3-5'],
    parole: 'principio dei cassetti, Dirichlet, quinte, ottave, log2(3/2), parte frazionaria, frazioni continue, convergenti, 12, 41, 53, comma pitagorico, perché 12 note, irrazionalità',
    monta(el) {
      el.innerHTML = `
        <div class="controlli">
          <div class="campo"><label for="c-n">Cassetti: l'ottava divisa in n parti</label><input type="range" id="c-n" min="2" max="60" step="1" value="12"><output id="c-nout">12</output></div>
          <div class="campo"><label for="c-N">Quinte: m da 0 a N</label><input type="range" id="c-N" min="0" max="60" step="1" value="0"><output id="c-Nout">0</output></div>
        </div>
        <div class="controlli">
          <button class="btn pieno" id="c-una">+ Una quinta</button>
          <button class="btn" id="c-riempi">Fino a n + 1 quinte</button>
          <button class="btn grigio" id="c-zero">Ricomincia</button>
          <button class="btn on" id="c-cerchio" aria-pressed="true">Cerchio</button>
          <button class="btn grigio" id="c-segm" aria-pressed="false">Segmento</button>
        </div>
        <div id="c-tela"></div>
        <div class="lettura" id="c-lett" aria-live="polite"></div>
        <h3>Le frazioni continue di log₂(3/2)</h3>
        <p class="mini muted">Parte intera, sottrai, inverti; e si ricomincia. Ogni riga dà un convergente p/q: q quinte valgono quasi p ottave, e nel sistema a q note la quinta sbaglia di poco.</p>
        <div class="controlli">
          <button class="btn pieno" id="c-passo">Un passo</button>
          <button class="btn grigio" id="c-tutti">Tutti i passi</button>
          <button class="btn grigio" id="c-via">Nascondi</button>
        </div>
        <div class="tabella"><table class="dati" id="c-fc"></table></div>`;
      const $ = s => el.querySelector(s);
      const fmt = Disegno.fmt;
      const st = { n: 12, N: 0, vista: 'cerchio', righe: 0 };
      const FC = frazioneContinua(ALFA, 8);
      const tela = $('#c-tela');
      const p2 = v => v.toFixed(1);
      const segno = (x, d) => (x > 0 ? '+' : x < 0 ? '−' : '') + fmt(Math.abs(x), d);

      function disegna() {
        const W = Math.max(260, Math.round(tela.clientWidth || 600));
        const C = collisioni(st.N, st.n), piene = new Set(C.map(x => x.c)), coinvolte = new Set();
        C.forEach(x => { coinvolte.add(x.m1); coinvolte.add(x.m2); });
        let s = '', H;
        const etichette = st.n <= 24;
        if (st.vista === 'cerchio') {
          H = Math.min(W, 470);
          const cx = W / 2, cy = H / 2, R = H / 2 - 34;
          const P = (f, r) => { const a = (-90 + 360 * f) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
          for (let c = 0; c < st.n; c++) {
            if (piene.has(c)) {
              const [x1, y1] = P(c / st.n, R), [x2, y2] = P((c + 1) / st.n, R), big = st.n === 2 ? 1 : 0;
              s += `<path d="M${p2(cx)},${p2(cy)} L${p2(x1)},${p2(y1)} A${p2(R)},${p2(R)} 0 ${big} 1 ${p2(x2)},${p2(y2)} Z" fill="var(--a2)" fill-opacity="0.16"/>`;
            }
          }
          s += `<circle cx="${p2(cx)}" cy="${p2(cy)}" r="${p2(R)}" fill="none" stroke="var(--mute)" stroke-width="1.5"/>`;
          for (let c = 0; c < st.n; c++) {
            const [x, y] = P(c / st.n, R);
            s += `<line x1="${p2(cx)}" y1="${p2(cy)}" x2="${p2(x)}" y2="${p2(y)}" stroke="var(--line)" stroke-width="1.2"/>`;
            if (etichette) { const [tx, ty] = P((c + 0.5) / st.n, R + 16); s += `<text x="${p2(tx)}" y="${p2(ty)}" text-anchor="middle" dominant-baseline="central" font-size="12" fill="var(--mute)">${c}</text>`; }
          }
          const rm = m => R * (0.3 + 0.64 * m / Math.max(st.N, 1));
          for (let m = 0; m <= st.N; m++) {
            const f = frac(m * ALFA), [x, y] = P(f, rm(m)), on = coinvolte.has(m), ultima = m === st.N && st.N > 0;
            s += `<line x1="${p2(cx)}" y1="${p2(cy)}" x2="${p2(x)}" y2="${p2(y)}" stroke="${on ? 'var(--a2)' : 'var(--col)'}" stroke-opacity="0.35"/>`;
            s += `<circle cx="${p2(x)}" cy="${p2(y)}" r="${on || ultima ? 7 : 5}" fill="${on ? 'var(--a2)' : 'var(--col)'}" stroke="${ultima ? 'var(--ink)' : 'var(--bg)'}" stroke-width="2"/>`;
            if (st.N <= 30 || on) s += `<text x="${p2(x + 9)}" y="${p2(y - 8)}" font-size="${on ? 14 : 12}" font-weight="${on ? 700 : 500}" fill="${on ? 'var(--a2)' : 'var(--ink)'}">${m}</text>`;
          }
        } else {
          const m0 = { l: 34, r: 14, t: 26, b: 28 }, rh = Math.max(7, Math.min(20, 380 / (st.N + 1)));
          H = m0.t + (st.N + 1) * rh + m0.b;
          const X = f => m0.l + (W - m0.l - m0.r) * f;
          for (let c = 0; c < st.n; c++) {
            if (piene.has(c)) s += `<rect x="${p2(X(c / st.n))}" y="${m0.t}" width="${p2(X((c + 1) / st.n) - X(c / st.n))}" height="${p2(H - m0.t - m0.b)}" fill="var(--a2)" fill-opacity="0.16"/>`;
            s += `<line x1="${p2(X(c / st.n))}" y1="${m0.t - 6}" x2="${p2(X(c / st.n))}" y2="${H - m0.b}" stroke="var(--line)"/>`;
            if (etichette) s += `<text x="${p2(X((c + 0.5) / st.n))}" y="${m0.t - 10}" text-anchor="middle" font-size="12" fill="var(--mute)">${c}</text>`;
          }
          s += `<line x1="${p2(X(1))}" y1="${m0.t - 6}" x2="${p2(X(1))}" y2="${H - m0.b}" stroke="var(--line)"/>`;
          s += `<text x="${m0.l}" y="${H - 8}" font-size="12.5" fill="var(--mute)">0</text><text x="${p2(X(1))}" y="${H - 8}" text-anchor="end" font-size="12.5" fill="var(--mute)">1 ottava</text>`;
          for (let m = 0; m <= st.N; m++) {
            const y = m0.t + (m + 0.5) * rh, x = X(frac(m * ALFA)), on = coinvolte.has(m);
            if (rh >= 11 || on) s += `<text x="${m0.l - 6}" y="${p2(y)}" text-anchor="end" dominant-baseline="central" font-size="${rh >= 14 ? 12.5 : 10}" fill="${on ? 'var(--a2)' : 'var(--mute)'}">${m}</text>`;
            s += `<circle cx="${p2(x)}" cy="${p2(y)}" r="${Math.min(6, rh / 2 - 0.5)}" fill="${on ? 'var(--a2)' : 'var(--col)'}"/>`;
          }
        }
        tela.innerHTML = `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Le posizioni delle quinte da 0 a ${st.N} nell'ottava divisa in ${st.n} cassetti" font-family="Inter Tight, system-ui, sans-serif">${s}</svg>`;
      }
      function lettura() {
        const m = st.N, x = m * ALFA, f = frac(x), c = cassetto(m, st.n);
        const C = collisioni(st.N, st.n);
        let t = `Quinta m = <b>${m}</b>${m < QUINTE.length ? ` (${QUINTE[m]})` : ''}: ${m} · 0,58496… = ${fmt(x, 4)}, parte frazionaria ${fmt(f, 4)}, cassetto <b>${c}</b> di ${st.n}.`;
        if (!C.length) t += st.N + 1 <= st.n ? ` Finora ${st.N + 1} quinte in ${st.n} cassetti, tutte in cassetti diversi. Quante se ne possono aggiungere prima che due cadano insieme?` : '';
        else {
          const prima = C[0];
          t += `<br>Le quinte ${prima.m1} e ${prima.m2} cadono nello stesso cassetto (il ${prima.c}). La differenza: <b>${prima.d} quinte ≈ ${prima.p} ottave</b>, con uno scarto di ${segno(prima.scarto, 2)} cent, meno di 1200/${st.n} = ${fmt(1200 / st.n, 1)}.`;
          if (C.length > 1) t += ` In tutto ${C.length} coppie nello stesso cassetto.`;
          if (st.N + 1 > st.n) t += ` Con ${st.N + 1} quinte e ${st.n} cassetti il principio dei cassetti garantisce almeno una coppia; quale coppia sia lo dice il calcolo.`;
        }
        $('#c-lett').innerHTML = t;
      }
      function tabellaFC() {
        const R = FC.slice(0, st.righe);
        $('#c-fc').innerHTML = '<thead><tr><th class="n">passo</th><th class="n">numero</th><th class="n">parte intera</th><th class="n">convergente p/q</th><th class="n">q quinte − p ottave (cent)</th><th class="n">quinta nel sistema a q note (errore, cent)</th><th class="n">p q′ − p′ q, con p′/q′ il precedente</th></tr></thead><tbody>'
          + (R.length ? R.map(r => `<tr><td class="n">${r.k}</td><td class="n">${fmt(r.x, 5)}</td><td class="n"><b>${r.a}</b></td><td class="n"><b>${r.p}/${r.q}</b></td>`
            + `<td class="n">${r.k ? segno(1200 * (r.q * ALFA - r.p), 2) : ''}</td><td class="n">${r.q > 1 ? segno(1200 * (r.p / r.q - ALFA), r.q > 100 ? 4 : 3) : ''}</td><td class="n">${r.det == null ? '' : segno(r.det, 0)}</td></tr>`).join('')
            : '<tr><td colspan="7" class="muted">Si parte da log₂(3/2) = 0,58496… Premete «Un passo».</td></tr>') + '</tbody>';
        $('#c-passo').disabled = st.righe >= FC.length;
      }
      function aggiorna() {
        $('#c-N').value = st.N; $('#c-Nout').textContent = st.N; $('#c-n').value = st.n; $('#c-nout').textContent = st.n;
        disegna(); lettura();
      }
      $('#c-n').addEventListener('input', e => { st.n = +e.target.value; aggiorna(); });
      $('#c-N').addEventListener('input', e => { st.N = +e.target.value; aggiorna(); });
      $('#c-una').addEventListener('click', () => {
        st.N = Math.min(60, st.N + 1); aggiorna();
        Suono.ferma();
        const f = 261.63 * Math.pow(2, frac(st.N * ALFA));
        Suono.fila([261.63, f], 0.45, 0.42, { timbro: 'organo', amp: 0.2 });
      });
      $('#c-riempi').addEventListener('click', () => { st.N = Math.min(60, st.n); aggiorna(); });
      $('#c-zero').addEventListener('click', () => { st.N = 0; aggiorna(); });
      function vista(v) {
        st.vista = v;
        $('#c-cerchio').className = v === 'cerchio' ? 'btn on' : 'btn grigio'; $('#c-segm').className = v === 'cerchio' ? 'btn grigio' : 'btn on';
        $('#c-cerchio').setAttribute('aria-pressed', v === 'cerchio'); $('#c-segm').setAttribute('aria-pressed', v !== 'cerchio');
        disegna();
      }
      $('#c-cerchio').addEventListener('click', () => vista('cerchio'));
      $('#c-segm').addEventListener('click', () => vista('segmento'));
      $('#c-passo').addEventListener('click', () => { st.righe = Math.min(FC.length, st.righe + 1); tabellaFC(); });
      $('#c-tutti').addEventListener('click', () => { st.righe = FC.length; tabellaFC(); });
      $('#c-via').addEventListener('click', () => { st.righe = 0; tabellaFC(); });
      const smetti = Disegno.osserva(el, disegna);
      aggiorna(); tabellaFC();
      return () => smetti();
    },
    calcoli: { cassetto, collisioni, frazioneContinua, ALFA }
  });
})();
