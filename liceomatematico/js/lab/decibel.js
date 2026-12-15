/* Laboratorio «Decibel»: somma di due sorgenti, distanza, potenza e ampiezza, un ascolto a livelli che scendono. */
(function () {
  'use strict';
  const log10 = Math.log10;
  /** Livello della somma di due sorgenti. Incoerenti: si sommano le intensità. Coerenti: si sommano le ampiezze con lo sfasamento φ (gradi). */
  function somma(L1, L2, coerenti, fase) {
    if (!coerenti) return 10 * log10(Math.pow(10, L1 / 10) + Math.pow(10, L2 / 10));
    const p1 = Math.pow(10, L1 / 20), p2 = Math.pow(10, L2 / 20), f = fase * Math.PI / 180;
    const p = Math.sqrt(Math.max(0, p1 * p1 + p2 * p2 + 2 * p1 * p2 * Math.cos(f)));
    return p < 1e-9 * Math.max(p1, p2) ? -Infinity : 20 * log10(p);
  }
  const aDistanza = (L1, r) => L1 - 20 * log10(r);

  registraLab({
    id: 'decibel',
    titolo: 'Decibel',
    anno: 3,
    breve: 'Due sorgenti insieme non fanno il doppio dei decibel; allontanandosi si perdono 6 dB a ogni raddoppio della distanza. Si prevede, si calcola, e si ascolta un tono che scende di 6 dB per volta.',
    unita: ['a3-1'],
    parole: 'decibel, livello sonoro, logaritmi, intensità, ampiezza, potenza, +3 dB, +6 dB, sorgenti coerenti, sorgenti incoerenti, interferenza, inverso del quadrato, distanza, fonometro',
    monta(el) {
      el.innerHTML = `
        <div class="controlli" role="group" aria-label="Parti del laboratorio">
          <button class="btn on" data-tab="1" aria-pressed="true">Due sorgenti</button>
          <button class="btn grigio" data-tab="2" aria-pressed="false">La distanza</button>
          <button class="btn grigio" data-tab="3" aria-pressed="false">Potenza e ampiezza</button>
          <button class="btn grigio" data-tab="4" aria-pressed="false">Ascolto</button>
        </div>
        <div data-parte="1">
          <div class="controlli">
            <div class="campo"><label for="d-l1">Prima sorgente (dB)</label><input type="range" id="d-l1" min="30" max="100" step="1" value="70"><output id="d-l1o">70</output></div>
            <div class="campo"><label for="d-l2">Seconda sorgente (dB)</label><input type="range" id="d-l2" min="30" max="100" step="1" value="70"><output id="d-l2o">70</output></div>
          </div>
          <div class="controlli">
            <div class="campo"><label for="d-coe">Che cosa emettono</label><select id="d-coe"><option value="0">due segnali indipendenti (due rumori diversi)</option><option value="1">lo stesso segnale (le stesse onde)</option></select></div>
            <div class="campo" id="d-cfase" hidden><label for="d-fase">Sfasamento nel punto di ascolto (gradi)</label><input type="range" id="d-fase" min="0" max="180" step="5" value="0"><output id="d-faseo">0°</output></div>
          </div>
          <div id="d-g1"></div>
          <div class="controlli"><button class="btn pieno" id="d-mostra">Mostra il livello della somma</button></div>
          <div class="lettura" id="d-lett1" aria-live="polite"></div>
        </div>
        <div data-parte="2" hidden>
          <div class="controlli">
            <div class="campo"><label for="d-l0">Livello a 1 m dalla sorgente (dB)</label><input type="range" id="d-l0" min="60" max="110" step="1" value="90"><output id="d-l0o">90</output></div>
            <div class="campo"><label for="d-r">Distanza (m)</label><input type="range" id="d-r" min="0" max="6" step="0.05" value="0"><output id="d-ro">1</output></div>
          </div>
          <div class="controlli">
            <button class="btn grigio" id="d-meta">÷ 2</button>
            <button class="btn grigio" id="d-doppio">× 2</button>
            <button class="btn on" id="d-asselog" aria-pressed="true">Asse delle distanze: raddoppi</button>
            <button class="btn grigio" id="d-asselin" aria-pressed="false">Asse delle distanze: metri</button>
          </div>
          <div id="d-g2"></div>
          <div class="lettura" id="d-lett2" aria-live="polite"></div>
        </div>
        <div data-parte="3" hidden>
          <div class="controlli" role="group" aria-label="Fattore">
            <span class="mini muted">Si moltiplica per</span>
            ${['0.1', '0.5', '2', '4', '10', '100'].map(k => `<button class="btn grigio" data-k="${k}">${k === '0.1' ? '1/10' : k === '0.5' ? '1/2' : k}</button>`).join('')}
          </div>
          <div class="lettura" id="d-lett3" aria-live="polite"></div>
          <div class="controlli"><button class="btn pieno" id="d-mostra3">Mostra</button></div>
          <div class="tabella"><table class="dati">
            <thead><tr><th>se si moltiplica</th><th class="n">per 2</th><th class="n">per 10</th><th class="n">per 100</th></tr></thead>
            <tbody><tr><td>la potenza (o l'intensità)</td><td class="n">+3,01 dB</td><td class="n">+10 dB</td><td class="n">+20 dB</td></tr>
            <tr><td>l'ampiezza</td><td class="n">+6,02 dB</td><td class="n">+20 dB</td><td class="n">+40 dB</td></tr></tbody>
          </table></div>
        </div>
        <div data-parte="4" hidden>
          <p class="mini muted">Il primo tono è il più forte: regolate il volume delle casse su quello, tenendolo moderato. Poi ogni tono scende dello stesso numero di decibel.</p>
          <div class="controlli">
            <div class="campo"><label for="d-passo">A ogni tono il livello scende di</label><select id="d-passo"><option value="6">6 dB (ampiezza dimezzata)</option><option value="3">3 dB (potenza dimezzata)</option><option value="10">10 dB (potenza divisa per 10)</option></select></div>
            <button class="btn pieno" id="d-scala">▶ Sei toni che scendono</button>
            <button class="btn" id="d-coppia">▶ Primo e secondo, alternati</button>
          </div>
          <div id="d-g4"></div>
          <div class="lettura" id="d-lett4" aria-live="polite"></div>
        </div>`;
      const $ = s => el.querySelector(s);
      const fmt = Disegno.fmt;
      const st = { tab: 1, L1: 70, L2: 70, coe: false, fase: 0, mostra: false, L0: 90, lr: 0, log: true, k: null, mostra3: false, passo: 6, cur: -1 };
      let timer = [];
      const meno = x => (x < 0 ? '−' : '') + fmt(Math.abs(x), 2);
      const p2 = v => v.toFixed(1);
      const svg = (W, H, s, et) => `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${et}" font-family="Inter Tight, system-ui, sans-serif">${s}</svg>`;
      const larg = id => Math.max(260, Math.round($(id).clientWidth || 600));

      /* ---------- 1. due sorgenti ---------- */
      function parte1() {
        const S = somma(st.L1, st.L2, st.coe, st.fase);
        const W = larg('#d-g1'), H = 230, base = H - 34, top = 20, max = 110;
        const Y = L => base - (base - top) * Math.max(0, L) / max;
        const bw = Math.min(110, (W - 40) / 3 - 20);
        const barre = [['prima', st.L1, 'var(--col)'], ['seconda', st.L2, 'var(--col)'], ['insieme', st.mostra ? S : null, 'var(--a2)']];
        let s = `<line x1="10" y1="${base}" x2="${W - 10}" y2="${base}" stroke="var(--mute)"/>`;
        barre.forEach(([n, L, c], i) => {
          const x = 20 + i * (W - 40) / 3 + ((W - 40) / 3 - bw) / 2;
          if (L == null) s += `<rect x="${p2(x)}" y="${top}" width="${p2(bw)}" height="${base - top}" fill="none" stroke="var(--line)" stroke-dasharray="5 4"/><text x="${p2(x + bw / 2)}" y="${(top + base) / 2}" text-anchor="middle" font-size="34" font-weight="700" fill="var(--mute)">?</text>`;
          else if (L === -Infinity) s += `<text x="${p2(x + bw / 2)}" y="${base - 12}" text-anchor="middle" font-size="14" fill="var(--a2)">silenzio</text>`;
          else s += `<rect x="${p2(x)}" y="${p2(Y(L))}" width="${p2(bw)}" height="${p2(base - Y(L))}" rx="4" fill="${c}"/><text x="${p2(x + bw / 2)}" y="${p2(Y(L) - 7)}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">${fmt(L, 1)} dB</text>`;
          s += `<text x="${p2(x + bw / 2)}" y="${base + 20}" text-anchor="middle" font-size="14" fill="var(--mute)">${n}</text>`;
        });
        $('#d-g1').innerHTML = svg(W, H, s, 'Livelli delle due sorgenti e della somma');
        let t;
        if (!st.mostra) t = `Due sorgenti da ${st.L1} e ${st.L2} dB${st.coe ? ', con lo stesso segnale' : ', indipendenti'}. Prevedete il livello quando suonano insieme.`;
        else if (!st.coe) {
          t = `Si sommano le intensità: 10<sup>${fmt(st.L1 / 10, 1)}</sup> + 10<sup>${fmt(st.L2 / 10, 1)}</sup> volte l'intensità di riferimento, e il livello è 10·log₁₀ della somma = <b>${fmt(S, 2)} dB</b>, cioè ${fmt(S - Math.max(st.L1, st.L2), 2)} dB in più della sorgente più forte.`;
          if (st.L1 === st.L2) t += ' Con due sorgenti uguali l\'intensità raddoppia: +3 dB, non il doppio dei decibel.';
          else if (Math.abs(st.L1 - st.L2) >= 10) t += ' Quando una sorgente supera l\'altra di 10 dB o più, la più debole quasi non conta.';
        } else if (S === -Infinity) t = 'Con lo stesso segnale, ampiezze uguali e onde opposte (180°), le due onde si cancellano: in quel punto non si sente nulla.';
        else {
          t = `Con lo stesso segnale si sommano le ampiezze, tenendo conto dello sfasamento: il livello è <b>${fmt(S, 2)} dB</b>.`;
          if (st.L1 === st.L2 && st.fase === 0) t += ' Ampiezze uguali e onde in fase: l\'ampiezza raddoppia, +6 dB.';
          else if (st.fase >= 120) t += ' Le onde sono quasi opposte: il livello può scendere sotto quello di una sorgente sola.';
          t += ' Spostandosi nell\'aula lo sfasamento cambia, e con lui il livello.';
        }
        $('#d-lett1').innerHTML = t;
      }
      const nasc1 = () => { st.mostra = false; };
      $('#d-l1').addEventListener('input', e => { st.L1 = +e.target.value; $('#d-l1o').textContent = st.L1; nasc1(); parte1(); });
      $('#d-l2').addEventListener('input', e => { st.L2 = +e.target.value; $('#d-l2o').textContent = st.L2; nasc1(); parte1(); });
      $('#d-coe').addEventListener('change', e => { st.coe = e.target.value === '1'; $('#d-cfase').hidden = !st.coe; nasc1(); parte1(); });
      $('#d-fase').addEventListener('input', e => { st.fase = +e.target.value; $('#d-faseo').textContent = st.fase + '°'; parte1(); });
      $('#d-mostra').addEventListener('click', () => { st.mostra = true; parte1(); });

      /* ---------- 2. la distanza ---------- */
      function parte2() {
        const r = Math.pow(2, st.lr), L = aDistanza(st.L0, r);
        $('#d-ro').textContent = Disegno.fmtMax(r, r < 10 ? 2 : 1);
        const W = larg('#d-g2'), H = W < 500 ? 240 : 280;
        const m = { l: 46, r: 16, t: 16, b: 42 };
        const ymax = Math.ceil(st.L0 / 10) * 10, ymin = ymax - 50;
        const X = st.log ? v => m.l + (W - m.l - m.r) * Math.log2(v) / 6 : v => m.l + (W - m.l - m.r) * v / 64;
        const Y = y => m.t + (H - m.t - m.b) * (ymax - y) / (ymax - ymin);
        let s = `<rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="var(--bg)" stroke="var(--line)"/>`;
        const tx = st.log ? [1, 2, 4, 8, 16, 32, 64] : [1, 8, 16, 24, 32, 40, 48, 56, 64];
        tx.forEach(v => { s += `<line x1="${p2(X(v))}" y1="${m.t}" x2="${p2(X(v))}" y2="${H - m.b}" stroke="var(--line)"/><text x="${p2(X(v))}" y="${H - m.b + 17}" text-anchor="middle" font-size="12.5" fill="var(--mute)">${v}</text>`; });
        for (let y = ymin; y <= ymax; y += 10) s += `<line x1="${m.l}" y1="${p2(Y(y))}" x2="${W - m.r}" y2="${p2(Y(y))}" stroke="var(--line)"/><text x="${m.l - 5}" y="${p2(Y(y))}" text-anchor="end" dominant-baseline="central" font-size="12.5" fill="var(--mute)">${y}</text>`;
        s += `<text x="${W - m.r}" y="${H - 5}" text-anchor="end" font-size="12.5" fill="var(--mute)">distanza (m)${st.log ? ', ogni tacca è un raddoppio' : ''}</text><text x="${m.l + 4}" y="${m.t + 14}" font-size="12.5" fill="var(--mute)">livello (dB)</text>`;
        const pts = []; for (let i = 0; i <= 120; i++) { const v = Math.pow(2, 6 * i / 120); pts.push(p2(X(v)) + ',' + p2(Y(aDistanza(st.L0, v)))); }
        s += `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--col)" stroke-width="3"/>`;
        s += `<circle cx="${p2(X(r))}" cy="${p2(Y(L))}" r="7" fill="var(--a2)" stroke="var(--bg)" stroke-width="2"/>`;
        $('#d-g2').innerHTML = svg(W, H, s, 'Livello sonoro in funzione della distanza');
        const raddoppi = st.lr;
        $('#d-lett2').innerHTML = `A ${Disegno.fmtMax(r, 2)} m il livello è <b>${fmt(L, 1)} dB</b>: ${fmt(st.L0 - L, 1)} dB in meno che a 1 m. `
          + `L'intensità è diventata 1/${Disegno.fmtMax(r * r, 1)} di quella a 1 m, perché va come 1/r². `
          + (Math.abs(raddoppi - Math.round(raddoppi)) < 1e-9 && raddoppi > 0 ? `Sono ${Math.round(raddoppi)} raddoppi della distanza: ${Math.round(raddoppi)} × 6,02 = ${fmt(6.0206 * Math.round(raddoppi), 1)} dB.` : 'Ogni raddoppio della distanza toglie 6,02 dB.')
          + (st.log ? ' Con l\'asse dei raddoppi la curva diventa una retta.' : '');
      }
      $('#d-l0').addEventListener('input', e => { st.L0 = +e.target.value; $('#d-l0o').textContent = st.L0; parte2(); });
      $('#d-r').addEventListener('input', e => { st.lr = +e.target.value; parte2(); });
      const mettiR = v => { st.lr = Math.max(0, Math.min(6, Math.round(v * 20) / 20)); $('#d-r').value = st.lr; parte2(); };
      $('#d-meta').addEventListener('click', () => mettiR(st.lr - 1));
      $('#d-doppio').addEventListener('click', () => mettiR(st.lr + 1));
      function asse(log) { st.log = log; $('#d-asselog').className = log ? 'btn on' : 'btn grigio'; $('#d-asselin').className = log ? 'btn grigio' : 'btn on'; $('#d-asselog').setAttribute('aria-pressed', log); $('#d-asselin').setAttribute('aria-pressed', !log); parte2(); }
      $('#d-asselog').addEventListener('click', () => asse(true));
      $('#d-asselin').addEventListener('click', () => asse(false));

      /* ---------- 3. potenza e ampiezza ---------- */
      function parte3() {
        el.querySelectorAll('[data-k]').forEach(b => { b.className = b.dataset.k === st.k ? 'btn on' : 'btn grigio'; });
        $('#d-mostra3').hidden = !st.k || st.mostra3;
        if (!st.k) { $('#d-lett3').innerHTML = 'Scegliete un fattore. Di quanti decibel cambia il livello se si moltiplica per quel fattore la potenza della sorgente? E se si moltiplica l\'ampiezza dell\'onda?'; return; }
        const k = +st.k, kt = st.k === '0.1' ? '1/10' : st.k === '0.5' ? '1/2' : st.k;
        if (!st.mostra3) { $('#d-lett3').innerHTML = `Fattore ${kt}. Prevedete i due cambiamenti di livello, poi premete «Mostra».`; return; }
        $('#d-lett3').innerHTML = `Potenza × ${kt}: il livello cambia di 10·log₁₀(${kt}) = <b>${meno(10 * log10(k))} dB</b>.<br>`
          + `Ampiezza × ${kt}: la potenza va come il quadrato dell'ampiezza, quindi cambia di 20·log₁₀(${kt}) = <b>${meno(20 * log10(k))} dB</b>.`
          + (st.k === '10' ? '<br>Viceversa, +10 dB vogliono dire intensità moltiplicata per 10, non per 2.' : '');
      }
      el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { st.k = b.dataset.k; st.mostra3 = false; parte3(); }));
      $('#d-mostra3').addEventListener('click', () => { st.mostra3 = true; parte3(); });

      /* ---------- 4. ascolto ---------- */
      const N4 = 6, AMP0 = 0.25;
      function parte4() {
        const W = larg('#d-g4'), H = 210, base = 150, top = 18;
        const bw = (W - 30) / N4;
        let s = `<text x="10" y="${H - 34}" font-size="12.5" fill="var(--mute)">livello rispetto al primo tono</text><text x="10" y="12" font-size="12.5" fill="var(--mute)">ampiezza dell'onda</text>`;
        for (let i = 0; i < N4; i++) {
          const dB = -st.passo * i, a = Math.pow(10, dB / 20);
          const x = 15 + i * bw, h = (base - top) * a;
          s += `<rect x="${p2(x + bw * 0.18)}" y="${p2(base - h)}" width="${p2(bw * 0.64)}" height="${p2(Math.max(1, h))}" rx="3" fill="${i === st.cur ? 'var(--a2)' : 'var(--col)'}"/>`;
          s += `<text x="${p2(x + bw / 2)}" y="${H - 12}" text-anchor="middle" font-size="${bw > 60 ? 15 : 12.5}" font-weight="${i === st.cur ? 700 : 500}" fill="var(--ink)">${i ? '−' + st.passo * i : 0} dB</text>`;
        }
        $('#d-g4').innerHTML = svg(W, H, s, 'Ampiezze dei sei toni che scendono');
        const r = Math.pow(10, -st.passo / 20);
        $('#d-lett4').innerHTML = `A ogni passo l'ampiezza si moltiplica per ${fmt(r, 3)} e la potenza per ${fmt(r * r, 3)}. Dopo cinque passi il livello è sceso di ${5 * st.passo} dB: l'ampiezza è ${Disegno.fmtMax(Math.pow(r, 5) * 100, 2)}% di quella iniziale.`
          + (st.passo === 6 ? ' Le barre si dimezzano, i decibel scendono sempre di 6: il logaritmo trasforma le divisioni in sottrazioni.' : '');
      }
      function fermaTimer() { timer.forEach(clearTimeout); timer = []; if (st.cur >= 0) { st.cur = -1; if (st.tab === 4) parte4(); } }
      function suona(seq) {
        fermaTimer(); Suono.ferma();
        seq.forEach((i, j) => {
          const at = j * 1.1;
          Suono.tono(660, 0.85, { timbro: 'morbido', amp: AMP0 * Math.pow(10, -st.passo * i / 20), at, att: 0.03 });
          timer.push(setTimeout(() => { st.cur = i; parte4(); }, (at + 0.04) * 1000));
        });
        timer.push(setTimeout(() => { st.cur = -1; parte4(); }, (seq.length * 1.1 + 0.1) * 1000));
      }
      $('#d-passo').addEventListener('change', e => { st.passo = +e.target.value; parte4(); });
      $('#d-scala').addEventListener('click', () => suona([0, 1, 2, 3, 4, 5]));
      $('#d-coppia').addEventListener('click', () => suona([0, 1, 0, 1, 0, 1]));

      /* ---------- le parti ---------- */
      function disegnaParte() { [parte1, parte2, parte3, parte4][st.tab - 1](); }
      el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
        fermaTimer(); Suono.ferma();
        st.tab = +b.dataset.tab;
        el.querySelectorAll('[data-tab]').forEach(x => { const on = +x.dataset.tab === st.tab; x.className = on ? 'btn on' : 'btn grigio'; x.setAttribute('aria-pressed', on); });
        el.querySelectorAll('[data-parte]').forEach(x => { x.hidden = +x.dataset.parte !== st.tab; });
        disegnaParte();
      }));
      document.addEventListener('suono-fermo', fermaTimer);
      const smetti = Disegno.osserva(el, disegnaParte);
      parte1();
      return () => { fermaTimer(); document.removeEventListener('suono-fermo', fermaTimer); smetti(); };
    },
    calcoli: { somma, aDistanza }
  });
})();
