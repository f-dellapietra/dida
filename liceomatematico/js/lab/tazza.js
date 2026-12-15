/* Laboratorio «tazza» (Anno IV, incontro a4-6): la tazza col manico.
   Colpendo all'angolo θ dal manico, il modo grave (cos 2φ, il manico su un ventre) ha ampiezza |cos 2θ|,
   il modo acuto (sin 2φ, il manico su un nodo) ha ampiezza |sin 2θ|. Valori di esempio: 1650 e 1850 Hz.
   A 22,5° le due note suonano insieme con la stessa ampiezza: con 200 Hz di distanza non sono battimenti. */
(function () {
  'use strict';
  const D = window.Disegno, S = window.Suono;
  const FONT = '14px "Inter Tight", Inter, system-ui, sans-serif';
  const PI2 = 2 * Math.PI, RAD = Math.PI / 180;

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
    id: 'tazza',
    titolo: 'La tazza col manico',
    anno: 4,
    breve: 'Colpita in punti diversi del bordo, una tazza col manico dà due note diverse. Il punto di colpo decide quanto suona ciascuno dei due modi, e il manico è ciò che separa le loro frequenze.',
    unita: ['a4-6'],
    parole: 'tazza, manico, modi di vibrazione, ovalizzazione, nodi, ventri, simmetria, rottura della simmetria, modi degeneri, due note, cent, calice, plastilina',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Angoli pronti">
          <span class="mini muted">Colpo a</span>
          ${[0, 22.5, 45, 90, 135].map(a => `<button class="btn grigio" data-ang="${a}">${D.fmtMax(a, 1)}°</button>`).join('')}
        </div>
        <p class="mini muted">La tazza vista dall'alto, con il manico a destra. Toccate o trascinate un punto del bordo per colpire lì.</p>
        <canvas id="tz-c" aria-label="La tazza vista dall'alto: il manico, il punto di colpo e le due ampiezze"></canvas>
        <div class="controlli">
          <div class="campo"><label for="tz-th">Angolo θ dal manico</label><input id="tz-th" type="range" min="0" max="360" step="0.5" value="90"><output id="tz-oth"></output></div>
          <div class="campo"><label for="tz-f1">Nota grave f₁ (manico su un ventre)</label><input id="tz-f1" type="range" min="1000" max="2400" step="10" value="1650"><output id="tz-of1"></output></div>
          <div class="campo"><label for="tz-d">Distanza f₂ − f₁ (0 = senza manico)</label><input id="tz-d" type="range" min="0" max="400" step="1" value="200"><output id="tz-od"></output></div>
        </div>
        <div class="controlli">
          <button class="btn pieno" id="tz-colpo">▶ Colpisci</button>
          <button class="btn" id="tz-solo1">▶ Solo f₁</button>
          <button class="btn" id="tz-solo2">▶ Solo f₂</button>
          <button class="btn grigio" id="tz-esempio">Valori di esempio (1650 e 1850 Hz)</button>
          <button class="btn grigio" id="tz-nascondi" aria-pressed="false">Nascondi le ampiezze</button>
        </div>
        <div class="lettura" id="tz-lett" aria-live="polite"></div>`;

      const $ = s => el.querySelector(s);
      let C = tavolozza(el);
      const cc = $('#tz-c'), thi = $('#tz-th'), f1i = $('#tz-f1'), di = $('#tz-d');
      let tela = null, geom = null, raf = 0, t0 = 0, colpito = null, nascosto = false;
      const th = () => Number(thi.value), f1 = () => Number(f1i.value), f2 = () => f1() + Number(di.value);
      const amp = t => [Math.abs(Math.cos(2 * t * RAD)), Math.abs(Math.sin(2 * t * RAD))];

      function letture() {
        $('#tz-oth').textContent = D.fmtMax(th(), 1) + '°';
        $('#tz-of1').textContent = f1() + ' Hz';
        $('#tz-od').textContent = di.value + ' Hz';
        const [a1, a2] = amp(th()), d = f2() - f1(), L = $('#tz-lett');
        let s = `f₁ = <b>${f1()} Hz</b>, f₂ = <b>${f2()} Hz</b>`;
        if (d > 0) s += `: ${D.fmtMax(D.cent(f2() / f1()), 0)} cent, ${D.cent(f2() / f1()) > 150 ? 'quasi un tono' : 'meno di un semitono'}. `;
        else s += '. ';
        if (nascosto) s += '<br>Colpendo qui, quale nota si sentirà? Prevedete, poi colpite.';
        else {
          s += `<br>Colpo a <b>θ = ${D.fmtMax(th(), 1)}°</b>: ampiezza del modo grave |cos 2θ| = <b>${D.fmt(a1, 2)}</b>, del modo acuto |sin 2θ| = <b>${D.fmt(a2, 2)}</b>. `;
          if (d === 0) s += 'Senza manico i due modi hanno la stessa frequenza: una nota sola, dovunque si colpisca.';
          else if (a2 < 0.02) s += 'Si sente solo la nota grave.';
          else if (a1 < 0.02) s += 'Si sente solo la nota acuta.';
          else if (Math.abs(a1 - a2) < 0.02) s += d > 15 ? `Le due note suonano insieme, con la stessa ampiezza. Distano ${d} Hz: si sentono due note, non battimenti.` : `Le due note sono vicinissime (${d} Hz): come nel calice o con poca plastilina, si sentono ${d} battimenti al secondo.`;
          else s += d > 15 ? 'Suonano tutte e due le note, una più forte dell\'altra.' : `Due frequenze a ${d} Hz l'una dall'altra: battimenti, ${d} al secondo.`;
        }
        L.innerHTML = s;
      }

      function prepara() {
        const w = cc.clientWidth || el.clientWidth || 600, larg = w >= 560;
        tela = D.tela(cc, larg ? 300 : 390);
        const h0 = 300, R = Math.min(h0 / 2 - 34, (larg ? w * 0.62 : w) / 2 - 64);
        geom = { cx: larg ? 34 + R + 28 : w / 2 - 22, cy: h0 / 2, R, larg };
      }

      function disegna(now) {
        if (!tela) prepara();
        const { ctx: g, w, h } = tela, { cx, cy, R } = geom;
        g.clearRect(0, 0, w, h); g.font = FONT;
        const [a1, a2] = amp(th());
        // linee guida ogni 45°
        g.strokeStyle = C.line; g.lineWidth = 1; g.fillStyle = C.mute; g.textAlign = 'center';
        for (let k = 0; k < 8; k++) {
          const a = k * 45 * RAD;
          g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + (R + 16) * Math.cos(a), cy - (R + 16) * Math.sin(a)); g.stroke();
          if (k === 1 || k === 2) g.fillText(k * 45 + '°', cx + (R + 30) * Math.cos(a), cy - (R + 30) * Math.sin(a) + 5);
        }
        // il manico, a destra (angolo 0)
        g.strokeStyle = C.mute; g.lineWidth = Math.max(10, R * 0.14); g.lineCap = 'round';
        g.beginPath(); g.moveTo(cx + R, cy - R * 0.22); g.bezierCurveTo(cx + R * 1.55, cy - R * 0.32, cx + R * 1.55, cy + R * 0.32, cx + R, cy + R * 0.22); g.stroke();
        g.lineCap = 'butt';
        // il bordo che vibra (rallentato e ingrandito): un'ovalizzazione per modo
        let e1 = 0, e2 = 0;
        if (colpito) {
          const s = (now - colpito.t) / 1000, sm = Math.exp(-1.6 * s);
          // ritmo rallentato, nello stesso rapporto delle due frequenze
          e1 = colpito.c1 * sm * Math.cos(PI2 * 2 * s); e2 = colpito.c2 * sm * Math.cos(PI2 * 2 * colpito.r * s);
        }
        g.strokeStyle = C.ink; g.lineWidth = 5; g.fillStyle = C.soft;
        g.beginPath();
        for (let i = 0; i <= 180; i++) {
          const f = i / 180 * PI2, r = R * (1 - 0.08 * (e1 * Math.cos(2 * f) + e2 * Math.sin(2 * f)));
          const x = cx + r * Math.cos(f), y = cy - r * Math.sin(f); i ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.closePath(); g.fill(); g.stroke();
        // il punto di colpo
        const a = th() * RAD, px = cx + (R + 2) * Math.cos(a), py = cy - (R + 2) * Math.sin(a);
        g.strokeStyle = C.warn; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R * 0.32, 0, -a, true); g.stroke();
        g.fillStyle = C.warn; g.beginPath(); g.arc(px, py, 11, 0, PI2); g.fill();
        g.fillStyle = C.ink; g.fillText('θ', cx + R * 0.42 * Math.cos(a / 2), cy - R * 0.42 * Math.sin(a / 2) + 5);
        // le due ampiezze: aste verticali a destra, oppure orizzontali sotto la tazza
        if (!nascosto) {
          [[a1, C.a1, f1(), 'grave'], [a2, C.a2, f2(), 'acuta']].forEach(([v, col, f, nm], i) => {
            g.textAlign = 'center';
            if (geom.larg) {
              const bw = 46, x = w * 0.62 + 50 + i * (bw + 44), base = h - 34, top = 34, hb = (base - top) * v;
              g.fillStyle = C.line; g.fillRect(x, top, bw, base - top);
              g.fillStyle = col; g.fillRect(x, base - hb, bw, hb);
              g.fillStyle = C.mute; g.fillText(nm, x + bw / 2, top - 10);
              g.fillStyle = C.ink; g.fillText(f + ' Hz', x + bw / 2, base + 20);
            } else {
              const x = 96, lw = w - x - 12, y = 306 + i * 42, bh = 26;
              g.fillStyle = C.line; g.fillRect(x, y, lw, bh);
              g.fillStyle = col; g.fillRect(x, y, lw * v, bh);
              g.fillStyle = C.ink; g.textAlign = 'right'; g.fillText(f + ' Hz', x - 8, y + 18);
            }
          });
        }
        if (colpito && (now - colpito.t) / 1000 < 2.5) raf = requestAnimationFrame(disegna);
        else { colpito = null; raf = 0; }
      }

      function colpisci() {
        const [a1, a2] = amp(th()), F1 = f1(), F2 = f2();
        const c1 = Math.cos(2 * th() * RAD), c2 = Math.sin(2 * th() * RAD);
        // il suono: due seni smorzati, con le ampiezze dei due modi
        S.daFunzione(t => Math.exp(-2.2 * t) * (Math.min(1, t * 400)) * (a1 * Math.sin(PI2 * F1 * t) + a2 * Math.sin(PI2 * F2 * t)) * 0.7, 2.5, { amp: 0.3, normalizza: false });
        cancelAnimationFrame(raf);
        colpito = { t: performance.now(), c1, c2, r: F2 / F1 };
        raf = requestAnimationFrame(disegna);
      }

      const aggiorna = () => { letture(); if (!raf) disegna(performance.now()); };

      // toccare o trascinare il bordo
      let tr = false;
      function angoloDa(e) {
        const r = cc.getBoundingClientRect(), x = e.clientX - r.left - geom.cx, y = geom.cy - (e.clientY - r.top);
        let d = Math.atan2(y, x) / RAD; if (d < 0) d += 360;
        // scatta sugli angoli notevoli
        for (const k of [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5, 360]) if (Math.abs(d - k) < 2) d = k % 360;
        return Math.round(d * 2) / 2;
      }
      cc.style.touchAction = 'none';
      cc.addEventListener('pointerdown', e => {
        const r = cc.getBoundingClientRect(), x = e.clientX - r.left - geom.cx, y = e.clientY - r.top - geom.cy;
        if (Math.hypot(x, y) < geom.R * 0.45 || Math.hypot(x, y) > geom.R * 1.6) return;
        tr = true; cc.setPointerCapture(e.pointerId); thi.value = angoloDa(e); aggiorna();
      });
      cc.addEventListener('pointermove', e => { if (!tr) return; thi.value = angoloDa(e); aggiorna(); });
      cc.addEventListener('pointerup', () => { if (tr) { tr = false; colpisci(); } });
      cc.addEventListener('pointercancel', () => { tr = false; });

      [thi, f1i, di].forEach(i => i.addEventListener('input', aggiorna));
      el.querySelectorAll('[data-ang]').forEach(b => b.addEventListener('click', () => { thi.value = b.dataset.ang; aggiorna(); colpisci(); }));
      $('#tz-colpo').addEventListener('click', colpisci);
      $('#tz-solo1').addEventListener('click', () => S.tono(f1(), 2, { amp: 0.25, smorza: true }));
      $('#tz-solo2').addEventListener('click', () => S.tono(f2(), 2, { amp: 0.25, smorza: true }));
      $('#tz-esempio').addEventListener('click', () => { f1i.value = 1650; di.value = 200; aggiorna(); });
      $('#tz-nascondi').addEventListener('click', e => {
        nascosto = !nascosto;
        e.currentTarget.textContent = nascosto ? 'Mostra le ampiezze' : 'Nascondi le ampiezze';
        e.currentTarget.setAttribute('aria-pressed', String(nascosto));
        aggiorna();
      });

      const smetti = osservaTutto(el, () => { C = tavolozza(el); tela = null; if (!raf) disegna(performance.now()); });
      letture();
      return () => { cancelAnimationFrame(raf); raf = 0; smetti(); };
    }
  });
})();
