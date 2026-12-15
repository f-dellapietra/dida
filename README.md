# Istituzioni di Matematica — materiali del corso

Corso di laurea in Scienze per la Natura e per l'Ambiente, a.a. 2026/27 — prof. Francesco Della Pietra.

- [Eserciziario interattivo](https://f-dellapietra.github.io/dida/eserciziario/): tutti gli esercizi delle schede, con la correzione automatica delle risposte (a scelta multipla o scritte), la soluzione passo passo, i filtri per livello, la ricerca, le simulazioni d'esame a tempo e i progressi salvati nel browser.
- [Schede di esercizi (PDF)](esercizi.pdf): una scheda ogni tre lezioni, con le soluzioni in fondo a ciascuna; in coda le schede di recupero.
- [Mappa del corso (PDF)](mappa-del-corso.pdf): il percorso delle 36 lezioni, i blocchi di argomenti e le dimostrazioni da sapere. Si aggiorna dopo ogni lezione.

I file `.tex` sono i sorgenti LaTeX dei due PDF.

L'eserciziario (cartella `eserciziario/`) si genera dalle schede con `python3 strumenti/genera_eserciziario.py`. Le risposte per la correzione automatica stanno in `strumenti/risposte/<scheda>.py` (sintassi in `strumenti/verifica.py`): a ogni generazione sono verificate con sympy, e la generazione si ferma se una risposta non coincide con il conto.

## Liceo Matematico

- [Matematica e Musica · atlante per i docenti](https://f-dellapietra.github.io/dida/liceomatematico/): il modulo *Matematica e Musica* del Liceo Matematico, dalla prima alla quarta. Per ogni incontro la conduzione con i tempi, la matematica per il docente, la scheda per la classe, gli errori tipici, esercizi con le soluzioni; laboratori sonori da proiettare, esperimenti, materiali, valutazione. I sorgenti e il generatore sono nella cartella `liceomatematico/` (vedi `liceomatematico/LEGGIMI.md`).
