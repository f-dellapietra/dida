/* Laboratorio «Il mesotonico»: la quinta accorciata di una frazione α di comma sintonico. */
(function () {
  'use strict';
  const L2 = Math.log2;
  const COMMA = 1200 * L2(81 / 80);   // comma sintonico, 21,51 cent
  const QUINTA = 1200 * L2(3 / 2);    // 701,96 cent
  const TERZA = 1200 * L2(5 / 4);     // 386,31 cent
  const TERZAm = 1200 * L2(6 / 5);    // 315,64 cent
  const DO = 261.63;
  const ALFA_EQ = (QUINTA - 700) / COMMA; // la quinta dell'equabile: circa 1/11 di comma
  const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

  /** Le grandezze del temperamento «a α comma». */
  function temperamento(a) {
    const q = QUINTA - a * COMMA;
    const t = 4 * q - 2400, m = 2400 - 3 * q;
    return { q, t, m, eq: q - QUINTA, et: t - TERZA, em: m - TERZAm };
  }
  /** Somma pesata dei quadrati degli errori, in commi: A α² + B α + C, e il suo minimo. */
  function parabola(w5, w3, wm) {
    const A = w5 + 16 * w3 + 9 * wm, B = -(8 * w3 + 6 * wm), C = w3 + wm;
    const num = 4 * w3 + 3 * wm, den = A, g = mcd(num, den) || 1;
    return { A, B, C, num: num / g, den: den / g, min: den ? num / den : null };
  }
  const TACCHE = [[0, '0'], [1 / 6, '1/6'], [1 / 4, '1/4'], [2 / 7, '2/7'], [1 / 3, '1/3'], [1 / 2, '1/2'], [7 / 26, '7/26']];
  const nomeAlfa = a => { const t = TACCHE.find(x => Math.abs(x[0] - a) < 6e-4); if (t) return t[1]; if (Math.abs(a - ALFA_EQ) < 6e-4) return '≈ 1/11'; return Disegno.fmt(a, 3); };

  registraLab({
    id: 'mesotonico',
    titolo: 'Il mesotonico',
    anno: 2,
    breve: 'Si accorcia la quinta di una frazione di comma e si guarda che cosa succede alle terze; il compromesso migliore è il vertice di una parabola. Poi si ascolta l\'accordo Do-Mi-Sol in tre accordature.',
    unita: ['a2-mesotonico', 'a2-reticolo'],
    parole: 'mesotonico, temperamento, comma sintonico, 81/80, quinta temperata, terza maggiore, terza minore, cent, parabola, vertice, minimi quadrati, Aron, Zarlino, Salinas, quarto di comma, equabile, pitagorica, battimenti',
    monta(el) {
      el.innerHTML = `
        <div class="controlli">
          <div class="campo"><label for="m-a">Quanto si accorcia la quinta: α, in frazioni di comma sintonico</label>
            <input type="range" id="m-a" min="0" max="0.5" step="0.0005" value="0.25" list="m-tacche"><output id="m-aout">1/4</output></div>
          <datalist id="m-tacche">${TACCHE.slice(0, 6).map(t => `<option value="${t[0]}" label="${t[1]}"></option>`).join('')}</datalist>
        </div>
        <div class="controlli" role="group" aria-label="Valori di α">
          <button class="btn grigio" data-a="0">0: pitagorica</button>
          <button class="btn grigio" data-a="eq">≈ 1/11: equabile</button>
          <button class="btn grigio" data-a="${1 / 6}">1/6</button>
          <button class="btn grigio" data-a="0.25">1/4</button>
          <button class="btn grigio" data-a="${2 / 7}">2/7</button>
          <button class="btn grigio" data-a="${1 / 3}">1/3</button>
        </div>
        <div class="lettura" id="m-lett" aria-live="polite"></div>
        <div id="m-g1"></div>
        <h3>Il compromesso migliore</h3>
        <p class="mini muted">Si sommano i quadrati degli errori (in commi), ciascuno con un peso: quanto conta la quinta, quanto la terza maggiore, quanto la terza minore. Prevedete dove cade il minimo, poi mostratelo.</p>
        <div class="controlli">
          <div class="campo"><label for="m-w5">Peso della quinta</label><input type="number" id="m-w5" min="0" max="9" step="1" value="1"></div>
          <div class="campo"><label for="m-w3">Peso della terza maggiore</label><input type="number" id="m-w3" min="0" max="9" step="1" value="1"></div>
          <div class="campo"><label for="m-wm">Peso della terza minore</label><input type="number" id="m-wm" min="0" max="9" step="1" value="1"></div>
        </div>
        <div class="controlli" role="group" aria-label="Pesi pronti">
          <button class="btn grigio" data-w="1,1,1">1, 1, 1</button>
          <button class="btn grigio" data-w="3,3,1">3, 3, 1</button>
          <button class="btn grigio" data-w="1,1,2">1, 1, 2</button>
          <button class="btn grigio" data-w="1,1,0">solo quinta e terza maggiore</button>
          <button class="btn pieno" id="m-min">Mostra il minimo</button>
        </div>
        <div id="m-g2"></div>
        <div class="lettura" id="m-par" aria-live="polite"></div>
        <h3>Ascoltare</h3>
        <div class="controlli">
          <div class="campo"><label for="m-cosa">Che cosa suonare</label><select id="m-cosa"><option value="acc">l'accordo Do-Mi-Sol</option><option value="ter">la terza Do-Mi</option><option value="qui">la quinta Do-Sol</option></select></div>
        </div>
        <div class="controlli">
          <button class="btn pieno" id="m-s-t">▶ Con la quinta scelta</button>
          <button class="btn" id="m-s-e">▶ Equabile</button>
          <button class="btn" id="m-s-p">▶ Pitagorica</button>
          <button class="btn" id="m-s-n">▶ Naturale (5/4 e 3/2)</button>
        </div>
        <div class="controlli">
          <span class="mini muted">Alla cieca: una delle due è naturale, l'altra usa la quinta scelta.</span>
          <button class="btn grigio" id="m-c-a">▶ A</button>
          <button class="btn grigio" id="m-c-b">▶ B</button>
          <button class="btn grigio" id="m-c-s">Svela</button>
          <button class="btn grigio" id="m-c-n">Nuova prova</button>
        </div>
        <div class="lettura" id="m-cieca" hidden></div>`;
      const $ = s => el.querySelector(s);
      const st = { a: 0.25, w: [1, 1, 1], min: false, ciecaA: Math.random() < 0.5 };
      const g1 = $('#m-g1'), g2 = $('#m-g2');
      const p2 = v => v.toFixed(1);
      const fmt = Disegno.fmt;
      const segno = (x, d) => (x > 0.0005 ? '+' : x < -0.0005 ? '−' : '') + fmt(Math.abs(x), d);

      /* ---------- grafico degli errori ---------- */
      function assi(W, H, m, ymin, ymax, etY) {
        const X = a => m.l + (W - m.l - m.r) * a / 0.5;
        const Y = y => m.t + (H - m.t - m.b) * (ymax - y) / (ymax - ymin);
        let s = `<rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="var(--bg)" stroke="var(--line)"/>`;
        TACCHE.slice(0, 6).forEach(([v, n]) => {
          s += `<line x1="${p2(X(v))}" y1="${m.t}" x2="${p2(X(v))}" y2="${H - m.b}" stroke="var(--line)" stroke-dasharray="${v === 0 || v === 0.5 ? '' : '3 4'}"/>`
            + `<text x="${p2(X(v))}" y="${H - m.b + 18}" text-anchor="middle" font-size="13" fill="var(--mute)">${n}</text>`;
        });
        s += `<text x="${W - m.r}" y="${H - 4}" text-anchor="end" font-size="12.5" fill="var(--mute)">α (frazione di comma)</text>`;
        s += `<text x="${m.l}" y="${m.t - 8}" font-size="12.5" fill="var(--mute)">${etY}</text>`;
        return { s, X, Y };
      }
      function grafico1() {
        const W = Math.max(260, Math.round(g1.clientWidth || 600)), H = W < 500 ? 250 : 300;
        const m = { l: 46, r: 14, t: 26, b: 40 }, ymin = -24, ymax = 24;
        const { s: base, X, Y } = assi(W, H, m, ymin, ymax, 'errore in cent');
        let s = base;
        for (let y = -20; y <= 20; y += 10) s += `<line x1="${m.l}" y1="${p2(Y(y))}" x2="${W - m.r}" y2="${p2(Y(y))}" stroke="${y ? 'var(--line)' : 'var(--mute)'}" stroke-width="${y ? 1 : 1.4}"/><text x="${m.l - 6}" y="${p2(Y(y))}" text-anchor="end" dominant-baseline="central" font-size="12.5" fill="var(--mute)">${y > 0 ? '+' + y : y}</text>`;
        const serie = [['eq', 'quinta', 'var(--col)'], ['et', 'terza maggiore', 'var(--a4)'], ['em', 'terza minore', 'var(--warn)']];
        serie.forEach(([k, n, c], i) => {
          const a0 = temperamento(0)[k], a1 = temperamento(0.5)[k];
          s += `<line x1="${p2(X(0))}" y1="${p2(Y(a0))}" x2="${p2(X(0.5))}" y2="${p2(Y(a1))}" stroke="${c}" stroke-width="3"/>`;
          const lx = m.l + 10 + i * Math.min(150, (W - m.l - m.r) / 3);
          s += `<rect x="${p2(lx)}" y="${m.t + 8}" width="14" height="5" fill="${c}"/><text x="${p2(lx + 19)}" y="${m.t + 12}" dominant-baseline="central" font-size="12.5" fill="var(--ink)">${n}</text>`;
        });
        const T = temperamento(st.a);
        s += `<line x1="${p2(X(st.a))}" y1="${m.t}" x2="${p2(X(st.a))}" y2="${H - m.b}" stroke="var(--ink)" stroke-width="2"/>`;
        serie.forEach(([k, n, c]) => { s += `<circle cx="${p2(X(st.a))}" cy="${p2(Y(T[k]))}" r="6" fill="${c}" stroke="var(--bg)" stroke-width="2"/>`; });
        g1.innerHTML = `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Errori di quinta, terza maggiore e terza minore al variare di α" font-family="Inter Tight, system-ui, sans-serif">${s}</svg>`;
      }
      function grafico2() {
        const W = Math.max(260, Math.round(g2.clientWidth || 600)), H = W < 500 ? 210 : 240;
        const P = parabola(...st.w), f = a => P.A * a * a + P.B * a + P.C;
        let ymax = 0; for (let i = 0; i <= 50; i++) ymax = Math.max(ymax, f(i / 100));
        ymax = Math.max(0.5, Math.ceil(ymax * 2) / 2);
        const m = { l: 46, r: 14, t: 26, b: 40 };
        const { s: base, X, Y } = assi(W, H, m, 0, ymax, 'somma pesata dei quadrati (commi²)');
        let s = base;
        const passo = ymax <= 2 ? 0.5 : ymax <= 6 ? 1 : ymax <= 15 ? 2.5 : 5;
        for (let y = passo; y <= ymax + 1e-9; y += passo) s += `<line x1="${m.l}" y1="${p2(Y(y))}" x2="${W - m.r}" y2="${p2(Y(y))}" stroke="var(--line)"/><text x="${m.l - 6}" y="${p2(Y(y))}" text-anchor="end" dominant-baseline="central" font-size="12.5" fill="var(--mute)">${Disegno.fmtMax(y, 1)}</text>`;
        const pts = []; for (let i = 0; i <= 100; i++) { const a = i / 200; pts.push(p2(X(a)) + ',' + p2(Y(f(a)))); }
        s += `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--col)" stroke-width="3"/>`;
        s += `<circle cx="${p2(X(st.a))}" cy="${p2(Y(f(st.a)))}" r="6" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`;
        if (st.min && P.min != null && P.min <= 0.5) s += `<circle cx="${p2(X(P.min))}" cy="${p2(Y(f(P.min)))}" r="8" fill="var(--a4)" stroke="var(--bg)" stroke-width="2"/><text x="${p2(X(P.min))}" y="${p2(Y(f(P.min)) - 14)}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--a4)">α = ${P.num}/${P.den}</text>`;
        g2.innerHTML = `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="La somma pesata dei quadrati degli errori è una parabola in α" font-family="Inter Tight, system-ui, sans-serif">${s}</svg>`;
      }
      function lettura() {
        const T = temperamento(st.a), r = Math.pow(2, T.q / 1200);
        const fMi = DO * Math.pow(2, T.t / 1200), fSol = DO * r;
        const bt = Math.abs(5 * DO - 4 * fMi), bq = Math.abs(3 * DO - 2 * fSol);
        $('#m-lett').innerHTML = `α = <b>${nomeAlfa(st.a)}</b> di comma. La quinta vale <b>${fmt(T.q, 2)}</b> cent (rapporto ${fmt(r, 4)}), cioè ${segno(T.eq, 2)} cent rispetto a 3/2.<br>`
          + `Terza maggiore, quattro quinte meno due ottave: <b>${fmt(T.t, 2)}</b> cent, errore <b>${segno(T.et, 2)}</b> rispetto a 5/4.<br>`
          + `Terza minore, due ottave meno tre quinte: ${fmt(T.m, 2)} cent, errore ${segno(T.em, 2)} rispetto a 6/5.<br>`
          + `<span class="mini">In commi gli errori valgono −α, 1 − 4α e 3α − 1. Con il Do a 262 Hz la terza Do-Mi batte circa ${fmt(bt, 1)} volte al secondo, la quinta Do-Sol ${fmt(bq, 1)}.</span>`;
      }
      function letturaPar() {
        const P = parabola(...st.w), w = st.w;
        const termine = (c, x) => c === 0 ? '' : (c > 0 ? ' + ' : ' − ') + (Math.abs(c) === 1 && x ? '' : Math.abs(c)) + x;
        let t = `Con i pesi ${w.join(', ')}: ${w[0]}·α² + ${w[1]}·(1 − 4α)² + ${w[2]}·(3α − 1)² = <b>${((P.A === 1 ? '' : P.A) + 'α²' + termine(P.B, 'α') + termine(P.C, ''))}</b>.`;
        if (!P.A) t += ' Con tutti i pesi nulli non c\'è niente da minimizzare.';
        else if (st.min) {
          t += ` Il vertice della parabola è in α = ${-P.B}/(2·${P.A}) = <b>${P.num}/${P.den}</b> ≈ ${fmt(P.min, 4)} di comma: una quinta di ${fmt(temperamento(P.min).q, 2)} cent.`;
          const nomi = { '1/4': ' È il mesotonico a 1/4 di comma, quello che rende pura la terza maggiore.', '2/7': ' È il temperamento a 2/7 di comma.', '7/26': '' };
          t += nomi[P.num + '/' + P.den] || '';
        } else t += ' Dove ha il minimo?';
        $('#m-par').innerHTML = t;
      }
      function aggiorna() { $('#m-aout').textContent = nomeAlfa(st.a); lettura(); grafico1(); grafico2(); letturaPar(); }
      function mettiA(a) { st.a = Math.max(0, Math.min(0.5, a)); $('#m-a').value = st.a; nascondiCieca(); aggiorna(); }

      $('#m-a').addEventListener('input', e => { st.a = +e.target.value; nascondiCieca(); aggiorna(); });
      el.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => mettiA(b.dataset.a === 'eq' ? ALFA_EQ : +b.dataset.a)));
      function pesi() {
        st.w = ['#m-w5', '#m-w3', '#m-wm'].map(s => { const v = Math.round(+String($(s).value).replace(',', '.')); return Number.isFinite(v) ? Math.max(0, Math.min(9, v)) : 0; });
        st.min = false; grafico2(); letturaPar();
      }
      ['#m-w5', '#m-w3', '#m-wm'].forEach(s => $(s).addEventListener('input', pesi));
      el.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => {
        const v = b.dataset.w.split(','); ['#m-w5', '#m-w3', '#m-wm'].forEach((s, i) => { $(s).value = v[i]; }); pesi();
      }));
      $('#m-min').addEventListener('click', () => { st.min = true; grafico2(); letturaPar(); });

      /* ---------- ascolto ---------- */
      function accordo(tipo) {
        let mi, sol;
        if (tipo === 't') { const T = temperamento(st.a); mi = Math.pow(2, T.t / 1200); sol = Math.pow(2, T.q / 1200); }
        if (tipo === 'e') { mi = Math.pow(2, 4 / 12); sol = Math.pow(2, 7 / 12); }
        if (tipo === 'p') { mi = 81 / 64; sol = 3 / 2; }
        if (tipo === 'n') { mi = 5 / 4; sol = 3 / 2; }
        const cosa = $('#m-cosa').value;
        if (cosa === 'ter') return [DO, DO * mi];
        if (cosa === 'qui') return [DO, DO * sol];
        return [DO, DO * mi, DO * sol];
      }
      const suona = tipo => { Suono.ferma(); Suono.insieme(accordo(tipo), 3, { timbro: 'corda', amp: 0.3, att: 0.03 }); };
      [['#m-s-t', 't'], ['#m-s-e', 'e'], ['#m-s-p', 'p'], ['#m-s-n', 'n']].forEach(([s, t]) => $(s).addEventListener('click', () => suona(t)));
      function nascondiCieca() { $('#m-cieca').hidden = true; }
      $('#m-c-a').addEventListener('click', () => suona(st.ciecaA ? 'n' : 't'));
      $('#m-c-b').addEventListener('click', () => suona(st.ciecaA ? 't' : 'n'));
      $('#m-c-s').addEventListener('click', () => {
        const c = $('#m-cieca'); c.hidden = false;
        c.innerHTML = `La naturale era la <b>${st.ciecaA ? 'A' : 'B'}</b>; l'altra usava la quinta a ${nomeAlfa(st.a)} di comma.`;
      });
      $('#m-c-n').addEventListener('click', () => { st.ciecaA = Math.random() < 0.5; nascondiCieca(); });

      const smetti = Disegno.osserva(el, () => { grafico1(); grafico2(); });
      aggiorna();
      return () => { smetti(); };
    },
    calcoli: { temperamento, parabola, COMMA, ALFA_EQ }
  });
})();
