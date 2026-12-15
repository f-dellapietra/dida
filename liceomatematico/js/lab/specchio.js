/* Laboratorio «La melodia come figura»: griglia tempo-altezza, trasposizione, inversione, retrogrado. */
(function () {
  'use strict';
  const DIA = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const SEMI = [0, 2, 4, 5, 7, 9, 11];
  const CRO = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
  const mod = (a, n) => ((a % n) + n) % n;
  const SCALE = {
    dia: { righe: 15, nome: s => DIA[mod(s, 7)] + "'".repeat(Math.max(0, Math.floor(s / 7))), semi: s => 12 * Math.floor(s / 7) + SEMI[mod(s, 7)], ottava: 7 },
    cro: { righe: 25, nome: s => CRO[mod(s, 12)] + "'".repeat(Math.max(0, Math.floor(s / 12))), semi: s => s, ottava: 12 }
  };
  const freq = semi => 261.63 * Math.pow(2, semi / 12);
  const ESEMPI = {
    // l'inizio di Fra Martino, in semitoni: Do Re Mi Do Do Re Mi Do Mi Fa Sol – Mi Fa Sol –
    fm: { scala: 'cro', M: [0, 2, 4, 0, 0, 2, 4, 0, 4, 5, 7, null, 4, 5, 7, null], t: 7, b: 0, d: 8 },
    // una melodia di prova sulla scala di Do maggiore: Do Mi Sol Mi Fa La Sol – Re Fa Mi Do
    mel: { scala: 'dia', M: [0, 2, 4, 2, 3, 5, 4, null, 1, 3, 2, 0], t: 2, b: 4, d: 4 }
  };

  /** Le quattro trasformazioni sulla melodia M (altezze per tempo, null = pausa). */
  function trasforma(M, tipo, b, t) {
    const N = M.length;
    const inv = s => s == null ? null : 2 * b - s;
    if (tipo === 'T') return M.map(s => s == null ? null : s + t);
    if (tipo === 'I') return M.map(inv);
    if (tipo === 'R') return M.map((s, c) => M[N - 1 - c]);
    if (tipo === 'RI') return M.map((s, c) => inv(M[N - 1 - c]));
    return M.slice();
  }
  const NOMI_TR = { T: 'trasposizione', C: 'canone', I: 'inversione', R: 'retrogrado', RI: "retrogrado dell'inversione" };

  registraLab({
    id: 'specchio',
    titolo: 'La melodia come figura',
    anno: 2,
    breve: 'Si scrive una melodia su una griglia tempo-altezza e la si trasforma con traslazioni e simmetrie: trasposizione, inversione, retrogrado. Poi si ascoltano le due voci, una dopo l\'altra o insieme.',
    unita: ['a2-1', 'a2-2', 'a2-7'],
    parole: 'melodia, piano tempo-altezza, trasposizione, inversione, retrogrado, retrogrado dell\'inversione, simmetria assiale, simmetria centrale, traslazione, gruppo di Klein, canone, duetto dello specchio, isometrie',
    monta(el) {
      el.innerHTML = `
        <div class="controlli">
          <button class="btn grigio" data-esempio="fm">Fra Martino</button>
          <button class="btn grigio" data-esempio="mel">Un'altra melodia</button>
          <button class="btn grigio" id="s-svuota">Svuota</button>
          <div class="campo"><label for="s-scala">Altezze</label><select id="s-scala"><option value="cro">semitoni (12 note per ottava)</option><option value="dia">scala di Do maggiore (7 note per ottava)</option></select></div>
          <div class="campo"><label for="s-N">Tempi</label><input type="range" id="s-N" min="8" max="16" step="1" value="16"><output id="s-Nout">16</output></div>
        </div>
        <p class="mini muted">Toccate la griglia di sinistra (o di sopra) per scrivere la melodia: una nota per tempo, un secondo tocco la toglie. Con la tastiera: frecce e Invio.</p>
        <div class="controlli" role="group" aria-label="Trasformazione">
          <button class="btn on" data-tr="T" aria-pressed="true">Trasposizione</button>
          <button class="btn grigio" data-tr="C" aria-pressed="false">Canone</button>
          <button class="btn grigio" data-tr="I" aria-pressed="false">Inversione</button>
          <button class="btn grigio" data-tr="R" aria-pressed="false">Retrogrado</button>
          <button class="btn grigio" data-tr="RI" aria-pressed="false">Retrogrado dell'inversione</button>
        </div>
        <div class="controlli">
          <div class="campo" id="s-ct"><label for="s-t">Trasposizione: di quanti semitoni</label><input type="range" id="s-t" min="-12" max="12" step="1" value="7"><output id="s-tout">+7</output></div>
          <div class="campo" id="s-cb" hidden><label for="s-b">Asse dell'inversione</label><select id="s-b"></select></div>
          <button class="btn grigio" id="s-capo">Lo spartito capovolto</button>
        </div>
        <div class="controlli">
          <button class="btn" id="s-sorpresa">▶ Trasformazione a sorpresa</button>
          <button class="btn pieno" id="s-svela" hidden>Svela</button>
        </div>
        <div id="s-tela"></div>
        <div class="lettura" id="s-lett" aria-live="polite"></div>
        <div class="controlli">
          <button class="btn" id="s-p1">▶ Originale</button>
          <button class="btn" id="s-p2">▶ Trasformata</button>
          <button class="btn pieno" id="s-p3">▶ Le due voci insieme</button>
        </div>
        <div class="controlli">
          <div class="campo"><label for="s-d">La seconda voce entra dopo (tempi; 0 = insieme)</label><input type="range" id="s-d" min="0" max="15" step="1" value="8"><output id="s-dout">8</output></div>
          <div class="campo"><label for="s-v">Note al minuto</label><input type="range" id="s-v" min="60" max="240" step="10" value="140"><output id="s-vout">140</output></div>
        </div>`;
      const $ = s => el.querySelector(s);
      const st = { scala: 'cro', N: 16, M: ESEMPI.fm.M.slice(), tr: 'T', t: 7, b: 0, d: 8, v: 140, cur: [-1, -1], fc: 0, fr: 4, focus: false, nascosto: false };
      let timer = [];
      const tela = $('#s-tela');
      const SC = () => SCALE[st.scala];
      const T = () => trasforma(st.M, st.tr, st.b, st.t);

      function riempiAsse() {
        const sc = SC();
        $('#s-b').innerHTML = [...Array(sc.righe).keys()].map(s => `<option value="${s}" ${s === st.b ? 'selected' : ''}>${sc.nome(s)}</option>`).join('');
        $('#s-b').value = st.b;
        $('#s-t').min = -sc.ottava; $('#s-t').max = sc.ottava;
      }

      /* ---------- disegno delle due griglie ---------- */
      const p2 = v => v.toFixed(1);
      function disegna() {
        const sc = SC(), M = st.M, Tm = T(), N = st.N;
        const W = Math.max(260, Math.round(tela.clientWidth || 600));
        const affianco = W >= 700, gap = 22;
        const Pw = affianco ? (W - gap) / 2 : W;
        const Lw = 44, cw = (Pw - Lw - 6) / N;
        const vals = M.concat(st.nascosto ? [] : Tm).filter(s => s != null);
        const lo = Math.min(0, ...vals), hi = Math.max(sc.righe - 1, ...vals);
        const nr = hi - lo + 1;
        const rh = st.scala === 'dia' ? Math.max(13, Math.min(24, cw)) : Math.max(11, Math.min(17, cw * 0.75));
        const Ph = 30 + nr * rh + 6;
        const H = affianco ? Ph : 2 * Ph + 14;
        let s = '';
        function pannello(x0, y0, mel, col, titolo, modificabile, cur, assi) {
          let t = `<text x="${p2(x0 + Lw)}" y="${p2(y0 + 19)}" font-size="15" font-weight="700" fill="${col}">${titolo}</text>`;
          const gx = x0 + Lw, gy = y0 + 30;
          const Y = r => gy + (hi - r) * rh;
          for (let r = lo; r <= hi; r++) {
            const ott = mod(r, sc.ottava) === 0;
            t += `<rect x="${p2(gx)}" y="${p2(Y(r))}" width="${p2(cw * N)}" height="${p2(rh)}" fill="${ott ? 'var(--soft)' : 'var(--bg)'}" stroke="var(--line)" stroke-width="0.6"/>`;
            if (st.scala === 'dia' || [0, 2, 4, 5, 7, 9, 11].includes(mod(r, 12)) || rh >= 15)
              t += `<text x="${p2(gx - 6)}" y="${p2(Y(r) + rh / 2)}" text-anchor="end" dominant-baseline="central" font-size="${rh >= 16 ? 12.5 : 11}" fill="${ott ? 'var(--ink)' : 'var(--mute)'}">${sc.nome(r)}</text>`;
          }
          for (let c = 0; c <= N; c++) t += `<line x1="${p2(gx + c * cw)}" y1="${p2(gy)}" x2="${p2(gx + c * cw)}" y2="${p2(gy + nr * rh)}" stroke="var(--line)" stroke-width="${c % 4 === 0 ? 1.4 : 0.6}"/>`;
          if (cur >= 0) t += `<rect x="${p2(gx + cur * cw)}" y="${p2(gy)}" width="${p2(cw)}" height="${p2(nr * rh)}" fill="var(--ink)" fill-opacity="0.08"/>`;
          // assi delle simmetrie
          if (assi && (st.tr === 'I' || st.tr === 'RI')) t += `<line x1="${p2(gx - 4)}" y1="${p2(Y(st.b) + rh / 2)}" x2="${p2(gx + N * cw + 4)}" y2="${p2(Y(st.b) + rh / 2)}" stroke="var(--a4)" stroke-width="2" stroke-dasharray="6 4"/>`;
          if (assi && (st.tr === 'R' || st.tr === 'RI')) t += `<line x1="${p2(gx + N * cw / 2)}" y1="${p2(gy - 4)}" x2="${p2(gx + N * cw / 2)}" y2="${p2(gy + nr * rh + 4)}" stroke="var(--a4)" stroke-width="2" stroke-dasharray="6 4"/>`;
          if (assi && st.tr === 'RI') t += `<circle cx="${p2(gx + N * cw / 2)}" cy="${p2(Y(st.b) + rh / 2)}" r="5" fill="var(--a4)"/>`;
          // il profilo della melodia
          const punti = mel.map((r, c) => r == null ? null : [gx + c * cw + cw / 2, Y(r) + rh / 2]);
          for (let c = 0; c + 1 < N; c++) if (punti[c] && punti[c + 1]) t += `<line x1="${p2(punti[c][0])}" y1="${p2(punti[c][1])}" x2="${p2(punti[c + 1][0])}" y2="${p2(punti[c + 1][1])}" stroke="${col}" stroke-width="2" stroke-opacity="0.55"/>`;
          mel.forEach((r, c) => { if (r != null) t += `<rect x="${p2(gx + c * cw + 2)}" y="${p2(Y(r) + 1.5)}" width="${p2(cw - 4)}" height="${p2(rh - 3)}" rx="4" fill="${col}"/>`; });
          if (modificabile) {
            for (let c = 0; c < N; c++) for (let r = lo; r <= hi; r++) if (r >= 0 && r < sc.righe)
              t += `<rect data-clic="1" data-c="${c}" data-r="${r}" x="${p2(gx + c * cw)}" y="${p2(Y(r))}" width="${p2(cw)}" height="${p2(rh)}" fill="var(--bg)" fill-opacity="0" cursor="pointer"/>`;
            if (st.focus) t += `<rect x="${p2(gx + st.fc * cw + 1)}" y="${p2(Y(st.fr) + 1)}" width="${p2(cw - 2)}" height="${p2(rh - 2)}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
            t = `<g id="s-griglia" tabindex="0" role="group" aria-label="Griglia della melodia: le frecce spostano il cursore, Invio mette o toglie la nota">${t}</g>`;
          }
          return t;
        }
        s += pannello(0, 0, M, 'var(--col)', 'Originale', true, st.cur[0], !st.nascosto);
        s += st.nascosto
          ? pannello(affianco ? Pw + gap : 0, affianco ? 0 : Ph + 14, Tm.map(() => null), 'var(--a4)', 'Trasformata: ?', false, st.cur[1], false)
          : pannello(affianco ? Pw + gap : 0, affianco ? 0 : Ph + 14, Tm, 'var(--a4)', NOMI_TR[st.tr][0].toUpperCase() + NOMI_TR[st.tr].slice(1), false, st.cur[1], true);
        const avevaFuoco = st.focus;
        tela.innerHTML = `<svg class="graf" viewBox="0 0 ${p2(W)} ${p2(H)}" role="img" aria-label="Griglia tempo-altezza con la melodia e la sua trasformata" font-family="Inter Tight, system-ui, sans-serif">${s}</svg>`;
        if (avevaFuoco) { st.focus = true; const g = tela.querySelector('#s-griglia'); if (g) g.focus(); }
      }
      function lettura() {
        const sc = SC(), Tm = T();
        const nomi = mel => mel.map(r => r == null ? '–' : sc.nome(r)).join(' ');
        if (st.nascosto) { $('#s-lett').innerHTML = `Originale: ${nomi(st.M)}<br>Avete sentito l'originale e poi la trasformata. Che cosa è cambiato? Disegnate la trasformata sul quaderno, poi premete «Svela».`; return; }
        let t = `Originale: ${nomi(st.M)}<br><span class="muted">${NOMI_TR[st.tr][0].toUpperCase() + NOMI_TR[st.tr].slice(1)}:</span> ${nomi(Tm)}<br>`;
        const u = st.scala === 'dia' ? 'gradi della scala' : 'semitoni';
        if (st.tr === 'C') t += `La stessa melodia, che nel canone entra dopo ${st.d} tempi: sul piano è una <b>traslazione orizzontale</b>. Si sente con «Le due voci insieme».`;
        if (st.tr === 'T') t += `Ogni nota sale di ${st.t} ${u} (se il numero è negativo, scende): sul piano è una <b>traslazione verticale</b>.`;
        if (st.tr === 'I') t += `Ogni nota s va in 2·b − s, con b = ${sc.nome(st.b)}: ciò che saliva ora scende. Sul piano è una <b>simmetria assiale</b> con l'asse orizzontale.`;
        if (st.tr === 'R') t += 'La melodia si legge dalla fine all\'inizio: il tempo c va in N − 1 − c. Sul piano è una <b>simmetria assiale</b> con l\'asse verticale.';
        if (st.tr === 'RI') t += `Prima l'inversione intorno a ${sc.nome(st.b)}, poi il retrogrado: due simmetrie con assi perpendicolari, cioè una <b>simmetria centrale</b> intorno al punto segnato. È come leggere lo spartito capovolto.`;
        if (st.scala === 'dia' && (st.tr === 'I' || st.tr === 'RI')) t += ' Nella scala di Do maggiore l\'inversione conta i gradi, non i semitoni: una terza maggiore può diventare minore.';
        $('#s-lett').innerHTML = t;
      }
      function aggiorna() { disegna(); lettura(); }

      /* ---------- scrittura della melodia ---------- */
      function tocca(c, r) { svela(); st.M[c] = st.M[c] === r ? null : r; st.fc = c; st.fr = r; aggiorna(); if (st.M[c] != null) Suono.tono(freq(SC().semi(r)), 0.35, { timbro: 'organo', amp: 0.2 }); }
      tela.addEventListener('click', e => { const x = e.target.closest && e.target.closest('[data-c]'); if (x) { st.focus = false; tocca(+x.dataset.c, +x.dataset.r); } });
      tela.addEventListener('keydown', e => {
        if (!e.target.closest || !e.target.closest('#s-griglia')) return;
        const sc = SC(), mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
        if (mv) { e.preventDefault(); st.focus = true; st.fc = mod(st.fc + mv[0], st.N); st.fr = Math.max(0, Math.min(sc.righe - 1, st.fr + mv[1])); disegna(); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); st.focus = true; tocca(st.fc, st.fr); }
      });
      tela.addEventListener('focusout', () => setTimeout(() => {
        const a = document.activeElement;
        if (st.focus && !(a && tela.contains(a))) { st.focus = false; disegna(); }
      }, 0));

      /* ---------- comandi ---------- */
      function mettiN(N) {
        st.N = N; $('#s-N').value = N; $('#s-Nout').textContent = N;
        while (st.M.length < N) st.M.push(null);
        st.M.length = N; st.fc = Math.min(st.fc, N - 1);
        $('#s-d').max = N - 1; if (st.d > N - 1) { st.d = N - 1; $('#s-d').value = st.d; $('#s-dout').textContent = st.d; }
      }
      function scegliTr(tr) {
        st.tr = tr;
        if (tr === 'C' && !st.d) { st.d = Math.min(8, st.N - 1); $('#s-d').value = st.d; $('#s-dout').textContent = st.d; }
        el.querySelectorAll('[data-tr]').forEach(b => { const on = b.dataset.tr === tr; b.className = on ? 'btn on' : 'btn grigio'; b.setAttribute('aria-pressed', on); });
        $('#s-ct').hidden = tr !== 'T'; $('#s-cb').hidden = !(tr === 'I' || tr === 'RI');
        aggiorna();
      }
      el.querySelectorAll('[data-tr]').forEach(b => b.addEventListener('click', () => { fermaTutto(); svela(); scegliTr(b.dataset.tr); }));
      function svela() {
        if (!st.nascosto) return;
        st.nascosto = false; $('#s-svela').hidden = true;
        $('#s-t').value = st.t; $('#s-tout').textContent = (st.t > 0 ? '+' : '') + st.t; riempiAsse();
        scegliTr(st.tr);
      }
      $('#s-svela').addEventListener('click', svela);
      $('#s-sorpresa').addEventListener('click', () => {
        const note = st.M.filter(r => r != null);
        if (!note.length) return;
        const sc = SC(), scelte = ['T', 'C', 'I', 'R', 'RI'].filter(x => x !== st.tr || Math.random() < 0.3);
        st.tr = scelte[Math.floor(Math.random() * scelte.length)];
        const passi = st.scala === 'dia' ? [-3, -2, 2, 3, 4] : [-5, -3, 3, 4, 5, 7];
        st.t = passi[Math.floor(Math.random() * passi.length)];
        const lo = Math.min(...note), hi = Math.max(...note);
        st.b = Math.max(0, Math.min(sc.righe - 1, Math.round((lo + hi) / 2)));
        st.nascosto = true; $('#s-svela').hidden = false;
        el.querySelectorAll('[data-tr]').forEach(b => { b.className = 'btn grigio'; b.setAttribute('aria-pressed', 'false'); });
        aggiorna();
        if (st.tr === 'C') { if (!st.d) st.d = Math.min(8, st.N - 1); suona([[st.M, 0, 'organo', 0, 0], [st.M, st.N + 1, 'organo', -0.4, 0], [T(), st.N + 1 + st.d, 'corda', 0.4, 1]]); }
        else suona([[st.M, 0, 'organo', 0, 0], [T(), st.N + 1, 'corda', 0, 1]]);
      });
      function sincronizza() {
        const sc = SC();
        $('#s-scala').value = st.scala; $('#s-N').value = st.N; $('#s-Nout').textContent = st.N;
        $('#s-t').min = -sc.ottava; $('#s-t').max = sc.ottava; $('#s-t').value = st.t; $('#s-tout').textContent = (st.t > 0 ? '+' : '') + st.t;
        $('label[for="s-t"]').textContent = st.scala === 'dia' ? 'Trasposizione: di quanti gradi' : 'Trasposizione: di quanti semitoni';
        $('#s-d').max = st.N - 1; $('#s-d').value = st.d; $('#s-dout').textContent = st.d;
        riempiAsse();
      }
      el.querySelectorAll('[data-esempio]').forEach(b => b.addEventListener('click', () => {
        fermaTutto(); svela();
        const E = ESEMPI[b.dataset.esempio];
        st.scala = E.scala; st.N = E.M.length; st.M = E.M.slice(); st.t = E.t; st.b = E.b; st.d = E.d;
        sincronizza(); aggiorna();
      }));
      $('#s-svuota').addEventListener('click', () => { fermaTutto(); svela(); st.M = Array(st.N).fill(null); aggiorna(); });
      $('#s-scala').addEventListener('change', e => {
        fermaTutto(); svela();
        const da = SCALE[st.scala], a = SCALE[e.target.value];
        // si converte la melodia: dalla diatonica ai semitoni, oppure ai gradi (si scende al grado più vicino)
        st.M = st.M.map(r => {
          if (r == null) return null;
          const semi = da.semi(r);
          if (e.target.value === 'cro') return semi;
          const o = Math.floor(semi / 12), g = SEMI.filter(x => x <= mod(semi, 12)).length - 1;
          return o * 7 + g;
        }).map(r => r == null ? null : Math.max(0, Math.min(a.righe - 1, r)));
        st.b = Math.max(0, Math.min(a.righe - 1, e.target.value === 'cro' ? da.semi(st.b) : Math.round(st.b * 7 / 12)));
        st.scala = e.target.value; st.t = Math.max(-a.ottava, Math.min(a.ottava, st.t));
        riempiAsse(); $('#s-t').value = st.t; $('#s-tout').textContent = (st.t > 0 ? '+' : '') + st.t;
        $('label[for="s-t"]').textContent = st.scala === 'dia' ? 'Trasposizione: di quanti gradi' : 'Trasposizione: di quanti semitoni';
        aggiorna();
      });
      $('#s-N').addEventListener('input', e => { fermaTutto(); mettiN(+e.target.value); aggiorna(); });
      $('#s-t').addEventListener('input', e => { st.t = +e.target.value; $('#s-tout').textContent = (st.t > 0 ? '+' : '') + st.t; aggiorna(); });
      $('#s-b').addEventListener('change', e => { st.b = +e.target.value; aggiorna(); });
      $('#s-capo').addEventListener('click', () => {
        fermaTutto(); st.nascosto = false; $('#s-svela').hidden = true;
        st.b = st.scala === 'dia' ? 6 : 11; riempiAsse();
        st.d = 0; $('#s-d').value = 0; $('#s-dout').textContent = 0;
        scegliTr('RI');
      });
      $('#s-d').addEventListener('input', e => { st.d = +e.target.value; $('#s-dout').textContent = st.d; });
      $('#s-v').addEventListener('input', e => { st.v = +e.target.value; $('#s-vout').textContent = st.v; });

      /* ---------- ascolto ---------- */
      function fermaTutto() { timer.forEach(clearTimeout); timer = []; if (st.cur[0] >= 0 || st.cur[1] >= 0) { st.cur = [-1, -1]; disegna(); } }
      function suona(voci) {
        fermaTutto(); Suono.ferma();
        const dt = 60 / st.v, sc = SC();
        let fine = 0;
        voci.forEach(([mel, ritardo, timbro, pan, idx]) => {
          mel.forEach((r, c) => {
            const at = (c + ritardo) * dt;
            if (r != null) Suono.tono(freq(sc.semi(r)), dt * 0.92, { timbro, amp: 0.2, at, pan });
            timer.push(setTimeout(() => { st.cur[idx] = c; disegna(); }, (at + 0.04) * 1000));
          });
          fine = Math.max(fine, (mel.length + ritardo) * dt);
        });
        timer.push(setTimeout(() => { st.cur = [-1, -1]; disegna(); }, (fine + 0.1) * 1000));
      }
      $('#s-p1').addEventListener('click', () => suona([[st.M, 0, 'organo', 0, 0]]));
      $('#s-p2').addEventListener('click', () => suona([[T(), 0, 'corda', 0, 1]]));
      $('#s-p3').addEventListener('click', () => suona([[st.M, 0, 'organo', -0.4, 0], [T(), st.d, 'corda', 0.4, 1]]));
      document.addEventListener('suono-fermo', fermaTutto);
      const smetti = Disegno.osserva(el, disegna);
      sincronizza(); scegliTr('T');
      return () => { fermaTutto(); document.removeEventListener('suono-fermo', fermaTutto); smetti(); };
    },
    calcoli: { trasforma }
  });
})();
