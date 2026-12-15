# Come si scrivono le pagine dell'atlante

L'atlante è un sito per i **docenti delle scuole** del Liceo Matematico che svolgono il modulo *Matematica e Musica* (un modulo di 12-15 ore per anno, dalla prima alla quarta, licei scientifici). Lo useranno davvero in classe: per preparare l'incontro, per proiettare i suoni, per stampare le attività. Molti non sono matematici e nessuno deve sapere di musica.

Tutti i percorsi qui sotto sono relativi alla cartella `Claude - Matematica e Musica/` (la cartella del progetto). Il sito è in `sito-docenti/`.

## 1. Lo stile (richiesta dell'autore, da seguire alla lettera)

Testi chiari, scorrevoli e piacevoli da leggere, **come li scriverebbe un buon docente universitario che sa raccontare**. Il lettore è un insegnante di scuola superiore: conosce la matematica di base, non va trattato da bambino, non è uno specialista di teoria musicale.

**Come scrivere**
- Frasi brevi o medie, una idea per frase. Prima soggetto e verbo, poi i dettagli.
- Parole concrete e precise. Un termine tecnico si spiega la prima volta, in poche parole.
- Ritmo: che cosa si fa, che cosa si vede o si sente, dove sta la sorpresa, perché un passaggio è difficile. L'interesse nasce dai fatti, dagli esempi e dai numeri, mai dagli aggettivi.
- Paragrafi di lunghezza diversa; un esempio concreto prima della regola generale.
- Le istruzioni per la conduzione sono pratiche e asciutte, all'indicativo impersonale («si chiede», «si fa ascoltare») o rivolte al docente con il voi («vi conviene», «preparate»). Non mescolare nello stesso paragrafo.
- Note musicali con l'iniziale maiuscola (Do, Re♯, Mi♭), con i simboli Unicode ♯ e ♭. Numeri decimali con la virgola (1,36%). Frequenze come «262 Hz».

**Che cosa evitare (i tic da testo scritto da un'AI)**
- Formule vuote: «è importante sottolineare», «vale la pena», «in conclusione», «in sintesi», «inoltre» a inizio frase, «affascinante», «cruciale», «fondamentale», «straordinario», «il cuore di», «ecco che», «non a caso», «insomma», «magia».
- Lo schema «non è X, ma Y» e «non solo… ma anche», salvo quando servono davvero (raramente).
- Le terne automatiche di aggettivi o di sostantivi («chiaro, rigoroso e coinvolgente»).
- Domande retoriche usate come transizione; frasi a effetto in chiusura di paragrafo.
- Trattini lunghi (—, –) come inciso; troppi due punti (al massimo uno ogni 100 parole circa); grassetti sparsi; punti esclamativi; emoji.
- Riassunti di ciò che si è appena detto e anticipazioni di ciò che si dirà («vedremo che…», «abbiamo visto che…»).

Il controllo automatico `python3 strumenti/stile.py sorgenti/unita/<file>.html` (da lanciare dentro `sito-docenti/`) segnala molti di questi tic. **Deve finire con «Nessuna segnalazione»**, oppure con segnalazioni che avete riletto e giudicato accettabili (per esempio una domanda vera rivolta alla classe). Ma il controllo non basta: rileggete il testo per intero, ad alta voce in mente, come lo leggerebbe un collega.

## 2. I fatti

- Si usano **solo** fatti, nomi, date, numeri, attribuzioni e citazioni presenti nei materiali del progetto indicati nel vostro compito. Non si inventano aneddoti, date, citazioni, esperimenti «classici», risultati di misure.
- **Ogni numero nuovo** (rapporti, frequenze, cent, decibel, tempi, conti degli esercizi) si ricalcola con uno script Python prima di scriverlo. Ogni soluzione di esercizio si verifica al computer quando è un conto.
- Attribuzioni storiche in forma prudente quando le fonti sono secondarie («attribuito a», «intorno al 1770»). Se una fonte del progetto segna un fatto come «da verificare», non lo si presenta come certo.
- Valgono le decisioni dell'autore elencate nel §3 di `00-RIPARTI-DA-QUI.md` (leggetelo). In particolare: periodo *T* = durata di un'oscillazione completa, frequenza *f* = 1/*T* = oscillazioni al secondo, lunghezza d'onda = distanza percorsa dall'onda in un periodo; **mai la parola «compressioni»**; la tensione della corda si chiama **τ** (v = √(τ/μ)), *P* se è un peso appeso; nella tazza a 22,5° dal manico si sentono **le due note insieme, non battimenti**; Broughton: il ponte crollò mentre i soldati marciavano al passo, ma c'era anche un bullone difettoso; Tacoma fu instabilità aeroelastica, non risonanza; «ben temperato» non vuol dire «equabile»; il diapason a 440 Hz fu «raccomandato nel 1939, poi norma ISO»; Fourier 1768-1830; Gersonide «ca. 1343».
- Se trovate un errore o un dubbio nelle fonti, non correggetelo di vostra iniziativa: segnalatelo nel rapporto finale.

## 3. Il formato di una pagina d'incontro

Un file per incontro in `sito-docenti/sorgenti/unita/<id>.html`. **Il modello da imitare è `sorgenti/unita/a1-5.html`**: leggetelo per intero prima di cominciare (struttura, tono, lunghezza, uso dei riquadri, esercizi).

In testa un commento HTML con i campi, uno per riga:

```
<!--
id: a2-3                      (uguale al nome del file)
anno: 2
ordine: 3                     (posizione nel percorso; per le opzioni, quella dell'incontro a cui si agganciano)
tipo: incontro                (oppure: opzione)
dopo: a2-4                    (solo per le opzioni: l'incontro in cui si inseriscono)
etichetta: Incontro 3         (per le opzioni: «Opzione dell'incontro 4»)
titolo: Ritmi euclidei
corto: Ritmi euclidei         (al massimo 3 parole circa: compare sotto la nota della mappa)
breve: Una o due frasi che dicono che cosa succede nell'incontro (compaiono in testa e nella mappa). Niente due punti, niente «non X ma Y».
durata: 100 minuti
percorso: essenziale          (anno I) / percorso consigliato (anni II-IV) / al posto di ... (opzioni)
prerequisiti: divisione con resto, MCD
lab: ritmi, orologio          (identificativi dei laboratori, vedi §5; possono non esistere ancora)
parole: parole chiave per la ricerca, separate da virgole
-->
```

Poi l'HTML del contenuto, in sezioni `<section><h2>…</h2> … </section>`. Le sezioni, nell'ordine:

1. **La domanda** — un `<p class="domanda">` con la domanda da porre alla classe (e uno `<span class="mini">` con un consiglio su come porla), più uno o due paragrafi che dicono perché questo incontro conta nel modulo.
2. **Come si svolge** — un `<ol class="tempi">` con le fasi: `<li><span class="min">25'</span><div><b>Titolo breve della fase.</b> Che cosa si fa…</div></li>`. **I minuti sommano a 100** (gli altri 20 delle due ore restano di margine). Per le fasi opzionali `<span class="min opz">`. Eventuale `<div class="nota"><span class="tit">Se avete ore da 50 minuti</span>…</div>` (nel triennio le ore sono una alla settimana: dite come spezzare).
3. **La matematica** — la matematica per il docente, completa e corretta: definizioni, enunciati in `<div class="teor"><b>Proposizione.</b> …</div>`, dimostrazioni in `<div class="dim"><i>Dimostrazione.</i> …</div>`, conti in `\[ … \]`. Qui il docente deve trovare tutto ciò che gli serve per non essere colto di sorpresa. Sottotitoli `<h3>` se servono. Un riquadro `<div class="storia"><span class="tit">…</span>…</div>` per la storia, breve, solo con fatti delle fonti.
4. **Per la classe** (anni II-IV, e dove non c'è già una scheda PDF) — un `<div class="scheda"><span class="tit">Scheda · titolo</span> <ol>…</ol></div>` con le attività da dare agli studenti, pronte da stampare (la pagina ha un pulsante «Stampa»). Domande graduate, tabelle da completare (`<div class="tabella"><table class="dati">`), spazi `<span class="spazio"></span>`.
5. **Dove si bloccano gli studenti** — `<div class="attenzione"><span class="tit">Attenzione a</span><ul><li><b>L'errore, in breve.</b> Come si riconosce e come si scioglie.</li>…</ul></div>`.
6. **Esercizi** — 5-8 esercizi graduati, ognuno:
   ```
   <div class="es"><span class="num">Esercizio 1</span><span class="liv">calcolo</span>
   <p>Testo.</p>
   <details class="sol"><summary>Soluzione</summary><div><p>Soluzione completa, con i passaggi.</p></div></details></div>
   ```
   Livelli: calcolo, modello, dimostrazione, problema aperto, argomentazione. Almeno una dimostrazione dove la matematica lo permette. Le soluzioni sono complete (non solo il risultato) e verificate al computer.
7. **Con i colleghi** (facoltativa, breve) — che cosa può portare un collega di fisica, storia, filosofia, arte, informatica, musica. Due o tre righe concrete, non un elenco di discipline.
8. **Materiali** — `<div class="materiali">` con collegamenti `<a href="…"><span class="ico">PDF</span><span>Titolo<small>nota</small></span></a>` (per i laboratori `<span class="ico">♪</span>` e `href="#/lab/<id>"`).

**Matematica**: KaTeX, solo con `\( … \)` in linea e `\[ … \]` in display (mai `$`). Macro disponibili: `\Z`, `\N`, `\Hz`. Frazioni con `\frac`. Niente ambienti LaTeX diversi da quelli di KaTeX (`aligned`, `cases`, `pmatrix` vanno bene).

**Collegamenti interni**: a un incontro `href="#/u/a2-4"`; a un laboratorio `href="#/lab/ritmi"`; a una pagina `href="#/p/esperimenti"` (pagine: progetto, guida, esperimenti, materiali, valutare, glossario, cronologia, bibliografia, laboratori); a un anno `href="#/anno/2"`; a un PDF `href="pdf/<nome>.pdf"` (solo quelli che esistono in `sito-docenti/pdf/`); alla pagina dei suoni dell'Anno I `href="anno1/suoni-anno1.html#s3"` con `target="_blank" rel="noopener"`.

**Lunghezza**: una pagina d'incontro ha in genere 1500-2800 parole. Le opzioni possono essere più corte. Non allungate con parole: allungate con matematica, esempi ed esercizi.

**HTML**: solo i tag e le classi elencati qui. Nessuno stile in linea, nessuno script. `&lt;` per il segno minore fuori dalla matematica.

## 4. Verifica obbligatoria (dentro `sito-docenti/`)

```
python3 strumenti/genera.py        # deve finire senza ERRORE (gli «avviso» su pagine o laboratori non ancora scritti vanno bene)
python3 strumenti/stile.py sorgenti/unita/<i vostri file>
```

Poi rileggete i vostri file per intero. Nel rapporto finale (massimo 300 parole) indicate: i file scritti; l'esito dei due controlli; i conti verificati con lo script; al massimo 8 dubbi sui contenuti o sulle fonti. **Non toccate file diversi da quelli del vostro compito.**

## 5. Elenco degli incontri e dei laboratori (identificativi fissi)

**Anno I · Il numero e la corda** (`a1-…`). Incontri: a1-1 La tavoletta e la tetraktys; a1-2 Il monocordo misurato; a1-3 Rileggere la tavoletta; a1-4 Costruire la scala per quinte; a1-5 Le quinte non si chiudono (modello, già scritto); a1-6 Consolidare e avviare il prodotto; a1-7 Il prodotto: il monocordo tarato. Opzioni: a1-fabbro (dopo a1-3), a1-medie (dopo a1-3), a1-gersonide (dopo a1-6), a1-tetracordi (dopo a1-6), a1-euler (dopo a1-6). I suoni dell'Anno I sono nella pagina `anno1/suoni-anno1.html`, sezioni `#s1`…`#s9` (§1 monocordo, §2 ottava quinta quarta tono, §3 tavoletta, §4 scala per quinte, §5 comma, §6 fabbro, §7 tetracordi, §8 test d'ascolto e gradus, §9 taratura). Le slide di apertura sono `anno1/apertura-incontro1.html`.

**Anno II · Simmetrie, orologi e ritmi** (`a2-…`). Incontri: a2-1 La melodia come figura; a2-2 Il duetto dello specchio; a2-3 Ritmi euclidei; a2-4 L'orologio delle dodici note; a2-5 Dal cinque alla radice dodicesima di due (ponte verso l'Anno III: armonici comuni, Zarlino e il comma 81/80, irrazionalità di ¹²√2); a2-6 Tubi sonori: la retta nei dati; a2-7 Il prodotto: una composizione con regole. Opzioni: a2-messiaen (dopo a2-4), a2-reticolo (Il reticolo delle note e i commi, dopo a2-5), a2-mesotonico (dopo a2-5).

**Anno III · Leggi, esponenziali e logaritmi** (`a3-…`). Incontri: a3-1 Misurare l'intensità: i decibel; a3-2 Il riverbero di un palloncino; a3-3 La formula di Sabine; a3-4 Il temperamento equabile e i cent; a3-5 Perché dodici note; a3-6 La mappa acustica: le misure; a3-7 La mappa acustica: il prodotto. Opzioni (la strada alternativa, con uno strumento come prodotto): a3-mersenne (Mersenne misurata e i grafici log-log, dopo a3-1, al posto degli incontri 1-3), a3-xilofono (barre e tubi: progettare uno strumento, dopo a3-6, al posto degli incontri 6-7).

**Anno IV · Onde, spettri e forme** (`a4-…`). Incontri: a4-1 Il suono semplice e i battimenti; a4-2 Armoniche e timbro; a4-3 La corda pizzicata; a4-4 Una corda fatta di numeri (Karplus-Strong); a4-5 Il suono digitale; a4-6 Chladni e la tazza col manico; a4-7 La mostra per le classi prime. Opzioni: a4-pendoli (pendoli accoppiati e onda di pendoli, dopo a4-1), a4-shepard (la scala che sale sempre, dopo a4-2).

**Laboratori** (pagine `#/lab/<id>`, interattive, con il suono):
Anno II: `orologio` (ℤ₁₂, passi e generatori, circolo delle quinte, trasposizioni di un insieme), `ritmi` (ritmi euclidei E(k,n) con l'algoritmo, rotazioni, ascolto), `specchio` (la melodia sul piano tempo-altezza: trasposizione, inversione, retrogrado, ascolto), `mesotonico` (quinta temperata di una frazione di comma, errori di quinte e terze, ascolto), `retta` (dati misurati, trasformazioni 1/x e logaritmi, retta di regressione; serve anche all'Anno III).
Anno III: `decibel` (livelli, somma di sorgenti, distanza), `riverbero` (decadimento del palloncino, retta in decibel, T60, Sabine per un'aula), `temperamenti` (sistemi a 12, 19, 31, 53 note: quinte e terze in cent, ascolto), `cassetti` (13 quinte in 12 cassetti, frazioni continue di log₂(3/2)).
Anno IV: `battimenti`, `timbro` (sintesi additiva), `pizzico` (corda pizzicata: posizione del pizzico e spettro), `karplus` (Karplus-Strong), `campionamento` (campionamento e aliasing), `chladni` (figure di Chladni della piastra quadrata), `tazza` (i due modi della tazza col manico), `shepard` (la scala di Shepard), `pendoli` (onda di pendoli).

## 6. Lavoro in parallelo

Altri colleghi scrivono nello stesso momento altre pagine e i laboratori. Se `genera.py` segnala un ERRORE in un file che non è vostro, ignoratelo; correggete solo i vostri. Non modificate `js/app.js`, `js/suono.js`, `css/atlante.css`, `strumenti/` né le pagine scritte da altri. Se vi serve una classe CSS o una funzione che non c'è, non aggiungetela: usate ciò che c'è e segnalatelo nel rapporto.
