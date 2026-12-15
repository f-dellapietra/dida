/* Laboratorio «chladni» (Anno IV, incontro a4-6): figure di Chladni della piastra quadrata,
   nel modello semplice z(x, y) = cos(nπx) cos(mπy) ± cos(mπx) cos(nπy) sul quadrato [0, 1]².
   La sabbia: granelli che saltano tanto più quanto più la piastra si muove, e si fermano vicino alle linee nodali. */
(function () {
  'use strict';
  const D = window.Disegno;
  const FONT = '14px "Inter Tight", Inter, system-ui, sans-serif';
  const NG = 5000, GRIGLIA = 120, DURATA = 9;

  function osservaTutto(el, fn) {
    const stop = D.osserva(el, fn);
    const mo = new MutationObserver(fn);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { stop(); mo.disconnect(); };
  }
  function tavolozza(el) {
    const c = n => D.colore(n, el);
    return { ink: c('--ink'), mute: c('--mute'), line: c('--line'), soft: c('--soft'), bg: c('--bg'), col: c('--col'), a1: c('--a1'), a2: c('--a2'), warn: c('--warn') };
  }

  registraLab({
    id: 'chladni',
    titolo: 'Figure di Chladni',
    anno: 4,
    breve: 'La sabbia su una piastra che vibra si raccoglie dove la piastra sta ferma. Con un modello semplice si sceglie il modo, si vede la sabbia accumularsi e si confronta con la curva di livello zero.',
    unita: ['a4-6'],
    parole: 'Chladni, piastra, sabbia, sale, linee nodali, modi di vibrazione, simmetrie del quadrato, curva di livello, funzioni di due variabili, coseno, modi degeneri',
    monta(el) {
      const opz = Array.from({ length: 8 }, (_, i) => `<option value="${i}">${i}</option>`).join('');
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Figure pronte">
          ${[[1, 2, -1], [1, 2, 1], [1, 3, 1], [1, 3, -1], [2, 3, 1], [1, 4, -1], [2, 5, 1], [3, 5, -1]].map(([n, m, s]) => `<button class="btn grigio" data-fig="${n},${m},${s}">${n}, ${m}, ${s > 0 ? '+' : '−'}</button>`).join('')}
        </div>
        <div class="controlli">
          <div class="campo"><label for="ch-n">n</label><select id="ch-n">${opz}</select></div>
          <div class="campo"><label for="ch-m">m</label><select id="ch-m">${opz}</select></div>
          <div class="campo"><span class="mini muted">Segno</span>
            <div><button class="btn on" id="ch-piu" aria-pressed="true">+</button><button class="btn grigio" id="ch-meno" aria-pressed="false">−</button></div></div>
        </div>
        <div class="controlli">
          <button class="btn pieno" id="ch-agita">▶ Fai vibrare</button>
          <button class="btn grigio" id="ch-sparpaglia">Sparpaglia la sabbia</button>
          <button class="btn grigio" id="ch-mostra" aria-pressed="true">Nascondi la funzione</button>
        </div>
        <div class="lettura" id="ch-lett" aria-live="polite"></div>
        <p class="mini muted" id="ch-cap"></p>
        <canvas id="ch-c" aria-label="Granelli di sabbia sulla piastra quadrata e, accanto, la funzione con la sua curva di livello zero"></canvas>`;

      const $ = s => el.querySelector(s);
      let C = tavolozza(el);
      const ni = $('#ch-n'), mi = $('#ch-m'), cc = $('#ch-c');
      let segno = 1, raf = 0, tInizio = 0, ultimo = 0, mostraF = true, tela = null, lay = null;
      ni.value = 1; mi.value = 2; segno = -1;
      const gx = new Float32Array(NG), gy = new Float32Array(NG);
      const n = () => Number(ni.value), m = () => Number(mi.value);
      const z = (x, y) => Math.cos(n() * Math.PI * x) * Math.cos(m() * Math.PI * y) + segno * Math.cos(m() * Math.PI * x) * Math.cos(n() * Math.PI * y);
      const nulla = () => (n() === m() && segno < 0);

      function sparpaglia() { for (let i = 0; i < NG; i++) { gx[i] = Math.random(); gy[i] = Math.random(); } }

      function letture() {
        $('#ch-piu').className = segno > 0 ? 'btn on' : 'btn grigio'; $('#ch-piu').setAttribute('aria-pressed', String(segno > 0));
        $('#ch-meno').className = segno < 0 ? 'btn on' : 'btn grigio'; $('#ch-meno').setAttribute('aria-pressed', String(segno < 0));
        const s = segno > 0 ? '+' : '−';
        let t = `z(x, y) = cos(${n()}πx) · cos(${m()}πy) ${s} cos(${m()}πx) · cos(${n()}πy)`;
        if (nulla()) t += '<br>Con n = m e il segno meno i due termini si cancellano: la funzione è zero ovunque. Scegliete n diverso da m.';
        else if (n() === 0 && m() === 0) t += '<br>Con n = m = 0 la funzione è costante: la piastra si muove tutta insieme e non ci sono linee nodali.';
        else if (segno < 0) t += '<br>Scambiando x con y la funzione cambia segno: la diagonale y = x è sempre una linea nodale.';
        else t += '<br>Scambiando x con y la funzione non cambia: la figura è simmetrica rispetto alla diagonale y = x.';
        $('#ch-lett').innerHTML = t;
      }

      // disposizione: i due quadrati affiancati se c'è posto, altrimenti uno sotto l'altro
      function prepara() {
        const w = cc.clientWidth || el.clientWidth || 600, largo = w >= 620;
        const L = Math.floor(largo && mostraF ? Math.min((w - 24) / 2, 480) : Math.min(w - 2, 480));
        const H = mostraF && !largo ? 2 * L + 60 : L + 30;
        tela = D.tela(cc, H);
        if (!mostraF) lay = { s: [(w - L) / 2, 26], f: null, L };
        else if (largo) { const x0 = (w - 2 * L - 24) / 2; lay = { s: [x0, 26], f: [x0 + L + 24, 26], L }; }
        else lay = { s: [(w - L) / 2, 26], f: [(w - L) / 2, L + 56], L };
        $('#ch-cap').textContent = mostraF
          ? 'A sinistra (o sopra) la sabbia. Nell\'altro quadrato la funzione z(x, y): rosso dove è positiva, blu dove è negativa, più intenso dove la piastra si muove di più; la linea scura è la curva di livello zero.'
          : 'La sabbia sulla piastra.';
        disegnaFunzione(); disegnaSabbia();
      }

      function disegnaSabbia() {
        if (!tela) return prepara();
        const g = tela.ctx, L = lay.L, [x0, y0] = lay.s;
        g.clearRect(x0 - 1, 0, L + 2, y0 + L + 1);
        g.font = FONT; g.fillStyle = C.mute; g.textAlign = 'left'; g.fillText('la sabbia', x0, y0 - 8);
        g.fillStyle = C.soft; g.fillRect(x0, y0, L, L);
        g.strokeStyle = C.mute; g.lineWidth = 1; g.strokeRect(x0 + 0.5, y0 + 0.5, L - 1, L - 1);
        g.fillStyle = C.ink;
        const r = L > 400 ? 2 : 1.6;
        for (let i = 0; i < NG; i++) g.fillRect(x0 + gx[i] * L - r / 2, y0 + (1 - gy[i]) * L - r / 2, r, r);
      }

      function disegnaFunzione() {
        if (!mostraF || !tela) return;
        const g = tela.ctx, L = lay.L, [X0, Y0] = lay.f;
        g.clearRect(X0 - 1, Y0 - 26, L + 2, L + 27);
        g.font = FONT; g.fillStyle = C.mute; g.textAlign = 'left'; g.fillText('la funzione e la linea nodale', X0, Y0 - 8);
        g.fillStyle = C.bg; g.fillRect(X0, Y0, L, L);
        if (!nulla()) {
          const R = 72, c = L / R;
          for (let i = 0; i < R; i++) for (let j = 0; j < R; j++) {
            const v = z((i + 0.5) / R, (j + 0.5) / R) / 2;
            g.globalAlpha = Math.min(1, Math.abs(v)) * 0.75;
            g.fillStyle = v > 0 ? C.a1 : C.a2;
            g.fillRect(X0 + i * c, Y0 + (R - 1 - j) * c, c + 0.6, c + 0.6);
          }
          g.globalAlpha = 1;
          // curva di livello zero con i «quadratini che marciano»: in ogni cella si cercano i lati dove z cambia segno
          const G = GRIGLIA, v = [];
          for (let i = 0; i <= G; i++) { v.push(new Float64Array(G + 1)); for (let j = 0; j <= G; j++) v[i][j] = z(i / G, j / G) + 1e-12; }
          const P = (x, y) => [X0 + x * L, Y0 + (1 - y) * L];
          g.strokeStyle = C.ink; g.lineWidth = 2.2; g.beginPath();
          for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) {
            const a = v[i][j], b = v[i + 1][j], cc2 = v[i + 1][j + 1], d = v[i][j + 1], pt = [];
            const x0 = i / G, y0 = j / G, s = 1 / G;
            if ((a > 0) !== (b > 0)) pt.push([x0 + s * a / (a - b), y0]);
            if ((b > 0) !== (cc2 > 0)) pt.push([x0 + s, y0 + s * b / (b - cc2)]);
            if ((cc2 > 0) !== (d > 0)) pt.push([x0 + s * (1 - cc2 / (cc2 - d)), y0 + s]);
            if ((d > 0) !== (a > 0)) pt.push([x0, y0 + s * (1 - d / (d - a))]);
            for (let k = 0; k + 1 < pt.length; k += 2) { const p = P(...pt[k]), q = P(...pt[k + 1]); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); }
          }
          g.stroke();
        }
        g.strokeStyle = C.mute; g.lineWidth = 1; g.strokeRect(X0 + 0.5, Y0 + 0.5, L - 1, L - 1);
      }

      // un passo della sabbia: ogni granello salta in una direzione a caso, tanto più lontano quanto più la piastra si muove lì
      function passoSabbia(dt) {
        if (nulla()) return;
        const k = 2.5 * dt;
        for (let i = 0; i < NG; i++) {
          const a = Math.abs(z(gx[i], gy[i])) / 2, l = k * a * (0.5 + Math.random()), th = 2 * Math.PI * Math.random();
          let x = gx[i] + l * Math.cos(th), y = gy[i] + l * Math.sin(th);
          if (x < 0) x = -x; if (x > 1) x = 2 - x; if (y < 0) y = -y; if (y > 1) y = 2 - y;
          gx[i] = x; gy[i] = y;
        }
      }
      function anima(now) {
        const dt = Math.min(0.05, (now - ultimo) / 1000); ultimo = now;
        passoSabbia(dt); passoSabbia(dt);
        disegnaSabbia();
        if ((now - tInizio) / 1000 < DURATA) raf = requestAnimationFrame(anima);
        else ferma();
      }
      function ferma() {
        cancelAnimationFrame(raf); raf = 0;
        $('#ch-agita').textContent = '▶ Fai vibrare';
      }
      function agita() {
        if (raf) { ferma(); return; }
        tInizio = ultimo = performance.now();
        $('#ch-agita').textContent = '❚❚ Ferma';
        raf = requestAnimationFrame(anima);
      }
      function nuovaFigura() { letture(); disegnaFunzione(); sparpaglia(); disegnaSabbia(); ferma(); agita(); }

      $('#ch-agita').addEventListener('click', agita);
      $('#ch-sparpaglia').addEventListener('click', () => { sparpaglia(); disegnaSabbia(); });
      $('#ch-piu').addEventListener('click', () => { segno = 1; nuovaFigura(); });
      $('#ch-meno').addEventListener('click', () => { segno = -1; nuovaFigura(); });
      ni.addEventListener('change', nuovaFigura); mi.addEventListener('change', nuovaFigura);
      $('#ch-mostra').addEventListener('click', e => {
        mostraF = !mostraF;
        e.currentTarget.textContent = mostraF ? 'Nascondi la funzione' : 'Mostra la funzione';
        e.currentTarget.setAttribute('aria-pressed', String(mostraF));
        prepara();
      });
      el.querySelectorAll('[data-fig]').forEach(b => b.addEventListener('click', () => {
        const [a, c, s] = b.dataset.fig.split(',').map(Number); ni.value = a; mi.value = c; segno = s; nuovaFigura();
      }));

      const smetti = osservaTutto(el, () => { C = tavolozza(el); prepara(); });
      sparpaglia(); letture(); prepara();
      return () => { ferma(); smetti(); };
    }
  });
})();
