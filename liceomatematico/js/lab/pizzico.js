/* Laboratorio «pizzico» (Anno IV, incontro a4-3): la corda pizzicata.
   Forma iniziale a triangolo con il punto di pizzico p trascinabile, coefficienti
   b_n = 2 sin(nπp) / (n²π² p(1−p)), somma parziale con N termini, ascolto. */
(function () {
  'use strict';
  const D = window.Disegno, S = window.Suono;
  const FONT = '14px "Inter Tight", Inter, system-ui, sans-serif';
  const NMAX = 40, NBAR = 24, F0 = 196;

  function osservaTutto(el, fn) {
    const stop = D.osserva(el, fn);
    const mo = new MutationObserver(fn);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { stop(); mo.disconnect(); };
  }
  function tavolozza(el) {
    const c = n => D.colore(n, el);
    return { ink: c('--ink'), mute: c('--mute'), line: c('--line'), col: c('--col'), a1: c('--a1'), a2: c('--a2'), warn: c('--warn') };
  }
  // coefficiente dell'armonica n per una corda lunga 1, alzata di 1 nel punto p
  const bn = (n, p) => 2 * Math.sin(n * Math.PI * p) / (n * n * Math.PI * Math.PI * p * (1 - p));
  // frazioni semplici su cui il punto «scatta» quando ci si passa vicino
  const FRAZ = [];
  [2, 3, 4, 5, 6, 8, 10].forEach(q => { for (let a = 1; a < q; a++) if (D.mcd(a, q) === 1) FRAZ.push([a, q]); });

  registraLab({
    id: 'pizzico',
    titolo: 'La corda pizzicata',
    anno: 4,
    breve: 'Dove si pizzica la corda decide quali armoniche ci sono. Pizzicando a un terzo mancano proprio le armoniche multiple di 3, e la somma di Fourier ricostruisce il triangolo di partenza.',
    unita: ['a4-3'],
    parole: 'corda pizzicata, punto di pizzico, armoniche mancanti, serie di Fourier, coefficienti, somma parziale, spettro, chitarra, decadimento 1/n², log-log',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Punti di pizzico pronti">
          <span class="mini muted">Pizzico a</span>
          ${[[1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [1, 10]].map(([a, q]) => `<button class="btn grigio" data-p="${a}/${q}">${a}/${q}</button>`).join('')}
        </div>
        <p class="mini muted">La corda vista di lato, appena prima di lasciarla: il punto colorato si trascina. In colore la somma di Fourier con i primi N termini.</p>
        <canvas id="pz-corda" aria-label="La corda a triangolo e la somma parziale di Fourier"></canvas>
        <div class="controlli">
          <div class="campo"><label for="pz-p">Punto di pizzico p (frazione della corda)</label><input id="pz-p" type="range" min="0.02" max="0.98" step="0.005" value="0.5"><output id="pz-op"></output></div>
          <div class="campo"><label for="pz-n">Termini della somma N</label><input id="pz-n" type="range" min="1" max="${NMAX}" step="1" value="5"><output id="pz-on"></output></div>
        </div>
        <div class="controlli">
          <button class="btn pieno" id="pz-play">▶ Ascolta questo pizzico</button>
          <button class="btn" id="pz-fila">▶ In fila: 1/2, 1/3, 1/4, 1/10</button>
          <button class="btn grigio" id="pz-nascondi" aria-pressed="false">Nascondi lo spettro</button>
          <button class="btn grigio" id="pz-log" aria-pressed="false">Scala log-log</button>
        </div>
        <div id="pz-sp">
          <p class="mini muted" id="pz-cap"></p>
          <canvas id="pz-spettro" aria-label="Ampiezze delle armoniche"></canvas>
        </div>
        <div class="lettura" id="pz-lett" aria-live="polite"></div>`;

      const $ = s => el.querySelector(s);
      let C = tavolozza(el);
      const pi = $('#pz-p'), ni = $('#pz-n'), cc = $('#pz-corda'), cs = $('#pz-spettro');
      let p = 0.5, fraz = [1, 2], nascosto = false, logScala = false, timer = [];
      const N = () => Number(ni.value);

      function impostaP(x, esatta) {
        if (esatta) { fraz = esatta; p = esatta[0] / esatta[1]; }
        else {
          fraz = null; p = Math.min(0.98, Math.max(0.02, x));
          for (const [a, q] of FRAZ) if (Math.abs(p - a / q) < 0.004) { fraz = [a, q]; p = a / q; break; }
        }
        pi.value = p; tutto();
      }
      const mancano = n => fraz && (n * fraz[0]) % fraz[1] === 0;
      const pTesto = () => (fraz ? `${fraz[0]}/${fraz[1]}` : D.fmt(p, 3));

      function letture() {
        $('#pz-op').textContent = pTesto();
        $('#pz-on').textContent = N();
        let s = `Pizzico a <b>p = ${pTesto()}</b> della corda. `;
        if (nascosto) s += 'Quali armoniche mancheranno? Prevedete, poi mostrate lo spettro.';
        else if (fraz) {
          const q = fraz[1];
          s += `Mancano le armoniche multiple di <b>${q}</b>: ${[1, 2, 3, 4].map(k => k * q).join(', ')}, … `;
          s += `Il punto ${fraz[0]}/${q} è un nodo dell'armonica ${q} e dei suoi multipli: lì quelle armoniche stanno ferme, e un pizzico proprio lì non le mette in moto.`;
        } else s += 'Non è una frazione con denominatore piccolo: nessuna delle prime armoniche manca del tutto, ma quelle con un nodo vicino al punto di pizzico sono deboli.';
        const b1 = Math.abs(bn(1, p)), b2 = Math.abs(bn(2, p)), b3 = Math.abs(bn(3, p));
        if (!nascosto) s += `<br><span class="mini muted">Ampiezze relative alla prima: |b₂/b₁| = ${D.fmt(b2 / b1, 3)}, |b₃/b₁| = ${D.fmt(b3 / b1, 3)}.</span>`;
        $('#pz-lett').innerHTML = s;
        $('#pz-cap').textContent = logScala
          ? 'Le stesse ampiezze in scala log-log: i punti stanno sotto la retta tratteggiata di pendenza −2 (il calo 1/n²).'
          : `Le ampiezze |bₙ| delle prime ${NBAR} armoniche, divise per la più grande. In colore le prime N, quelle sommate qui sopra; i segni ✕ sono le armoniche che mancano.`;
      }

      let geom = null;
      function disegnaCorda() {
        const { ctx: g, w, h } = D.tela(cc, 200);
        g.font = FONT;
        const m = 22, x0 = m, x1 = w - m, yc = h * 0.62, H = h * 0.48;
        geom = { x0, x1, yc, H };
        const X = x => x0 + (x1 - x0) * x;
        // ponticelli
        g.fillStyle = C.mute; g.fillRect(x0 - 5, yc - 6, 5, 18); g.fillRect(x1, yc - 6, 5, 18);
        g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, yc); g.lineTo(x1, yc); g.stroke();
        // tacche delle frazioni comuni
        g.fillStyle = C.mute; g.textAlign = 'center';
        [[1, 4], [1, 3], [1, 2], [2, 3], [3, 4]].forEach(([a, q]) => {
          const x = X(a / q); g.fillRect(x - 0.5, yc + 4, 1, 7); g.fillText(`${a}/${q}`, x, yc + 26);
        });
        // il triangolo
        g.strokeStyle = C.ink; g.lineWidth = 2; g.setLineDash([6, 4]);
        g.beginPath(); g.moveTo(x0, yc); g.lineTo(X(p), yc - H); g.lineTo(x1, yc); g.stroke(); g.setLineDash([]);
        // la somma parziale
        const n = N(), W = Math.round(x1 - x0), bs = [];
        for (let k = 1; k <= n; k++) bs.push(bn(k, p));
        g.strokeStyle = C.col; g.lineWidth = 2.8; g.beginPath();
        for (let i = 0; i <= W; i++) {
          const x = i / W; let s = 0;
          for (let k = 1; k <= n; k++) s += bs[k - 1] * Math.sin(k * Math.PI * x);
          const y = yc - H * s; i ? g.lineTo(x0 + i, y) : g.moveTo(x0 + i, y);
        }
        g.stroke();
        // la maniglia
        g.fillStyle = C.col; g.beginPath(); g.arc(X(p), yc - H, 10, 0, 2 * Math.PI); g.fill();
        g.fillStyle = C.ink; g.textAlign = 'left'; g.fillText(`N = ${n}`, x0, 16);
        g.textAlign = 'right'; g.fillStyle = C.mute; g.fillText('tratteggio: la forma vera', x1, 16);
      }

      function disegnaSpettro() {
        if (nascosto) return;
        const { ctx: g, w, h } = D.tela(cs, 190);
        g.font = FONT;
        const m = 12, base = h - 24, top = 12;
        const v = Array.from({ length: NBAR }, (_, i) => Math.abs(bn(i + 1, p)));
        const max = Math.max(...v);
        if (!logScala) {
          const passo = (w - 2 * m) / NBAR, lb = Math.max(3, passo * 0.6);
          g.strokeStyle = C.line; g.lineWidth = 1;
          g.beginPath(); g.moveTo(m, base + 0.5); g.lineTo(w - m, base + 0.5); g.stroke();
          g.textAlign = 'center';
          for (let i = 0; i < NBAR; i++) {
            const n = i + 1, x = m + passo * (i + 0.5), hb = (base - top) * v[i] / max;
            if (mancano(n)) {
              g.strokeStyle = C.warn; g.lineWidth = 2; const r = Math.min(6, passo * 0.3);
              g.beginPath(); g.moveTo(x - r, base - 4 - r); g.lineTo(x + r, base - 4 + r); g.moveTo(x + r, base - 4 - r); g.lineTo(x - r, base - 4 + r); g.stroke();
            } else {
              g.fillStyle = n <= N() ? C.col : C.mute; g.globalAlpha = n <= N() ? 1 : 0.45;
              g.fillRect(x - lb / 2, base - hb, lb, hb); g.globalAlpha = 1;
            }
            if (n === 1 || n % (w < 500 ? 4 : 2) === 0) { g.fillStyle = mancano(n) ? C.warn : C.ink; g.fillText(String(n), x, h - 6); }
          }
        } else {
          // log10 dell'ampiezza contro log10 di n
          const lmin = -4, x0 = m + 30, x1 = w - m, lx = Math.log10(NBAR);
          const X = n => x0 + (x1 - x0) * Math.log10(n) / lx, Y = a => top + (base - top) * (Math.log10(a) / lmin);
          g.strokeStyle = C.line; g.lineWidth = 1; g.fillStyle = C.mute; g.textAlign = 'right';
          for (let e = 0; e >= lmin; e--) { const y = Y(Math.pow(10, e)); g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.fillText(e === 0 ? '1' : '10' + ['', '⁻¹', '⁻²', '⁻³', '⁻⁴'][-e], x0 - 4, y + 4); }
          g.textAlign = 'center';
          [1, 2, 5, 10, 20].forEach(n => { const x = X(n); g.beginPath(); g.moveTo(x, base); g.lineTo(x, base + 4); g.stroke(); g.fillText(String(n), x, h - 6); });
          // retta di pendenza −2 che passa per il primo punto
          const a1 = v[0] / max;
          g.strokeStyle = C.ink; g.setLineDash([5, 4]); g.beginPath();
          g.moveTo(X(1), Y(Math.max(a1, 1e-4))); g.lineTo(X(NBAR), Y(Math.max(a1 / (NBAR * NBAR), 1e-4))); g.stroke(); g.setLineDash([]);
          for (let i = 0; i < NBAR; i++) {
            const n = i + 1, a = v[i] / max;
            if (mancano(n) || a < 1e-4) continue;
            g.fillStyle = n <= N() ? C.col : C.mute;
            g.beginPath(); g.arc(X(n), Y(a), 4, 0, 2 * Math.PI); g.fill();
          }
        }
      }

      function tutto() { letture(); disegnaCorda(); disegnaSpettro(); }

      // trascinare il punto di pizzico
      let tr = false;
      function daPuntatore(e) {
        const r = cc.getBoundingClientRect(), x = e.clientX - r.left;
        impostaP((x - geom.x0) / (geom.x1 - geom.x0));
      }
      cc.style.touchAction = 'pan-y';
      cc.addEventListener('pointerdown', e => { tr = true; cc.setPointerCapture(e.pointerId); daPuntatore(e); });
      cc.addEventListener('pointermove', e => { if (tr) daPuntatore(e); });
      cc.addEventListener('pointerup', () => { tr = false; });
      cc.addEventListener('pointercancel', () => { tr = false; });

      pi.addEventListener('input', () => impostaP(Number(pi.value)));
      ni.addEventListener('input', tutto);
      el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
        const [a, q] = b.dataset.p.split('/').map(Number); impostaP(0, [a, q]);
      }));
      $('#pz-nascondi').addEventListener('click', e => {
        nascosto = !nascosto;
        $('#pz-sp').hidden = nascosto;
        e.currentTarget.textContent = nascosto ? 'Mostra lo spettro' : 'Nascondi lo spettro';
        e.currentTarget.setAttribute('aria-pressed', String(nascosto));
        tutto();
      });
      $('#pz-log').addEventListener('click', e => {
        logScala = !logScala;
        e.currentTarget.textContent = logScala ? 'Scala lineare' : 'Scala log-log';
        e.currentTarget.setAttribute('aria-pressed', String(logScala));
        tutto();
      });

      // il suono: le prime 40 armoniche con le ampiezze bₙ, smorzato come un pizzico
      function pizzica(pp, at) {
        const arm = [];
        for (let n = 1; n <= NMAX; n++) { const b = bn(n, pp); arm.push(Math.abs(b) < 1e-9 ? 0 : b); }
        S.tono(F0, 2.2, { timbro: arm, smorza: true, amp: 0.3, at: at || 0 });
      }
      function fermaFila() { timer.forEach(clearTimeout); timer = []; }
      $('#pz-play').addEventListener('click', () => pizzica(p));
      $('#pz-fila').addEventListener('click', () => {
        fermaFila();
        [[1, 2], [1, 3], [1, 4], [1, 10]].forEach((fr, i) => {
          pizzica(fr[0] / fr[1], i * 2.4);
          timer.push(setTimeout(() => impostaP(0, fr), i * 2400 + 40));
        });
      });
      document.addEventListener('suono-fermo', fermaFila);

      const smetti = osservaTutto(el, () => { C = tavolozza(el); disegnaCorda(); disegnaSpettro(); });
      tutto();
      return () => { fermaFila(); smetti(); document.removeEventListener('suono-fermo', fermaFila); };
    }
  });
})();
