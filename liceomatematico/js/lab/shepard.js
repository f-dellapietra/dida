/* Laboratorio «shepard» (Anno IV, opzione a4-shepard): la scala che sale per sempre.
   Ogni nota è la somma della stessa nota in nove ottave, f_k = 32,70 · 2^(k + s/12) Hz (k = 0, …, 8),
   ciascuna con un peso w(x) = exp(−(x − 4,5)²/(2σ²)), dove x = log₂(f/32,70) è la posizione in ottave.
   Dopo 12 passi le componenti sono di nuovo quelle di partenza. */
(function () {
  'use strict';
  const D = window.Disegno, S = window.Suono;
  const FONT = '14px "Inter Tight", Inter, system-ui, sans-serif';
  const PI2 = 2 * Math.PI, F0 = 32.703, K = 9, MU = 4.5;
  const NOMI = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  const ORGANO = [1, 0.5, 0.3, 0.12, 0.08, 0.05];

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
    id: 'shepard',
    titolo: 'La scala di Shepard',
    anno: 4,
    breve: 'Una scala che sembra salire per sempre e dopo dodici passi è identica a com\'era. Ogni nota è la stessa nota in tutte le ottave, pesata da una campana fissa.',
    unita: ['a4-shepard'],
    parole: 'Shepard, Risset, scala infinita, illusione, ottava, classe di altezza, periodicità, logaritmo, campana, inviluppo, percezione, Escher',
    monta(el) {
      el.innerHTML = `
        <div class="controlli">
          <button class="btn pieno" id="sh-via" aria-pressed="false">▶ Scala di Shepard</button>
          <button class="btn" id="sh-norm" aria-pressed="false">▶ Scala normale</button>
          <button class="btn" id="sh-uno">Un passo solo</button>
          <button class="btn grigio" id="sh-ferma">■ Ferma il suono</button>
        </div>
        <div class="controlli">
          <div class="campo"><label for="sh-passo">Durata di un passo</label><input id="sh-passo" type="range" min="0.25" max="1" step="0.05" value="0.5"><output id="sh-opasso"></output></div>
          <div class="campo"><label for="sh-sig">Larghezza della campana σ (ottave)</label><input id="sh-sig" type="range" min="0.5" max="3" step="0.1" value="1.5"><output id="sh-osig"></output></div>
        </div>
        <div class="controlli">
          <button class="btn on" id="sh-su" aria-pressed="true">Sale</button>
          <button class="btn grigio" id="sh-giu" aria-pressed="false">Scende</button>
          <button class="btn grigio" id="sh-camp" aria-pressed="false">Togli la campana</button>
        </div>
        <div class="lettura" id="sh-lett" aria-live="polite"></div>
        <p class="mini muted" id="sh-cap"></p>
        <canvas id="sh-c" aria-label="Le componenti della nota sulla scala delle ottave, con la campana"></canvas>`;

      const $ = s => el.querySelector(s);
      let C = tavolozza(el);
      const passoi = $('#sh-passo'), sigi = $('#sh-sig');
      let modo = 'shepard', dir = 1, campana = true, passo = 0, fatti = 0, timer = 0, gira = false;
      const sig = () => Number(sigi.value), dt = () => Number(passoi.value);
      const peso = x => (campana ? Math.exp(-(x - MU) * (x - MU) / (2 * sig() * sig())) : 1);
      const comp = s => Array.from({ length: K }, (_, k) => { const x = k + s / 12; return { x, f: F0 * Math.pow(2, x), w: peso(x) }; });
      // la scala normale: un suono d'organo da Do4 a Si4 e di nuovo Do4 (scendendo: da Do5 a Do♯4 e di nuovo Do5)
      const nota = s => 261.63 * Math.pow(2, (dir > 0 || s > 0 ? s : 12) / 12);

      function letture() {
        $('#sh-opasso').textContent = D.fmtMax(dt(), 2) + ' s';
        $('#sh-osig').textContent = D.fmtMax(sig(), 1);
        const L = $('#sh-lett'), nm = NOMI[passo];
        if (modo === 'shepard') {
          const ott = Math.floor(fatti / 12), r = fatti % 12;
          L.innerHTML = `Nota <b>${nm}</b> (passo ${passo} del ciclo di 12). Passi fatti: <b>${fatti}</b>${fatti >= 12 ? `, cioè ${ott} ottav${ott === 1 ? 'a' : 'e'} e ${r} semiton${r === 1 ? 'o' : 'i'} ${dir > 0 ? 'più su' : 'più giù'} della partenza` : ''}. ` +
            (fatti >= 12 ? `Eppure le componenti sono esattamente quelle del passo ${passo}: il suono è lo stesso.` : 'Dopo 12 passi le componenti torneranno quelle di partenza.') +
            (campana ? '' : '<br>Senza campana tutte le ottave pesano uguale: al giro del ciclo una componente acuta sparisce di colpo e una grave compare dal nulla, e il salto si sente.');
        } else {
          L.innerHTML = `Scala normale: <b>${nm}</b>, ${D.fmtMax(nota(passo), 1)} Hz. ${dir > 0 ? 'Dopo il Si torna al Do di partenza, un\'ottava sotto' : 'Dopo il Do♯ torna al Do di partenza, un\'ottava sopra'}: il salto indietro si sente.`;
        }
        $('#sh-cap').textContent = modo === 'shepard'
          ? 'Ogni asta è una componente della nota, sulla scala delle ottave (a ogni tacca la frequenza raddoppia); l\'altezza dell\'asta è il suo peso. Tratteggiata la campana.'
          : 'Le aste sono le armoniche della nota della scala normale: tutte salgono insieme, e dopo 12 passi tornano indietro di un\'ottava.';
      }

      function disegna() {
        const { ctx: g, w, h } = D.tela($('#sh-c'), 250);
        g.font = FONT;
        const largo = w >= 560, rc = largo ? 46 : 0;
        const m = 12, x0 = m + 4, x1 = w - m - (largo ? 2 * rc + 24 : 0), base = h - 28, top = 18;
        const X = x => x0 + (x1 - x0) * x / K, Y = v => base - (base - top) * v;
        // tacche delle ottave
        g.strokeStyle = C.line; g.lineWidth = 1; g.fillStyle = C.mute; g.textAlign = 'center';
        g.beginPath(); g.moveTo(x0, base + 0.5); g.lineTo(x1, base + 0.5); g.stroke();
        for (let k = 0; k <= K; k++) {
          g.beginPath(); g.moveTo(X(k), base); g.lineTo(X(k), base + 5); g.stroke();
          if (k % (largo ? 1 : 2) === 0) g.fillText(D.fmtMax(F0 * Math.pow(2, k), 0), X(k), h - 8);
        }
        g.textAlign = 'right'; g.fillText('Hz', x1, top - 4);
        // la campana
        if (modo === 'shepard') {
          g.strokeStyle = C.mute; g.setLineDash([5, 4]); g.lineWidth = 1.5; g.beginPath();
          for (let i = 0; i <= 200; i++) { const x = K * i / 200, y = Y(peso(x)); i ? g.lineTo(X(x), y) : g.moveTo(X(x), y); }
          g.stroke(); g.setLineDash([]);
          comp(passo).forEach(c => {
            g.strokeStyle = C.col; g.lineWidth = 5; g.beginPath(); g.moveTo(X(c.x), base); g.lineTo(X(c.x), Y(c.w)); g.stroke();
            g.fillStyle = C.col; g.beginPath(); g.arc(X(c.x), Y(c.w), 5, 0, PI2); g.fill();
          });
        } else {
          const xf = Math.log2(nota(passo) / F0);
          ORGANO.forEach((a, i) => {
            const x = xf + Math.log2(i + 1); if (x > K) return;
            g.strokeStyle = i ? C.mute : C.col; g.lineWidth = 5; g.beginPath(); g.moveTo(X(x), base); g.lineTo(X(x), Y(a)); g.stroke();
          });
        }
        // l'orologio delle 12 note: la retta delle altezze avvolta su un cerchio
        if (largo) {
          const cx = w - m - rc - 4, cy = top + rc + 30;
          g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, rc, 0, PI2); g.stroke();
          for (let i = 0; i < 12; i++) {
            const a = -Math.PI / 2 + PI2 * i / 12, on = i === passo;
            g.fillStyle = on ? C.col : C.mute; g.beginPath(); g.arc(cx + rc * Math.cos(a), cy + rc * Math.sin(a), on ? 8 : 4, 0, PI2); g.fill();
          }
          g.fillStyle = C.ink; g.textAlign = 'center'; g.fillText(NOMI[passo], cx, cy + 5);
        }
      }

      function suonaPasso() {
        const d = dt() * 1.0 + 0.08; // un poco più lungo del passo: le note si danno il cambio senza silenzi
        if (modo === 'shepard') {
          const cs = comp(passo).filter(c => c.w > 0.01), tot = cs.reduce((a, c) => a + c.w, 0);
          cs.forEach(c => S.tono(c.f, d, { amp: 0.26 * c.w / tot, att: 0.02 }));
        } else S.tono(nota(passo), d, { amp: 0.25, timbro: 'organo', att: 0.02 });
      }
      function avanza() { passo = (passo + dir + 12) % 12; fatti++; }

      function tic() {
        if (!gira) return;
        suonaPasso(); letture(); disegna();
        avanza();
        timer = setTimeout(tic, dt() * 1000);
      }
      function ferma() {
        gira = false; clearTimeout(timer); timer = 0;
        ['#sh-via', '#sh-norm'].forEach(id => { const b = $(id); b.setAttribute('aria-pressed', 'false'); b.classList.remove('on'); });
        $('#sh-via').textContent = '▶ Scala di Shepard'; $('#sh-norm').textContent = '▶ Scala normale';
      }
      function avvia(m, b) {
        const giaQuesto = gira && modo === m;
        S.ferma(); ferma();
        if (giaQuesto) return;
        if (modo !== m) { passo = 0; fatti = 0; }
        modo = m; gira = true;
        b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); b.textContent = '■ Ferma';
        tic();
      }
      $('#sh-via').addEventListener('click', e => avvia('shepard', e.currentTarget));
      $('#sh-norm').addEventListener('click', e => avvia('normale', e.currentTarget));
      $('#sh-uno').addEventListener('click', () => { if (gira) return; suonaPasso(); letture(); disegna(); avanza(); });
      $('#sh-ferma').addEventListener('click', () => S.ferma());
      const direzione = d => {
        dir = d;
        $('#sh-su').className = d > 0 ? 'btn on' : 'btn grigio'; $('#sh-su').setAttribute('aria-pressed', String(d > 0));
        $('#sh-giu').className = d < 0 ? 'btn on' : 'btn grigio'; $('#sh-giu').setAttribute('aria-pressed', String(d < 0));
        fatti = 0; letture();
      };
      $('#sh-su').addEventListener('click', () => direzione(1));
      $('#sh-giu').addEventListener('click', () => direzione(-1));
      $('#sh-camp').addEventListener('click', e => {
        campana = !campana;
        e.currentTarget.textContent = campana ? 'Togli la campana' : 'Rimetti la campana';
        e.currentTarget.setAttribute('aria-pressed', String(!campana));
        letture(); disegna();
      });
      passoi.addEventListener('input', letture);
      sigi.addEventListener('input', () => { letture(); disegna(); });

      const quandoFermo = () => ferma();
      document.addEventListener('suono-fermo', quandoFermo);
      const smetti = osservaTutto(el, () => { C = tavolozza(el); disegna(); });
      letture(); disegna();
      return () => { ferma(); smetti(); document.removeEventListener('suono-fermo', quandoFermo); };
    }
  });
})();
