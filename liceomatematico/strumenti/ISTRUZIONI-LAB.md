# Come si scrive un laboratorio dell'atlante

Un laboratorio è una pagina interattiva che il docente proietta in classe, con le casse dell'aula: si muovono cursori, si fanno previsioni, si ascolta, si vede un grafico che cambia. Deve funzionare al primo colpo davanti a trenta studenti, su un portatile qualunque e anche su un telefono.

Leggete prima `strumenti/ISTRUZIONI-PAGINE.md` (stile, fatti, elenco degli identificativi): valgono anche qui per tutti i testi.

## Due file per laboratorio

1. `js/lab/<id>.js`, il codice. Si registra così:

```js
registraLab({
  id: 'ritmi',                     // identificativo fisso (vedi l'elenco in ISTRUZIONI-PAGINE §5)
  titolo: 'Ritmi euclidei',
  anno: 2,
  breve: 'Una frase: che cosa si fa e che cosa si scopre.',
  unita: ['a2-3'],                 // gli incontri che lo usano
  parole: 'parole chiave per la ricerca',
  monta(el) {                      // el è il riquadro vuoto in cui costruire il laboratorio
    el.innerHTML = `...`;          // HTML del laboratorio
    // ... ascoltatori di eventi, disegno ...
    return () => { /* pulizia: fermare timer, animazioni, osservatori */ };
  }
});
```

   Tutto dentro una funzione immediata `(function(){ 'use strict'; … })();`, senza variabili globali. Niente librerie esterne.

2. `sorgenti/lab/<id>.html`, il testo per il docente sotto il laboratorio: che cosa mostra, come usarlo in classe passo per passo (che cosa chiedere di prevedere prima di premere, che cosa far notare), la matematica che c'è sotto in breve, eventuali limiti della simulazione. 300-700 parole, con `<h2>` per le sezioni (per esempio «Come usarlo in classe», «Che cosa c'è sotto», «Attenzione»). Il file comincia con un commento vuoto `<!-- -->` e poi l'HTML. Stesse regole di stile delle pagine; matematica con `\( \)` e `\[ \]`.

## Il motore comune (`js/suono.js`)

Suono (Web Audio; il primo suono parte solo dopo un clic, perché così vogliono i browser):
- `Suono.tono(f, durata, {amp, timbro, at, att, smorza, pan})`: una nota. `timbro`: `'puro'` (seno), `'corda'`, `'organo'`, `'morbido'` o un array di ampiezze delle armoniche. `at` = ritardo in secondi; `smorza: true` = decadimento esponenziale (suono pizzicato).
- `Suono.insieme([f1, f2, …], durata, opz)`: note simultanee (l'ampiezza si divide).
- `Suono.fila([f1, f2, …], passo, durata, opz)`: note in successione.
- `Suono.colpo(at, {forte, f, amp, pan})`: un colpo percussivo (per i ritmi).
- `Suono.campione(Float32Array, sampleRate, {amp, at})`: suona un campione calcolato (Karplus-Strong, aliasing…).
- `Suono.daFunzione(t => …, durata, {normalizza})`: suona una funzione del tempo (somme di sinusoidi, battimenti).
- `Suono.ferma()`: ferma tutto. In basso a destra compare da solo un pulsante «Ferma il suono» mentre qualcosa suona. Quando si cambia pagina tutto si ferma da sé; se il laboratorio ha un ciclo (un ritmo che si ripete), ascoltate l'evento `document.addEventListener('suono-fermo', …)` per fermare anche il ciclo, e toglietelo nella funzione di pulizia.
- `Suono.ctx()`: il contesto audio, se serve qualcosa di speciale (per esempio programmare colpi con `ctx().currentTime`).

Disegno:
- `Disegno.tela(canvas, h)`: prepara un `<canvas>` nitido; `h` in pixel o, se minore di 5, come rapporto altezza/larghezza. Restituisce `{ctx, w, h}` in pixel CSS. Va richiamata a ogni ridisegno (gestisce il ridimensionamento).
- `Disegno.osserva(el, disegna)`: richiama `disegna()` quando cambia la larghezza o il tema; restituisce la funzione che smette (da chiamare nella pulizia).
- `Disegno.colore('--col')`: il colore di una variabile CSS, per disegnare nel canvas con i colori del tema (chiaro o scuro). Variabili utili: `--ink` (testo), `--mute` (grigio), `--line` (righe sottili), `--soft` (fondo tenue), `--bg` (fondo), `--col` (il colore dell'anno), `--a1`…`--a4`, `--ok`, `--warn`.
- `Disegno.fmt(x, cifre)`: numero all'italiana con la virgola; `Disegno.fmtMax(x, cifre)`; `Disegno.mcd(a, b)`; `Disegno.cent(rapporto)`.
- In alternativa al canvas si può usare SVG costruito come stringa (`<svg class="graf" viewBox=…>`), con colori `var(--…)` direttamente negli attributi: si adatta da solo al tema.

## Classi CSS da usare (già definite in `css/atlante.css`)

- `<div class="controlli">` contiene i comandi; ogni comando in `<div class="campo"><label for=…>Etichetta</label><input type="range" …><output>…</output></div>`.
- Pulsanti: `<button class="btn">`, `class="btn pieno"` per l'azione principale, `class="btn grigio"` per le secondarie, `class="btn on"` per uno stato attivo.
- `<div class="lettura">` per i numeri letti (con `<b>` per i valori importanti).
- `<canvas>` e `<svg class="graf">` prendono la larghezza del riquadro.
- Tabelle: `<div class="tabella"><table class="dati">`.
- Niente stili in linea, salvo dimensioni o posizioni calcolate.

## Regole di progetto

- **Prima la previsione, poi il suono.** Dove ha senso, il laboratorio invita a prevedere (un pulsante «Mostra» che svela il risultato, un risultato nascosto finché non si ascolta).
- I numeri mostrati devono essere esatti (frazioni quando sono frazioni) e coerenti con le pagine degli incontri. Ogni formula usata va controllata: scrivete le stesse funzioni in Python o in `jsc` e verificate alcuni valori noti (per esempio E(3,8) = x··x··x·, comma pitagorico 23,46 cent, aliasing di 5 kHz a 8 kHz → 3 kHz).
- Volume prudente (ampiezze ≤ 0,3); niente suoni che partono da soli; ogni ciclo si ferma con «Ferma il suono».
- Deve funzionare a 360 px di larghezza: i comandi vanno a capo, i grafici si restringono.
- Accessibilità minima: etichette `<label>` collegate, pulsanti veri (`<button>`), testi alternativi dove serve.
- Prestazioni: niente calcoli pesanti a ogni movimento del mouse; per i suoni calcolati, durate brevi (≤ 3 s).

## Verifica obbligatoria (dentro `sito-docenti/`)

```
sh strumenti/controlla-js.sh        # sintassi di tutti i file JavaScript (deve dire «sintassi corretta» per i vostri)
python3 strumenti/genera.py         # nessun ERRORE
python3 strumenti/stile.py sorgenti/lab/<id>.html
```

Potete eseguire le parti di calcolo con `jsc` (`/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc file.js`, con `print(...)`) per controllarle. **Non usate il browser**: la prova nel browser la fa chi coordina. Nel rapporto finale (massimo 300 parole) dite che cosa fa ogni laboratorio, che cosa avete verificato e come, e che cosa andrebbe controllato a occhio o a orecchio nel browser.
