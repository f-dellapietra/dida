/* Laboratorio «campionamento» (Anno IV, incontro a4-5): campionamento e aliasing.
   sin(2π f k/f_s) = sin(2π (f − m f_s) k/f_s) per ogni intero m: i campioni non distinguono f da f − m f_s.
   Il suono si costruisce dai campioni calcolati a mano e si ricostruisce come fa un convertitore
   (interpolazione con la funzione sinc), senza oscillatori. */
(function () {
  'use strict';
  const D = window.Disegno, S = window.Suono;
  const FONT = '14px "Inter Tight", Inter, system-ui, sans-serif';
  const PI2 = 2 * Math.PI, NC = 16;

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
  const sinc = x => (Math.abs(x) < 1e-9 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));
  const kHz = f => (f >= 1000 ? D.fmtMax(f / 1000, 2) + ' kHz' : D.fmtMax(f, 0) + ' Hz');

  registraLab({
    id: 'campionamento',
    titolo: 'Campionamento e aliasing',
    anno: 4,
    breve: 'Una sinusoide guardata solo in certi istanti. Campionato 8000 volte al secondo, un tono di 5 kHz dà gli stessi numeri di uno di 3 kHz, e si sente a 3 kHz.',
    unita: ['a4-5'],
    parole: 'campionamento, aliasing, frequenza di campionamento, Nyquist, metà della frequenza di campionamento, suono digitale, campioni, ricostruzione, identità goniometrica, aritmetica modulare, CD, 44100',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Casi pronti">
          ${[[5000, 8000], [7000, 8000], [3000, 8000], [1000, 8000], [4000, 8000], [8000, 8000]].map(([f, s]) => `<button class="btn grigio" data-caso="${f},${s}">${f / 1000} kHz a ${s / 1000} kHz</button>`).join('')}
        </div>
        <div class="controlli">
          <div class="campo"><label for="cp-f">Frequenza del tono f</label><input id="cp-f" type="range" min="100" max="16000" step="100" value="5000"><output id="cp-of"></output></div>
          <div class="campo"><label for="cp-fs">Frequenza di campionamento f<sub>s</sub></label><input id="cp-fs" type="range" min="4000" max="16000" step="500" value="8000"><output id="cp-ofs"></output></div>
        </div>
        <div class="controlli">
          <button class="btn" id="cp-vero">▶ Il tono vero, a f</button>
          <button class="btn pieno" id="cp-camp">▶ Il tono fatto con i campioni</button>
          <button class="btn" id="cp-alias">▶ Un seno alla frequenza percepita</button>
          <button class="btn grigio" id="cp-nascondi" aria-pressed="false">Nascondi la risposta</button>
        </div>
        <div class="lettura" id="cp-lett" aria-live="polite"></div>
        <p class="mini muted" id="cp-cap"></p>
        <canvas id="cp-c1" aria-label="La sinusoide, i suoi campioni e la sinusoide alias"></canvas>
        <p class="mini muted">Frequenza percepita in funzione di f: sale fino a f<sub>s</sub>/2, poi torna indietro, e così via a zig-zag. Il punto è il caso scelto.</p>
        <canvas id="cp-c2" aria-label="Frequenza percepita in funzione della frequenza del tono"></canvas>`;

      const $ = s => el.querySelector(s);
      let C = tavolozza(el), nascosto = false;
      const fi = $('#cp-f'), fsi = $('#cp-fs');
      const f = () => Number(fi.value), fs = () => Number(fsi.value);
      // il multiplo di f_s più vicino a f, e la frequenza con segno che dà gli stessi campioni
      const conti = () => { const m = Math.round(f() / fs()), s = f() - m * fs(); return { m, s, fa: Math.abs(s) }; };

      function letture() {
        $('#cp-of').textContent = kHz(f()); $('#cp-ofs').textContent = kHz(fs());
        const { m, s, fa } = conti(), L = $('#cp-lett');
        const camp = Array.from({ length: 8 }, (_, k) => Math.sin(PI2 * f() * k / fs()));
        let t = `f = <b>${kHz(f())}</b>, campionato a f<sub>s</sub> = <b>${kHz(fs())}</b>: un campione ogni ${D.fmtMax(1e6 / fs(), 1)} µs. Metà della frequenza di campionamento: f<sub>s</sub>/2 = ${kHz(fs() / 2)}.`;
        t += `<br><span class="mini">Primi campioni sin(2π · ${f()} · k / ${fs()}), per k = 0, …, 7: ${camp.map(v => D.fmt(Math.abs(v) < 5e-4 ? 0 : v, 3).replace('-', '−')).join('; ')}</span>`;
        if (nascosto) { t += '<br>Quale frequenza si sentirà? Prevedete, poi ascoltate.'; L.innerHTML = t; return; }
        if (fa === 0) t += `<br>f è un multiplo di f<sub>s</sub>: tutti i campioni valgono 0, e il tono campionato è <b>silenzio</b>.`;
        else if (2 * fa === fs()) t += `<br>f cade proprio su un multiplo dispari di f<sub>s</sub>/2: i campioni del seno sono tutti 0. Per vedere un tono a f<sub>s</sub>/2 bisogna stare strettamente sotto.`;
        else if (m === 0) t += `<br>f è sotto f<sub>s</sub>/2: i campioni bastano a ricostruire il tono. Frequenza percepita: <b>${kHz(fa)}</b>, quella vera.`;
        else t += `<br>f supera f<sub>s</sub>/2. Gli stessi campioni sono quelli di un seno a |f − ${m === 1 ? '' : m + ' · '}f<sub>s</sub>| = |${f()} − ${m * fs()}| = <b>${kHz(fa)}</b>${s < 0 ? ', capovolto' : ''}. Frequenza percepita: <b>${kHz(fa)}</b>.`;
        L.innerHTML = t;
      }

      function disegna1() {
        const { ctx: g, w, h } = D.tela($('#cp-c1'), 230);
        g.font = FONT;
        const m = 12, W = w - 2 * m, yc = h / 2 - 8, A = h / 2 - 26, T = NC / fs();
        const X = t => m + W * t / T, { s, fa } = conti();
        $('#cp-cap').textContent = `I primi ${NC} campioni (${D.fmtMax(T * 1000, 2)} ms). In grigio il tono vero, a ${kHz(f())}; i punti sono i campioni${nascosto ? '' : `; in colore il seno a ${kHz(fa)} che passa per gli stessi punti`}.`;
        g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(m, yc); g.lineTo(w - m, yc); g.stroke();
        // il tono vero: abbastanza punti per seguirne ogni oscillazione
        const passi = Math.max(W, Math.ceil(f() * T * 24));
        g.strokeStyle = C.mute; g.lineWidth = 1.2; g.beginPath();
        for (let i = 0; i <= passi; i++) { const t = T * i / passi, y = yc - A * Math.sin(PI2 * f() * t); i ? g.lineTo(X(t), y) : g.moveTo(X(t), y); }
        g.stroke();
        if (!nascosto) {
          g.strokeStyle = C.col; g.lineWidth = 3; g.beginPath();
          for (let i = 0; i <= W; i++) { const t = T * i / W, y = yc - A * Math.sin(PI2 * s * t); i ? g.lineTo(X(t), y) : g.moveTo(X(t), y); }
          g.stroke();
        }
        for (let k = 0; k < NC; k++) {
          const t = k / fs(), y = yc - A * Math.sin(PI2 * f() * t);
          g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(t), yc); g.lineTo(X(t), y); g.stroke();
          g.fillStyle = C.ink; g.beginPath(); g.arc(X(t), y, 5.5, 0, PI2); g.fill();
          if (W / NC > 26 || k % 2 === 0) { g.fillStyle = C.mute; g.textAlign = 'center'; g.fillText(String(k), X(t), h - 6); }
        }
        g.textAlign = 'left';
      }

      function disegna2() {
        const { ctx: g, w, h } = D.tela($('#cp-c2'), 170);
        g.font = FONT;
        const m = 12, x0 = 54, W = w - x0 - m, base = h - 24, top = 12, Fm = 2 * fs();
        const X = x => x0 + W * x / Fm, Y = y => base - (base - top) * y / (fs() / 2);
        g.strokeStyle = C.line; g.lineWidth = 1;
        g.beginPath(); g.moveTo(x0, base); g.lineTo(w - m, base); g.moveTo(x0, top); g.lineTo(x0, base); g.stroke();
        g.setLineDash([4, 4]);
        [0.5, 1, 1.5, 2].forEach(k => { g.beginPath(); g.moveTo(X(k * fs()), top); g.lineTo(X(k * fs()), base); g.stroke(); });
        g.setLineDash([]);
        g.fillStyle = C.mute; g.textAlign = 'center';
        [[0.5, 'fs/2'], [1, 'fs'], [1.5, '3fs/2'], [2, '2fs']].forEach(([k, t]) => g.fillText(t, X(k * fs()), h - 6));
        g.textAlign = 'right'; g.fillText(kHz(fs() / 2), x0 - 4, top + 10); g.fillText('0', x0 - 4, base);
        g.strokeStyle = C.col; g.lineWidth = 2.2; g.beginPath();
        [0, 0.5, 1, 1.5, 2].forEach((k, i) => { const y = Y(i % 2 ? fs() / 2 : 0); i ? g.lineTo(X(k * fs()), y) : g.moveTo(X(k * fs()), y); });
        g.stroke();
        if (!nascosto && f() <= Fm) {
          const { fa } = conti();
          g.fillStyle = C.warn; g.beginPath(); g.arc(X(f()), Y(fa), 7, 0, PI2); g.fill();
          g.fillStyle = C.ink; g.textAlign = X(f()) > w - 120 ? 'right' : 'left';
          g.fillText(`${kHz(f())} → ${kHz(fa)}`, X(f()) + (g.textAlign === 'right' ? -12 : 12), Math.max(top + 12, Y(fa) - 8));
        }
        g.textAlign = 'left';
      }

      function tutto() { letture(); disegna1(); disegna2(); }

      // il suono: campioni calcolati a mano, poi ricostruiti alla frequenza della scheda audio
      function suonaCampioni() {
        const a = S.ctx(); if (!a) return;
        const sr = a.sampleRate, F = f(), FS = fs(), dur = 2, A = 12;
        const nc = Math.ceil(dur * FS) + 2 * A + 2, x = new Float32Array(nc);
        for (let k = 0; k < nc; k++) x[k] = Math.sin(PI2 * F * k / FS);          // i campioni
        const n = Math.floor(dur * sr), d = new Float32Array(n);
        for (let j = 0; j < n; j++) {                                              // ricostruzione: somma di sinc
          const u = j * FS / sr, k0 = Math.ceil(u - A), k1 = Math.floor(u + A);
          let s = 0;
          for (let k = Math.max(0, k0); k <= k1; k++) { const v = u - k; s += x[k] * sinc(v) * sinc(v / A); }
          d[j] = s;
        }
        let max = 0; for (let j = 0; j < n; j++) max = Math.max(max, Math.abs(d[j]));
        if (max < 1e-3) return; // tutti i campioni a zero: silenzio
        const sf = Math.floor(0.02 * sr);
        for (let j = 0; j < n; j++) { const e = j < sf ? j / sf : (j > n - sf ? (n - j) / sf : 1); d[j] *= 0.9 / Math.max(max, 1) * e; }
        S.campione(d, sr, { amp: 0.25 });
      }
      $('#cp-vero').addEventListener('click', () => S.tono(f(), 2, { amp: 0.22 }));
      $('#cp-camp').addEventListener('click', suonaCampioni);
      $('#cp-alias').addEventListener('click', () => { const { fa } = conti(); if (fa > 0) S.tono(fa, 2, { amp: 0.22 }); });
      $('#cp-nascondi').addEventListener('click', e => {
        nascosto = !nascosto;
        e.currentTarget.textContent = nascosto ? 'Mostra la risposta' : 'Nascondi la risposta';
        e.currentTarget.setAttribute('aria-pressed', String(nascosto));
        tutto();
      });
      el.querySelectorAll('[data-caso]').forEach(b => b.addEventListener('click', () => {
        const [a, c] = b.dataset.caso.split(',').map(Number); fi.value = a; fsi.value = c; tutto();
      }));
      fi.addEventListener('input', tutto); fsi.addEventListener('input', tutto);

      const smetti = osservaTutto(el, () => { C = tavolozza(el); disegna1(); disegna2(); });
      tutto();
      return () => { smetti(); };
    }
  });
})();
