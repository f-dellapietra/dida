/* Laboratorio «Dalla misura alla retta»: una tabella di misure, una trasformazione, la retta dei minimi quadrati. */
(function () {
  'use strict';
  // Dati di esempio, inventati per provare lo strumento (con piccoli errori di misura simulati).
  const ESEMPI = {
    tubi: { nome: 'Tubi sonori chiusi a un\'estremità: lunghezza e frequenza', x: ['L', 'm'], y: ['f', 'Hz'],
      dati: [[0.2, 409], [0.3, 277], [0.4, 209], [0.5, 167], [0.6, 140], [0.7, 120], [0.8, 106], [0.9, 95], [1.0, 85]] },
    corda: { nome: 'Una corda accorciata: lunghezza e frequenza', x: ['L', 'm'], y: ['f', 'Hz'],
      dati: [[0.6, 195], [0.55, 215], [0.5, 236], [0.45, 262], [0.4, 292], [0.35, 336], [0.3, 394], [0.25, 465], [0.2, 586]] },
    riverbero: { nome: 'Il riverbero di un palloncino: tempo e livello', x: ['t', 's'], y: ['livello', 'dB'],
      dati: [[0, 86.5], [0.03, 85], [0.06, 82.5], [0.09, 81.8], [0.12, 79], [0.15, 78.2], [0.18, 76.1], [0.21, 73.9], [0.24, 70], [0.27, 69.6], [0.3, 68]] },
    mersenne: { nome: 'Mersenne: peso appeso alla corda e frequenza', x: ['P', 'kg'], y: ['f', 'Hz'],
      dati: [[0.5, 69], [1, 97], [1.5, 119], [2, 137], [3, 168], [4, 198], [5, 217], [6, 240]] },
    vuota: { nome: 'I vostri dati (tabella vuota)', x: ['x', ''], y: ['y', ''], dati: [] }
  };
  const TRASF = {
    nessuna: { nome: 'nessuna: y contro x', fx: x => x, fy: y => y, ex: (n) => n, ey: (n) => n },
    inv: { nome: '1/y contro x', fx: x => x, fy: y => 1 / y, ex: n => n, ey: n => `1/${n}` },
    loglog: { nome: 'log y contro log x', fx: Math.log10, fy: Math.log10, ex: n => `log ${n}`, ey: n => `log ${n}` },
    logy: { nome: 'log y contro x', fx: x => x, fy: Math.log10, ex: n => n, ey: n => `log ${n}` }
  };
  /** Retta dei minimi quadrati y = m x + q e coefficiente r². */
  function regressione(P) {
    const n = P.length; if (n < 2) return null;
    let sx = 0, sy = 0; P.forEach(([x, y]) => { sx += x; sy += y; });
    const mx = sx / n, my = sy / n;
    let sxx = 0, sxy = 0, syy = 0; P.forEach(([x, y]) => { sxx += (x - mx) ** 2; sxy += (x - mx) * (y - my); syy += (y - my) ** 2; });
    if (!sxx) return null;
    const m = sxy / sxx, q = my - m * mx;
    return { m, q, r2: syy ? sxy * sxy / (sxx * syy) : 1, n };
  }
  const leggi = s => { const v = parseFloat(String(s).trim().replace(',', '.')); return Number.isFinite(v) ? v : null; };
  function passoBello(r) { const e = Math.pow(10, Math.floor(Math.log10(r))), f = r / e; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e; }

  registraLab({
    id: 'retta',
    titolo: 'Dalla misura alla retta',
    anno: 2,
    breve: 'Si inseriscono le misure in una tabella, si sceglie come trasformarle (1/y, logaritmi) finché i punti stanno su una retta, e dalla pendenza e dall\'intercetta si legge la fisica.',
    unita: ['a2-6', 'a3-2', 'a3-mersenne', 'a3-xilofono'],
    parole: 'regressione lineare, minimi quadrati, retta, pendenza, intercetta, r², tubi sonori, velocità del suono, correzione d\'estremità, grafico log-log, esponente, legge di potenza, Mersenne, riverbero, T60, dati di esempio',
    monta(el) {
      el.innerHTML = `
        <div class="controlli">
          <div class="campo"><label for="t-es">Dati</label><select id="t-es">${Object.entries(ESEMPI).map(([k, e]) => `<option value="${k}">${k === 'vuota' ? e.nome : 'Dati di esempio · ' + e.nome}</option>`).join('')}</select></div>
          <div class="campo"><label for="t-tr">Trasformazione</label><select id="t-tr">${Object.entries(TRASF).map(([k, t]) => `<option value="${k}">${t.nome}</option>`).join('')}</select></div>
        </div>
        <p class="mini muted" id="t-avviso"></p>
        <div class="tabella"><table class="dati" id="t-tab"></table></div>
        <div class="controlli">
          <button class="btn grigio" id="t-agg">+ Aggiungi una riga</button>
          <button class="btn grigio" id="t-svuota">Svuota la tabella</button>
        </div>
        <div id="t-tela"></div>
        <div class="controlli">
          <button class="btn pieno" id="t-retta">Calcola la retta</button>
          <div class="campo" id="t-ctubo" hidden><label for="t-tubo">Il tubo è</label><select id="t-tubo"><option value="4">chiuso a un'estremità (percosso con il palmo)</option><option value="2">aperto alle due estremità</option></select></div>
        </div>
        <div class="lettura" id="t-lett" aria-live="polite"></div>`;
      const $ = s => el.querySelector(s);
      const st = { es: 'tubi', righe: [], retta: false };
      const tela = $('#t-tela');
      const E = () => ESEMPI[st.es], TR = () => TRASF[st.tr];
      const fmt = Disegno.fmtMax;

      function caricaEsempio(k) {
        st.es = k; st.retta = false; st.tr = 'nessuna'; $('#t-tr').value = st.tr;
        st.righe = E().dati.map(([x, y]) => [String(x).replace('.', ','), String(y).replace('.', ',')]);
        if (!st.righe.length) for (let i = 0; i < 5; i++) st.righe.push(['', '']);
        $('#t-avviso').textContent = k === 'vuota' ? 'Scrivete le vostre misure: x nella prima colonna, y nella seconda. Le virgole vanno bene.'
          : 'Dati di esempio, inventati per provare lo strumento: non sono misure vere. Sostituiteli con quelle della classe.';
        tabella(); aggiorna();
      }
      function tabella() {
        const e = E(), u = s => s[1] ? ` (${s[1]})` : '';
        $('#t-tab').innerHTML = `<thead><tr><th>${e.x[0]}${u(e.x)}</th><th>${e.y[0]}${u(e.y)}</th><th><span class="sr">togli</span></th></tr></thead><tbody>`
          + st.righe.map((r, i) => `<tr><td><input type="text" inputmode="decimal" size="7" data-i="${i}" data-j="0" value="${r[0]}" aria-label="${e.x[0]}, riga ${i + 1}"></td>`
            + `<td><input type="text" inputmode="decimal" size="7" data-i="${i}" data-j="1" value="${r[1]}" aria-label="${e.y[0]}, riga ${i + 1}"></td>`
            + `<td><button class="btn grigio piccolo" data-togli="${i}" aria-label="Togli la riga ${i + 1}">×</button></td></tr>`).join('') + '</tbody>';
      }
      $('#t-tab').addEventListener('input', e => { const t = e.target; if (t.dataset && t.dataset.i != null) { st.righe[+t.dataset.i][+t.dataset.j] = t.value; aggiorna(); } });
      $('#t-tab').addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-togli]'); if (b) { st.righe.splice(+b.dataset.togli, 1); tabella(); aggiorna(); } });
      $('#t-agg').addEventListener('click', () => { st.righe.push(['', '']); tabella(); aggiorna(); const u = el.querySelectorAll('#t-tab input'); if (u.length) u[u.length - 2].focus(); });
      $('#t-svuota').addEventListener('click', () => { st.righe = [['', ''], ['', ''], ['', '']]; st.retta = false; tabella(); aggiorna(); });
      $('#t-es').addEventListener('change', e => caricaEsempio(e.target.value));
      $('#t-tr').addEventListener('change', e => { st.tr = e.target.value; aggiorna(); });
      $('#t-retta').addEventListener('click', () => { st.retta = true; aggiorna(); });
      $('#t-tubo').addEventListener('change', aggiorna);

      function punti() {
        const t = TR(); let esclusi = 0; const P = [];
        st.righe.forEach(([a, b]) => {
          const x = leggi(a), y = leggi(b);
          if (x == null || y == null) return;
          const X = t.fx(x), Y = t.fy(y);
          if (Number.isFinite(X) && Number.isFinite(Y)) P.push([X, Y]); else esclusi++;
        });
        return { P, esclusi };
      }
      function disegna(P, R) {
        const W = Math.max(260, Math.round(tela.clientWidth || 600)), H = Math.round(Math.min(420, Math.max(250, W * 0.6)));
        const m = { l: 64, r: 16, t: 18, b: 46 };
        const e = E(), t = TR();
        let s = '';
        if (P.length < 1) {
          s = `<rect x="0" y="0" width="${W}" height="${H}" fill="var(--bg)"/><text x="${W / 2}" y="${H / 2}" text-anchor="middle" font-size="15" fill="var(--mute)">Servono almeno due punti</text>`;
        } else {
          let x0 = Math.min(...P.map(p => p[0])), x1 = Math.max(...P.map(p => p[0]));
          let y0 = Math.min(...P.map(p => p[1])), y1 = Math.max(...P.map(p => p[1]));
          // la retta deve vedersi anche vicino a x = 0 quando l'intercetta conta (tubi)
          if (st.es === 'tubi' && st.tr === 'inv' && x0 > 0) x0 = 0;
          if (R) { [x0, x1].forEach(x => { const y = R.m * x + R.q; y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); }
          if (x1 === x0) { x0 -= 1; x1 += 1; } if (y1 === y0) { y0 -= 1; y1 += 1; }
          const px = passoBello((x1 - x0) / 5), py = passoBello((y1 - y0) / 5);
          x0 = Math.floor(x0 / px) * px; x1 = Math.ceil(x1 / px) * px; y0 = Math.floor(y0 / py) * py; y1 = Math.ceil(y1 / py) * py;
          const X = x => m.l + (W - m.l - m.r) * (x - x0) / (x1 - x0), Y = y => m.t + (H - m.t - m.b) * (y1 - y) / (y1 - y0);
          const dec = p => Math.max(0, -Math.floor(Math.log10(p) + 1e-9));
          s += `<rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="var(--bg)" stroke="var(--line)"/>`;
          for (let x = x0; x <= x1 + px / 2; x += px) s += `<line x1="${X(x).toFixed(1)}" y1="${m.t}" x2="${X(x).toFixed(1)}" y2="${H - m.b}" stroke="var(--line)"/><text x="${X(x).toFixed(1)}" y="${H - m.b + 17}" text-anchor="middle" font-size="12.5" fill="var(--mute)">${fmt(x, dec(px))}</text>`;
          for (let y = y0; y <= y1 + py / 2; y += py) s += `<line x1="${m.l}" y1="${Y(y).toFixed(1)}" x2="${W - m.r}" y2="${Y(y).toFixed(1)}" stroke="var(--line)"/><text x="${m.l - 5}" y="${Y(y).toFixed(1)}" text-anchor="end" dominant-baseline="central" font-size="12.5" fill="var(--mute)">${fmt(y, dec(py))}</text>`;
          const u = s2 => s2[1] && st.tr === 'nessuna' ? ` (${s2[1]})` : '';
          s += `<text x="${W - m.r}" y="${H - 6}" text-anchor="end" font-size="13" fill="var(--ink)">${t.ex(e.x[0])}${u(e.x)}</text>`;
          s += `<text x="${m.l + 4}" y="${m.t + 14}" font-size="13" fill="var(--ink)">${t.ey(e.y[0])}${u(e.y)}</text>`;
          if (R) s += `<line x1="${X(x0).toFixed(1)}" y1="${Y(R.m * x0 + R.q).toFixed(1)}" x2="${X(x1).toFixed(1)}" y2="${Y(R.m * x1 + R.q).toFixed(1)}" stroke="var(--a4)" stroke-width="2.5"/>`;
          P.forEach(([x, y]) => { s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5.5" fill="var(--col)" stroke="var(--bg)" stroke-width="1.5"/>`; });
        }
        tela.innerHTML = `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafico dei punti${R ? ' con la retta dei minimi quadrati' : ''}" font-family="Inter Tight, system-ui, sans-serif">${s}</svg>`;
      }
      // quattro cifre significative, con il segno meno tipografico
      const sci = v => {
        const a = Math.abs(v); let s;
        if (a !== 0 && (a < 0.01 || a >= 1e5)) { const e = Math.floor(Math.log10(a)); s = `${Disegno.fmtMax(Number((v / Math.pow(10, e)).toPrecision(4)), 3)}·10<sup>${String(e).replace('-', '−')}</sup>`; }
        else s = Disegno.fmtMax(Number(v.toPrecision(4)), 6);
        return s.replace(/^-/, '−');
      };
      function lettura(P, esclusi, R) {
        const L = $('#t-lett'), e = E();
        $('#t-ctubo').hidden = !(st.es === 'tubi' && st.tr === 'inv' && st.retta);
        let t = `${P.length} punt${P.length === 1 ? 'o' : 'i'} nel grafico.`;
        if (esclusi) t += ` ${esclusi} ${esclusi === 1 ? 'riga esclusa' : 'righe escluse'}: il logaritmo vuole numeri positivi e 1/y vuole y diverso da zero.`;
        if (!st.retta) { L.innerHTML = t + ' Prima di calcolare: i punti stanno su una retta? Se sì, dove passerebbe?'; return; }
        if (!R) { L.innerHTML = t + ' Per la retta servono almeno due punti con x diverse.'; return; }
        t += `<br>Retta dei minimi quadrati: ${TR().ey(e.y[0])} = <b>${sci(R.m)}</b> · ${TR().ex(e.x[0])} ${R.q < 0 ? '−' : '+'} <b>${sci(Math.abs(R.q))}</b>. r² = <b>${Disegno.fmt(R.r2, 4)}</b>.`;
        let f = '';
        if (st.tr === 'loglog') f = `Su carta log-log la pendenza è l'esponente: ${e.y[0]} ≈ ${sci(Math.pow(10, R.q))} · ${e.x[0]}<sup>${Disegno.fmt(R.m, 2).replace('-', '−')}</sup>.`
          + (Math.abs(R.m - 0.5) < 0.06 ? ' L\'esponente è vicino a 1/2: una radice quadrata.' : Math.abs(R.m + 1) < 0.06 ? ' L\'esponente è vicino a −1: proporzionalità inversa.' : Math.abs(R.m + 2) < 0.12 ? ' L\'esponente è vicino a −2.' : '');
        else if (st.tr === 'logy') f = `Con log y su x la retta dice che ${e.y[0]} ≈ ${sci(Math.pow(10, R.q))} · 10<sup>${Disegno.fmt(R.m, 3).replace('-', '−')}·${e.x[0]}</sup>: quando ${e.x[0]} cresce di 1, ${e.y[0]} si moltiplica per ${sci(Math.pow(10, R.m))}.`;
        if (st.es === 'corda' && st.tr === 'loglog' && Math.abs(R.m + 1) < 0.06) f += ` Per la corda f = v/(2L): la costante è v/2, quindi v ≈ 2 · ${sci(Math.pow(10, R.q))} ≈ <b>${Disegno.fmt(2 * Math.pow(10, R.q), 0)} m/s</b>.`;
        if (st.es === 'tubi' && st.tr === 'inv') {
          const k = +$('#t-tubo').value, c = k / R.m, dL = R.q / R.m;
          f = `Per il tubo ${k === 4 ? 'chiuso a un\'estremità 1/f = 4(L + ΔL)/c' : 'aperto 1/f = 2(L + ΔL)/c'}. Dalla pendenza: c = ${k}/m ≈ <b>${Disegno.fmt(c, 0)} m/s</b>, la velocità del suono. `
            + `Dall'intercetta: ΔL = q/m ≈ <b>${Disegno.fmt(dL * 100, 1)} cm</b>, la correzione d'estremità (ci si aspetta circa ${k === 4 ? '0,61' : '1,22'} volte il raggio del tubo).`;
        }
        if (st.es === 'corda' && st.tr === 'inv') f = `Per la corda 1/f = 2L/v: dalla pendenza v = 2/m ≈ <b>${Disegno.fmt(2 / R.m, 0)} m/s</b>, la velocità delle onde sulla corda. L'intercetta dovrebbe essere vicina a zero.`;
        if (st.es === 'riverbero' && st.tr === 'nessuna') f = R.m < 0 ? `Il livello scende di ${Disegno.fmt(-R.m, 1)} dB al secondo: per scendere di 60 dB servono T<sub>60</sub> = 60/${Disegno.fmt(-R.m, 1)} ≈ <b>${Disegno.fmt(-60 / R.m, 2)} s</b>.` : 'Il livello non scende: controllate i dati.';
        if (!f && st.tr === 'nessuna' && R.r2 < 0.995 && st.es !== 'riverbero') f = 'Guardate dove stanno i punti rispetto alla retta: se al centro stanno da una parte e agli estremi dall\'altra, la legge è una curva. Provate un\'altra trasformazione.';
        L.innerHTML = t + (f ? '<br>' + f : '');
      }
      function aggiorna() {
        const { P, esclusi } = punti();
        const R = st.retta ? regressione(P) : null;
        disegna(P, R); lettura(P, esclusi, R);
      }
      const smetti = Disegno.osserva(el, aggiorna);
      caricaEsempio('tubi');
      return () => smetti();
    },
    calcoli: { regressione, ESEMPI }
  });
})();
