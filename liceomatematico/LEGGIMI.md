# Matematica e Musica · atlante per i docenti

Il sito per i docenti delle scuole che svolgono il modulo *Matematica e Musica* del Liceo Matematico (DM 104/2026), dalla prima alla quarta. Pubblicato in `f-dellapietra/dida`, cartella `liceomatematico/`, all'indirizzo https://f-dellapietra.github.io/dida/liceomatematico/.

## Che cosa contiene

- una mappa dei quattro anni disegnata come una partitura: ogni anno è un pentagramma, ogni incontro una nota (piena per il percorso consigliato, vuota per le opzioni);
- una pagina per ogni anno e una per ogni incontro: la domanda per la classe, la conduzione con i minuti, la matematica per il docente, la scheda per la classe da stampare, gli errori tipici degli studenti, esercizi con le soluzioni a scomparsa, i materiali;
- i laboratori: suoni e simulazioni da proiettare (Anno I nella pagina `anno1/suoni-anno1.html`, gli altri in `js/lab/`);
- le pagine di servizio: il progetto, come usare l'atlante, esperimenti, materiali, valutare, glossario, cronologia, bibliografia; tutti gli esercizi raccolti per anno;
- i PDF dell'Anno I (fascicolo, schede con soluzioni, verifica) e del catalogo di esperimenti, in `pdf/`.

I docenti possono segnare un incontro come «svolto in classe» e scrivere le proprie note: restano solo nel loro browser.

## Come è fatto

Una sola pagina (`index.html`) con indirizzi a cancelletto (`#/u/a1-5`, `#/lab/ritmi`, `#/p/esperimenti`…). Funziona anche aprendo il file con un doppio clic, senza server; servono solo i caratteri e KaTeX, caricati dalla rete.

| file o cartella | che cos'è |
|---|---|
| `sorgenti/unita/<id>.html` | un frammento HTML per incontro, con un'intestazione di campi (anno, ordine, titolo, durata, laboratori…) |
| `sorgenti/anni/annoN.html` | intestazione e introduzione di ogni anno |
| `sorgenti/pagine/<nome>.html` | le pagine di servizio |
| `sorgenti/lab/<id>.html` | il testo per il docente sotto ogni laboratorio |
| `js/lab/<id>.js` | il codice dei laboratori |
| `js/suono.js` | il motore comune del suono (Web Audio) e del disegno |
| `js/app.js` | mappa, pagine, ricerca, note del docente |
| `js/dati.js`, `index.html` | **generati**: non si modificano a mano |
| `css/atlante.css` | lo stile (tema chiaro e scuro, stampa) |
| `strumenti/` | generatore, controlli, istruzioni di scrittura |

## Per modificare

1. Si corregge il frammento in `sorgenti/` (la matematica si scrive fra `\( \)` e `\[ \]`).
2. Si rigenera, dentro questa cartella:
   ```
   python3 strumenti/genera.py
   ```
   Il generatore controlla i collegamenti interni, i PDF citati e i tag, e si ferma se qualcosa non torna.
3. Controlli facoltativi: `python3 strumenti/stile.py` (i tic di scrittura da evitare) e `sh strumenti/controlla-js.sh` (sintassi del JavaScript, con il JavaScriptCore di macOS).
4. Per provarlo: `python3 -m http.server 8770` e poi http://localhost:8770 (oppure la configurazione «atlante» dell'anteprima).

Le regole di scrittura delle pagine e dei laboratori sono in `strumenti/ISTRUZIONI-PAGINE.md` e `strumenti/ISTRUZIONI-LAB.md`. La pagina modello è `sorgenti/unita/a1-5.html`.

## Per pubblicare

Si copia il contenuto di questa cartella in `liceomatematico/` del repository `dida`, si fa il commit e il push su `main`: GitHub Pages aggiorna il sito in un paio di minuti.
