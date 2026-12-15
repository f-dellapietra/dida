/* Laboratorio «pendoli» (Anno IV, opzione a4-pendoli e incontro a4-1): l'onda di pendoli.
   Quindici pendoli: il k-esimo (k = 1, …, 15) compie 51 + k oscillazioni in 60 s.
   Posizione x_k(t) = cos(2π (51 + k) t / 60); due pendoli vicini sono sfasati di t/60 di oscillazione. */
(function () {
  'use strict';
  const D = window.Disegno, S = window.Suono;
  const FONT = '14px "Inter Tight", Inter, system-ui, sans-serif';
  const PI2 = 2 * Math.PI, NP = 15, CICLO = 60;
  const osc = k => 51 + k;                                 // oscillazioni al minuto del pendolo k
  const lung = k => 9.81 * Math.pow(60 / osc(k) / PI2, 2); // lunghezza in metri
  // un piccolo suono per pendolo: due ottave di scala pentatonica a partire dal Do4
  const PENTA = [0, 2, 4, 7, 9];
  const NOTA = k => 261.63 * Math.pow(2, (12 * Math.floor((k - 1) / 5) + PENTA[(k - 1) % 5]) / 12);
  const MOMENTI = [
    [0, 'Una linea: tutti i pendoli partono insieme.'],
    [15, 'Quattro gruppi: due pendoli vicini sono sfasati di un quarto di oscillazione.'],
    [20, 'Tre gruppi: due pendoli vicini sono sfasati di un terzo di oscillazione.'],
    [30, 'Due file alternate: un pendolo a destra, il successivo a sinistra. Due pendoli vicini sono sfasati di mezza oscillazione.'],
    [40, 'Tre gruppi, come a 20 s: a t e a 60 − t si vede lo stesso disegno, rovesciato.'],
    [45, 'Quattro gruppi, come a 15 s.'],
    [60, 'Di nuovo una linea: ogni pendolo ha compiuto un numero intero di oscillazioni, da 52 a 66.']
  ];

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

  registraLab({
    id: 'pendoli',
    titolo: 'L\'onda di pendoli',
    anno: 4,
    breve: 'Quindici pendoli che in un minuto compiono da 52 a 66 oscillazioni. Partono allineati, formano onde, due file, tre gruppi, e dopo 60 secondi sono di nuovo in linea.',
    unita: ['a4-pendoli', 'a4-1'],
    parole: 'onda di pendoli, pendolo, periodo, frequenza, sfasamento, frazioni, gruppi, resti, aritmetica modulare, aliasing, campionamento, minimo comune multiplo',
    monta(el) {
      el.innerHTML = `
        <div class="controlli">
          <button class="btn pieno" id="pd-via" aria-pressed="false">▶ Avvia</button>
          <button class="btn grigio" id="pd-zero">Da capo</button>
          <span class="mini muted">Vai a</span>
          ${[15, 20, 30, 40, 45, 60].map(t => `<button class="btn grigio piccolo" data-vai="${t}">${t} s</button>`).join('')}
        </div>
        <div class="controlli">
          <div class="campo"><label for="pd-t">Tempo t</label><input id="pd-t" type="range" min="0" max="60" step="0.1" value="0"><output id="pd-ot"></output></div>
          <div class="campo"><span class="mini muted">Velocità</span>
            <div role="group" aria-label="Velocità">${[0.25, 0.5, 1, 2].map(v => `<button class="btn ${v === 1 ? 'on' : 'grigio'} piccolo" data-vel="${v}">${D.fmtMax(v, 2)}×</button>`).join('')}</div></div>
        </div>
        <div class="controlli">
          <button class="btn on" id="pd-alto" aria-pressed="true">Vista dall'alto</button>
          <button class="btn grigio" id="pd-lato" aria-pressed="false">Vista di lato</button>
          <button class="btn grigio" id="pd-suono" aria-pressed="false">♪ Un suono per pendolo</button>
        </div>
        <canvas id="pd-c" aria-label="Quindici pendoli in fila"></canvas>
        <div class="lettura" id="pd-lett"></div>`;

      const $ = s => el.querySelector(s);
      let C = tavolozza(el);
      const ti = $('#pd-t'), cc = $('#pd-c');
      let t = 0, va = false, vel = 1, ultimo = 0, raf = 0, alto = true, suono = false, tela = null;
      const pos = (k, tt) => Math.cos(PI2 * osc(k) * tt / CICLO);

      function letture() {
        $('#pd-ot').textContent = D.fmt(t, 1) + ' s';
        ti.value = t;
        const sf = t / CICLO;
        let s = `t = <b>${D.fmt(t, 1)} s</b>. Il pendolo k ha compiuto (51 + k) · t/60 oscillazioni: il primo ${D.fmtMax(52 * sf, 2)}, l'ultimo ${D.fmtMax(66 * sf, 2)}. Due pendoli vicini sono sfasati di t/60 = <b>${D.fmtMax(sf, 3)}</b> di oscillazione.`;
        const mom = MOMENTI.find(([T]) => Math.abs(t - T) < 0.35);
        if (mom) s += `<br><b>${mom[0]} s.</b> ${mom[1]}`;
        else if (t > 0.5 && t < 10) s += '<br>Nei primi secondi: un\'onda che si allunga e scorre lungo la fila.';
        else if (t > 50) s += '<br>Verso i 60 s: onde lunghe che scorrono all\'indietro.';
        $('#pd-lett').innerHTML = s;
      }

      function prepara() { tela = D.tela(cc, alto ? 300 : 340); }

      function disegna() {
        if (!tela) prepara();
        const { ctx: g, w, h } = tela;
        g.clearRect(0, 0, w, h); g.font = FONT;
        const m = 22, passo = (w - 2 * m) / (NP - 1), X = k => m + passo * (k - 1);
        if (alto) {
          // dall'alto: la fila in orizzontale, ogni peso oscilla in su e in giù
          const yc = h / 2 - 6, A = h / 2 - 36;
          g.strokeStyle = C.line; g.lineWidth = 1; g.setLineDash([4, 4]);
          g.beginPath(); g.moveTo(m - 10, yc); g.lineTo(w - m + 10, yc); g.stroke(); g.setLineDash([]);
          const r = Math.max(5, Math.min(11, passo * 0.32));
          for (let k = 1; k <= NP; k++) {
            // la scia: dove era il peso nell'ultimo decimo di secondo, per vedere in che verso si muove
            g.strokeStyle = C.col; g.globalAlpha = 0.35; g.lineWidth = r * 1.2; g.lineCap = 'round';
            g.beginPath(); g.moveTo(X(k), yc - A * pos(k, t - 0.1)); g.lineTo(X(k), yc - A * pos(k, t)); g.stroke();
            g.globalAlpha = 1; g.lineCap = 'butt';
            g.fillStyle = C.col; g.beginPath(); g.arc(X(k), yc - A * pos(k, t), r, 0, PI2); g.fill();
            if (k === 1 || k === NP || (passo > 34 && k % 2 === 1)) { g.fillStyle = C.mute; g.textAlign = 'center'; g.fillText(String(k), X(k), h - 6); }
          }
        } else {
          // di lato, in prospettiva: la sbarra in alto, ogni peso si muove verso chi guarda e indietro
          const top = 24, Lmax = h - top - 70, A = Math.min(60, passo * 1.6);
          g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); g.moveTo(m - 14, top); g.lineTo(w - m + 14, top); g.stroke();
          for (let k = NP; k >= 1; k--) {
            const L = Lmax * lung(k) / lung(1), d = pos(k, t);
            const bx = X(k) + 0.55 * A * d, by = top + L + 0.35 * A * d;
            g.strokeStyle = C.mute; g.lineWidth = 1.2; g.beginPath(); g.moveTo(X(k), top); g.lineTo(bx, by); g.stroke();
            g.fillStyle = C.col; g.beginPath(); g.arc(bx, by, Math.max(5, Math.min(10, passo * 0.3)), 0, PI2); g.fill();
          }
          g.fillStyle = C.mute; g.textAlign = 'right'; g.fillText('lunghezze da 33,1 cm (k = 1) a 20,5 cm (k = 15)', w - m, h - 8);
        }
      }

      function tocchi(ta, tb) {
        if (!suono || tb <= ta) return;
        for (let k = 1; k <= NP; k++) {
          if (Math.floor(osc(k) * tb / CICLO + 1e-9) > Math.floor(osc(k) * ta / CICLO + 1e-9)) S.tono(NOTA(k), 0.3, { amp: 0.025, smorza: true, timbro: 'morbido' });
        }
      }
      function passoAnim(now) {
        if (!va) return;
        const dt = Math.min(0.1, (now - ultimo) / 1000) * vel; ultimo = now;
        const t0 = t; t += dt;
        tocchi(t0, t);
        if (t >= CICLO) t -= CICLO;
        disegna(); letture();
        raf = requestAnimationFrame(passoAnim);
      }
      function pausa() {
        va = false; cancelAnimationFrame(raf); raf = 0;
        const b = $('#pd-via'); b.textContent = '▶ Avvia'; b.setAttribute('aria-pressed', 'false');
      }
      function avvia() {
        if (va) { pausa(); return; }
        va = true; ultimo = performance.now();
        if (suono && t < 1e-6) for (let k = 1; k <= NP; k++) S.tono(NOTA(k), 0.3, { amp: 0.025, smorza: true, timbro: 'morbido' });
        const b = $('#pd-via'); b.textContent = '❚❚ Pausa'; b.setAttribute('aria-pressed', 'true');
        raf = requestAnimationFrame(passoAnim);
      }
      const vaiA = tt => { pausa(); t = Math.max(0, Math.min(CICLO, tt)); disegna(); letture(); };

      $('#pd-via').addEventListener('click', avvia);
      $('#pd-zero').addEventListener('click', () => vaiA(0));
      el.querySelectorAll('[data-vai]').forEach(b => b.addEventListener('click', () => vaiA(Number(b.dataset.vai))));
      ti.addEventListener('input', () => vaiA(Number(ti.value)));
      el.querySelectorAll('[data-vel]').forEach(b => b.addEventListener('click', () => {
        vel = Number(b.dataset.vel);
        el.querySelectorAll('[data-vel]').forEach(x => { x.className = 'btn piccolo ' + (x === b ? 'on' : 'grigio'); });
      }));
      const vista = a => {
        alto = a; tela = null;
        $('#pd-alto').className = a ? 'btn on' : 'btn grigio'; $('#pd-alto').setAttribute('aria-pressed', String(a));
        $('#pd-lato').className = a ? 'btn grigio' : 'btn on'; $('#pd-lato').setAttribute('aria-pressed', String(!a));
        disegna();
      };
      $('#pd-alto').addEventListener('click', () => vista(true));
      $('#pd-lato').addEventListener('click', () => vista(false));
      const toggleSuono = on => {
        suono = on;
        const b = $('#pd-suono'); b.className = on ? 'btn on' : 'btn grigio'; b.setAttribute('aria-pressed', String(on));
      };
      $('#pd-suono').addEventListener('click', () => toggleSuono(!suono));
      const quandoFermo = () => toggleSuono(false);
      document.addEventListener('suono-fermo', quandoFermo);

      const smetti = osservaTutto(el, () => { C = tavolozza(el); tela = null; disegna(); });
      disegna(); letture();
      return () => { pausa(); smetti(); document.removeEventListener('suono-fermo', quandoFermo); };
    }
  });
})();
