/* Laboratorio «battimenti» (Anno IV, incontro a4-1).
   Tre parti: due toni e la loro somma (prostaferesi), accordare a orecchio,
   il moto armonico come ombra di un moto circolare. */
(function () {
  'use strict';
  const D = window.Disegno, S = window.Suono;
  const FONT = '14px "Inter Tight", Inter, system-ui, sans-serif';
  const PI2 = 2 * Math.PI;
  const hz = (x, d = 1) => D.fmtMax(x, d) + ' Hz';

  // ridisegna quando cambia la larghezza, il tema del sistema o il tema scelto col pulsante
  function osservaTutto(el, fn) {
    const stop = D.osserva(el, fn);
    const mo = new MutationObserver(fn);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { stop(); mo.disconnect(); };
  }
  function tavolozza(el) {
    const c = n => D.colore(n, el);
    return { ink: c('--ink'), mute: c('--mute'), line: c('--line'), soft: c('--soft'), bg: c('--bg'), col: c('--col'), a1: c('--a1'), a2: c('--a2'), ok: c('--ok'), warn: c('--warn') };
  }
  // un seno lungo un secondo: con un numero intero di oscillazioni si ripete senza salti
  function senoInCiclo(f0, amp) {
    const a = S.ctx(); if (!a) return null;
    const sr = a.sampleRate, d = new Float32Array(sr);
    for (let i = 0; i < sr; i++) d[i] = Math.sin(PI2 * f0 * i / sr);
    const src = S.campione(d, sr, { amp });
    if (src) src.loop = true;
    return src;
  }

  registraLab({
    id: 'battimenti',
    titolo: 'Battimenti e moto armonico',
    anno: 4,
    breve: 'Due note vicine suonate insieme pulsano tante volte al secondo quanto vale la differenza delle loro frequenze. Si vede con la prostaferesi, si sente, e serve ad accordare a orecchio.',
    unita: ['a4-1'],
    parole: 'battimenti, prostaferesi, inviluppo, unisono, accordare, diapason, moto armonico, moto circolare, proiezione, ombra, sinusoide, ampiezza, periodo, fase',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Parti del laboratorio">
          <button class="btn on" data-parte="due" aria-pressed="true">1 · Due toni</button>
          <button class="btn grigio" data-parte="accorda" aria-pressed="false">2 · Accordare a orecchio</button>
          <button class="btn grigio" data-parte="cerchio" aria-pressed="false">3 · Il moto circolare</button>
        </div>

        <div data-sez="due">
          <div class="controlli">
            <div class="campo"><label for="bt-f1">Prima nota f₁</label><input id="bt-f1" type="range" min="200" max="1000" step="0.5" value="440"><output id="bt-o1"></output></div>
            <div class="campo"><label for="bt-f2">Seconda nota f₂</label><input id="bt-f2" type="range" min="200" max="1000" step="0.5" value="444"><output id="bt-o2"></output></div>
          </div>
          <div class="controlli" role="group" aria-label="Differenza fra le due note">
            <span class="mini muted">f₂ − f₁ =</span>
            ${[0, 1, 2, 4, 8, 15, 30, 60].map(d => `<button class="btn grigio piccolo" data-diff="${d}">${d} Hz</button>`).join('')}
          </div>
          <div class="controlli">
            <button class="btn" id="bt-a1">▶ Solo f₁</button>
            <button class="btn" id="bt-a2">▶ Solo f₂</button>
            <button class="btn pieno" id="bt-ins">▶ Insieme (3 s)</button>
            <button class="btn grigio" id="bt-nascondi" aria-pressed="false">Nascondi i numeri</button>
          </div>
          <div class="lettura" id="bt-lett" aria-live="polite"></div>
          <p class="mini muted">Da vicino: le due onde (in alto) e la loro somma (in basso), per tre oscillazioni della prima nota a partire dall'istante t scelto.</p>
          <canvas id="bt-c1" aria-label="Le due onde e la loro somma, da vicino"></canvas>
          <div class="controlli">
            <div class="campo"><label for="bt-t">Istante t</label><input id="bt-t" type="range" min="0" max="1" step="0.001" value="0"><output id="bt-ot"></output></div>
            <button class="btn grigio" id="bt-scorri" aria-pressed="false">▶ Scorri nel tempo</button>
          </div>
          <p class="mini muted">Da lontano: la somma per un tratto più lungo. La curva tratteggiata è l'inviluppo ±2 cos(π(f₁ − f₂)t); la linea verticale è l'istante t.</p>
          <canvas id="bt-c2" aria-label="La somma delle due onde su un tratto lungo, con l'inviluppo"></canvas>
        </div>

        <div data-sez="accorda" hidden>
          <p class="mini muted">Il La è fisso a 440 Hz. La seconda nota è scordata di qualche hertz, in su o in giù: non si sa di quanto. Si accendono le due note e si muove il cursore finché il battito rallenta e sparisce.</p>
          <div class="controlli">
            <button class="btn pieno" id="ac-nuova">Nuova nota scordata</button>
            <button class="btn" id="ac-suona" aria-pressed="false">▶ Suona le due note</button>
          </div>
          <div class="controlli">
            <div class="campo"><label for="ac-s">Accordatura della seconda nota (più grave ← → più acuta)</label><input id="ac-s" type="range" min="-12" max="12" step="0.05" value="0"></div>
          </div>
          <div class="controlli">
            <button class="btn" id="ac-fine">Ho finito: mostra lo scarto</button>
          </div>
          <div class="lettura" id="ac-lett" aria-live="polite">Premete «Suona le due note», poi muovete il cursore piano.</div>
        </div>

        <div data-sez="cerchio" hidden>
          <div class="controlli">
            <div class="campo"><label for="mc-f">Giri al secondo (frequenza)</label><input id="mc-f" type="range" min="0.1" max="2" step="0.05" value="0.5"><output id="mc-of"></output></div>
            <div class="campo"><label for="mc-a">Raggio (ampiezza)</label><input id="mc-a" type="range" min="0.3" max="1" step="0.05" value="1"><output id="mc-oa"></output></div>
            <div class="campo"><label for="mc-p">Angolo di partenza (fase)</label><input id="mc-p" type="range" min="0" max="360" step="5" value="0"><output id="mc-op"></output></div>
          </div>
          <div class="controlli">
            <button class="btn pieno" id="mc-via" aria-pressed="false">▶ Avvia</button>
            <button class="btn grigio" id="mc-zero">Ricomincia da t = 0</button>
          </div>
          <canvas id="mc-c" aria-label="Un punto che gira su un cerchio e la sua ombra, con il grafico dell'ombra nel tempo"></canvas>
          <div class="lettura" id="mc-lett"></div>
        </div>`;

      const $ = s => el.querySelector(s);
      let C = tavolozza(el);
      let parte = 'due';
      let raf = 0;

      /* ---------- parte 1: due toni ---------- */
      const f1i = $('#bt-f1'), f2i = $('#bt-f2'), ti = $('#bt-t');
      const c1 = $('#bt-c1'), c2 = $('#bt-c2');
      let nascosti = false, scorre = false, t0Scorri = 0, tScorri0 = 0;
      const f1 = () => Number(f1i.value), f2 = () => Number(f2i.value);
      // tratto lungo mostrato: due secondi, di più se il battito è lentissimo
      const finestra = () => { const d = Math.abs(f1() - f2()); return d > 0 && d < 1 ? Math.min(10, 2 / d) : 2; };
      const tempo = () => Number(ti.value) * finestra();

      function lettura() {
        const d = Math.abs(f1() - f2());
        $('#bt-o1').textContent = hz(f1()); $('#bt-o2').textContent = hz(f2());
        $('#bt-ot').textContent = D.fmt(tempo(), 3) + ' s';
        const L = $('#bt-lett');
        if (nascosti) { L.innerHTML = 'Quante pulsazioni al secondo? Prevedete, poi ascoltate e contate.'; return; }
        let s = `f₁ = <b>${hz(f1())}</b>, f₂ = <b>${hz(f2())}</b>. Differenza |f₁ − f₂| = <b>${hz(d)}</b>. `;
        if (d === 0) s += 'Unisono: nessun battimento, le due onde restano sempre in fase.';
        else {
          s += `Battimenti al secondo: <b>${D.fmtMax(d, 1)}</b>, uno ogni <b>${D.fmtMax(1 / d, 3)} s</b>.`;
          if (d > 15) s += ' Oltre i 10-15 al secondo il battito non si conta più: si sente un suono ruvido e, allontanando ancora le note, due note distinte.';
        }
        s += `<br><span class="mini muted">sin(2πf₁t) + sin(2πf₂t) = 2 cos(π(f₁ − f₂)t) · sin(π(f₁ + f₂)t): un'onda di frequenza media ${hz((f1() + f2()) / 2, 2)} con un'ampiezza che cresce e cala.</span>`;
        if (L.innerHTML !== s) L.innerHTML = s;
      }

      function disegnaVicino() {
        const { ctx: g, w, h } = D.tela(c1, 230);
        g.font = FONT;
        const a = f1(), b = f2(), t = tempo();
        const T = 3 / a, start = Math.floor(t * a) / a; // la finestra comincia all'inizio di un'oscillazione di f₁
        const m = 8, x0 = 56, W = w - x0 - m, hh = (h - 3 * m) / 2;
        const assi = (yc, amp, etich) => {
          g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, yc); g.lineTo(w - m, yc); g.stroke();
          g.fillStyle = C.mute; g.textAlign = 'right'; g.fillText(etich, x0 - 6, yc + 5);
        };
        const curva = (yc, amp, fn, col, lw, trat) => {
          g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(trat || []); g.beginPath();
          for (let i = 0; i <= W; i++) { const tt = start + T * i / W, y = yc - amp * fn(tt); i ? g.lineTo(x0 + i, y) : g.moveTo(x0 + i, y); }
          g.stroke(); g.setLineDash([]);
        };
        const y1 = m + hh / 2, A1 = hh / 2 - 4;
        assi(y1, A1, 'onde');
        curva(y1, A1, tt => Math.sin(PI2 * a * tt), C.a2, 2.2);
        curva(y1, A1, tt => Math.sin(PI2 * b * tt), C.a1, 2.2, [6, 4]);
        const y2 = 2 * m + hh * 1.5, A2 = hh / 4 - 2;
        assi(y2, A2, 'somma');
        curva(y2, A2, tt => 2 * Math.cos(Math.PI * (a - b) * tt), C.mute, 1, [3, 3]);
        curva(y2, A2, tt => -2 * Math.cos(Math.PI * (a - b) * tt), C.mute, 1, [3, 3]);
        curva(y2, A2, tt => Math.sin(PI2 * a * tt) + Math.sin(PI2 * b * tt), C.col, 2.6);
        g.textAlign = 'left';
        g.fillStyle = C.a2; g.fillText('f₁', x0 + 4, m + 14);
        g.fillStyle = C.a1; g.fillText('f₂ (tratteggiata)', x0 + 26, m + 14);
        // quanto sono sfasate le due onde all'inizio della finestra
        let fase = ((b - a) * start) % 1; if (fase < 0) fase += 1;
        const gradi = Math.round(fase * 360);
        g.fillStyle = C.mute; g.textAlign = 'right';
        g.fillText(gradi <= 20 || gradi >= 340 ? 'in fase' : (gradi >= 160 && gradi <= 200 ? 'opposte' : `sfasate di ${gradi}°`), w - m, m + 14);
      }

      function disegnaLontano() {
        const { ctx: g, w, h } = D.tela(c2, 170);
        g.font = FONT;
        const a = f1(), b = f2(), Wt = finestra();
        const m = 8, x0 = 34, W = w - x0 - m, yc = (h - 22) / 2 + 2, A = (h - 22) / 2 - 10;
        g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, yc); g.lineTo(w - m, yc); g.stroke();
        // la somma, colonna per colonna: minimo e massimo nel tratto che ogni pixel rappresenta
        g.strokeStyle = C.col; g.lineWidth = 1; g.beginPath();
        const sub = 24;
        for (let i = 0; i < W; i++) {
          let lo = 9, hi = -9;
          for (let j = 0; j <= sub; j++) {
            const tt = Wt * (i + j / sub) / W, v = Math.sin(PI2 * a * tt) + Math.sin(PI2 * b * tt);
            if (v < lo) lo = v; if (v > hi) hi = v;
          }
          g.moveTo(x0 + i + 0.5, yc - A * hi / 2); g.lineTo(x0 + i + 0.5, yc - A * lo / 2 + 0.01);
        }
        g.stroke();
        g.strokeStyle = C.ink; g.lineWidth = 1.4; g.setLineDash([5, 4]);
        [1, -1].forEach(sg => {
          g.beginPath();
          for (let i = 0; i <= W; i++) { const tt = Wt * i / W, y = yc - sg * A * Math.cos(Math.PI * (a - b) * tt); i ? g.lineTo(x0 + i, y) : g.moveTo(x0 + i, y); }
          g.stroke();
        });
        g.setLineDash([]);
        // asse dei tempi
        g.fillStyle = C.mute; g.textAlign = 'center';
        const passo = Wt <= 2 ? 0.25 : (Wt <= 5 ? 0.5 : 1);
        for (let s = 0; s <= Wt + 1e-9; s += passo) {
          const x = x0 + W * s / Wt;
          g.strokeStyle = C.line; g.beginPath(); g.moveTo(x, h - 20); g.lineTo(x, h - 15); g.stroke();
          if (Math.abs(s - Math.round(s)) < 1e-9 || Wt <= 2 && Math.abs(s * 2 - Math.round(s * 2)) < 1e-9) g.fillText(D.fmtMax(s, 2) + ' s', Math.min(Math.max(x, x0 + 14), w - 22), h - 3);
        }
        const x = x0 + W * tempo() / Wt;
        g.strokeStyle = C.warn; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 4); g.lineTo(x, h - 20); g.stroke();
      }

      function aggiornaDue() { lettura(); disegnaVicino(); disegnaLontano(); }

      f1i.addEventListener('input', aggiornaDue);
      f2i.addEventListener('input', aggiornaDue);
      ti.addEventListener('input', () => { fermaScorri(); lettura(); disegnaVicino(); disegnaLontano(); });
      el.querySelectorAll('[data-diff]').forEach(bt => bt.addEventListener('click', () => {
        const d = Number(bt.dataset.diff);
        if (f1() + d > 1000) f1i.value = 1000 - d;
        f2i.value = f1() + d; aggiornaDue();
      }));
      $('#bt-a1').addEventListener('click', () => S.tono(f1(), 3, { amp: 0.27 }));
      $('#bt-a2').addEventListener('click', () => S.tono(f2(), 3, { amp: 0.27 }));
      $('#bt-ins').addEventListener('click', () => {
        const a = f1(), b = f2();
        S.daFunzione(t => Math.sin(PI2 * a * t) + Math.sin(PI2 * b * t), 3, { amp: 0.3 });
      });
      $('#bt-nascondi').addEventListener('click', e => {
        nascosti = !nascosti;
        e.currentTarget.textContent = nascosti ? 'Mostra i numeri' : 'Nascondi i numeri';
        e.currentTarget.setAttribute('aria-pressed', String(nascosti));
        lettura();
      });

      function passoScorri(now) {
        if (!scorre) return;
        // l'istante avanza in tempo reale: il disegno da vicino mostra lo sfasamento che cresce
        const Wt = finestra();
        const t = (tScorri0 + (now - t0Scorri) / 1000) % Wt;
        ti.value = t / Wt;
        lettura(); disegnaVicino(); disegnaLontano();
        raf = requestAnimationFrame(passoScorri);
      }
      function fermaScorri() {
        if (!scorre) return;
        scorre = false; cancelAnimationFrame(raf); raf = 0;
        const b = $('#bt-scorri'); b.textContent = '▶ Scorri nel tempo'; b.setAttribute('aria-pressed', 'false');
      }
      $('#bt-scorri').addEventListener('click', e => {
        if (scorre) { fermaScorri(); return; }
        fermaCerchio();
        scorre = true; t0Scorri = performance.now(); tScorri0 = tempo();
        e.currentTarget.textContent = '❚❚ Ferma lo scorrere'; e.currentTarget.setAttribute('aria-pressed', 'true');
        raf = requestAnimationFrame(passoScorri);
      });

      /* ---------- parte 2: accordare a orecchio ---------- */
      const LA = 440;
      const si = $('#ac-s');
      let scarto0 = 0, srcLa = null, srcTua = null, mostrato = false;
      const tua = () => LA + scarto0 + Number(si.value);
      function nuova() {
        const segno = Math.random() < 0.5 ? -1 : 1;
        scarto0 = segno * Math.round((2 + Math.random() * 6) * 10) / 10; // fra 2 e 8 Hz
        si.value = 0; mostrato = false;
        aggiornaTua();
        $('#ac-lett').innerHTML = 'Nuova nota scordata. Ascoltate le due note insieme: quante pulsazioni al secondo? Poi muovete il cursore finché il battito sparisce.';
      }
      function aggiornaTua() {
        if (srcTua) srcTua.playbackRate.setTargetAtTime(tua() / LA, S.ctx().currentTime, 0.02);
        if (mostrato) mostraScarto();
      }
      function spegniAccorda() {
        [srcLa, srcTua].forEach(s => { if (s) { try { s.stop(); } catch (e) {} } });
        srcLa = srcTua = null;
        const b = $('#ac-suona'); b.textContent = '▶ Suona le due note'; b.setAttribute('aria-pressed', 'false'); b.classList.remove('on');
      }
      $('#ac-suona').addEventListener('click', e => {
        if (srcLa) { spegniAccorda(); return; }
        srcLa = senoInCiclo(LA, 0.14); srcTua = senoInCiclo(LA, 0.14);
        if (!srcLa || !srcTua) return;
        srcTua.playbackRate.value = tua() / LA;
        e.currentTarget.textContent = '■ Spegni le note'; e.currentTarget.setAttribute('aria-pressed', 'true'); e.currentTarget.classList.add('on');
      });
      si.addEventListener('input', aggiornaTua);
      function mostraScarto() {
        const f = tua(), d = f - LA, ad = Math.abs(d), c = D.cent(f / LA);
        let s = `La tua nota: <b>${hz(f, 2)}</b>. Il La: <b>440 Hz</b>. Scarto: <b>${(d >= 0 ? '+' : '−') + D.fmtMax(ad, 2)} Hz</b>, cioè ${(c >= 0 ? '+' : '−') + D.fmtMax(Math.abs(c), 1)} cent. `;
        s += ad < 0.05 ? 'Unisono praticamente perfetto. ' : `Restano ${D.fmtMax(ad, 2)} battimenti al secondo, uno ogni ${D.fmtMax(1 / ad, 2)} s. `;
        s += `<br><span class="mini muted">All'inizio la seconda nota era a ${hz(LA + scarto0, 1)}: ${D.fmtMax(Math.abs(scarto0), 1)} battimenti al secondo.</span>`;
        $('#ac-lett').innerHTML = s;
      }
      $('#ac-nuova').addEventListener('click', nuova);
      $('#ac-fine').addEventListener('click', () => { mostrato = true; mostraScarto(); });
      nuova();

      /* ---------- parte 3: il moto circolare ---------- */
      const cc = $('#mc-c');
      const fi = $('#mc-f'), ai = $('#mc-a'), pi = $('#mc-p');
      let gira = false, tc = 0, ultimo = 0, telaC = null;
      const fc = () => Number(fi.value), ac = () => Number(ai.value), phc = () => Number(pi.value) * Math.PI / 180;
      function letturaCerchio() {
        $('#mc-of').textContent = D.fmtMax(fc(), 2) + ' giri/s';
        $('#mc-oa').textContent = D.fmtMax(ac(), 2);
        $('#mc-op').textContent = pi.value + '°';
        $('#mc-lett').innerHTML = `Periodo <b>T = 1/f = ${D.fmtMax(1 / fc(), 2)} s</b> (un giro completo). L'ombra si muove come <b>y(t) = ${D.fmtMax(ac(), 2)} · sin(2π · ${D.fmtMax(fc(), 2)} · t + ${pi.value}°)</b>. t = ${D.fmt(tc, 1)} s.`;
      }
      function disegnaCerchio() {
        if (!telaC) telaC = D.tela(cc, 260);
        const { ctx: g, w, h } = telaC;
        g.clearRect(0, 0, w, h); g.font = FONT;
        const R0 = Math.min(h / 2 - 16, w * 0.2), cx = R0 + 14, cy = h / 2, R = R0 * ac();
        const xs = cx + R0 + 22, x1 = w - 10, Tw = 4; // la finestra del grafico: gli ultimi 4 secondi
        const ang = PI2 * fc() * tc + phc();
        // cerchio e assi
        g.strokeStyle = C.line; g.lineWidth = 1;
        g.beginPath(); g.arc(cx, cy, R0, 0, PI2); g.stroke();
        g.beginPath(); g.moveTo(cx - R0 - 6, cy); g.lineTo(x1, cy); g.stroke();
        g.strokeStyle = C.mute; g.beginPath(); g.arc(cx, cy, R, 0, PI2); g.stroke();
        // lo schermo su cui cade l'ombra
        g.strokeStyle = C.mute; g.lineWidth = 2; g.beginPath(); g.moveTo(xs, cy - R0 - 4); g.lineTo(xs, cy + R0 + 4); g.stroke();
        // la traccia: l'ombra negli ultimi secondi, la più recente vicino allo schermo
        g.strokeStyle = C.col; g.lineWidth = 2.4; g.beginPath();
        const W = x1 - xs;
        for (let i = 0; i <= W; i++) {
          const tt = tc - Tw * i / W; if (tt < 0) break;
          const y = cy - R * Math.sin(PI2 * fc() * tt + phc());
          i ? g.lineTo(xs + i, y) : g.moveTo(xs + i, y);
        }
        g.stroke();
        g.fillStyle = C.mute; g.textAlign = 'right';
        g.fillText('← il tempo scorre verso destra: ' + Tw + ' s', x1, h - 6);
        // punto che gira, raggio, ombra
        const px = cx + R * Math.cos(ang), py = cy - R * Math.sin(ang);
        g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, py); g.stroke();
        g.setLineDash([4, 4]); g.strokeStyle = C.mute; g.beginPath(); g.moveTo(px, py); g.lineTo(xs, py); g.stroke(); g.setLineDash([]);
        g.fillStyle = C.a2; g.beginPath(); g.arc(px, py, 7, 0, PI2); g.fill();
        g.fillStyle = C.col; g.beginPath(); g.arc(xs, py, 7, 0, PI2); g.fill();
        g.fillStyle = C.mute; g.textAlign = 'left'; g.fillText('ombra', xs + 8, Math.min(h - 22, cy + R0 + 2));
      }
      function passoCerchio(now) {
        if (!gira) return;
        tc += Math.min(0.1, (now - ultimo) / 1000); ultimo = now;
        disegnaCerchio(); letturaCerchio();
        raf = requestAnimationFrame(passoCerchio);
      }
      function fermaCerchio() {
        if (!gira) return;
        gira = false; cancelAnimationFrame(raf); raf = 0;
        const b = $('#mc-via'); b.textContent = '▶ Avvia'; b.setAttribute('aria-pressed', 'false');
      }
      $('#mc-via').addEventListener('click', e => {
        if (gira) { fermaCerchio(); return; }
        fermaScorri();
        gira = true; ultimo = performance.now();
        e.currentTarget.textContent = '❚❚ Pausa'; e.currentTarget.setAttribute('aria-pressed', 'true');
        raf = requestAnimationFrame(passoCerchio);
      });
      $('#mc-zero').addEventListener('click', () => { tc = 0; disegnaCerchio(); letturaCerchio(); });
      [fi, ai, pi].forEach(i => i.addEventListener('input', () => { letturaCerchio(); if (!gira) disegnaCerchio(); }));

      /* ---------- parti e disegno ---------- */
      function mostraParte(p) {
        parte = p;
        fermaScorri(); fermaCerchio();
        if (p !== 'accorda') spegniAccorda();
        el.querySelectorAll('[data-parte]').forEach(b => {
          const on = b.dataset.parte === p;
          b.className = on ? 'btn on' : 'btn grigio'; b.setAttribute('aria-pressed', String(on));
        });
        el.querySelectorAll('[data-sez]').forEach(s => { s.hidden = s.dataset.sez !== p; });
        ridisegna();
      }
      el.querySelectorAll('[data-parte]').forEach(b => b.addEventListener('click', () => mostraParte(b.dataset.parte)));

      function ridisegna() {
        C = tavolozza(el);
        if (parte === 'due') aggiornaDue();
        if (parte === 'cerchio') { telaC = null; disegnaCerchio(); letturaCerchio(); }
      }
      const smetti = osservaTutto(el, ridisegna);
      const quandoFermo = () => spegniAccorda();
      document.addEventListener('suono-fermo', quandoFermo);
      ridisegna(); letturaCerchio();

      return () => {
        fermaScorri(); fermaCerchio(); cancelAnimationFrame(raf);
        spegniAccorda(); smetti();
        document.removeEventListener('suono-fermo', quandoFermo);
      };
    }
  });
})();
