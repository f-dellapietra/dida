/* Laboratorio «Ritmi euclidei»: E(k, n) con l'algoritmo di Bjorklund, sul cerchio e sulla riga, in ciclo. */
(function () {
  'use strict';
  const NOMI = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
  const MAGGIORE = [0, 2, 4, 5, 7, 9, 11];
  const mod = (a, n) => ((a % n) + n) % n;
  const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const mcm = (a, b) => a / mcd(a, b) * b;

  /** I passaggi dell'algoritmo di Bjorklund. Ogni stato: a gruppi uguali ad A seguiti da b gruppi uguali a B. */
  function passi(k, n) {
    const st = [{ A: 'x', a: k, B: '·', b: n - k }];
    let s = st[0];
    while (s.b > 1) {
      const m = Math.min(s.a, s.b);
      const nuovo = { A: s.A + s.B, a: m };
      if (s.a > s.b) { nuovo.B = s.A; nuovo.b = s.a - s.b; } else { nuovo.B = s.B; nuovo.b = s.b - s.a; }
      if (nuovo.b === 0) nuovo.B = '';
      st.push(nuovo); s = nuovo;
    }
    return st;
  }
  /** E(k, n) come stringa di «x» (colpo) e «·» (pausa). */
  function euclide(k, n) { const s = passi(k, n).pop(); return s.A.repeat(s.a) + s.B.repeat(s.b); }
  const ruota = (p, r) => { const n = p.length; r = mod(r, n); return p.slice(r) + p.slice(0, r); };
  const colpi = p => [...p].map((c, i) => c === 'x' ? i : -1).filter(i => i >= 0);
  const NERI = [1, 3, 6, 8, 10];
  /** La nota di partenza da cui i colpi (in Z12) cadono tutti sui tasti bianchi (o tutti sui neri), se esiste. */
  function tastiBianchi(c, tasti) {
    tasti = tasti || MAGGIORE;
    for (let x = 0; x < 12; x++) { const tr = c.map(i => mod(i + x, 12)).sort((a, b) => a - b); if (tr.length === tasti.length && tr.every((v, i) => v === tasti[i])) return x; }
    return null;
  }
  function distanze(p) { const c = colpi(p), n = p.length; return c.map((x, i) => (i + 1 < c.length ? c[i + 1] : c[0] + n) - x); }

  registraLab({
    id: 'ritmi',
    titolo: 'Ritmi euclidei',
    anno: 2,
    breve: 'Si distribuiscono k colpi in n tempi nel modo più regolare con l\'algoritmo di Euclide, si guarda il ritmo sul cerchio e si ascolta in ciclo, da solo o sovrapposto a un altro.',
    unita: ['a2-3', 'a2-7'],
    parole: 'ritmi euclidei, Bjorklund, algoritmo di Euclide, Toussaint, tresillo, cinquillo, poliritmo, rotazione, Zn, insiemi massimamente uniformi, scala diatonica, mcm',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Esempi pronti">
          <button class="btn grigio" data-es="3,8">Tresillo E(3, 8)</button>
          <button class="btn grigio" data-es="5,8">Cinquillo E(5, 8)</button>
          <button class="btn grigio" data-es="5,12">E(5, 12)</button>
          <button class="btn grigio" data-es="7,12">E(7, 12): la scala diatonica</button>
          <button class="btn grigio" data-es="3,6,2,6">Tre contro due</button>
        </div>
        <div class="controlli">
          <div class="campo"><label for="r-k">Colpi k</label><input type="range" id="r-k" min="1" max="8" step="1" value="3"><output id="r-kout">3</output></div>
          <div class="campo"><label for="r-n">Tempi n</label><input type="range" id="r-n" min="2" max="24" step="1" value="8"><output id="r-nout">8</output></div>
        </div>
        <div class="controlli">
          <button class="btn pieno" id="r-costr">Costruisci E(k, n)</button>
          <button class="btn" id="r-passo">Un passo dell'algoritmo</button>
        </div>
        <div class="lettura" id="r-alg" aria-live="polite"></div>
        <div id="r-tela"></div>
        <div class="lettura" id="r-lett" aria-live="polite"></div>
        <div class="controlli">
          <button class="btn pieno" id="r-play">▶ Ascolta in ciclo</button>
          <button class="btn grigio" id="r-sx" aria-label="Ruota il ritmo indietro di un tempo">↶ Ruota</button>
          <button class="btn grigio" id="r-dx" aria-label="Ruota il ritmo avanti di un tempo">Ruota ↷</button>
          <button class="btn" id="r-scala" hidden>▶ Suona come scala</button>
        </div>
        <div class="controlli">
          <div class="campo"><label for="r-tempo">Pulsazioni al minuto</label><input type="range" id="r-tempo" min="60" max="300" step="10" value="180"><output id="r-tout">180</output></div>
          <div class="campo"><label for="r-puls"><input type="checkbox" id="r-puls"> Batti anche la pulsazione</label></div>
          <div class="campo"><label for="r-due"><input type="checkbox" id="r-due"> Sovrapponi un secondo ritmo</label></div>
        </div>
        <div class="controlli" id="r-secondo" hidden>
          <div class="campo"><label for="r-k2">Secondo ritmo: colpi</label><input type="range" id="r-k2" min="1" max="12" step="1" value="2"><output id="r-k2out">2</output></div>
          <div class="campo"><label for="r-n2">Secondo ritmo: tempi</label><input type="range" id="r-n2" min="2" max="24" step="1" value="12"><output id="r-n2out">12</output></div>
        </div>`;
      const $ = s => el.querySelector(s);
      const st = { k: 3, n: 8, rot: 0, svelati: 0, due: false, k2: 2, n2: 12, tempo: 180, puls: false, cursore: -1, cursore2: -1 };
      let gioca = false, intervallo = null, prossimo = 0, conta = 0, timer = [];
      const tela = $('#r-tela');

      const totPassi = () => passi(st.k, st.n).length;
      const rivelato = () => st.svelati >= totPassi();
      const ritmo = () => ruota(euclide(st.k, st.n), st.rot);
      const ritmo2 = () => euclide(st.k2, st.n2);

      /* ---------- disegno ---------- */
      const p2 = v => v.toFixed(1);
      function disegna() {
        const W = Math.max(260, Math.round(tela.clientWidth || 600));
        const Hc = Math.min(W, 400), R = Hc / 2 - 30, cx = W / 2, cy = Hc / 2;
        const p = rivelato() ? ritmo() : '?'.repeat(st.n);
        const righe = st.due ? 2 : 1;
        const maxN = Math.max(st.n, st.due ? st.n2 : 0);
        const c = Math.min(42, Math.floor((W - 16) / maxN));
        const H = Hc + righe * (c + 12) + 12;
        const punto = (i, nn, r) => { const a = (-90 + 360 * i / nn) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
        let s = `<circle cx="${p2(cx)}" cy="${p2(cy)}" r="${p2(R)}" fill="none" stroke="var(--line)" stroke-width="2"/>`;
        function cerchio(pat, nn, r, col, cur) {
          let t = '';
          const cc = colpi(pat);
          if (cc.length >= 2) t += `<polygon points="${cc.map(i => punto(i, nn, r).map(p2).join(',')).join(' ')}" fill="${col}" fill-opacity="0.12" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/>`;
          for (let i = 0; i < nn; i++) {
            const [x, y] = punto(i, nn, r), on = pat[i] === 'x';
            t += `<circle cx="${p2(x)}" cy="${p2(y)}" r="${on ? 9 : 5}" fill="${on ? col : 'var(--bg)'}" stroke="${on ? col : 'var(--mute)'}" stroke-width="2"/>`;
            if (i === cur) t += `<circle cx="${p2(x)}" cy="${p2(y)}" r="16" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
          }
          return t;
        }
        if (st.due && rivelato()) s += `<circle cx="${p2(cx)}" cy="${p2(cy)}" r="${p2(R * 0.62)}" fill="none" stroke="var(--line)" stroke-width="2"/>` + cerchio(ritmo2(), st.n2, R * 0.62, 'var(--a4)', st.cursore2);
        s += cerchio(p, st.n, R, 'var(--col)', st.cursore);
        if (!rivelato()) s += `<text x="${p2(cx)}" y="${p2(cy + 12)}" text-anchor="middle" font-size="40" font-weight="700" fill="var(--mute)">?</text>`;
        else if (!st.due) s += `<text x="${p2(cx)}" y="${p2(cy + 8)}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--col)">E(${st.k}, ${st.n})</text>`;
        // le righe di x e ·
        function riga(pat, y, col, cur) {
          let t = '';
          const x0 = (W - c * pat.length) / 2;
          for (let i = 0; i < pat.length; i++) {
            const on = pat[i] === 'x';
            t += `<rect x="${p2(x0 + i * c + 1)}" y="${p2(y)}" width="${c - 2}" height="${c - 2}" rx="5" fill="${on ? col : 'var(--bg)'}" stroke="${i === cur ? 'var(--ink)' : 'var(--line)'}" stroke-width="${i === cur ? 3 : 1}"/>`
              + `<text x="${p2(x0 + i * c + c / 2)}" y="${p2(y + c / 2)}" text-anchor="middle" dominant-baseline="central" font-size="${Math.min(20, c * 0.55).toFixed(0)}" font-weight="700" fill="${on ? 'var(--bg)' : 'var(--mute)'}">${on ? 'x' : pat[i]}</text>`;
          }
          return t;
        }
        s += riga(p, Hc + 6, 'var(--col)', st.cursore);
        if (st.due) s += riga(rivelato() ? ritmo2() : '?'.repeat(st.n2), Hc + c + 18, 'var(--a4)', st.cursore2);
        tela.innerHTML = `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Il ritmo sul cerchio e sulla riga: ${rivelato() ? ritmo() : 'ancora da costruire'}" font-family="Inter Tight, system-ui, sans-serif">${s}</svg>`;
      }

      /* ---------- l'algoritmo, passo per passo ---------- */
      // i gruppi di sinistra, una sbarra, i gruppi di destra (come nella pagina dell'incontro)
      const gruppi = s => Array(s.a).fill(s.A).join(' ') + ' | ' + Array(s.b).fill(s.B).join(' ');
      function algoritmo() {
        const P = passi(st.k, st.n), L = $('#r-alg');
        if (!st.svelati) {
          L.innerHTML = `Come distribuire <b>${st.k}</b> colpi in <b>${st.n}</b> tempi nel modo più regolare possibile? Provate prima a mano, poi costruite E(${st.k}, ${st.n}) un passo alla volta.`;
          return;
        }
        const righe = [`Si parte da ${st.k} grupp${st.k === 1 ? 'o' : 'i'} x e ${st.n - st.k} grupp${st.n - st.k === 1 ? 'o' : 'i'} ·, separati da una sbarra:<br><code>${gruppi(P[0])}</code>`];
        for (let i = 1; i < Math.min(st.svelati, P.length); i++) {
          const prima = P[i - 1], m = Math.min(prima.a, prima.b);
          righe.push(`Si attacca un gruppo di destra dietro ${m === 1 ? 'il primo gruppo' : `ciascuno dei primi ${m} gruppi`} di sinistra; quelli che avanzano vanno a destra:<br><code>${gruppi(P[i])}</code>`);
        }
        if (rivelato()) {
          const fine = P[P.length - 1].b === 0 ? 'a destra non resta nessun gruppo' : 'a destra resta un gruppo solo';
          righe.push(`Ci si ferma perché ${fine}. Si legge tutto di fila: <b>${euclide(st.k, st.n)}</b>.`);
          if (st.k < st.n) {
            const sottr = [`${st.n} − ${st.k} = ${st.n - st.k}`];
            for (let i = 1; i < P.length; i++) { const x = P[i - 1].a, y = P[i - 1].b; sottr.push(`${Math.max(x, y)} − ${Math.min(x, y)} = ${P[i].b}`); }
            righe.push(`<span class="mini">I gruppi a destra della sbarra sono stati ${P.map(s => s.b).join(', ')}: sono le differenze dell'algoritmo di Euclide per sottrazioni su ${st.n} e ${st.k} (${sottr.join('; ')}). MCD(${st.k}, ${st.n}) = ${mcd(st.k, st.n)}.</span>`);
          }
        }
        L.innerHTML = righe.join('<br>');
      }
      function lettura() {
        const L = $('#r-lett');
        $('#r-scala').hidden = !(rivelato() && st.n === 12);
        if (!rivelato()) { L.innerHTML = `${st.n} tempi, ${st.k} colpi. Il ritmo compare quando l'algoritmo è finito, oppure premendo «Ascolta».`; return; }
        const p = ritmo(), c = colpi(p), d = distanze(p);
        let t = `Ritmo: <b>${p}</b>`;
        if (st.rot) t += ` (E(${st.k}, ${st.n}) ruotato di ${st.rot})`;
        t += `. Colpi nei tempi {${c.join(', ')}} di ℤ<sub>${st.n}</sub>. Distanze fra un colpo e il successivo: ${d.join(' + ')} = ${st.n}.`;
        const diversi = [...new Set(d)].sort((a, b) => a - b);
        if (st.k > 1 && st.k < st.n) t += diversi.length === 1 ? ` Le distanze sono tutte uguali a ${diversi[0]}.` : ` Le distanze valgono solo ${diversi.join(' o ')}.`;
        if (st.n === 12) {
          const x = tastiBianchi(c), y = tastiBianchi(c, NERI);
          if (x != null) t += `<br>Sulla tastiera, partendo dal ${NOMI[x]}, i colpi cadono tutti sui tasti bianchi: ${c.map(i => NOMI[mod(i + x, 12)]).join(' ')}.`;
          else if (y != null) t += `<br>Sulla tastiera, partendo dal ${NOMI[y]}, i colpi cadono tutti sui tasti neri, la scala pentatonica: ${c.map(i => NOMI[mod(i + y, 12)]).join(' ')}.`;
          else t += `<br>Letto sulle dodici note a partire dal Do: ${c.map(i => NOMI[i]).join(' ')}.`;
        }
        if (st.due) t += `<br>Secondo ritmo E(${st.k2}, ${st.n2}): <b>${ritmo2()}</b>. I due ritmi tornano allineati ogni mcm(${st.n}, ${st.n2}) = <b>${mcm(st.n, st.n2)}</b> pulsazioni.`;
        L.innerHTML = t;
      }
      function aggiorna() { disegna(); algoritmo(); lettura(); }

      /* ---------- comandi ---------- */
      function imposta(k, n, k2, n2) {
        st.n = n; st.k = Math.min(k, n); st.rot = 0; st.svelati = gioca ? 1e9 : 0;
        $('#r-n').value = st.n; $('#r-nout').textContent = st.n;
        $('#r-k').max = st.n; $('#r-k').value = st.k; $('#r-kout').textContent = st.k;
        if (k2) {
          st.due = true; st.n2 = n2; st.k2 = Math.min(k2, n2); $('#r-due').checked = true; $('#r-secondo').hidden = false;
          $('#r-n2').value = st.n2; $('#r-n2out').textContent = st.n2; $('#r-k2').max = st.n2; $('#r-k2').value = st.k2; $('#r-k2out').textContent = st.k2;
        }
        aggiorna();
      }
      el.querySelectorAll('[data-es]').forEach(b => b.addEventListener('click', () => {
        const v = b.dataset.es.split(',').map(Number);
        if (!v[2]) { st.due = false; $('#r-due').checked = false; $('#r-secondo').hidden = true; }
        imposta(v[0], v[1], v[2], v[3]);
        st.svelati = totPassi(); aggiorna();
      }));
      // mentre il ritmo suona resta visibile; da fermo, cambiare k o n lo nasconde per una nuova previsione
      $('#r-k').addEventListener('input', e => { st.k = +e.target.value; $('#r-kout').textContent = st.k; st.rot = 0; st.svelati = gioca ? 1e9 : 0; aggiorna(); });
      $('#r-n').addEventListener('input', e => { imposta(st.k, +e.target.value); });
      $('#r-k2').addEventListener('input', e => { st.k2 = +e.target.value; $('#r-k2out').textContent = st.k2; aggiorna(); });
      $('#r-n2').addEventListener('input', e => {
        st.n2 = +e.target.value; $('#r-n2out').textContent = st.n2;
        $('#r-k2').max = st.n2; if (st.k2 > st.n2) { st.k2 = st.n2; $('#r-k2').value = st.k2; $('#r-k2out').textContent = st.k2; }
        aggiorna();
      });
      $('#r-costr').addEventListener('click', () => { st.svelati = totPassi(); aggiorna(); });
      $('#r-passo').addEventListener('click', () => { if (!rivelato()) st.svelati++; aggiorna(); });
      $('#r-sx').addEventListener('click', () => { st.svelati = totPassi(); st.rot = mod(st.rot + 1, st.n); aggiorna(); });
      $('#r-dx').addEventListener('click', () => { st.svelati = totPassi(); st.rot = mod(st.rot - 1, st.n); aggiorna(); });
      $('#r-tempo').addEventListener('input', e => { st.tempo = +e.target.value; $('#r-tout').textContent = st.tempo; });
      $('#r-puls').addEventListener('change', e => { st.puls = e.target.checked; });
      $('#r-due').addEventListener('change', e => { st.due = e.target.checked; $('#r-secondo').hidden = !st.due; aggiorna(); });

      /* ---------- il ciclo sonoro ---------- */
      function programma() {
        const c = Suono.ctx(); if (!c) return;
        const dt = 60 / st.tempo;
        while (prossimo < c.currentTime + 0.25) {
          const at = Math.max(0, prossimo - c.currentTime - 0.04);
          const p = ritmo(), i = conta % p.length;
          if (p[i] === 'x') Suono.colpo(at, { forte: i === 0, pan: st.due ? -0.35 : 0 });
          if (st.puls) Suono.colpo(at, { f: 2600, amp: 0.12 });
          let i2 = -1;
          if (st.due) { const q = ritmo2(); i2 = conta % q.length; if (q[i2] === 'x') Suono.colpo(at, { f: 520, amp: i2 === 0 ? 0.85 : 0.6, pan: 0.35 }); }
          const quando = Math.max(0, (prossimo - c.currentTime) * 1000);
          timer.push(setTimeout(() => { st.cursore = i; st.cursore2 = i2; disegna(); timer.shift(); }, quando));
          conta++; prossimo += dt;
        }
      }
      function ferma() {
        if (!gioca) return;
        gioca = false; clearInterval(intervallo); intervallo = null;
        timer.forEach(clearTimeout); timer = [];
        st.cursore = st.cursore2 = -1;
        $('#r-play').textContent = '▶ Ascolta in ciclo'; $('#r-play').className = 'btn pieno';
        disegna();
      }
      function avvia() {
        Suono.ferma();
        const c = Suono.ctx(); if (!c) return;
        if (!rivelato()) { st.svelati = totPassi(); aggiorna(); }
        gioca = true; conta = 0; prossimo = c.currentTime + 0.12;
        $('#r-play').textContent = '■ Ferma'; $('#r-play').className = 'btn on';
        programma(); intervallo = setInterval(programma, 40);
      }
      $('#r-play').addEventListener('click', () => { if (gioca) { ferma(); Suono.ferma(); } else avvia(); });
      $('#r-scala').addEventListener('click', () => {
        ferma(); Suono.ferma();
        const c = colpi(ritmo()), x = tastiBianchi(c) != null ? tastiBianchi(c) : tastiBianchi(c, NERI) || 0;
        Suono.fila(c.concat([12]).map(i => 261.63 * Math.pow(2, (i + x) / 12)), 0.4, 0.38, { timbro: 'organo', amp: 0.22 });
      });
      document.addEventListener('suono-fermo', ferma);
      const smetti = Disegno.osserva(el, disegna);
      aggiorna();
      return () => { ferma(); document.removeEventListener('suono-fermo', ferma); smetti(); };
    },
    calcoli: { passi, euclide, ruota, distanze, tastiBianchi }
  });
})();
