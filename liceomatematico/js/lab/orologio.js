/* Laboratorio «L'orologio delle dodici note»: passi in Z12 e trasposizioni di un insieme di note. */
(function () {
  'use strict';
  const NOMI = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
  const PEDICI = '₀₁₂₃₄₅₆₇₈₉';
  const pedice = n => String(n).split('').map(c => PEDICI[+c]).join('');
  const DO = 261.63;
  const freq = s => DO * Math.pow(2, s / 12);
  const mod = (a, n) => ((a % n) + n) % n;
  const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

  /** Il giro del passo k: 0, k, 2k, … fino al ritorno a 0 (compreso). */
  function giro(k) {
    const s = [0];
    let x = mod(k, 12);
    while (x !== 0) { s.push(x); x = mod(x + k, 12); }
    s.push(0);
    return s;
  }
  /** Trasposizione di un insieme di classi di altezza. */
  const trasla = (A, n) => A.map(x => mod(x + n, 12)).sort((a, b) => a - b);
  const uguali = (A, B) => A.length === B.length && A.every((x, i) => x === B[i]);
  /** Gli n per cui T_n(A) = A (lo stabilizzatore). */
  const stabilizzatore = A => { const S = [...A].sort((a, b) => a - b); return [...Array(12).keys()].filter(n => uguali(trasla(S, n), S)); };

  const PRONTI = [
    ['', 'scegliete…', null],
    ['fm', 'Melodia: l\'inizio di Fra Martino', [0, 2, 4], [0, 2, 4, 0, 0, 2, 4, 0]],
    ['maggiore', 'Triade maggiore Do-Mi-Sol', [0, 4, 7]],
    ['minore', 'Triade minore Do-Mi♭-Sol', [0, 3, 7]],
    ['aumentata', 'Triade aumentata', [0, 4, 8]],
    ['diminuita', 'Settima diminuita', [0, 3, 6, 9]],
    ['tritono', 'Tritono Do-Fa♯', [0, 6]],
    ['pentatonica', 'Pentatonica Do Re Mi Sol La', [0, 2, 4, 7, 9]],
    ['scala', 'Scala di Do maggiore', [0, 2, 4, 5, 7, 9, 11]],
    ['m1', 'Modo 1 di Messiaen (esatonale)', [0, 2, 4, 6, 8, 10]],
    ['m2', 'Modo 2 di Messiaen (ottatonica)', [0, 1, 3, 4, 6, 7, 9, 10]],
    ['m3', 'Modo 3 di Messiaen', [0, 2, 3, 4, 6, 7, 8, 10, 11]],
    ['m4', 'Modo 4 di Messiaen', [0, 1, 2, 5, 6, 7, 8, 11]],
    ['m5', 'Modo 5 di Messiaen', [0, 1, 5, 6, 7, 11]],
    ['m6', 'Modo 6 di Messiaen', [0, 2, 4, 5, 6, 8, 10, 11]],
    ['m7', 'Modo 7 di Messiaen', [0, 1, 2, 3, 5, 6, 7, 8, 9, 11]]
  ];

  registraLab({
    id: 'orologio',
    titolo: "L'orologio delle dodici note",
    anno: 2,
    breve: 'Si gira sul cerchio delle dodici note con un passo fisso e si scopre quante note si toccano; poi si traspone un accordo o una scala e si contano le trasposizioni diverse.',
    unita: ['a2-4', 'a2-messiaen'],
    parole: 'Z12, classi di altezza, aritmetica modulare, orologio, passo, generatore, MCD, circolo delle quinte, trasposizione, stabilizzatore, Messiaen, modi a trasposizione limitata, scala esatonale, triade aumentata, settima diminuita',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Che cosa fare">
          <button class="btn on" id="o-m1" aria-pressed="true">Girare con un passo</button>
          <button class="btn grigio" id="o-m2" aria-pressed="false">Trasporre un insieme di note</button>
        </div>
        <div id="o-passi">
          <div class="controlli" role="group" aria-label="Il passo k" id="o-ks"></div>
          <div class="controlli">
            <button class="btn pieno" id="o-giro">▶ Disegna e ascolta il giro</button>
            <button class="btn grigio" id="o-subito">Disegna subito</button>
            <button class="btn grigio" id="o-quinte">Il circolo delle quinte</button>
          </div>
          <div id="o-tela1"></div>
          <div class="lettura" id="o-lett1" aria-live="polite"></div>
          <div class="tabella"><table class="dati centro" id="o-tab"></table></div>
          <button class="btn grigio piccolo" id="o-tutta">Completa la tabella</button>
        </div>
        <div id="o-insiemi" hidden>
          <div class="controlli">
            <div class="campo"><label for="o-pronti">Un insieme pronto</label><select id="o-pronti">${PRONTI.map(p => `<option value="${p[0]}">${p[1]}</option>`).join('')}</select></div>
            <button class="btn grigio" id="o-vuota">Svuota</button>
          </div>
          <p class="mini muted">Toccate le note sull'orologio per metterle nell'insieme A o toglierle.</p>
          <div class="controlli">
            <div class="campo"><label for="o-n">Trasposizione T<sub>n</sub>: n semitoni</label><input type="range" id="o-n" min="0" max="11" step="1" value="0"><output id="o-nout">0</output></div>
            <button class="btn grigio" id="o-meno" aria-label="n meno uno">− 1</button>
            <button class="btn grigio" id="o-piu" aria-label="n più uno">+ 1</button>
          </div>
          <div id="o-tela2"></div>
          <div class="lettura" id="o-lett2" aria-live="polite"></div>
          <div class="controlli">
            <button class="btn pieno" id="o-conta">Quante trasposizioni diverse?</button>
            <button class="btn" id="o-asca">▶ Ascolta A</button>
            <button class="btn" id="o-asct">▶ Ascolta T<sub>n</sub>(A)</button>
          </div>
          <div class="lettura" id="o-ris" hidden aria-live="polite"></div>
        </div>`;
      const $ = s => el.querySelector(s);
      let k = 7, prog = -1, timer = [], animando = false;
      const visti = new Set();
      let A = [0, 4, 7], n = 0, mel = null;
      const tela1 = $('#o-tela1'), tela2 = $('#o-tela2');

      /* ---------- geometria dell'orologio ---------- */
      function geom(w) {
        const W = Math.max(260, Math.round(w || 600));
        const H = Math.min(W, 470);
        return { W, H, cx: W / 2, cy: H / 2, R: H / 2 - 46 };
      }
      function pos(g, x, r) {
        const a = (-90 + 30 * x) * Math.PI / 180;
        return [g.cx + (r == null ? g.R : r) * Math.cos(a), g.cy + (r == null ? g.R : r) * Math.sin(a)];
      }
      const p2 = v => v.toFixed(1);
      function quadrante(g, cliccabile, piene) {
        let s = `<circle cx="${p2(g.cx)}" cy="${p2(g.cy)}" r="${p2(g.R)}" fill="none" stroke="var(--line)" stroke-width="2"/>`;
        for (let x = 0; x < 12; x++) {
          const [px, py] = pos(g, x), [tx, ty] = pos(g, x, g.R + 27), [nx, ny] = pos(g, x, g.R - 21);
          const dentro = piene.has(x);
          const pt = `<circle cx="${p2(px)}" cy="${p2(py)}" r="${dentro ? 9 : 7}" fill="${dentro ? 'var(--col)' : 'var(--bg)'}" stroke="${dentro ? 'var(--col)' : 'var(--mute)'}" stroke-width="2"/>`;
          const lab = `<text x="${p2(tx)}" y="${p2(ty)}" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="${dentro ? 700 : 500}" fill="var(--ink)">${NOMI[x]}</text>`;
          const num = `<text x="${p2(nx)}" y="${p2(ny)}" text-anchor="middle" dominant-baseline="central" font-size="12" fill="var(--mute)">${x}</text>`;
          if (cliccabile) {
            s += `<g data-nota="${x}" tabindex="0" role="button" aria-pressed="${dentro}" aria-label="${NOMI[x]}" cursor="pointer">`
              + `<circle cx="${p2((px + tx) / 2)}" cy="${p2((py + ty) / 2)}" r="26" fill="var(--bg)" fill-opacity="0"/>${pt}${lab}</g>${num}`;
          } else s += pt + lab + num;
        }
        return s;
      }
      const svg = (g, corpo, etichetta) => `<svg class="graf" viewBox="0 0 ${g.W} ${g.H}" role="img" aria-label="${etichetta}" font-family="Inter Tight, system-ui, sans-serif">${corpo}</svg>`;
      function freccia(g, a, b, col, idm) {
        const [x1, y1] = pos(g, a), [x2, y2] = pos(g, b);
        const L = Math.hypot(x2 - x1, y2 - y1) || 1, acc = 12;
        const ex = x2 - (x2 - x1) * acc / L, ey = y2 - (y2 - y1) * acc / L;
        return `<line x1="${p2(x1)}" y1="${p2(y1)}" x2="${p2(ex)}" y2="${p2(ey)}" stroke="${col}" stroke-width="3" stroke-linecap="round" marker-end="url(#${idm})"/>`;
      }

      /* ---------- primo modo: il passo k ---------- */
      $('#o-ks').innerHTML = '<span class="mini muted">Passo k =</span>' + [...Array(11).keys()].map(i => `<button class="btn grigio" data-k="${i + 1}" aria-pressed="false">${i + 1}</button>`).join('');
      function disegnaPassi() {
        const g = geom(tela1.clientWidth);
        const s = giro(k), m = s.length - 1;
        const toccate = new Set(prog >= 0 ? s.slice(0, prog + 1) : [0]);
        let corpo = `<defs><marker id="o-fr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--col)"/></marker></defs>`;
        corpo += quadrante(g, false, toccate);
        for (let i = 0; i < Math.min(prog, m); i++) corpo += freccia(g, s[i], s[i + 1], 'var(--col)', 'o-fr1');
        const [dx, dy] = pos(g, 0);
        corpo += `<circle cx="${p2(dx)}" cy="${p2(dy)}" r="14" fill="none" stroke="var(--col)" stroke-width="2"/>`;
        corpo += `<text x="${p2(g.cx)}" y="${p2(g.cy - 8)}" text-anchor="middle" font-size="15" fill="var(--mute)">passo</text><text x="${p2(g.cx)}" y="${p2(g.cy + 20)}" text-anchor="middle" font-size="30" font-weight="700" fill="var(--col)">${k}</text>`;
        tela1.innerHTML = svg(g, corpo, `Orologio delle dodici note con il percorso del passo ${k}`);
      }
      function letturaPassi() {
        const s = giro(k), m = s.length - 1, d = mcd(k, 12);
        const L = $('#o-lett1');
        if (prog < m) {
          L.innerHTML = prog <= 0
            ? `Si parte dal Do e si avanza ogni volta di <b>${k}</b> semiton${k === 1 ? 'o' : 'i'}. Prevedete: quante note diverse si toccano prima di tornare al Do?`
            : `Note toccate finora: ${s.slice(0, prog + 1).map(x => NOMI[x]).join(', ')}…`;
          return;
        }
        const note = s.slice(0, m).map(x => NOMI[x]).join(', ');
        let t = `Passo <b>${k}</b>: si toccano <b>${m}</b> note (${note}), poi si torna al Do. `
          + `MCD(${k}, 12) = ${d} e 12 : ${d} = ${m}.`;
        if (d === 1) t += ` Il passo ${k} tocca tutte le note: è un generatore.`;
        if (k === 7) t += ' È il circolo delle quinte.';
        if (k === 5) t += ' È il circolo delle quinte percorso al contrario, perché 5 ≡ −7.';
        L.innerHTML = t;
      }
      function tabella() {
        const ks = [...Array(11).keys()].map(i => i + 1);
        $('#o-tab').innerHTML = `<thead><tr><th scope="row">passo k</th>${ks.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>`
          + `<tr><th scope="row">note toccate</th>${ks.map(x => `<td>${visti.has(x) ? 12 / mcd(x, 12) : ''}</td>`).join('')}</tr>`
          + `<tr><th scope="row">MCD(k, 12)</th>${ks.map(x => `<td>${visti.has(x) ? mcd(x, 12) : ''}</td>`).join('')}</tr></tbody>`;
      }
      function aggiornaPassi() { disegnaPassi(); letturaPassi(); tabella(); }
      function fermaAnim() { timer.forEach(clearTimeout); timer = []; animando = false; }
      function scegliK(x) {
        fermaAnim(); Suono.ferma();
        k = x; prog = -1;
        el.querySelectorAll('[data-k]').forEach(b => { const on = +b.dataset.k === k; b.className = on ? 'btn on' : 'btn grigio'; b.setAttribute('aria-pressed', on); });
        aggiornaPassi();
      }
      function completa() { const m = giro(k).length - 1; prog = m; visti.add(k); aggiornaPassi(); }
      function suonaGiro() {
        fermaAnim(); Suono.ferma();
        const s = giro(k), passo = s.length > 8 ? 0.42 : 0.55;
        prog = 0; aggiornaPassi(); animando = true;
        Suono.fila(s.map(freq), passo, passo * 0.92, { timbro: 'organo', amp: 0.22 });
        s.forEach((x, i) => { if (i) timer.push(setTimeout(() => { prog = i; if (i === s.length - 1) { visti.add(k); animando = false; } aggiornaPassi(); }, (i * passo + 0.04) * 1000)); });
      }
      el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => scegliK(+b.dataset.k)));
      $('#o-giro').addEventListener('click', suonaGiro);
      $('#o-subito').addEventListener('click', () => { fermaAnim(); completa(); });
      $('#o-quinte').addEventListener('click', () => { scegliK(7); suonaGiro(); });
      $('#o-tutta').addEventListener('click', () => { for (let x = 1; x <= 11; x++) visti.add(x); tabella(); });

      /* ---------- secondo modo: trasporre un insieme ---------- */
      function disegnaInsieme() {
        const g = geom(tela2.clientWidth);
        const S = [...A].sort((a, b) => a - b), T = trasla(S, n);
        let corpo = quadrante(g, true, new Set(S));
        const poli = (L, attr) => L.length >= 2 ? `<polygon points="${L.map(x => pos(g, x).map(p2).join(',')).join(' ')}" ${attr}/>` : '';
        corpo = poli(S, 'fill="var(--col)" fill-opacity="0.13" stroke="var(--col)" stroke-width="2.5" stroke-linejoin="round"') + corpo;
        if (S.length && n) {
          corpo += poli(T, 'fill="none" stroke="var(--a4)" stroke-width="2.5" stroke-dasharray="7 5" stroke-linejoin="round"');
          T.forEach(x => { const [px, py] = pos(g, x); corpo += `<circle cx="${p2(px)}" cy="${p2(py)}" r="14" fill="none" stroke="var(--a4)" stroke-width="2.5"/>`; });
        }
        const coincide = S.length && uguali(S, T);
        corpo += `<text x="${p2(g.cx)}" y="${p2(g.cy - 6)}" text-anchor="middle" font-size="22" font-weight="700" fill="${n ? 'var(--a4)' : 'var(--mute)'}">T${pedice(n)}</text>`;
        if (S.length && n) corpo += `<text x="${p2(g.cx)}" y="${p2(g.cy + 20)}" text-anchor="middle" font-size="14" fill="${coincide ? 'var(--ok)' : 'var(--mute)'}">${coincide ? 'ricade su A' : 'diverso da A'}</text>`;
        tela2.innerHTML = svg(g, corpo, `Orologio con l'insieme A e il suo trasposto di ${n} semitoni`);
      }
      function letturaInsieme() {
        const S = [...A].sort((a, b) => a - b), T = trasla(S, n);
        const L = $('#o-lett2');
        if (!S.length) { L.innerHTML = 'L\'insieme A è vuoto: toccate qualche nota sull\'orologio o sceglietene uno pronto.'; return; }
        let t = `A = {${S.join(', ')}}: ${S.map(x => NOMI[x]).join(' ')} (${S.length} not${S.length === 1 ? 'a' : 'e'}).`;
        if (mel) t += `<br>Melodia: ${mel.map(x => NOMI[x]).join(' ')}.` + (n ? ` Trasposta con T<sub>${n}</sub>: ${mel.map(x => NOMI[mod(x + n, 12)]).join(' ')}.` : '');
        if (n) t += `<br>T<sub>${n}</sub>(A) = {${T.join(', ')}}: ${T.map(x => NOMI[x]).join(' ')}. ` + (uguali(S, T) ? '<b>Ricade su A.</b>' : 'È diverso da A.');
        else t += '<br>Con n = 0 nulla si muove. Spostate n e guardate quando la figura tratteggiata ricade su quella piena.';
        L.innerHTML = t;
      }
      function nascondiRis() { $('#o-ris').hidden = true; }
      function aggiornaInsieme() { disegnaInsieme(); letturaInsieme(); }
      function mettiN(x) { n = mod(x, 12); $('#o-n').value = n; $('#o-nout').textContent = n; aggiornaInsieme(); }
      function cambiaNota(x) { mel = null; const i = A.indexOf(x); if (i >= 0) A.splice(i, 1); else A.push(x); $('#o-pronti').value = ''; nascondiRis(); aggiornaInsieme(); }
      tela2.addEventListener('click', e => { const g = e.target.closest && e.target.closest('[data-nota]'); if (g) cambiaNota(+g.dataset.nota); });
      tela2.addEventListener('keydown', e => {
        const g = e.target.closest && e.target.closest('[data-nota]');
        if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const x = +g.dataset.nota; cambiaNota(x); const nuovo = tela2.querySelector(`[data-nota="${x}"]`); if (nuovo) nuovo.focus(); }
      });
      $('#o-pronti').addEventListener('change', e => { const p = PRONTI.find(q => q[0] === e.target.value); if (p && p[2]) { A = p[2].slice(); mel = p[3] ? p[3].slice() : null; nascondiRis(); mettiN(0); } });
      $('#o-vuota').addEventListener('click', () => { A = []; mel = null; $('#o-pronti').value = ''; nascondiRis(); aggiornaInsieme(); });
      $('#o-n').addEventListener('input', e => mettiN(+e.target.value));
      $('#o-meno').addEventListener('click', () => mettiN(n - 1));
      $('#o-piu').addEventListener('click', () => mettiN(n + 1));
      $('#o-conta').addEventListener('click', () => {
        const R = $('#o-ris'); R.hidden = false;
        if (!A.length) { R.innerHTML = 'Prima scegliete qualche nota.'; return; }
        const st = stabilizzatore(A), d = 12 / st.length;
        R.innerHTML = `A ricade su sé stesso per n = ${st.join(', ')}: <b>${st.length}</b> valor${st.length === 1 ? 'e' : 'i'} su 12. `
          + `Le trasposizioni diverse di A sono quindi 12 : ${st.length} = <b>${d}</b>.`
          + (st.length > 1 && A.length < 12 ? ' È un insieme a trasposizione limitata, come i modi di Messiaen.' : '');
      });
      function suonaInsieme(sp) {
        Suono.ferma();
        const S = [...A].sort((a, b) => a - b);
        if (!S.length) return;
        if (mel) { Suono.fila(mel.map(x => freq(x + sp)), 0.36, 0.34, { timbro: 'organo', amp: 0.22 }); return; }
        const fr = S.map(x => freq(x + sp));
        if (S.length <= 4) {
          Suono.fila(fr, 0.38, 0.36, { timbro: 'organo', amp: 0.22 });
          Suono.insieme(fr, 1.8, { timbro: 'organo', amp: 0.3, at: fr.length * 0.38 + 0.1 });
        } else Suono.fila(fr.concat([freq(S[0] + sp + 12)]), 0.32, 0.3, { timbro: 'organo', amp: 0.22 });
      }
      $('#o-asca').addEventListener('click', () => suonaInsieme(0));
      $('#o-asct').addEventListener('click', () => suonaInsieme(n));

      /* ---------- i due modi ---------- */
      function modo(m) {
        fermaAnim(); Suono.ferma();
        $('#o-passi').hidden = m !== 1; $('#o-insiemi').hidden = m !== 2;
        [['#o-m1', 1], ['#o-m2', 2]].forEach(([s, v]) => { $(s).className = m === v ? 'btn on' : 'btn grigio'; $(s).setAttribute('aria-pressed', m === v); });
        if (m === 1) aggiornaPassi(); else aggiornaInsieme();
      }
      $('#o-m1').addEventListener('click', () => modo(1));
      $('#o-m2').addEventListener('click', () => modo(2));
      const finito = () => { if (animando) { fermaAnim(); completa(); } };
      document.addEventListener('suono-fermo', finito);
      const smetti = Disegno.osserva(el, () => { if (!$('#o-passi').hidden) disegnaPassi(); else disegnaInsieme(); });
      scegliK(7);
      $('#o-pronti').value = 'maggiore';
      return () => { fermaAnim(); document.removeEventListener('suono-fermo', finito); smetti(); };
    },
    // per le prove automatiche dei conti
    calcoli: { giro, stabilizzatore, trasla }
  });
})();
