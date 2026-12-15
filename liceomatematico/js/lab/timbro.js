/* Laboratorio «timbro» (Anno IV, incontri a4-2 e a4-7): sintesi additiva.
   Dieci cursori per le ampiezze delle armoniche, la forma d'onda, lo spettro, l'ascolto;
   preset (sinusoide, onda quadra, dente di sega, «clarinetto») e la fondamentale mancante. */
(function () {
  'use strict';
  const D = window.Disegno, S = window.Suono;
  const FONT = '14px "Inter Tight", Inter, system-ui, sans-serif';
  const PI2 = 2 * Math.PI, N = 10;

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

  const PRESET = {
    seno: { nome: 'Sinusoide', a: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    quadra: { nome: 'Onda quadra', a: Array.from({ length: N }, (_, i) => (i % 2 === 0 ? 1 / (i + 1) : 0)) },
    sega: { nome: 'Dente di sega', a: Array.from({ length: N }, (_, i) => 1 / (i + 1)) },
    // una caricatura: soprattutto armoniche dispari, le pari appena accennate
    clar: { nome: '«Clarinetto»', a: [1, 0.04, 0.75, 0.04, 0.5, 0.04, 0.3, 0.03, 0.18, 0.02] },
    mancante: { nome: 'Solo 3, 4, 5 (fondamentale mancante)', a: [0, 0, 1, 1, 1, 0, 0, 0, 0, 0], f: 200 }
  };

  registraLab({
    id: 'timbro',
    titolo: 'Timbro e sintesi additiva',
    anno: 4,
    breve: 'Si costruisce un suono sommando le sue armoniche, una per cursore, e si guarda come cambiano la forma d\'onda e il timbro. Togliendo la prima armonica l\'altezza resta la stessa.',
    unita: ['a4-2', 'a4-7'],
    parole: 'timbro, armoniche, sintesi additiva, spettro, serie di Fourier, onda quadra, dente di sega, clarinetto, armoniche dispari, fondamentale mancante, periodo di una somma, massimo comune divisore',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Suoni pronti">
          ${Object.keys(PRESET).map(k => `<button class="btn grigio" data-preset="${k}">${PRESET[k].nome}</button>`).join('')}
        </div>
        <div class="controlli">
          <div class="campo"><label for="tb-f">Frequenza della fondamentale</label><input id="tb-f" type="range" min="100" max="440" step="1" value="220"><output id="tb-of"></output></div>
        </div>
        <div class="controlli">
          <button class="btn pieno" id="tb-play">▶ Ascolta (2 s)</button>
          <button class="btn" id="tb-confr">▶ Prima la sinusoide, poi questo</button>
          <button class="btn grigio" id="tb-togli">Togli la prima armonica</button>
          <button class="btn grigio" id="tb-comp" aria-pressed="false">Mostra le componenti</button>
        </div>
        <p class="mini muted">La forma d'onda: due periodi della somma. Si può anche ascoltare a occhi chiusi e indovinare quale preset sta suonando.</p>
        <canvas id="tb-onda" aria-label="Forma d'onda di due periodi"></canvas>
        <p class="mini muted">Lo spettro: un'asta per armonica, alta quanto la sua ampiezza. Si può trascinare la cima di un'asta.</p>
        <canvas id="tb-spettro" aria-label="Spettro a barre delle dieci armoniche"></canvas>
        <div class="lettura" id="tb-lett" aria-live="polite"></div>
        <details class="box"><summary>Le dieci ampiezze, con i cursori</summary>
          <div class="controlli">${Array.from({ length: N }, (_, i) => `<div class="campo"><label for="tb-a${i}">Armonica ${i + 1}</label><input id="tb-a${i}" data-arm="${i}" type="range" min="0" max="1" step="0.01" value="0"><output id="tb-oa${i}"></output></div>`).join('')}</div>
        </details>`;

      const $ = s => el.querySelector(s);
      let C = tavolozza(el);
      let amp = PRESET.seno.a.slice(), componenti = false;
      const fi = $('#tb-f'), co = $('#tb-onda'), cs = $('#tb-spettro');
      const f0 = () => Number(fi.value);
      const presenti = () => amp.map((a, i) => (a > 0.005 ? i + 1 : 0)).filter(Boolean);

      function letture() {
        $('#tb-of').textContent = f0() + ' Hz';
        amp.forEach((a, i) => { $('#tb-a' + i).value = a; $('#tb-oa' + i).textContent = D.fmt(a, 2); });
        const p = presenti(), L = $('#tb-lett');
        if (!p.length) { L.innerHTML = 'Tutte le ampiezze sono zero: silenzio.'; return; }
        const g = p.reduce((x, y) => D.mcd(x, y));
        let s = `Armoniche presenti: <b>${p.join(', ')}</b>, cioè ${p.map(n => n * f0()).join(', ')} Hz. `;
        s += `Periodo della somma: <b>${D.fmtMax(1000 / (f0() * g), 2)} ms</b>`;
        s += g === 1 ? `, lo stesso della prima armonica (${f0()} Hz). ` : `, cioè 1/${g} del periodo della prima armonica: il massimo comune divisore delle armoniche presenti è ${g}, e il suono è quello di ${g * f0()} Hz. `;
        if (amp[0] <= 0.005 && g === 1) s += '<br>La prima armonica manca, eppure il periodo è ancora quello di ' + f0() + ' Hz: è l\'altezza che l\'orecchio sente (la fondamentale mancante).';
        else if (p.every(n => n % 2 === 1) && p.length > 1) s += '<br>Solo armoniche dispari: la seconda metà di ogni periodo è la prima capovolta.';
        L.innerHTML = s;
      }

      function disegnaOnda() {
        const { ctx: g, w, h } = D.tela(co, 210);
        g.font = FONT;
        const m = 10, yc = h / 2, W = w - 2 * m;
        let max = 1e-9;
        const val = x => { let s = 0; for (let i = 0; i < N; i++) if (amp[i]) s += amp[i] * Math.sin(PI2 * (i + 1) * x); return s; };
        const ys = new Float64Array(W + 1);
        for (let i = 0; i <= W; i++) { ys[i] = val(2 * i / W); max = Math.max(max, Math.abs(ys[i])); }
        const A = (h / 2 - 16) / max;
        g.strokeStyle = C.line; g.lineWidth = 1;
        g.beginPath(); g.moveTo(m, yc); g.lineTo(w - m, yc); g.moveTo(m + W / 2, 8); g.lineTo(m + W / 2, h - 8); g.stroke();
        g.fillStyle = C.mute; g.textAlign = 'center';
        g.fillText('T = ' + D.fmtMax(1000 / f0(), 2) + ' ms', m + W / 4, h - 4);
        if (componenti) {
          g.lineWidth = 1; g.strokeStyle = C.a2; g.globalAlpha = 0.55;
          for (let k = 0; k < N; k++) {
            if (!amp[k]) continue;
            g.beginPath();
            for (let i = 0; i <= W; i++) { const y = yc - A * amp[k] * Math.sin(PI2 * (k + 1) * 2 * i / W); i ? g.lineTo(m + i, y) : g.moveTo(m + i, y); }
            g.stroke();
          }
          g.globalAlpha = 1;
        }
        g.strokeStyle = C.col; g.lineWidth = 2.6; g.beginPath();
        for (let i = 0; i <= W; i++) { const y = yc - A * ys[i]; i ? g.lineTo(m + i, y) : g.moveTo(m + i, y); }
        g.stroke();
      }

      let geomSpettro = null;
      function disegnaSpettro() {
        const { ctx: g, w, h } = D.tela(cs, 190);
        g.font = FONT;
        const m = 10, base = h - 24, top = 14, passo = (w - 2 * m) / N, lb = Math.min(36, passo * 0.55);
        geomSpettro = { m, base, top, passo };
        g.strokeStyle = C.line; g.lineWidth = 1;
        [0.25, 0.5, 0.75, 1].forEach(v => { const y = base - (base - top) * v; g.beginPath(); g.moveTo(m, y); g.lineTo(w - m, y); g.stroke(); });
        g.textAlign = 'center';
        for (let i = 0; i < N; i++) {
          const x = m + passo * (i + 0.5), hb = (base - top) * amp[i];
          g.fillStyle = C.col; g.fillRect(x - lb / 2, base - hb, lb, hb);
          if (amp[i] <= 0.005) { g.strokeStyle = C.mute; g.strokeRect(x - lb / 2 + 0.5, base - 2.5, lb - 1, 2); }
          g.fillStyle = C.ink; g.fillText(String(i + 1), x, h - 6);
        }
        g.strokeStyle = C.mute; g.beginPath(); g.moveTo(m, base + 0.5); g.lineTo(w - m, base + 0.5); g.stroke();
      }

      function tutto() { letture(); disegnaOnda(); disegnaSpettro(); }

      // trascinare la cima di un'asta dello spettro
      let trascina = false;
      function daPuntatore(e) {
        if (!geomSpettro) return;
        const r = cs.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        const { m, base, top, passo } = geomSpettro;
        const i = Math.floor((x - m) / passo); if (i < 0 || i >= N) return;
        amp[i] = Math.round(Math.max(0, Math.min(1, (base - y) / (base - top))) * 100) / 100;
        tutto();
      }
      cs.style.touchAction = 'none';
      cs.addEventListener('pointerdown', e => { trascina = true; cs.setPointerCapture(e.pointerId); daPuntatore(e); });
      cs.addEventListener('pointermove', e => { if (trascina) daPuntatore(e); });
      cs.addEventListener('pointerup', () => { trascina = false; });
      cs.addEventListener('pointercancel', () => { trascina = false; });

      el.querySelectorAll('[data-arm]').forEach(inp => inp.addEventListener('input', () => { amp[Number(inp.dataset.arm)] = Number(inp.value); tutto(); }));
      fi.addEventListener('input', tutto);
      el.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
        const p = PRESET[b.dataset.preset];
        amp = p.a.slice(); if (p.f) fi.value = p.f;
        tutto();
      }));
      $('#tb-togli').addEventListener('click', () => { amp[0] = 0; tutto(); });
      $('#tb-comp').addEventListener('click', e => {
        componenti = !componenti;
        e.currentTarget.textContent = componenti ? 'Nascondi le componenti' : 'Mostra le componenti';
        e.currentTarget.setAttribute('aria-pressed', String(componenti));
        disegnaOnda();
      });

      // il suono: la stessa somma di seni, resa in un campione e normalizzata
      function suona(a, f, at) {
        if (!a.some(x => x > 0.005)) return;
        const coeff = a.slice();
        S.daFunzione(t => {
          let s = 0; for (let i = 0; i < N; i++) if (coeff[i]) s += coeff[i] * Math.sin(PI2 * (i + 1) * f * t);
          return s;
        }, 2, { amp: 0.3, at: at || 0 });
      }
      $('#tb-play').addEventListener('click', () => suona(amp, f0()));
      $('#tb-confr').addEventListener('click', () => { suona(PRESET.seno.a, f0()); suona(amp, f0(), 2.3); });

      const smetti = osservaTutto(el, () => { C = tavolozza(el); disegnaOnda(); disegnaSpettro(); });
      tutto();
      return () => { smetti(); };
    }
  });
})();
