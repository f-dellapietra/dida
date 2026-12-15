/* Motore comune dei laboratori: suono (Web Audio) e piccoli aiuti per disegnare.
   Tutti i laboratori usano solo queste funzioni, così il pulsante «Ferma il suono»
   e il volume valgono ovunque. */
(function () {
  'use strict';
  let AC = null, master = null;
  const vivi = new Set();
  let volume = 0.8;
  const pulsante = () => document.getElementById('ferma');

  function ctx() {
    if (!AC) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) { alert('Questo browser non riproduce suoni sintetici. Provate con Chrome, Edge, Safari o Firefox aggiornati.'); return null; }
      AC = new C();
      master = AC.createGain();
      master.gain.value = volume;
      // un limitatore leggero evita distorsioni quando si sommano molte note
      const comp = AC.createDynamicsCompressor();
      comp.threshold.value = -6; comp.knee.value = 6; comp.ratio.value = 8;
      master.connect(comp).connect(AC.destination);
    }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  function registra(n, fine) {
    vivi.add(n);
    const b = pulsante(); if (b) b.classList.add('on');
    n.onended = () => { vivi.delete(n); if (!vivi.size && b) b.classList.remove('on'); };
  }
  function ferma() {
    vivi.forEach(n => { try { n.stop(); } catch (e) {} });
    vivi.clear();
    const b = pulsante(); if (b) b.classList.remove('on');
    document.dispatchEvent(new Event('suono-fermo'));
  }

  // onde periodiche con armoniche date (ampiezze dei seni)
  const cacheOnde = new Map();
  function onda(armoniche) {
    const a = ctx(); if (!a) return null;
    const k = armoniche.join(',');
    if (cacheOnde.has(k)) return cacheOnde.get(k);
    const re = new Float32Array(armoniche.length + 1), im = new Float32Array(armoniche.length + 1);
    armoniche.forEach((c, i) => { im[i + 1] = c; });
    const w = a.createPeriodicWave(re, im, { disableNormalization: false });
    cacheOnde.set(k, w); return w;
  }
  // timbri pronti: «corda» (armoniche che calano), «organo», «puro»
  const TIMBRI = {
    puro: null,
    corda: [1, .55, .35, .22, .14, .09, .06, .04],
    organo: [1, .5, .3, .12, .08, .05],
    morbido: [1, .25, .08]
  };

  /** Una nota. f in Hz, durata in secondi.
   *  o.amp (0-1), o.timbro ('puro','corda','organo','morbido' o array di armoniche),
   *  o.at (ritardo in s), o.att (attacco), o.smorza (true: decadimento esponenziale),
   *  o.pan (-1..1). Restituisce l'istante d'inizio (tempo del contesto). */
  function tono(f, dur, o = {}) {
    const a = ctx(); if (!a || !(f > 0)) return 0;
    const t = a.currentTime + 0.04 + (o.at || 0);
    const osc = a.createOscillator();
    const tim = Array.isArray(o.timbro) ? o.timbro : TIMBRI[o.timbro || 'puro'];
    if (tim) osc.setPeriodicWave(onda(tim)); else osc.type = 'sine';
    osc.frequency.setValueAtTime(f, t);
    const g = a.createGain();
    const amp = (o.amp == null ? 0.25 : o.amp);
    const att = o.att || 0.015;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(amp, 0.0002), t + att);
    if (o.smorza) g.gain.exponentialRampToValueAtTime(0.0002, t + dur);
    else { g.gain.setValueAtTime(amp, t + Math.max(att, dur - 0.08)); g.gain.linearRampToValueAtTime(0.0001, t + dur); }
    let nodo = g;
    if (o.pan && a.createStereoPanner) { const p = a.createStereoPanner(); p.pan.value = o.pan; g.connect(p); nodo = p; }
    osc.connect(g); nodo.connect(master);
    osc.start(t); osc.stop(t + dur + 0.05);
    registra(osc);
    return t;
  }
  /** Più note insieme (accordo o bicordo): l'ampiezza si divide fra le note. */
  function insieme(freqs, dur, o = {}) {
    const amp = (o.amp == null ? 0.3 : o.amp) / Math.sqrt(freqs.length);
    freqs.forEach(f => tono(f, dur, Object.assign({}, o, { amp })));
  }
  /** Note in fila: passo = distanza fra gli attacchi (s). */
  function fila(freqs, passo, dur, o = {}) {
    freqs.forEach((f, i) => { if (f) tono(f, dur || passo * 0.95, Object.assign({}, o, { at: (o.at || 0) + i * passo })); });
  }
  /** Un colpo percussivo (per i ritmi): forte=true per l'accento. */
  function colpo(at, o = {}) {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + 0.04 + (at || 0);
    const len = Math.floor(a.sampleRate * 0.12);
    const b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0);
    const f = o.f || (o.forte ? 900 : 1400);
    for (let i = 0; i < len; i++) {
      const s = i / a.sampleRate;
      d[i] = (Math.sin(2 * Math.PI * f * s) * 0.6 + (Math.random() * 2 - 1) * 0.4) * Math.exp(-s * (o.forte ? 38 : 55));
    }
    const src = a.createBufferSource(); src.buffer = b;
    const g = a.createGain(); g.gain.value = (o.amp || (o.forte ? 0.9 : 0.55));
    let nodo = g;
    if (o.pan && a.createStereoPanner) { const p = a.createStereoPanner(); p.pan.value = o.pan; g.connect(p); nodo = p; }
    src.connect(g); nodo.connect(master); src.start(t); registra(src);
  }
  /** Suona un campione già calcolato (Float32Array con valori in [-1,1]). */
  function campione(dati, sr, o = {}) {
    const a = ctx(); if (!a) return;
    const b = a.createBuffer(1, dati.length, sr || a.sampleRate);
    b.copyToChannel(dati, 0);
    const src = a.createBufferSource(); src.buffer = b;
    const g = a.createGain(); g.gain.value = (o.amp == null ? 0.6 : o.amp);
    src.connect(g).connect(master); src.start(a.currentTime + 0.04 + (o.at || 0)); registra(src);
    return src;
  }
  /** Rende in un buffer una funzione del tempo s(t) per una durata: utile per somme di sinusoidi. */
  function daFunzione(fn, dur, o = {}) {
    const a = ctx(); if (!a) return;
    const sr = a.sampleRate, n = Math.floor(sr * dur), d = new Float32Array(n);
    let max = 1e-9;
    for (let i = 0; i < n; i++) { d[i] = fn(i / sr); const m = Math.abs(d[i]); if (m > max) max = m; }
    const norm = o.normalizza === false ? 1 : 0.9 / max;
    const sf = Math.min(0.02, dur / 4) * sr;
    for (let i = 0; i < n; i++) {
      let e = 1; if (i < sf) e = i / sf; else if (i > n - sf) e = (n - i) / sf;
      d[i] *= norm * e;
    }
    return campione(d, sr, o);
  }
  function setVolume(v) { volume = v; if (master) master.gain.value = v; }

  /* ---------- aiuti per disegnare ---------- */
  // colore di una variabile CSS (rispetta il tema chiaro o scuro)
  function colore(nome, el) {
    const s = document.createElement('span');
    s.style.color = `var(${nome})`; (el || document.body).appendChild(s);
    const c = getComputedStyle(s).color; s.remove(); return c;
  }
  /** Prepara un canvas nitido sugli schermi ad alta densità.
   *  Restituisce {ctx, w, h} in pixel CSS. Altezza in px o rapporto (h<5 → h*larghezza). */
  function tela(canvas, h) {
    const w = canvas.clientWidth || canvas.parentNode.clientWidth || 600;
    const H = h < 5 ? Math.round(w * h) : (h || 300);
    const r = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * r); canvas.height = Math.round(H * r);
    canvas.style.height = H + 'px';
    const c = canvas.getContext('2d'); c.setTransform(r, 0, 0, r, 0, 0);
    c.font = '13px "Inter Tight", system-ui, sans-serif';
    return { ctx: c, w, h: H };
  }
  /** Ridisegna quando cambia la larghezza o il tema. Restituisce una funzione che smette. */
  function osserva(el, disegna) {
    const ro = new ResizeObserver(() => disegna()); ro.observe(el);
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const f = () => disegna(); mq.addEventListener('change', f);
    return () => { ro.disconnect(); mq.removeEventListener('change', f); };
  }
  const fmt = (x, d = 2) => Number(x).toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
  const fmtMax = (x, d = 3) => Number(x).toLocaleString('it-IT', { maximumFractionDigits: d });
  // frazioni: massimo comun divisore e semplificazione
  const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const cent = r => 1200 * Math.log2(r);

  window.LAB = window.LAB || {};
  /** Ogni laboratorio si registra così: registraLab({id, titolo, anno, breve, unita:[...], parole, monta(el){... return pulizia}}) */
  window.registraLab = o => { window.LAB[o.id] = o; };
  window.Suono = { ctx, tono, insieme, fila, colpo, campione, daFunzione, ferma, setVolume, onda, TIMBRI };
  window.Disegno = { colore, tela, osserva, fmt, fmtMax, mcd, cent };
})();
