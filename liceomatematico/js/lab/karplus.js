/* Laboratorio «karplus» (Anno IV, incontro a4-4): l'algoritmo di Karplus-Strong.
   g_n = ρ · ½ (g_{n−p} + g_{n−p−1}) a partire da p + 1 numeri casuali, a 44 100 campioni al secondo.
   Altezza prevista f_s/(p + ½); con il segno meno f_s/(2p + 1). */
(function () {
  'use strict';
  const D = window.Disegno, S = window.Suono;
  const FONT = '14px "Inter Tight", Inter, system-ui, sans-serif';
  const FS = 44100, DUR = 2;
  const NOMI = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  const NOTE = [['Mi2', 82.41], ['La2', 110], ['Re3', 146.83], ['Sol3', 196], ['Si3', 246.94], ['Mi4', 329.63], ['La4', 440], ['Do5', 523.25], ['La5', 880]];

  function osservaTutto(el, fn) {
    const stop = D.osserva(el, fn);
    const mo = new MutationObserver(fn);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { stop(); mo.disconnect(); };
  }
  function tavolozza(el) {
    const c = n => D.colore(n, el);
    return { ink: c('--ink'), mute: c('--mute'), line: c('--line'), soft: c('--soft'), col: c('--col'), a1: c('--a1'), a2: c('--a2'), warn: c('--warn') };
  }
  // numeri casuali ripetibili: lo stesso «seme» dà lo stesso rumore
  function casuale(seme) {
    let s = seme >>> 0;
    return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function nomeNota(f) {
    const m = 69 + 12 * Math.log2(f / 440), r = Math.round(m);
    return { nome: NOMI[((r % 12) + 12) % 12] + (Math.floor(r / 12) - 1), f: 440 * Math.pow(2, (r - 69) / 12), cent: 100 * (m - r) };
  }

  registraLab({
    id: 'karplus',
    titolo: 'Karplus-Strong: una corda fatta di numeri',
    anno: 4,
    breve: 'Una successione definita per ricorrenza, partita da numeri a caso, suona come una corda pizzicata. Si sceglie il ritardo p, si prevede l\'altezza f_s/(p + ½) e la si confronta con il suono.',
    unita: ['a4-4'],
    parole: 'Karplus-Strong, successione ricorsiva, ricorrenza, media, rumore, campioni, frequenza di campionamento, corda pizzicata, sintesi, smorzamento, altezza, periodo',
    monta(el) {
      el.innerHTML = `
        <div class="controlli">
          <div class="campo"><label for="ks-nota">Nota da ottenere</label>
            <select id="ks-nota"><option value="">p scelto a mano</option>${NOTE.map(([n, f]) => `<option value="${f}">${n} (${D.fmtMax(f, 2)} Hz)</option>`).join('')}</select></div>
          <div class="campo"><label for="ks-p">Ritardo p (campioni)</label><input id="ks-p" type="range" min="20" max="600" step="1" value="100"><output id="ks-op"></output></div>
        </div>
        <div class="controlli">
          <div class="campo"><label for="ks-ini">Numeri di partenza</label>
            <select id="ks-ini"><option value="rumore">rumore: numeri a caso fra −1 e 1</option><option value="binario">rumore: solo +1 e −1</option><option value="triangolo">un triangolo (nessun rumore)</option></select></div>
          <div class="campo"><label for="ks-rho">Fattore di smorzamento ρ</label><input id="ks-rho" type="range" min="0.95" max="1" step="0.001" value="1"><output id="ks-orho"></output></div>
        </div>
        <div class="controlli">
          <button class="btn pieno" id="ks-play">▶ Ascolta (2 s)</button>
          <button class="btn" id="ks-seno">▶ Un seno all'altezza prevista</button>
          <button class="btn grigio" id="ks-nuovo">Nuovo rumore</button>
          <button class="btn grigio" id="ks-meno" aria-pressed="false">Segno meno nella ricorrenza</button>
        </div>
        <div class="lettura" id="ks-lett" aria-live="polite"></div>
        <p class="mini muted" id="ks-cap1"></p>
        <canvas id="ks-c1" aria-label="I primi campioni della successione"></canvas>
        <p class="mini muted">Un ciclo, cioè p + 1 campioni, preso in quattro momenti: il rumore si liscia e si spegne.</p>
        <canvas id="ks-c2" aria-label="Un ciclo della successione in quattro momenti"></canvas>
        <p class="mini muted">Tutti i 2 secondi del suono, compressi in larghezza.</p>
        <canvas id="ks-c3" aria-label="Il suono intero, compresso"></canvas>`;

      const $ = s => el.querySelector(s);
      let C = tavolozza(el);
      const pi = $('#ks-p'), notai = $('#ks-nota'), inii = $('#ks-ini'), rhoi = $('#ks-rho');
      let seme = 12345, meno = false, g = null, misura = NaN;
      const P = () => Number(pi.value), rho = () => Number(rhoi.value);

      function calcola() {
        const p = P(), n = FS * DUR, r = casuale(seme), tipo = inii.value, k = rho() * (meno ? -0.5 : 0.5);
        g = new Float32Array(n);
        for (let i = 0; i <= p; i++) {
          if (tipo === 'rumore') g[i] = 2 * r() - 1;
          else if (tipo === 'binario') g[i] = r() < 0.5 ? -1 : 1;
          else g[i] = 1 - Math.abs(2 * i / p - 1) * 2; // un triangolo da −1 a 1 e ritorno
        }
        for (let i = p + 1; i < n; i++) g[i] = k * (g[i - p] + g[i - p - 1]);
        // l'altezza misurata: il ritardo che rende massima l'autocorrelazione, fra 0,3 e 0,5 s
        const per = meno ? 2 * p + 1 : p + 0.5, a = Math.floor(0.3 * FS), b = Math.floor(0.5 * FS);
        const ac = L => { let s = 0; for (let i = a; i < b; i++) s += g[i] * g[i + L]; return s; };
        let best = 0, bv = -Infinity;
        for (let L = Math.max(2, Math.floor(per) - 3); L <= Math.ceil(per) + 3; L++) { const v = ac(L); if (v > bv) { bv = v; best = L; } }
        const y0 = ac(best - 1), y1 = bv, y2 = ac(best + 1), den = y0 - 2 * y1 + y2;
        misura = den !== 0 ? FS / (best + 0.5 * (y0 - y2) / den) : FS / best;
      }

      function letture() {
        const p = P(), prev = meno ? FS / (2 * p + 1) : FS / (p + 0.5);
        $('#ks-op').textContent = p;
        $('#ks-orho').textContent = D.fmt(rho(), 3);
        const nn = nomeNota(prev);
        let s = `f<sub>s</sub> = 44 100 campioni al secondo, p = <b>${p}</b>. `;
        if (!meno) s += `Ogni campione è la media di due campioni di un ciclo prima, che dista in media p + ½ = ${D.fmtMax(p + 0.5, 1)} campioni. Altezza prevista f<sub>s</sub>/(p + ½) = <b>${D.fmt(prev, 1)} Hz</b> (con f<sub>s</sub>/p verrebbe ${D.fmt(FS / p, 1)} Hz). `;
        else s += `Con il segno meno il ciclo cambia segno a ogni giro e si ripete solo dopo 2p + 1 = ${2 * p + 1} campioni: altezza prevista f<sub>s</sub>/(2p + 1) = <b>${D.fmt(prev, 1)} Hz</b>, un'ottava sotto, con le sole armoniche dispari. `;
        s += `<br>Misurata sul suono calcolato: <b>${isFinite(misura) ? D.fmt(misura, 1) + ' Hz' : 'n.d.'}</b>. Nota più vicina: ${nn.nome} (${D.fmtMax(nn.f, 2)} Hz), ${nn.cent >= 0 ? '+' : '−'}${D.fmtMax(Math.abs(nn.cent), 1)} cent.`;
        $('#ks-lett').innerHTML = s;
      }

      function linea(ctx, x0, y0, W, A, da, a, campioni, col, lw) {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
        const n = a - da;
        for (let i = 0; i <= n; i++) { const x = x0 + W * i / n, y = y0 - A * campioni[da + i]; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }

      function disegna1() {
        const { ctx, w, h } = D.tela($('#ks-c1'), 190);
        ctx.font = FONT;
        const p = P(), cicli = 6, n = Math.min(g.length - 1, cicli * (p + 1));
        const m = 8, W = w - 2 * m, yc = h / 2 - 6, A = h / 2 - 22;
        $('#ks-cap1').textContent = `I primi ${n} campioni (circa ${cicli} cicli). In grigio il blocco di partenza: i p + 1 = ${p + 1} numeri iniziali.`;
        ctx.fillStyle = C.soft; ctx.fillRect(m, 4, W * (p + 1) / n, h - 26);
        ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(m, yc); ctx.lineTo(w - m, yc); ctx.stroke();
        for (let c = 1; c < cicli; c++) { const x = m + W * c * (p + 1) / n; ctx.beginPath(); ctx.moveTo(x, 4); ctx.lineTo(x, h - 22); ctx.stroke(); }
        linea(ctx, m, yc, W, A, 0, n, g, C.col, n > 1200 ? 1 : 1.6);
        ctx.fillStyle = C.mute; ctx.textAlign = 'center';
        for (let c = 0; c <= cicli; c++) ctx.fillText(String(c * (p + 1)), Math.min(w - 20, Math.max(m + 10, m + W * c * (p + 1) / n)), h - 5);
      }

      function disegna2() {
        const { ctx, w, h } = D.tela($('#ks-c2'), 220);
        ctx.font = FONT;
        const p = P(), tempi = [0, 0.05, 0.25, 1];
        const m = 8, x0 = 78, W = w - x0 - m, rh = (h - 8) / tempi.length;
        tempi.forEach((t, j) => {
          const yc = 4 + rh * (j + 0.5), A = rh / 2 - 4;
          // l'inizio del ciclo più vicino all'istante t (il ciclo dura in media p + ½ campioni, 2p + 1 col segno meno)
          const per = meno ? 2 * p + 1 : p + 0.5;
          const da = Math.min(g.length - p - 2, Math.round(Math.round(t * FS / per) * per));
          ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, yc); ctx.lineTo(w - m, yc); ctx.stroke();
          ctx.fillStyle = C.mute; ctx.textAlign = 'right'; ctx.fillText(t ? D.fmtMax(t, 2) + ' s' : 'inizio', x0 - 8, yc + 5);
          linea(ctx, x0, yc, W, A, da, da + p, g, j ? C.col : C.mute, 1.6);
        });
      }

      function disegna3() {
        const { ctx, w, h } = D.tela($('#ks-c3'), 110);
        ctx.font = FONT;
        const m = 8, W = Math.round(w - 2 * m), yc = (h - 18) / 2 + 2, A = (h - 18) / 2 - 4;
        let max = 1e-9; for (let i = 0; i < g.length; i++) { const v = Math.abs(g[i]); if (v > max) max = v; }
        ctx.strokeStyle = C.col; ctx.lineWidth = 1; ctx.beginPath();
        const per = g.length / W;
        for (let i = 0; i < W; i++) {
          let lo = 0, hi = 0;
          for (let k = Math.floor(i * per); k < Math.floor((i + 1) * per); k++) { if (g[k] < lo) lo = g[k]; if (g[k] > hi) hi = g[k]; }
          ctx.moveTo(m + i + 0.5, yc - A * hi / max); ctx.lineTo(m + i + 0.5, yc - A * lo / max + 0.5);
        }
        ctx.stroke();
        ctx.fillStyle = C.mute; ctx.textAlign = 'center';
        [0, 0.5, 1, 1.5, 2].forEach(t => ctx.fillText(D.fmtMax(t, 1) + ' s', Math.min(w - 18, Math.max(m + 12, m + W * t / DUR)), h - 3));
        ctx.textAlign = 'left';
      }

      function tutto() { calcola(); letture(); disegna1(); disegna2(); disegna3(); }

      pi.addEventListener('input', () => { notai.value = ''; tutto(); });
      notai.addEventListener('change', () => {
        const f = Number(notai.value); if (!f) return;
        pi.value = Math.round(FS / f - 0.5); tutto();
      });
      inii.addEventListener('change', tutto);
      rhoi.addEventListener('input', tutto);
      $('#ks-nuovo').addEventListener('click', () => { seme = Math.floor(Math.random() * 1e9); tutto(); });
      $('#ks-meno').addEventListener('click', e => {
        meno = !meno;
        e.currentTarget.className = meno ? 'btn on' : 'btn grigio';
        e.currentTarget.setAttribute('aria-pressed', String(meno));
        tutto();
      });
      $('#ks-play').addEventListener('click', () => {
        let max = 1e-9; for (let i = 0; i < g.length; i++) max = Math.max(max, Math.abs(g[i]));
        const d = new Float32Array(g.length), sf = Math.floor(0.01 * FS);
        for (let i = 0; i < g.length; i++) d[i] = 0.9 * g[i] / max * (i > g.length - sf ? (g.length - i) / sf : 1);
        S.campione(d, FS, { amp: 0.3 });
      });
      $('#ks-seno').addEventListener('click', () => {
        const p = P(); S.tono(meno ? FS / (2 * p + 1) : FS / (p + 0.5), 2, { amp: 0.22, smorza: true });
      });

      const smetti = osservaTutto(el, () => { C = tavolozza(el); if (g) { disegna1(); disegna2(); disegna3(); } });
      tutto();
      return () => { smetti(); };
    }
  });
})();
