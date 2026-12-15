/* Laboratorio «Il riverbero del palloncino»: decadimento simulato o registrato, retta in decibel, T60 e formula di Sabine. */
(function () {
  'use strict';
  const PRESET = {
    aula: { nome: 'Aula', d: [8, 6, 3], a: 0.10 },
    corridoio: { nome: 'Corridoio', d: [25, 2.5, 3], a: 0.06 },
    palestra: { nome: 'Palestra', d: [30, 16, 7], a: 0.08 },
    scale: { nome: 'Tromba delle scale', d: [5, 4, 14], a: 0.04 }
  };
  const FONDO = -60; // rumore di fondo della simulazione, in dB rispetto al picco
  const sabine = (V, S, a) => 0.16 * V / (a * S);
  function stanza(d) { const [x, y, z] = d; return { V: x * y * z, S: 2 * (x * y + x * z + y * z) }; }
  /** Una «misura» simulata: livello in dB rispetto al picco ogni dt secondi; decadimento lineare in dB, fluttuazioni, rumore di fondo. */
  function misura(T, dt, tmax, rnd) {
    const P = [];
    for (let i = -3; i * dt <= tmax + 1e-9; i++) {
      const t = i * dt;
      const e = (t < 0 ? 0 : Math.pow(10, -6 * t / T)) + Math.pow(10, FONDO / 10);
      const fl = (rnd() + rnd() + rnd() - 1.5) * 1.6; // fluttuazione di circa ±1,5 dB
      P.push([t, Math.min(0, 10 * Math.log10(e) + fl)]);
    }
    return P;
  }
  /** Livelli di una registrazione: media quadratica su finestre di 10 ms, in dB rispetto alla finestra più forte. */
  function livelli(dati, sr) {
    const w = Math.max(1, Math.round(sr * 0.01)), L = [];
    let max = 0;
    for (let i = 0; i + w <= dati.length; i += w) {
      let s = 0; for (let j = i; j < i + w; j++) s += dati[j] * dati[j];
      const r = Math.sqrt(s / w); L.push(r); if (r > max) max = r;
    }
    if (!max) return null;
    const ip = L.indexOf(max), P = [];
    for (let i = Math.max(0, ip - 6); i < L.length && i <= ip + 1000; i++) P.push([(i - ip) * 0.01, Math.max(-90, 20 * Math.log10(Math.max(L[i], 1e-9) / max))]);
    return P;
  }
  function regressione(P) {
    const n = P.length; if (n < 2) return null;
    let sx = 0, sy = 0, sxx = 0, sxy = 0;
    P.forEach(([x, y]) => { sx += x; sy += y; sxx += x * x; sxy += x * y; });
    const den = n * sxx - sx * sx; if (!den) return null;
    const m = (n * sxy - sx * sy) / den;
    return { m, q: (sy - m * sx) / n };
  }

  registraLab({
    id: 'riverbero',
    titolo: 'Il riverbero del palloncino',
    anno: 3,
    breve: 'Si sceglie un ambiente, si «scoppia» un palloncino (o si apre la registrazione di uno scoppio vero) e si guarda il livello sonoro scendere: in decibel è una retta. Dalla pendenza si ricava il tempo di riverbero, da confrontare con la formula di Sabine.',
    unita: ['a3-2', 'a3-3', 'a3-6'],
    parole: 'riverbero, palloncino, decadimento esponenziale, decibel, retta, regressione, T60, tempo di riverbero, Sabine, assorbimento, volume, superficie, aula, palestra, registrazione, mappa acustica',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Ambienti pronti">
          ${Object.entries(PRESET).map(([k, p]) => `<button class="btn grigio" data-pre="${k}">${p.nome}</button>`).join('')}
        </div>
        <p class="mini muted">Le misure e gli assorbimenti degli ambienti pronti sono valori indicativi: sostituiteli con quelli dei vostri ambienti.</p>
        <div class="controlli">
          <div class="campo"><label for="v-x">Lunghezza (m)</label><input type="range" id="v-x" min="2" max="40" step="0.5" value="8"><output id="v-xo">8</output></div>
          <div class="campo"><label for="v-y">Larghezza (m)</label><input type="range" id="v-y" min="2" max="30" step="0.5" value="6"><output id="v-yo">6</output></div>
          <div class="campo"><label for="v-z">Altezza (m)</label><input type="range" id="v-z" min="2.5" max="20" step="0.5" value="3"><output id="v-zo">3</output></div>
          <div class="campo"><label for="v-a">Assorbimento medio α</label><input type="range" id="v-a" min="0.02" max="0.6" step="0.01" value="0.1"><output id="v-ao">0,10</output></div>
        </div>
        <div class="lettura" id="v-stanza" aria-live="polite"></div>
        <div class="controlli">
          <button class="btn pieno" id="v-scoppia">▶ Scoppia il palloncino</button>
          <button class="btn" id="v-secco">▶ Lo stesso scoppio senza riverbero</button>
          <button class="btn grigio" id="v-apri">Apri una registrazione…</button>
          <input type="file" id="v-file" accept="audio/*,.wav,.mp3,.m4a,.ogg" hidden aria-label="Registrazione di uno scoppio">
          <button class="btn grigio" id="v-ascolta" hidden>▶ Ascolta la registrazione</button>
        </div>
        <div id="v-tela"></div>
        <div class="controlli">
          <div class="campo"><label for="v-int">Tratto usato per la retta</label><select id="v-int"><option value="20">20 dB (da −5 a −25 dB sotto il picco)</option><option value="30">30 dB (da −5 a −35 dB sotto il picco)</option></select></div>
          <button class="btn" id="v-stima">Stima T₆₀ dalla retta</button>
          <button class="btn" id="v-sab">Confronta con Sabine</button>
        </div>
        <div class="lettura" id="v-lett" aria-live="polite"></div>
        <details class="box" id="v-box"><summary>I livelli ogni 0,05 s dal picco (il picco vale 0 dB)</summary><div class="tabella"><table class="dati" id="v-tab"></table></div></details>`;
      const $ = s => el.querySelector(s);
      const fmt = Disegno.fmt;
      const st = { d: [8, 6, 3], a: 0.1, P: null, visti: 0, stima: false, sab: false, int: 20, fonte: 'sim', nome: '', reg: null };
      let timer = null;
      const tela = $('#v-tela');
      const T = () => { const { V, S } = stanza(st.d); return sabine(V, S, st.a); };
      const tmax = () => st.fonte === 'reg' && st.P ? st.P[st.P.length - 1][0] : Math.min(8, Math.max(0.6, 1.25 * T() + 0.1));
      const meno = s => String(s).replace('-', '−');

      function letturaStanza() {
        const { V, S } = stanza(st.d);
        $('#v-stanza').innerHTML = `Volume V = ${st.d.map(x => Disegno.fmtMax(x, 1)).join(' × ')} = <b>${Disegno.fmtMax(V, 1)} m³</b>. Superficie S = <b>${Disegno.fmtMax(S, 1)} m²</b>. Superficie assorbente equivalente α·S = ${Disegno.fmtMax(st.a * S, 1)} m².`;
      }
      // il rumore di fondo: la mediana dell'ultimo quarto dei punti
      function fondo() { const L = st.P.slice(Math.floor(st.P.length * 0.75)).map(p => p[1]).sort((a, b) => a - b); return L[Math.floor(L.length / 2)]; }
      const trattoOk = () => st.P && fondo() <= -5 - st.int - 5;
      const tratto = () => trattoOk() ? st.P.filter(([t, L]) => t >= 0 && L <= -5 && L >= -5 - st.int) : [];
      function disegna() {
        const W = Math.max(260, Math.round(tela.clientWidth || 600)), H = W < 500 ? 250 : 300;
        const m = { l: 46, r: 16, t: 16, b: 42 };
        const tm = tmax(), x0 = -0.06, y1 = 5;
        const minL = st.P ? Math.min(...st.P.map(p => p[1])) : FONDO;
        const y0 = Math.max(-90, Math.min(-40, Math.floor((minL - 5) / 10) * 10));
        const X = t => m.l + (W - m.l - m.r) * (t - x0) / (tm - x0), Y = L => m.t + (H - m.t - m.b) * (y1 - L) / (y1 - y0);
        let s = `<rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="var(--bg)" stroke="var(--line)"/>`;
        const px = tm > 4 ? 1 : tm > 2 ? 0.5 : tm > 1 ? 0.25 : 0.1;
        for (let t = 0; t <= tm + 1e-9; t += px) s += `<line x1="${X(t).toFixed(1)}" y1="${m.t}" x2="${X(t).toFixed(1)}" y2="${H - m.b}" stroke="var(--line)"/><text x="${X(t).toFixed(1)}" y="${H - m.b + 17}" text-anchor="middle" font-size="12.5" fill="var(--mute)">${Disegno.fmtMax(t, 2)}</text>`;
        for (let L = 0; L >= y0; L -= 10) s += `<line x1="${m.l}" y1="${Y(L).toFixed(1)}" x2="${W - m.r}" y2="${Y(L).toFixed(1)}" stroke="var(--line)"/><text x="${m.l - 5}" y="${Y(L).toFixed(1)}" text-anchor="end" dominant-baseline="central" font-size="12.5" fill="var(--mute)">${meno(L)}</text>`;
        s += `<text x="${W - m.r}" y="${H - 5}" text-anchor="end" font-size="12.5" fill="var(--mute)">tempo dal picco (s)</text><text x="${m.l + 4}" y="${m.t + 14}" font-size="12.5" fill="var(--mute)">livello rispetto al picco (dB)${st.fonte === 'reg' ? ' · ' + st.nome : ''}</text>`;
        if (st.P) {
          if (st.stima) s += `<rect x="${m.l}" y="${Y(-5).toFixed(1)}" width="${W - m.l - m.r}" height="${(Y(-5 - st.int) - Y(-5)).toFixed(1)}" fill="var(--col)" fill-opacity="0.08"/>`;
          const vis = st.P.slice(0, st.visti);
          if (vis.length > 1) s += `<polyline points="${vis.map(([t, L]) => X(t).toFixed(1) + ',' + Y(Math.max(y0, L)).toFixed(1)).join(' ')}" fill="none" stroke="var(--col)" stroke-width="1.6" stroke-linejoin="round"/>`;
          if (st.stima && st.visti >= st.P.length) {
            const R = regressione(tratto());
            if (R && R.m < 0) { const t1 = Math.min(tm, (y0 - R.q) / R.m); s += `<line x1="${X(0).toFixed(1)}" y1="${Y(R.q).toFixed(1)}" x2="${X(t1).toFixed(1)}" y2="${Y(R.m * t1 + R.q).toFixed(1)}" stroke="var(--a2)" stroke-width="3"/>`; }
          }
        }
        if (st.sab) { const Ts = T(), t1 = Math.min(tm, Ts * Math.min(1, -y0 / 60)); s += `<line x1="${X(0).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(t1).toFixed(1)}" y2="${Y(-60 * t1 / Ts).toFixed(1)}" stroke="var(--warn)" stroke-width="2.5" stroke-dasharray="7 5"/>`; }
        tela.innerHTML = `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Livello sonoro in decibel in funzione del tempo dopo lo scoppio" font-family="Inter Tight, system-ui, sans-serif">${s}</svg>`;
      }
      function lettura() {
        const L = $('#v-lett'), Ts = T();
        const righe = [];
        if (!st.P) righe.push('Prima di scoppiare il palloncino: calcolate con la formula di Sabine il tempo di riverbero previsto per questo ambiente.');
        else if (st.visti < st.P.length) righe.push('Il suono si spegne…');
        else righe.push(`${st.fonte === 'reg' ? 'Registrazione «' + st.nome + '». ' : ''}Il livello scende quasi lungo una retta, poi si appiattisce sul rumore di fondo. Prevedete: quanto vale T₆₀, il tempo che serve per scendere di 60 dB?`);
        if (st.stima && st.P && st.visti >= st.P.length) {
          const tr = tratto(), R = regressione(tr);
          if (R && R.m < 0 && tr.length >= 3) {
            const Te = -60 / R.m;
            righe.push(`Retta sul tratto di ${st.int} dB (${tr.length} punti): pendenza <b>${meno(fmt(R.m, 1))} dB/s</b>. Per scendere di ${st.int} dB servono ${fmt(st.int / -R.m, 3)} s, quindi T₆₀ = 60 / ${fmt(-R.m, 1)} ≈ <b>${fmt(Te, 2)} s</b>. La costante di tempo dell'energia è θ = T₆₀ / 13,8 ≈ ${fmt(Te / 13.8, 3)} s.`);
          } else righe.push(`Il livello si ferma sul rumore di fondo a circa ${meno(fmt(fondo(), 0))} dB: per il tratto di ${st.int} dB dovrebbe scendere almeno fino a ${meno(-st.int - 10)} dB. Con un tratto più corto, o con uno scoppio più forte in un ambiente più silenzioso, la stima diventa possibile.`);
        }
        if (st.sab) {
          const { V, S } = stanza(st.d);
          righe.push(`Sabine: T₆₀ ≈ 0,16 · ${Disegno.fmtMax(V, 1)} / (${fmt(st.a, 2)} · ${Disegno.fmtMax(S, 1)}) = <b>${fmt(Ts, 2)} s</b> (retta tratteggiata).`
            + (st.fonte === 'sim' ? ' La simulazione usa proprio questo valore: in una stanza vera i due numeri non coincidono, e la differenza dice quanto è buono il modello.' : ' Il confronto vale se le misure dell\'ambiente qui sopra sono quelle della stanza registrata.'));
        }
        if (st.fonte === 'sim' && Ts > 3) righe.push('<span class="mini">Il suono si ferma dopo 3 secondi, anche se la coda sarebbe più lunga.</span>');
        L.innerHTML = righe.join('<br>');
      }
      function tabella() {
        if (!st.P || st.visti < st.P.length) { $('#v-tab').innerHTML = '<tbody><tr><td class="muted">Prima uno scoppio o una registrazione.</td></tr></tbody>'; return; }
        const righe = [];
        for (let k = 0; k <= 60; k++) {
          const t = k * 0.05; if (t > tmax() + 1e-9) break;
          let best = null; st.P.forEach(p => { if (!best || Math.abs(p[0] - t) < Math.abs(best[0] - t)) best = p; });
          righe.push(`<tr><td class="n">${fmt(t, 2)}</td><td class="n">${meno(fmt(best[1], 1))}</td></tr>`);
        }
        $('#v-tab').innerHTML = `<thead><tr><th class="n">tempo (s)</th><th class="n">livello (dB)</th></tr></thead><tbody>${righe.join('')}</tbody>`;
      }
      function aggiorna() { letturaStanza(); disegna(); lettura(); tabella(); }
      function fermaDisegno() { if (timer) { clearInterval(timer); timer = null; } if (st.P) st.visti = st.P.length; }

      /* ---------- comandi ---------- */
      const campi = [['#v-x', 0], ['#v-y', 1], ['#v-z', 2]];
      function mostraCampi() {
        campi.forEach(([s, i]) => { $(s).value = st.d[i]; $(s + 'o').textContent = Disegno.fmtMax(st.d[i], 1); });
        $('#v-a').value = st.a; $('#v-ao').textContent = fmt(st.a, 2);
      }
      // cambiare l'ambiente cancella lo scoppio simulato, non la registrazione
      function cambiaStanza() { if (st.fonte === 'sim') { fermaDisegno(); st.P = null; st.visti = 0; st.stima = false; } st.sab = false; aggiorna(); }
      campi.forEach(([s, i]) => $(s).addEventListener('input', e => { st.d[i] = +e.target.value; $(s + 'o').textContent = Disegno.fmtMax(st.d[i], 1); cambiaStanza(); }));
      $('#v-a').addEventListener('input', e => { st.a = +e.target.value; $('#v-ao').textContent = fmt(st.a, 2); cambiaStanza(); });
      el.querySelectorAll('[data-pre]').forEach(b => b.addEventListener('click', () => { const p = PRESET[b.dataset.pre]; st.d = p.d.slice(); st.a = p.a; mostraCampi(); Suono.ferma(); cambiaStanza(); }));
      $('#v-int').addEventListener('change', e => { st.int = +e.target.value; disegna(); lettura(); });
      $('#v-stima').addEventListener('click', () => { if (!st.P) scoppia(false); fermaDisegno(); st.stima = true; aggiorna(); });
      $('#v-sab').addEventListener('click', () => { st.sab = true; disegna(); lettura(); });

      /* ---------- lo scoppio simulato ---------- */
      function rumore(Trev, sr) {
        const durata = Math.min(3, Math.max(0.4, 1.1 * Trev + 0.1));
        const n = Math.floor(durata * sr), d = new Float32Array(n);
        const k = 6.908 / Trev; // l'ampiezza scende di 60 dB (fattore 1000) in Trev secondi
        let y = 0, max = 1e-9;
        const coda = Math.floor(0.05 * sr);
        for (let i = 0; i < n; i++) {
          const t = i / sr;
          const env = (t < 0.006 ? 1 : 0) + 0.55 * Math.exp(-k * t) * Math.min(1, t / 0.004);
          y = 0.6 * y + 0.4 * (Math.random() * 2 - 1); // rumore un po' smussato
          d[i] = y * env;
          if (i > n - coda) d[i] *= (n - i) / coda;
          max = Math.max(max, Math.abs(d[i]));
        }
        for (let i = 0; i < n; i++) d[i] /= max;
        return d;
      }
      function scoppia(conSuono) {
        fermaDisegno(); Suono.ferma();
        st.fonte = 'sim'; $('#v-ascolta').hidden = true;
        const Ts = T(), tm = tmax(), dt = tm > 3 ? 0.02 : 0.01;
        st.P = misura(Ts, dt, tm, Math.random); st.stima = false; st.visti = 0;
        if (conSuono) {
          const c = Suono.ctx(); if (c) Suono.campione(rumore(Ts, c.sampleRate), c.sampleRate, { amp: 0.3 });
          const t0 = performance.now(), acc = Math.max(1, tm / 3);
          timer = setInterval(() => {
            const t = ((performance.now() - t0) / 1000 - 0.04) * acc;
            st.visti = st.P.filter(p => p[0] <= t).length;
            if (st.visti >= st.P.length) fermaDisegno();
            aggiorna();
          }, 50);
        } else st.visti = st.P.length;
        aggiorna();
      }
      $('#v-scoppia').addEventListener('click', () => scoppia(true));
      $('#v-secco').addEventListener('click', () => {
        Suono.ferma();
        const c = Suono.ctx(); if (!c) return;
        Suono.campione(rumore(0.04, c.sampleRate), c.sampleRate, { amp: 0.3 });
      });

      /* ---------- una registrazione vera ---------- */
      $('#v-apri').addEventListener('click', () => $('#v-file').click());
      $('#v-file').addEventListener('change', e => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        const c = Suono.ctx(); if (!c) return;
        fermaDisegno(); Suono.ferma();
        $('#v-lett').innerHTML = `Leggo «${f.name}»…`;
        f.arrayBuffer().then(buf => new Promise((ok, no) => { const p = c.decodeAudioData(buf, ok, no); if (p && p.then) p.then(ok, no); }))
          .then(audio => {
            const n = audio.length, d = new Float32Array(n);
            for (let ch = 0; ch < audio.numberOfChannels; ch++) { const x = audio.getChannelData(ch); for (let i = 0; i < n; i++) d[i] += x[i] / audio.numberOfChannels; }
            const P = livelli(d, audio.sampleRate);
            if (!P) throw new Error('vuota');
            st.fonte = 'reg'; st.nome = f.name; st.P = P; st.visti = P.length; st.stima = false; st.sab = false;
            st.reg = { d, sr: audio.sampleRate };
            $('#v-ascolta').hidden = false; $('#v-box').open = true;
            aggiorna();
          })
          .catch(() => { $('#v-lett').innerHTML = `Non riesco a leggere «${f.name}». Provate a salvarla in formato WAV o MP3.`; });
        e.target.value = '';
      });
      $('#v-ascolta').addEventListener('click', () => {
        if (!st.reg) return;
        Suono.ferma();
        const { d, sr } = st.reg;
        let ip = 0, max = 0; for (let i = 0; i < d.length; i++) if (Math.abs(d[i]) > max) { max = Math.abs(d[i]); ip = i; }
        const da = Math.max(0, ip - Math.round(0.1 * sr)), a = Math.min(d.length, da + 6 * sr);
        const pezzo = d.slice(da, a), k = max ? 0.9 / max : 1;
        for (let i = 0; i < pezzo.length; i++) pezzo[i] *= k;
        Suono.campione(pezzo, sr, { amp: 0.3 });
      });
      const allaFine = () => { if (timer) { fermaDisegno(); aggiorna(); } };
      document.addEventListener('suono-fermo', allaFine);
      const smetti = Disegno.osserva(el, disegna);
      mostraCampi(); aggiorna();
      return () => { fermaDisegno(); document.removeEventListener('suono-fermo', allaFine); smetti(); };
    },
    calcoli: { sabine, stanza, misura, livelli, regressione }
  });
})();
