// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
window.INDICE = {
"capitoli": [
{
"key": "1",
"label": "Scheda 1",
"title": "Lezioni 1–3 (21–28 settembre 2026)",
"topics": [
"Insiemi",
"Induzione e calcolo combinatorio",
"I numeri reali"
],
"file": "scheda01",
"count": 66,
"levels": [
28,
32,
6
],
"auto": 66,
"mc": 34,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 1 — Insiemi</b>. Insiemi, appartenenza, inclusione, insieme vuoto, insieme delle parti; unione, intersezione, differenza, complementare. Quantificatori $\\forall$ ed $\\exists$. (Le leggi di De Morgan e la negazione dei quantificatori sono nell'Approfondimento&nbsp;1.1 degli appunti: gli esercizi 1.10 e 1.12 qui sotto vanno con quello.) Prodotto cartesiano, partizioni. Cardinalità: principio di addizione, principio di inclusione-esclusione (richiamato all'inizio della sezione 1.3), $|A\\times B|=|A|\\,|B|$. </li><li><b>Lezione 2 — Induzione e calcolo combinatorio</b>. Principio di induzione (forma insiemistica e dimostrazioni per induzione). Principio di moltiplicazione. Disposizioni con ripetizione, $|\\mathcal P(A)|=2^{n}$. Fattoriale, disposizioni semplici, permutazioni. Combinazioni e coefficienti binomiali, triangolo di Tartaglia, binomio di Newton. </li><li><b>Lezione 3 — I numeri reali</b>. Naturali, interi, razionali; sviluppo decimale dei razionali; irrazionalità di $\\sqrt2$. I numeri reali come allineamenti decimali; troncamenti; ordine e operazioni. Retta reale, intervalli, valore assoluto e distanza, disuguaglianza triangolare. (Estremo superiore e completezza, §3.8, sono nella Scheda&nbsp;2.) </li></ul>"
}
],
"sections": [
{
"title": "Insiemi e operazioni",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
},
{
"k": "es",
"n": 9
}
]
},
{
"title": "Quantificatori",
"items": [
{
"k": "es",
"n": 10
},
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
}
]
},
{
"title": "Prodotto cartesiano e cardinalità",
"items": [
{
"k": "box",
"title": "Il principio di inclusione-esclusione",
"html": "<p>Se $A$ e $B$ sono insiemi finiti <em>disgiunti</em>, $|A\\cup B|=|A|+|B|$: è il principio di addizione. Se invece hanno elementi in comune, sommando $|A|$ e $|B|$ gli elementi di $A\\cap B$ vengono contati <em>due volte</em>, una in $A$ e una in $B$; per correggere si sottraggono una volta: <span class=\"dm\">$$|A\\cup B|=|A|+|B|-|A\\cap B| .$$</span> Esempio: se in $10$ stagni c'è la rana verde, in $7$ il tritone e in $4$ entrambi, gli stagni con almeno una delle due specie sono $10+7-4=13$. Con tre insiemi si ragiona allo stesso modo: si sommano le cardinalità, si tolgono quelle delle intersezioni a due a due (contate due volte), e si rimette quella dell'intersezione dei tre, che a quel punto era stata aggiunta tre volte e tolta tre volte: <span class=\"dm\">$$|A\\cup B\\cup C|=|A|+|B|+|C|-|A\\cap B|-|A\\cap C|-|B\\cap C|+|A\\cap B\\cap C| .$$</span></p>"
},
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
},
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
}
]
},
{
"title": "Principio di induzione",
"items": [
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
},
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
},
{
"k": "es",
"n": 27
},
{
"k": "es",
"n": 28
},
{
"k": "es",
"n": 29
},
{
"k": "es",
"n": 30
}
]
},
{
"title": "Calcolo combinatorio",
"items": [
{
"k": "es",
"n": 31
},
{
"k": "es",
"n": 32
},
{
"k": "es",
"n": 33
},
{
"k": "es",
"n": 34
},
{
"k": "es",
"n": 35
},
{
"k": "es",
"n": 36
},
{
"k": "es",
"n": 37
},
{
"k": "es",
"n": 38
},
{
"k": "es",
"n": 39
},
{
"k": "es",
"n": 40
},
{
"k": "es",
"n": 41
},
{
"k": "es",
"n": 42
},
{
"k": "es",
"n": 43
},
{
"k": "es",
"n": 44
},
{
"k": "es",
"n": 45
},
{
"k": "es",
"n": 46
},
{
"k": "es",
"n": 47
},
{
"k": "es",
"n": 48
}
]
},
{
"title": "Numeri razionali e irrazionali",
"items": [
{
"k": "es",
"n": 49
},
{
"k": "es",
"n": 50
},
{
"k": "es",
"n": 51
},
{
"k": "es",
"n": 52
},
{
"k": "es",
"n": 53
},
{
"k": "es",
"n": 54
}
]
},
{
"title": "Numeri reali e ordine",
"items": [
{
"k": "es",
"n": 55
},
{
"k": "es",
"n": 56
},
{
"k": "es",
"n": 57
},
{
"k": "es",
"n": 58
}
]
},
{
"title": "Intervalli e valore assoluto",
"items": [
{
"k": "es",
"n": 59
},
{
"k": "es",
"n": 60
},
{
"k": "es",
"n": 61
},
{
"k": "es",
"n": 62
},
{
"k": "es",
"n": 63
}
]
},
{
"title": "Problemi di riepilogo",
"items": [
{
"k": "es",
"n": 64
},
{
"k": "es",
"n": 65
},
{
"k": "es",
"n": 66
}
]
}
]
},
{
"key": "2",
"label": "Scheda 2",
"title": "Lezioni 4–6 (30 settembre – 5 ottobre 2026)",
"topics": [
"Equazioni e disequazioni di primo grado",
"Equazioni e disequazioni di secondo grado",
"Completezza, potenze e radici"
],
"file": "scheda02",
"count": 58,
"levels": [
32,
21,
5
],
"auto": 58,
"mc": 29,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 4 — Equazioni e disequazioni di primo grado</b>. Principi di equivalenza; equazioni di primo grado e fratte, condizioni di esistenza. Disequazioni di primo grado; sistemi di disequazioni. Equazioni e disequazioni con il valore assoluto. </li><li><b>Lezione 5 — Equazioni e disequazioni di secondo grado</b>. Prodotti notevoli e scomposizioni; legge di annullamento del prodotto. Formula risolutiva, discriminante, scomposizione del trinomio. Segno del trinomio e metodo della parabola. Disequazioni di secondo grado; segno di prodotti e quozienti (metodo dei due sistemi, tabella dei segni), anche con fattori di primo grado (Cap.&nbsp;4, §4.5); biquadratiche, sistemi. Notazione scientifica (Cap.&nbsp;6, §6.7) e percentuali (Cap.&nbsp;7, §7.1). </li><li><b>Lezione 6 — Completezza, potenze e radici</b>. Maggioranti e minoranti, estremo superiore e inferiore, massimo e minimo; proprietà di Archimede; completezza di $\\R$. Potenze a esponente intero e razionale, cenno all'esponente reale ($3^{\\sqrt2}$ come estremo superiore); radici $n$-esime, $\\sqrt{x^2}=|x|$. Disequazioni $x^n\\gtrless a$. </li></ul>"
},
{
"k": "testo",
"html": "<p>Unità di misura, ordini di grandezza ed equazioni e disequazioni con la radice quadrata non sono ancora stati svolti: i relativi esercizi sono rinviati alla Scheda&nbsp;3. La caratterizzazione dell'estremo superiore e inferiore con $\\eps$, che sarà svolta in L7, è richiamata nel riquadro all'inizio della sezione&nbsp;2.8.</p><p>Il livello di difficoltà è indicato con <span class=\"liv\">●○○</span> (esercizio di base), <span class=\"liv\">●●○</span> (esercizio standard), <span class=\"liv\">●●●</span> (esercizio più impegnativo). In tutti gli esercizi la soluzione va scritta come intervallo o unione di intervalli.</p>"
}
],
"sections": [
{
"title": "Equazioni e disequazioni di primo grado",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
}
]
},
{
"title": "Sistemi di disequazioni",
"items": [
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
},
{
"k": "es",
"n": 9
}
]
},
{
"title": "Segno di prodotti e quozienti",
"items": [
{
"k": "es",
"n": 10
},
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
}
]
},
{
"title": "Valore assoluto",
"items": [
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
},
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
}
]
},
{
"title": "Equazioni di secondo grado e scomposizioni",
"items": [
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
}
]
},
{
"title": "Disequazioni di secondo grado",
"items": [
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
},
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
},
{
"k": "es",
"n": 27
}
]
},
{
"title": "Valore assoluto e radici",
"items": [
{
"k": "es",
"n": 28
},
{
"k": "es",
"n": 29
},
{
"k": "es",
"n": 30
}
]
},
{
"title": "Estremo superiore e completezza",
"items": [
{
"k": "box",
"title": "Caratterizzazione dell'estremo superiore e inferiore",
"html": "<p>Sia $A\\subseteq\\R$ non vuoto. Un numero $s$ è l'estremo superiore di $A$ se e solo se <ul><li class=\"lab\"><span class=\"lab\">(i)</span> $x\\le s$ per ogni $x\\in A$   ($s$ è un maggiorante); </li><li class=\"lab\"><span class=\"lab\">(ii)</span> per ogni $\\eps&gt;0$ esiste $x\\in A$ con $x&gt;s-\\eps$   ($s-\\eps$ non è un maggiorante). </li></ul> Analogamente, $i$ è l'estremo inferiore di $A$ se e solo se <ul><li class=\"lab\"><span class=\"lab\">(i)</span> $x\\ge i$ per ogni $x\\in A$   ($i$ è un minorante); </li><li class=\"lab\"><span class=\"lab\">(ii)</span> per ogni $\\eps&gt;0$ esiste $x\\in A$ con $x&lt;i+\\eps$   ($i+\\eps$ non è un minorante). </li></ul> Nella (ii) l'ordine dei quantificatori conta: prima si fissa $\\eps$, poi si cerca $x$, che in generale dipende da $\\eps$. Negli esempi con $\\frac1n$ la (ii) si verifica con la <em>proprietà di Archimede</em>: per ogni $\\eps&gt;0$ esiste $n\\in\\N$ con $n&gt;\\frac1\\eps$, cioè $\\frac1n&lt;\\eps$.</p>"
},
{
"k": "es",
"n": 31
},
{
"k": "es",
"n": 32
},
{
"k": "es",
"n": 33
},
{
"k": "es",
"n": 34
},
{
"k": "es",
"n": 35
},
{
"k": "es",
"n": 36
},
{
"k": "es",
"n": 37
},
{
"k": "es",
"n": 38
},
{
"k": "es",
"n": 39
},
{
"k": "es",
"n": 40
},
{
"k": "es",
"n": 41
}
]
},
{
"title": "Potenze e radici",
"items": [
{
"k": "es",
"n": 42
},
{
"k": "es",
"n": 43
},
{
"k": "es",
"n": 44
},
{
"k": "es",
"n": 45
},
{
"k": "es",
"n": 46
},
{
"k": "es",
"n": 47
}
]
},
{
"title": "Notazione scientifica",
"items": [
{
"k": "es",
"n": 48
},
{
"k": "es",
"n": 49
},
{
"k": "es",
"n": 50
},
{
"k": "es",
"n": 51
},
{
"k": "es",
"n": 52
}
]
},
{
"title": "Percentuali",
"items": [
{
"k": "es",
"n": 53
},
{
"k": "es",
"n": 54
},
{
"k": "es",
"n": 55
},
{
"k": "es",
"n": 56
}
]
},
{
"title": "Problemi di riepilogo",
"items": [
{
"k": "es",
"n": 57
},
{
"k": "es",
"n": 58
}
]
}
]
},
{
"key": "3",
"label": "Scheda 3",
"title": "Lezioni 7–9 (7–12 ottobre 2026)",
"topics": [
"Variazioni, logaritmi, piano cartesiano, retta",
"Il concetto di funzione",
"Potenze, disequazioni irrazionali, esponenziali e logaritmi"
],
"file": "scheda03",
"count": 61,
"levels": [
18,
32,
11
],
"auto": 61,
"mc": 30,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 7 — Variazioni, logaritmi, piano cartesiano, retta</b>. Composizione di variazioni percentuali e tasso di incremento. Logaritmi: definizione, proprietà, equazioni esponenziali e logaritmiche, tempo di raddoppio, numero di cifre. Piano cartesiano, distanza e punto medio, circonferenza, regioni del piano. La retta: forme esplicita e implicita, coefficiente angolare; lettura grafica di equazioni e disequazioni. Modelli lineari e affini. </li><li><b>Lezione 8 — Il concetto di funzione</b>. Funzione come sottoinsieme di $A\\times B$; dominio, codominio, immagine, controimmagine; funzioni iniettive, suriettive, biiettive, e loro conteggio. Zeri, segno, monotonia, massimi e minimi; funzioni pari, dispari, periodiche, definite a tratti. Funzioni composte; funzione inversa. </li><li><b>Lezione 9 — Potenze, disequazioni irrazionali, esponenziali e logaritmi</b>. Confronto fra potenze; $x^\\alpha$ con $\\alpha$ reale. Trasformazioni dei grafici: traslazioni, dilatazioni, simmetrie, valori assoluti. Equazioni e disequazioni irrazionali $\\sqrt{A(x)}\\gtrless B(x)$. Funzioni esponenziali e logaritmiche: grafici, monotonia, il logaritmo come funzione inversa. Prime disequazioni esponenziali e logaritmiche. </li></ul>"
}
],
"sections": [
{
"title": "Percentuali",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
}
]
},
{
"title": "Logaritmi",
"items": [
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
},
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
}
]
},
{
"title": "Piano cartesiano e retta",
"items": [
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
}
]
},
{
"title": "Funzioni",
"items": [
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
}
]
},
{
"title": "Funzioni potenza",
"items": [
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
}
]
},
{
"title": "Equazioni e disequazioni irrazionali",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>Con $A=A(x)$ e $B=B(x)$: <span class=\"dm\">$$\\sqrt A\\ge B\\iff\\begin{cases}B&lt;0\\\\ A\\ge0\\end{cases}\\ \\text{oppure}\\ \\begin{cases}B\\ge0\\\\ A\\ge B^2\\end{cases}\n\\qquad\\qquad\n\\sqrt A\\le B\\iff\\begin{cases}A\\ge0\\\\ B\\ge0\\\\ A\\le B^2.\\end{cases}$$</span> Con le disuguaglianze strette si procede allo stesso modo. Elevare al quadrato è lecito solo quando i due membri sono non negativi.</p>"
},
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
},
{
"k": "es",
"n": 27
},
{
"k": "es",
"n": 28
},
{
"k": "es",
"n": 29
},
{
"k": "es",
"n": 30
},
{
"k": "es",
"n": 31
},
{
"k": "es",
"n": 32
}
]
},
{
"title": "Funzioni esponenziali e logaritmiche",
"items": [
{
"k": "es",
"n": 33
},
{
"k": "es",
"n": 34
},
{
"k": "es",
"n": 35
},
{
"k": "es",
"n": 36
}
]
},
{
"title": "Trasformazioni dei grafici",
"items": [
{
"k": "es",
"n": 37
},
{
"k": "es",
"n": 38
},
{
"k": "es",
"n": 39
},
{
"k": "es",
"n": 40
},
{
"k": "es",
"n": 41
},
{
"k": "es",
"n": 42
}
]
},
{
"title": "Disequazioni esponenziali e logaritmiche",
"items": [
{
"k": "es",
"n": 43
},
{
"k": "es",
"n": 44
},
{
"k": "es",
"n": 45
},
{
"k": "es",
"n": 46
},
{
"k": "es",
"n": 47
}
]
},
{
"title": "Misure e ordini di grandezza",
"items": [
{
"k": "testo",
"html": "<p>Esercizi su argomenti di L6 non ancora svolti a lezione: unità di misura e omogeneità dimensionale, ordini di grandezza.</p>"
},
{
"k": "es",
"n": 48
},
{
"k": "es",
"n": 49
},
{
"k": "es",
"n": 50
},
{
"k": "es",
"n": 51
},
{
"k": "es",
"n": 52
},
{
"k": "es",
"n": 53
},
{
"k": "es",
"n": 54
},
{
"k": "es",
"n": 55
},
{
"k": "es",
"n": 56
},
{
"k": "es",
"n": 57
}
]
},
{
"title": "Problemi di riepilogo",
"items": [
{
"k": "es",
"n": 58
},
{
"k": "es",
"n": 59
},
{
"k": "es",
"n": 60
},
{
"k": "es",
"n": 61
}
]
}
]
},
{
"key": "4",
"label": "Scheda 4",
"title": "Lezioni 10–12 (14–19 ottobre 2026)",
"topics": [
"Esponenziali e logaritmi; funzioni trigonometriche",
"Trigonometria",
"Successioni"
],
"file": "scheda04",
"count": 39,
"levels": [
10,
22,
7
],
"auto": 39,
"mc": 19,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 10 — Esponenziali e logaritmi; funzioni trigonometriche</b>. Funzioni esponenziali e logaritmiche: grafici, monotonia, crescita e decadimento, tempo di raddoppio e di dimezzamento, il numero $e$ e il logaritmo naturale, $N(t)=N_0e^{kt}$. Radianti; seno, coseno, tangente sulla circonferenza goniometrica; grafici. </li><li><b>Lezione 11 — Trigonometria</b>. Valori notevoli e simmetrie; equazioni e disequazioni trigonometriche elementari, lette sulla circonferenza e sul grafico; funzioni trigonometriche inverse; modelli periodici $m+A\\sin(\\omega t+\\varphi)$. Campi di esistenza di funzioni composte, come riepilogo di tutte le disequazioni. </li><li><b>Lezione 12 — Successioni</b>. Successioni come funzioni su $\\N$: elenco, formula esplicita, legge ricorsiva, grafico. La successione di Fibonacci, i rapporti fra termini consecutivi, il rapporto aureo e la sezione aurea. Successioni divergenti e confronto delle loro velocità. </li></ul>"
}
],
"sections": [
{
"title": "Crescita e decadimento esponenziale",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
}
]
},
{
"title": "Radianti e valori delle funzioni trigonometriche",
"items": [
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
},
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
}
]
},
{
"title": "Grafici e modelli periodici",
"items": [
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
}
]
},
{
"title": "Equazioni trigonometriche",
"items": [
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
},
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
}
]
},
{
"title": "Disequazioni trigonometriche",
"items": [
{
"k": "es",
"n": 19
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
}
]
},
{
"title": "Funzioni trigonometriche inverse",
"items": [
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
},
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
}
]
},
{
"title": "Campi di esistenza",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>Per determinare il dominio di una funzione composta si scrivono, e si mettono a sistema, le condizioni di ciascun “pezzo”: <ul><li>denominatori diversi da $0$; </li><li>argomenti delle radici di indice pari maggiori o uguali a $0$; </li><li>argomenti dei logaritmi strettamente positivi; </li><li>argomenti di $\\arcsin$ e $\\arccos$ compresi fra $-1$ e $1$; </li><li>argomenti della tangente diversi da $\\frac\\pi2+k\\pi$. </li></ul>"
},
{
"k": "es",
"n": 27
},
{
"k": "es",
"n": 28
},
{
"k": "es",
"n": 29
},
{
"k": "es",
"n": 30
},
{
"k": "es",
"n": 31
},
{
"k": "es",
"n": 32
}
]
},
{
"title": "Successioni",
"items": [
{
"k": "es",
"n": 33
},
{
"k": "es",
"n": 34
},
{
"k": "es",
"n": 35
},
{
"k": "es",
"n": 36
},
{
"k": "es",
"n": 37
},
{
"k": "es",
"n": 38
},
{
"k": "es",
"n": 39
}
]
}
]
},
{
"key": "5",
"label": "Scheda 5",
"title": "Lezioni 13–15 (21–26 ottobre 2026)",
"topics": [
"Limiti di successioni",
"Il calcolo dei limiti",
"Successioni monotone e il numero $e$"
],
"file": "scheda05",
"count": 32,
"levels": [
9,
15,
8
],
"auto": 32,
"mc": 17,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 13 — Limiti di successioni</b>. Definizione di limite finito e infinito; successioni convergenti, divergenti, irregolari. Unicità del limite, limitatezza delle successioni convergenti, permanenza del segno. Teorema del confronto. Il limite $\\frac{\\sin a_n}{a_n}\\to1$ per $a_n\\to0$ e le sue conseguenze. Algebra dei limiti finiti. </li><li><b>Lezione 14 — Il calcolo dei limiti</b>. Aritmetica dell'infinito. Le forme indeterminate $+\\infty-\\infty$, $0\\cdot\\infty$, $\\frac\\infty\\infty$, $\\frac00$; quozienti di polinomi, razionalizzazione. Gerarchia degli infiniti. </li><li><b>Lezione 15 — Successioni monotone e il numero $e$</b>. Teorema sulle successioni monotone. Il numero $e$; $\\bigl(1+\\frac1{a_n}\\bigr)^{a_n}\\to e$ per $a_n\\to\\pm\\infty$. Esponenziale e logaritmo lungo le successioni; $a_n^{b_n}=e^{b_n\\log a_n}$; forme determinate e forme indeterminate $1^\\infty$, $0^0$, $\\infty^0$. </li></ul>"
},
{
"k": "box",
"title": "Promemoria: i limiti notevoli in forma generale",
"html": "<p>Se $a_n\\to0$ con $a_n\\ne0$: <span class=\"dm\">$$\\frac{\\sin a_n}{a_n}\\to1,\\qquad \\frac{\\tan a_n}{a_n}\\to1,\\qquad \\frac{1-\\cos a_n}{a_n^2}\\to\\frac12 .$$</span> Se $a_n\\to+\\infty$ oppure $a_n\\to-\\infty$: <span class=\"dm\">$$\\Bigl(1+\\frac1{a_n}\\Bigr)^{a_n}\\to e .$$</span> Per usarli si cerca, dentro l'espressione, la successione $a_n$ giusta, e la si fa comparire anche dove manca, moltiplicando e dividendo. Per esempio $n\\sin\\frac3n=3\\cdot\\dfrac{\\sin(3/n)}{3/n}\\to3$, con $a_n=\\frac3n$.</p>"
}
],
"sections": [
{
"title": "Campi di esistenza",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
}
]
},
{
"title": "La definizione di limite",
"items": [
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
}
]
},
{
"title": "Confronto e limiti trigonometrici",
"items": [
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
},
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
}
]
},
{
"title": "Algebra dei limiti e forme indeterminate",
"items": [
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
},
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
}
]
},
{
"title": "Gerarchia degli infiniti",
"items": [
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
}
]
},
{
"title": "Successioni monotone",
"items": [
{
"k": "es",
"n": 22
},
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
}
]
},
{
"title": "Il numero $e$ e le forme esponenziali",
"items": [
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
},
{
"k": "es",
"n": 27
},
{
"k": "es",
"n": 28
},
{
"k": "es",
"n": 29
}
]
},
{
"title": "Riepilogo",
"items": [
{
"k": "es",
"n": 30
},
{
"k": "es",
"n": 31
},
{
"k": "es",
"n": 32
}
]
}
]
},
{
"key": "6",
"label": "Scheda 6",
"title": "Lezioni 16–18 (28 ottobre – 2 novembre 2026)",
"topics": [
"Limiti di funzioni",
"Continuità e teorema degli zeri",
"La derivata"
],
"file": "scheda06",
"count": 22,
"levels": [
9,
11,
2
],
"auto": 21,
"mc": 12,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 16 — Limiti di funzioni</b>. Definizione di limite con le successioni; legame con la definizione con $\\varepsilon$ e $\\delta$. La catena dei limiti notevoli: da $\\frac{\\sin a_n}{a_n}$ e dal numero $e$ fino a $\\log(1+a_n)$, $e^{a_n}$, $(1+a_n)^\\alpha$. Regole di calcolo, forme indeterminate, gerarchia e limiti notevoli per le funzioni; il cambio di variabile. </li><li><b>Lezione 17 — Continuità e teorema degli zeri</b>. Limiti destro e sinistro; non esistenza del limite. Asintoti verticali, orizzontali, obliqui. Funzioni continue; punti di discontinuità e loro classificazione. Teorema degli zeri con il metodo di bisezione; teorema dei valori intermedi; teorema di Weierstrass. </li><li><b>Lezione 18 — La derivata</b>. Rapporto incrementale e derivata; retta tangente; significato fisico. Derivata destra e sinistra, punto angoloso; derivabilità e continuità. Derivate delle funzioni elementari con i limiti notevoli. Regole della somma, del prodotto e del quoziente; tabella delle derivate. </li></ul>"
},
{
"k": "box",
"title": "Promemoria: limiti notevoli e derivate",
"html": "<p>Per $x\\to0$: <span class=\"dm\">$$\\begin{gather*}\n\\frac{\\sin x}x\\to1,\\qquad \\frac{\\tan x}x\\to1,\\qquad \\frac{1-\\cos x}{x^2}\\to\\frac12,\\\\\n\\frac{\\log(1+x)}x\\to1,\\qquad \\frac{e^x-1}x\\to1,\\qquad \\frac{(1+x)^\\alpha-1}x\\to\\alpha,\\qquad (1+x)^{1/x}\\to e;\n\\end{gather*}$$</span> per $x\\to\\pm\\infty$: $\\bigl(1+\\frac1x\\bigr)^x\\to e$. <em>Cambio di variabile</em>: si pone $t=g(x)$, si dice dove va $t$, e si riscrive tutto con $t$.</p><p>Derivate: $(x^\\alpha)'=\\alpha x^{\\alpha-1}$, $(e^x)'=e^x$, $(a^x)'=a^x\\log a$, $(\\log x)'=\\frac1x$, $(\\log_ax)'=\\frac1{x\\log a}$, $(\\sin x)'=\\cos x$, $(\\cos x)'=-\\sin x$, $(\\tan x)'=\\frac1{\\cos^2x}$. Regole: $(f+g)'=f'+g'$, $(fg)'=f'g+fg'$, $\\bigl(\\frac fg\\bigr)'=\\frac{f'g-fg'}{g^2}$.</p>"
}
],
"sections": [
{
"title": "La definizione di limite",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
}
]
},
{
"title": "Forme indeterminate e gerarchia",
"items": [
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
}
]
},
{
"title": "Limiti notevoli e cambio di variabile",
"items": [
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
}
]
},
{
"title": "Limiti destro e sinistro, asintoti",
"items": [
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
}
]
},
{
"title": "Continuità e punti di discontinuità",
"items": [
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
}
]
},
{
"title": "Zeri, valori intermedi, Weierstrass",
"items": [
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
}
]
},
{
"title": "La derivata",
"items": [
{
"k": "es",
"n": 16
},
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
}
]
},
{
"title": "Riepilogo",
"items": [
{
"k": "es",
"n": 22
}
]
}
]
},
{
"key": "7",
"label": "Scheda 7",
"title": "Lezioni 19–21 (4 – 9 novembre 2026)",
"topics": [
"Regole di derivazione",
"Massimi, minimi e il teorema di Fermat",
"Esercitazione in vista della prima prova"
],
"file": "scheda07",
"count": 31,
"levels": [
12,
17,
2
],
"auto": 31,
"mc": 15,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 19 — Regole di derivazione</b>. Dimostrazione delle regole della somma, del prodotto e del quoziente; regola della funzione composta; derivata della funzione inversa (argomento geometrico) e delle inverse trigonometriche; approssimazione lineare (formula di Taylor al primo ordine), il simbolo $o$ piccolo e gli sviluppi al primo ordine delle funzioni elementari. </li><li><b>Lezione 20 — Massimi, minimi e il teorema di Fermat</b>. Massimi e minimi assoluti e locali; teorema di Fermat; metodo dei candidati in un intervallo chiuso; problemi di ottimizzazione; il problema di Fermat dei tre punti; il rettangolo di perimetro assegnato. Lettura: il problema di Didone e la disuguaglianza isoperimetrica. </li><li><b>Lezione 21 — Esercitazione in vista della prima prova</b>. Correzione del fascicolo distribuito prima della lezione: calcolo combinatorio, percentuali e progressioni, disequazioni, campi di esistenza, limiti di successioni e di funzioni, calcolo di derivate. Gli esercizi sono riportati qui sotto, con le soluzioni. </li></ul>"
},
{
"k": "box",
"title": "Promemoria: regole di derivazione",
"html": "<p>$(f+g)'=f'+g'$,  $(fg)'=f'g+fg'$,  $\\Bigl(\\dfrac fg\\Bigr)'=\\dfrac{f'g-fg'}{g^2}$,  $\\bigl(g(f(x))\\bigr)'=g'\\bigl(f(x)\\bigr)\\,f'(x)$.<br>Inversa: $(f^{-1})'(y_0)=\\dfrac1{f'(x_0)}$ con $y_0=f(x_0)$.  $(\\arctan x)'=\\dfrac1{1+x^2}$,  $(\\arcsin x)'=\\dfrac1{\\sqrt{1-x^2}}$,  $(\\arccos x)'=-\\dfrac1{\\sqrt{1-x^2}}$.<br>Approssimazione lineare: $f(x_0+h)\\approx f(x_0)+f'(x_0)\\,h$;  per $x\\to0$: $e^x=1+x+o(x)$, $\\sin x=x+o(x)$, $\\log(1+x)=x+o(x)$, $(1+x)^\\alpha=1+\\alpha x+o(x)$.</p>"
}
],
"sections": [
{
"title": "Regole di derivazione e funzione composta (L19)",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
}
]
},
{
"title": "Massimi, minimi e ottimizzazione (L20)",
"items": [
{
"k": "es",
"n": 8
},
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
},
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
}
]
},
{
"title": "Lezione 21: esercitazione in vista della prima prova",
"items": [
{
"k": "testo",
"html": "<p>Sono gli esercizi del fascicolo dell'esercitazione del 9 novembre (capitolo 21 degli appunti). Ogni soluzione si chiude con un breve riepilogo della teoria che serve (<em>In breve</em>).</p>"
},
{
"k": "sotto",
"html": "Calcolo combinatorio"
},
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
},
{
"k": "sotto",
"html": "Percentuali e progressioni"
},
{
"k": "es",
"n": 16
},
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "sotto",
"html": "Disequazioni"
},
{
"k": "es",
"n": 19
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "sotto",
"html": "Campi di esistenza"
},
{
"k": "es",
"n": 22
},
{
"k": "es",
"n": 23
},
{
"k": "sotto",
"html": "Limiti di successioni"
},
{
"k": "es",
"n": 24
},
{
"k": "es",
"n": 25
},
{
"k": "sotto",
"html": "Limiti di funzioni"
},
{
"k": "es",
"n": 26
},
{
"k": "es",
"n": 27
},
{
"k": "es",
"n": 28
},
{
"k": "sotto",
"html": "Calcolo di derivate"
},
{
"k": "es",
"n": 29
},
{
"k": "es",
"n": 30
},
{
"k": "es",
"n": 31
}
]
}
]
},
{
"key": "8",
"label": "Scheda 8",
"title": "Lezioni 22–24 (16 – 20 novembre 2026)",
"topics": [
"Rolle, Lagrange e monotonia",
"De l'Hôpital e studio di funzione",
"Gli $o$ piccoli e la formula di Taylor"
],
"file": "scheda08",
"count": 30,
"levels": [
9,
14,
7
],
"auto": 30,
"mc": 16,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 22 — Rolle, Lagrange e monotonia</b>. Teoremi di Rolle e di Lagrange, con dimostrazione, e loro significato geometrico e fisico (il Tutor). Funzioni con derivata nulla su un intervallo. Monotonia e segno della derivata prima, con dimostrazione; attenzione alla stretta monotonia. Applicazioni: estremi, disuguaglianze, numero di soluzioni di un'equazione. </li><li><b>Lezione 23 — De l'Hôpital e studio di funzione</b>. Teorema di de l'Hôpital, con la dimostrazione nel caso $f(x_0)=g(x_0)=0$; esempi in cui si applica ed esempi in cui non serve. Funzioni convesse e concave (definizione con le corde), criterio $f''\\ge0$; punti di flesso. Lo schema dello studio di funzione, con due esempi completi. </li><li><b>Lezione 24 — Gli $o$ piccoli e la formula di Taylor</b>. Infinitesimi e loro confronto; principi di sostituzione e di cancellazione. Formula di Taylor al primo e al secondo ordine (la retta e la parabola di miglior approssimazione), con dimostrazione; formula di ordine $n$ con il resto di Peano. Polinomi di Taylor e sviluppi di Mac Laurin; limiti con gli sviluppi; condizione sufficiente per gli estremi relativi. </li></ul>"
},
{
"k": "box",
"title": "Promemoria",
"html": "<p><b>Lagrange</b>: se $f$ è continua su $[a,b]$ e derivabile in $]a,b[$, esiste $c\\in\\,]a,b[$ con $f'(c)=\\frac{f(b)-f(a)}{b-a}$ (Rolle: il caso $f(a)=f(b)$). Su un <em>intervallo</em>: $f'\\ge0$ $\\iff$ $f$ crescente; $f'=0$ $\\iff$ $f$ costante.<br><b>De l'Hôpital</b>: per le forme $\\frac00$ e $\\frac\\infty\\infty$, se $\\frac{f'}{g'}\\to\\ell$ allora $\\frac fg\\to\\ell$. Se $\\frac{f'}{g'}$ non ha limite, il teorema non dice nulla.<br><b>Convessità</b>: $f''\\ge0$ su un intervallo $\\iff$ $f$ convessa; flesso dove $f''$ <em>cambia segno</em>.<br><b>Taylor</b>: $f(x)=\\sum_{k=0}^n\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o\\bigl((x-x_0)^n\\bigr)$. Per $x\\to0$: <span class=\"dm\">$$\\begin{gather*}\ne^x=1+x+\\frac{x^2}2+\\frac{x^3}6+o(x^3),\\qquad \\sin x=x-\\frac{x^3}6+\\frac{x^5}{120}+o(x^6),\\\\\n\\cos x=1-\\frac{x^2}2+\\frac{x^4}{24}+o(x^5),\\qquad \\log(1+x)=x-\\frac{x^2}2+\\frac{x^3}3+o(x^3),\\\\\n(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}2x^2+o(x^2).\n\\end{gather*}$$</span> <b>Estremi</b>: se $f'(x_0)=0$ e $f''(x_0)&gt;0$, in $x_0$ c'è un minimo locale; se $f''(x_0)&lt;0$, un massimo locale.</p>"
}
],
"sections": [
{
"title": "Rolle, Lagrange e monotonia (L22)",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
}
]
},
{
"title": "Il teorema di de l'Hôpital (L23)",
"items": [
{
"k": "es",
"n": 8
},
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
}
]
},
{
"title": "Convessità e flessi (L23)",
"items": [
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
}
]
},
{
"title": "Studio di funzione (L23)",
"items": [
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
}
]
},
{
"title": "Infinitesimi e $o$ piccoli (L24)",
"items": [
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
}
]
},
{
"title": "Polinomi di Taylor e limiti (L24)",
"items": [
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
},
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
},
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
}
]
},
{
"title": "Estremi con la derivata seconda (L24)",
"items": [
{
"k": "es",
"n": 27
},
{
"k": "es",
"n": 28
}
]
},
{
"title": "Riepilogo",
"items": [
{
"k": "es",
"n": 29
},
{
"k": "es",
"n": 30
}
]
}
]
},
{
"key": "9",
"label": "Scheda 9",
"title": "Lezioni 25–27 (23 – 27 novembre 2026)",
"topics": [
"L'integrale e il teorema fondamentale del calcolo",
"Primitive e metodi di integrazione",
"Funzioni razionali, integrali riconducibili, aree"
],
"file": "scheda09",
"count": 24,
"levels": [
7,
12,
5
],
"auto": 24,
"mc": 12,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 25 — L'integrale e il teorema fondamentale del calcolo</b>. Somme inferiori e superiori, integrale di una funzione continua; proprietà dell'integrale (linearità, additività, confronto). Teorema della media integrale, funzione integrale, teorema fondamentale del calcolo e formula fondamentale $\\int_a^bf=F(b)-F(a)$. </li><li><b>Lezione 26 — Primitive e metodi di integrazione</b>. Integrali immediati; integrali quasi immediati e prima formula di sostituzione, $\\int F'(f(x))f'(x)\\,dx=F(f(x))+c$; seconda formula di sostituzione, $x=f^{-1}(t)$; integrazione per parti. </li><li><b>Lezione 27 — Funzioni razionali, integrali riconducibili, aree</b>. Divisione fra polinomi; fratti semplici con denominatore di secondo grado ($\\Delta&gt;0$, $\\Delta=0$, $\\Delta&lt;0$); integrali riconducibili a funzioni razionali con una sostituzione; aree di regioni del piano. </li></ul>"
},
{
"k": "box",
"title": "Promemoria",
"html": "<p><b>Formula fondamentale</b>: se $F'=f$ su $[a,b]$, allora $\\int_a^bf(x)\\,dx=F(b)-F(a)$. <b>Teorema fondamentale</b>: $\\frac{d}{dx}\\int_a^xf(t)\\,dt=f(x)$.<br><b>Media integrale</b>: $\\frac1{b-a}\\int_a^bf(x)\\,dx=f(c)$ per qualche $c\\in[a,b]$, se $f$ è continua.<br><b>Sostituzione</b>: $t=f(x)$, $dt=f'(x)\\,dx$; negli integrali definiti si cambiano anche gli estremi.<br><b>Per parti</b>: $\\int f(x)g'(x)\\,dx=f(x)g(x)-\\int f'(x)g(x)\\,dx$; si deriva il fattore che si semplifica.<br><b>Razionali</b>: se il grado del numeratore è $\\ge$ di quello del denominatore, prima si divide; poi, per il denominatore $ax^2+bx+c$: con $\\Delta&gt;0$ due fratti $\\frac A{x-x_1}+\\frac B{x-x_2}$; con $\\Delta=0$ i fratti $\\frac A{x-x_0}+\\frac B{(x-x_0)^2}$; con $\\Delta&lt;0$ si completa il quadrato e si arriva all'arcotangente.<br><b>Aree</b>: l'area fra i grafici di $f\\ge g$ su $[a,b]$ è $\\int_a^b\\bigl(f(x)-g(x)\\bigr)\\,dx$; prima il disegno e le intersezioni.</p>"
}
],
"sections": [
{
"title": "L'integrale e il teorema fondamentale (L25)",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
}
]
},
{
"title": "Primitive, sostituzione, integrazione per parti (L26)",
"items": [
{
"k": "es",
"n": 8
},
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
},
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
}
]
},
{
"title": "Funzioni razionali, integrali riconducibili, aree (L27)",
"items": [
{
"k": "es",
"n": 16
},
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
},
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
}
]
}
]
},
{
"key": "10",
"label": "Scheda 10",
"title": "Lezioni 28–31 (30 novembre – 9 dicembre 2026)",
"topics": [
"Vettori, prodotto scalare e vettoriale",
"Piani, matrici, trasformazioni del piano",
"Determinante, inversa, Cramer",
"Gauss, rango e teorema di Rouché–Capelli"
],
"file": "scheda10",
"count": 27,
"levels": [
9,
15,
3
],
"auto": 27,
"mc": 13,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 28 — Vettori, prodotto scalare e vettoriale</b>. Vettori nel piano e nello spazio, componenti, somma e prodotto per un numero; modulo, distanza, punto medio; prodotto scalare e angolo fra due vettori ($u\\cdot v=|u|\\,|v|\\cos\\theta$), ortogonalità, proiezione; prodotto vettoriale (definizione geometrica, proprietà, formula in componenti). Rette nello spazio: per un punto con un vettore direttore, per due punti; equazioni parametriche e cartesiane. </li><li><b>Lezione 29 — Piani, matrici, trasformazioni del piano</b>. Piano per un punto con un vettore normale, piano per tre punti; retta intersezione di due piani. Matrici: somma, prodotto, trasposta, matrici diagonali e identità; le matrici come trasformazioni del piano. </li><li><b>Lezione 30 — Determinante, inversa, Cramer</b>. Determinante (sviluppo secondo una riga o una colonna); inversa di una matrice $2\\times2$; sistemi $n\\times n$ e teorema di Cramer, casi in cui si applica e in cui no; la riduzione a scala come metodo alternativo. </li><li><b>Lezione 31 e prima ora della Lezione 32 — Gauss, rango e teorema di Rouché–Capelli</b>. Il metodo di Gauss: operazioni elementari, forma a scala e pivot, lettura dei tre casi; sistemi con parametro. Rango di una matrice con i minori; teorema degli orlati (enunciato); teorema di Rouché–Capelli (enunciato), con esempi: si tengono le equazioni delle righe di un minore non nullo di ordine massimo e si cancellano le altre. Un sistema omogeneo non è mai impossibile. </li></ul>"
},
{
"k": "box",
"title": "Promemoria",
"html": "<p><b>Prodotto scalare</b>: $u\\cdot v=u_1v_1+u_2v_2+u_3v_3=|u|\\,|v|\\cos\\theta$;  $u\\perp v\\iff u\\cdot v=0$; proiezione di $v$ su $u$: $\\frac{u\\cdot v}{|u|^2}\\,u$.<br><b>Prodotto vettoriale</b>: $u\\times v=(u_2v_3-u_3v_2,\\ u_3v_1-u_1v_3,\\ u_1v_2-u_2v_1)$, perpendicolare a $u$ e a $v$; $|u\\times v|$ = area del parallelogramma.<br><b>Retta</b>: $P=P_0+t\\,v$; cartesiane $\\frac{x-x_0}a=\\frac{y-y_0}b=\\frac{z-z_0}c$ con $v=(a,b,c)$. <b>Piano</b>: $ax+by+cz=d$, normale $n=(a,b,c)$.<br><b>Matrici</b>: prodotto righe per colonne, $(m\\times n)(n\\times k)=m\\times k$, e in generale $AB\\ne BA$. Le colonne di una matrice $2\\times2$ sono le immagini di $e_1$ ed $e_2$.<br><b>Determinante</b>: $\\begin{vmatrix}a&amp;b\\\\c&amp;d\\end{vmatrix}=ad-bc$; $3\\times3$: sviluppo secondo una riga o colonna, segni a scacchiera.  $\\begin{pmatrix}a&amp;b\\\\c&amp;d\\end{pmatrix}^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&amp;-b\\\\-c&amp;a\\end{pmatrix}$ se $ad-bc\\ne0$.<br><b>Cramer</b>: $n$ equazioni in $n$ incognite: una sola soluzione $\\iff\\det A\\ne0$, e $x_i=\\frac{\\det A_i}{\\det A}$ ($A_i$: la colonna $i$ sostituita dai termini noti). Se $\\det A=0$ il sistema può essere impossibile o avere infinite soluzioni.<br><b>Rango</b>: l'ordine massimo di un minore con determinante $\\ne0$. <b>Orlati</b>: se $M$ di ordine $r$ ha $\\det M\\ne0$ e tutti i minori ottenuti aggiungendo a $M$ una riga e una colonna sono nulli, il rango è $r$.<br><b>Rouché–Capelli</b>: $A\\,x=b$ ($m$ incognite) ha soluzioni $\\iff\\operatorname{rk}A=\\operatorname{rk}(A|b)=r$; sono infinite, con $m-r$ parametri, se $r&lt;m$. Si tengono le $r$ equazioni delle righe di un minore non nullo di ordine $r$; le incognite fuori dalle sue colonne sono i parametri.</p>"
}
],
"sections": [
{
"title": "Vettori, prodotto scalare e vettoriale, rette (L28)",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
}
]
},
{
"title": "Piani, matrici, trasformazioni del piano (L29)",
"items": [
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
},
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
}
]
},
{
"title": "Determinante, inversa, sistemi e Cramer (L30)",
"items": [
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
}
]
},
{
"title": "Rango e teorema di Rouché–Capelli (L31–L32)",
"items": [
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
},
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
},
{
"k": "es",
"n": 27
}
]
}
]
},
{
"key": "11",
"label": "Scheda 11",
"title": "Lezioni 32–33 (10–11 dicembre 2026)",
"topics": [
"Introduzione alla probabilità",
"Indipendenza, probabilità condizionata, binomiale, media e varianza"
],
"file": "scheda11",
"count": 30,
"levels": [
9,
17,
4
],
"auto": 30,
"mc": 15,
"intro": [
{
"k": "box",
"title": "Argomenti svolti",
"html": "<ul><li><b>Lezione 32 (seconda ora) — Introduzione alla probabilità</b>. Fenomeni casuali, prove ripetute, frequenza assoluta e relativa; il modello probabilistico: spazio degli eventi $\\mathcal S$, probabilità degli eventi elementari; eventi equiprobabili, $P(E)=\\frac{|E|}{|\\mathcal S|}$; eventi composti, due dadi; operazioni fra eventi, eventi incompatibili. </li><li><b>Lezione 33 — Indipendenza, probabilità condizionata, binomiale, media e varianza</b>. Eventi opposti, $P(E^c)=1-P(E)$; eventi indipendenti (moneta e dado); eventi non indipendenti (l'urna) e probabilità condizionata $P(E_B\\mid E_A)$; distribuzione di probabilità e variabile aleatoria; richiamo di permutazioni e coefficiente binomiale (L2); distribuzione binomiale (o di Bernoulli); la macchina di Galton; media empirica, valore atteso, varianza e deviazione standard. </li></ul>"
},
{
"k": "box",
"title": "Promemoria",
"html": "<p><b>Eventi equiprobabili</b>: $P(E)=\\dfrac{|E|}{|\\mathcal S|}$ (casi favorevoli su casi possibili).<br><b>Incompatibili</b>: $E_1\\cap E_2=\\emptyset$, e allora $P(E_1\\cup E_2)=P(E_1)+P(E_2)$. <b>Opposto</b>: $E^c=\\mathcal S\\setminus E$, $P(E^c)=1-P(E)$. In generale $P(E_1\\cup E_2)=P(E_1)+P(E_2)-P(E_1\\cap E_2)$.<br><b>Indipendenti</b>: $P(E_1\\cap E_2)=P(E_1)\\,P(E_2)$. <b>Condizionata</b>: $P(E_B\\mid E_A)=\\dfrac{P(E_A\\cap E_B)}{P(E_A)}$; nel caso equiprobabile $P(E_B\\mid E_A)=\\dfrac{|E_A\\cap E_B|}{|E_A|}$. Indipendenti $\\iff P(E_B\\mid E_A)=P(E_B)$.<br><b>Contare</b>: $n$ oggetti si ordinano in $n!$ modi; $k$ oggetti fra $n$ si scelgono in $\\dfrac{n!}{(n-k)!}$ modi se conta l'ordine, in $\\dbinom nk=\\dfrac{n!}{k!\\,(n-k)!}$ modi se l'ordine non conta.<br><b>Binomiale</b>: $n$ prove indipendenti, ciascuna con successo $S$ di probabilità $p$ (e $q=1-p$); $X$ = numero di successi: $P(X=k)=\\dbinom nkp^kq^{n-k}$. Moneta e macchina di Galton: $p=q=\\frac12$, $P(k)=\\dbinom nk\\dfrac1{2^n}$.<br><b>Media</b>: media empirica $m_N=\\frac1N\\sum_iX_i$; valore atteso $\\langle X\\rangle=\\sum_kx_k\\,P(X=x_k)$, $\\langle f(X)\\rangle=\\sum_kf(x_k)\\,P(X=x_k)$. <b>Varianza</b>: $\\sigma^2=\\sum_k(x_k-\\langle X\\rangle)^2P(X=x_k)=\\langle X^2\\rangle-\\langle X\\rangle^2$; deviazione standard $\\sigma=\\sqrt{\\sigma^2}$. Binomiale: $\\langle X\\rangle=np$, $\\sigma^2=np(1-p)$.</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Confondere incompatibili e indipendenti: due eventi incompatibili con probabilità positiva non sono mai indipendenti, perché se si verifica uno l'altro non può verificarsi.</p>"
}
],
"sections": [
{
"title": "Eventi e probabilità (L32–L33)",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
}
]
},
{
"title": "Eventi indipendenti e probabilità condizionata (L33)",
"items": [
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
},
{
"k": "es",
"n": 11
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
}
]
},
{
"title": "Distribuzione, permutazioni e binomiale (L33)",
"items": [
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
},
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
}
]
},
{
"title": "Media, varianza e deviazione standard (L33)",
"items": [
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
},
{
"k": "es",
"n": 27
},
{
"k": "es",
"n": 28
},
{
"k": "es",
"n": 29
},
{
"k": "es",
"n": 30
}
]
}
]
},
{
"key": "12",
"label": "Scheda 12",
"title": "Lezioni 34–35 (14–16 dicembre 2026)",
"topics": [],
"file": "scheda12",
"count": 56,
"levels": [
16,
28,
12
],
"auto": 56,
"mc": 28,
"intro": [
{
"k": "box",
"title": "Argomenti",
"html": "<ul><li><b>Lezione 34 — Variabili continue e distribuzione normale</b>. Variabili aleatorie continue; distribuzione uniforme; densità di probabilità $\\rho$, probabilità come integrale, valore atteso e varianza di una variabile continua; la distribuzione normale $N_{m,\\sigma}$ e le probabilità $0{,}6826$, $0{,}9544$, $0{,}9973$; il teorema del limite centrale. </li><li><b>Lezione 35 — Statistica</b>. Popolazione e campione; frequenze, classi e istogrammi, classe modale e moda; media campionaria, mediana, quartili; varianza e deviazione standard campionarie; media e varianza di una popolazione. </li><li><b>Ripasso della probabilità (L32–L33)</b>. Le prime quattro sezioni raccolgono esercizi su eventi, valore atteso, calcolo combinatorio, distribuzione binomiale e probabilità condizionata. </li></ul>"
},
{
"k": "box",
"title": "Promemoria",
"html": "<p><b>Probabilità</b>: $P(E^c)=1-P(E)$; $P(E_1\\cup E_2)=P(E_1)+P(E_2)-P(E_1\\cap E_2)$; indipendenti: $P(E_1\\cap E_2)=P(E_1)\\,P(E_2)$; condizionata: $P(E_B\\mid E_A)=\\dfrac{P(E_A\\cap E_B)}{P(E_A)}$. Binomiale: $P(X=k)=\\dbinom nkp^k(1-p)^{n-k}$, $\\langle X\\rangle=np$, $\\sigma^2=np(1-p)$.<br><b>Variabili continue</b>: $P\\bigl(X\\in[x_1,x_2]\\bigr)=\\displaystyle\\int_{x_1}^{x_2}\\rho(x)\\,dx$, con $\\rho\\ge0$ e $\\displaystyle\\int_a^b\\rho(x)\\,dx=1$; $\\langle X\\rangle=\\displaystyle\\int_a^bx\\,\\rho(x)\\,dx$, $\\sigma^2=\\displaystyle\\int_a^b\\bigl(x-\\langle X\\rangle\\bigr)^2\\rho(x)\\,dx$. Uniforme su $[a,b]$: $\\rho(x)=\\frac1{b-a}$.<br><b>Normale</b> $N_{m,\\sigma}(x)=\\frac1{\\sqrt{2\\pi\\sigma^2}}e^{-(x-m)^2/(2\\sigma^2)}$: $P(|X-m|\\le\\sigma)\\simeq0{,}6826$, $P(|X-m|\\le2\\sigma)\\simeq0{,}9544$, $P(|X-m|\\le3\\sigma)\\simeq0{,}9973$. <b>Limite centrale</b>: per $N$ grande $m_N$ è approssimativamente normale con media $\\langle X\\rangle$ e deviazione standard $\\frac\\sigma{\\sqrt N}$.<br><b>Statistica</b>: $m_X=\\frac1N\\sum_kX_k=\\sum_ix_if_i$; mediana: il dato centrale (la media dei due centrali se $N$ è pari); moda: il valore (o la classe) di frequenza massima; $s_X^2=\\frac1{N-1}\\sum_k(X_k-m_X)^2$, $s_X=\\sqrt{s_X^2}$. Popolazione: $\\mu=\\frac1M\\sum_iy_i$, $\\sigma^2=\\frac1M\\sum_i(y_i-\\mu)^2$.</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Confondere la densità con una probabilità: $\\rho(x)$ può essere maggiore di $1$, e per una variabile continua $P(X=x_0)=0$. Le probabilità sono le aree sotto il grafico di $\\rho$.</p>"
}
],
"sections": [
{
"title": "Eventi e valore atteso (ripasso)",
"items": [
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
},
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
},
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
},
{
"k": "es",
"n": 11
}
]
},
{
"title": "Contare: urne, lotto e carte (ripasso)",
"items": [
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
},
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
},
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
}
]
},
{
"title": "Distribuzione binomiale (ripasso)",
"items": [
{
"k": "es",
"n": 19
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
},
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
},
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
},
{
"k": "es",
"n": 27
},
{
"k": "es",
"n": 28
},
{
"k": "es",
"n": 29
}
]
},
{
"title": "Probabilità condizionata (ripasso)",
"items": [
{
"k": "es",
"n": 30
},
{
"k": "es",
"n": 31
},
{
"k": "es",
"n": 32
},
{
"k": "es",
"n": 33
},
{
"k": "es",
"n": 34
},
{
"k": "es",
"n": 35
},
{
"k": "es",
"n": 36
},
{
"k": "es",
"n": 37
}
]
},
{
"title": "Variabili continue (L34)",
"items": [
{
"k": "es",
"n": 38
},
{
"k": "es",
"n": 39
},
{
"k": "es",
"n": 40
},
{
"k": "es",
"n": 41
},
{
"k": "es",
"n": 42
},
{
"k": "es",
"n": 43
}
]
},
{
"title": "Distribuzione normale e limite centrale (L34)",
"items": [
{
"k": "es",
"n": 44
},
{
"k": "es",
"n": 45
},
{
"k": "es",
"n": 46
},
{
"k": "es",
"n": 47
},
{
"k": "es",
"n": 48
}
]
},
{
"title": "Statistica (L35)",
"items": [
{
"k": "es",
"n": 49
},
{
"k": "es",
"n": 50
},
{
"k": "es",
"n": 51
},
{
"k": "es",
"n": 52
},
{
"k": "es",
"n": 53
},
{
"k": "es",
"n": 54
},
{
"k": "es",
"n": 55
},
{
"k": "es",
"n": 56
}
]
}
]
},
{
"key": "R1",
"label": "Scheda di recupero R1",
"title": "Recupero della prima prova",
"topics": [
"Gli argomenti della prima prova, con l'errore da evitare"
],
"file": "scheda-recupero-1",
"count": 33,
"levels": [
11,
20,
2
],
"auto": 33,
"mc": 16,
"intro": [
{
"k": "box",
"title": "Come usare questa scheda",
"html": "<p>La scheda riprende gli argomenti della prima prova (11 novembre) seguendo l'ordine dei quesiti. Ogni sezione si apre con un promemoria e con <b>l'errore da evitare</b>, cioè l'errore che nella correzione si è visto più spesso. Gli esercizi sono nuovi e vanno in ordine di difficoltà: <span class=\"liv\">●○○</span> di base, <span class=\"liv\">●●○</span> standard, <span class=\"liv\">●●●</span> più impegnativo.</p><p>Il consiglio è di svolgere ogni esercizio per iscritto, <em>giustificando i passaggi</em>, e di confrontarvi con le soluzioni solo alla fine. Nella prova un risultato giusto ottenuto con un ragionamento sbagliato vale come esercizio sbagliato.</p>"
}
],
"sections": [
{
"title": "Calcolo combinatorio: conta l'ordine?",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>Si scelgono $k$ oggetti distinti fra $n$. Se <b>conta l'ordine</b> (primo, secondo, terzo; parole; podi; cariche diverse) si contano le disposizioni $D_{n,k}=n(n-1)\\cdots(n-k+1)$. Se <b>non conta l'ordine</b> (gruppi, commissioni, campioni) si contano le combinazioni $\\binom nk=\\dfrac{D_{n,k}}{k!}$.</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Usare $\\binom nk$ quando l'ordine conta. Prima di calcolare chiedetevi: <em>se scambio due degli oggetti scelti, ottengo un caso diverso?</em> Se sì, l'ordine conta.</p>"
},
{
"k": "es",
"n": 1
},
{
"k": "es",
"n": 2
},
{
"k": "es",
"n": 3
}
]
},
{
"title": "Progressioni geometriche",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>Se ogni termine è il precedente moltiplicato per $q$: $a_n=a_1\\,q^{\\,n-1}$,  $a_1+a_2+\\dots+a_n=a_1\\,\\dfrac{q^n-1}{q-1}$  (con $q\\ne1$).</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Sbagliare l'esponente di una unità: il primo termine è $a_1=a_1q^0$, quindi l'$n$-esimo è $a_1q^{\\,n-1}$. Controllate sempre la formula su $n=1$ e $n=2$.</p>"
},
{
"k": "es",
"n": 4
},
{
"k": "es",
"n": 5
}
]
},
{
"title": "Disequazioni esponenziali e logaritmiche: il verso",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>Se la base è $a&gt;1$, le funzioni $a^x$ e $\\log_a x$ sono crescenti e <b>il verso si conserva</b>. Se la base è $0&lt;a&lt;1$, sono decrescenti e <b>il verso si inverte</b>. Per i logaritmi, prima di tutto le condizioni di esistenza: gli argomenti devono essere positivi.</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Con base minore di $1$ si dimentica di invertire il verso. Lo stesso errore si fa dividendo per un logaritmo negativo, per esempio $\\log0{,}9&lt;0$.</p>"
},
{
"k": "es",
"n": 6
},
{
"k": "es",
"n": 7
},
{
"k": "es",
"n": 8
}
]
},
{
"title": "Disequazioni fratte: niente denominatori «mandati via»",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>Si porta tutto a primo membro, si fa il denominatore comune e si studia il <b>segno</b> di $\\dfrac{N(x)}{D(x)}$: segno di $N$, segno di $D$, tabella dei segni. Gli zeri di $D$ sono sempre esclusi; gli zeri di $N$ sono inclusi solo con $\\le$ o $\\ge$.</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Moltiplicare entrambi i membri per il denominatore. Non se ne conosce il segno, quindi non si sa se il verso resta o si inverte. Altri due errori frequenti: studiare solo il segno dei denominatori, e includere un estremo in cui il denominatore si annulla.</p>"
},
{
"k": "es",
"n": 9
},
{
"k": "es",
"n": 10
},
{
"k": "es",
"n": 11
}
]
},
{
"title": "Disequazioni irrazionali: i due sistemi",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p><span class=\"dm\">$$\\sqrt{A(x)}&lt;B(x)\\iff\\begin{cases}A(x)\\ge0\\\\ B(x)&gt;0\\\\ A(x)&lt;B(x)^2\\end{cases}$$</span> <span class=\"dm\">$$\\sqrt{A(x)}&gt;B(x)\\iff\\begin{cases}B(x)&lt;0\\\\ A(x)\\ge0\\end{cases}\\ \\text{oppure}\\ \\begin{cases}B(x)\\ge0\\\\ A(x)&gt;B(x)^2\\end{cases}$$</span></p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Elevare al quadrato senza condizioni, oppure, nel caso $\\sqrt A&gt;B$, dimenticare il primo sistema: quando $B&lt;0$ la disequazione è vera ovunque la radice esiste.</p>"
},
{
"k": "es",
"n": 12
},
{
"k": "es",
"n": 13
}
]
},
{
"title": "Disequazioni trigonometriche e domini",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>$\\sin^2x\\ge a$ (con $0\\le a\\le1$) equivale a $|\\sin x|\\ge\\sqrt a$, cioè $\\sin x\\ge\\sqrt a$ <em>oppure</em> $\\sin x\\le-\\sqrt a$; analogamente per il coseno. Per i domini si scrivono <em>tutte</em> le condizioni, una per ogni «pezzo» della funzione, e poi si mettono a sistema.</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errori da evitare.</b> (1) Da $\\sin^2x\\ge a$ passare a $\\sin x\\ge\\sqrt a$, perdendo i valori negativi. (2) Nei domini con $\\arcsin$ o $\\arccos$, imporre la condizione $-1\\le\\cdot\\le1$ alla somma intera invece che al solo argomento.</p>"
},
{
"k": "es",
"n": 14
},
{
"k": "es",
"n": 15
},
{
"k": "es",
"n": 16
}
]
},
{
"title": "Limiti di successioni e la forma $1^\\infty$",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>$1^\\infty$ è una <b>forma indeterminata</b>. Se $a_n\\to0$ e $b_n\\to+\\infty$, allora $(1+a_n)^{b_n}=\\Bigl[(1+a_n)^{1/a_n}\\Bigr]^{a_nb_n}$ e la quantità fra parentesi quadre tende a $e$: <b>decide il limite di $a_nb_n$</b>. Se $a_nb_n\\to\\ell$ il limite è $e^\\ell$; se $a_nb_n\\to+\\infty$ è $+\\infty$; se $a_nb_n\\to0$ è $1$.</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Scrivere «$1^\\infty=1$» oppure «$1^\\infty=\\infty$». Anche $\\infty\\cdot0$ è una forma indeterminata, e non vale automaticamente $0$.</p>"
},
{
"k": "es",
"n": 17
},
{
"k": "es",
"n": 18
},
{
"k": "es",
"n": 19
}
]
},
{
"title": "Limiti notevoli",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>Se $t(x)\\to0$:  $\\dfrac{\\sin t}t\\to1$,  $\\dfrac{1-\\cos t}{t^2}\\to\\dfrac12$,  $\\dfrac{e^t-1}t\\to1$,  $\\dfrac{\\log(1+t)}t\\to1$,<br>$\\dfrac{(1+t)^\\alpha-1}t\\to\\alpha$.<br>L'argomento $t$ può essere <em>qualsiasi</em> espressione che tende a $0$, per esempio $5x$, $x^2$ o $\\frac1x$ per $x\\to+\\infty$. Al denominatore deve comparire la <em>stessa</em> $t$: se manca, la si fa comparire moltiplicando e dividendo.</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Sostituire direttamente il valore limite in una forma $\\frac00$ o $\\infty\\cdot0$ e concludere «$=0$». Una forma indeterminata va trasformata, non «calcolata».</p>"
},
{
"k": "es",
"n": 20
},
{
"k": "es",
"n": 21
},
{
"k": "es",
"n": 22
}
]
},
{
"title": "Retta tangente con una condizione",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>La retta tangente al grafico di $f$ nel punto di ascissa $x_0$ è $y=f(x_0)+f'(x_0)(x-x_0)$. Se il punto non è dato, ma è data una condizione sulla pendenza (per esempio «parallela a $y=mx+q$», oppure «orizzontale», cioè $m=0$), si procede così: <ol class=\"alfa\"><li>si calcola $f'(x)$; </li><li>si risolve $f'(x_0)=m$, trovando $x_0$; </li><li>si calcola $f(x_0)$ e si scrive la retta. </li></ol>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Mettere a sistema la curva con la retta data. La retta data serve solo per la pendenza: la tangente cercata le è parallela e quindi non la incontra. Senza la derivata l'esercizio non si può impostare.</p>"
},
{
"k": "es",
"n": 23
},
{
"k": "es",
"n": 24
},
{
"k": "es",
"n": 25
},
{
"k": "es",
"n": 26
}
]
},
{
"title": "Asintoti",
"items": [
{
"k": "box",
"title": "Promemoria: la procedura completa",
"html": "<ol class=\"alfa\"><li>Dominio. </li><li>Limiti ai bordi del dominio, <b>destro e sinistro</b> nei punti esclusi. Un limite infinito dà un asintoto verticale. </li><li>Limiti per $x\\to+\\infty$ e per $x\\to-\\infty$, <b>separatamente</b>. Un limite finito $\\ell$ dà l'asintoto orizzontale $y=\\ell$. </li><li>Se il limite è infinito, si cerca l'asintoto obliquo $y=mx+q$, con $m=\\lim\\frac{f(x)}x$ (finito e non nullo) e $q=\\lim\\bigl(f(x)-mx\\bigr)$ (finito). </li></ol>"
},
{
"k": "attenzione",
"html": "<p><b>Errori da evitare.</b> Fermarsi a $x\\to+\\infty$: a $-\\infty$ l'asintoto può essere diverso. Calcolare un solo limite laterale. Dichiarare un asintoto verticale in un punto dove il limite è finito.</p>"
},
{
"k": "es",
"n": 27
},
{
"k": "es",
"n": 28
},
{
"k": "es",
"n": 29
}
]
},
{
"title": "Continuità e derivabilità con parametri",
"items": [
{
"k": "box",
"title": "Promemoria",
"html": "<p>Sia $f(x)=g(x)$ per $x\\le x_0$ e $f(x)=h(x)$ per $x&gt;x_0$, con $g$ e $h$ derivabili. <ul><li><b>Continuità</b> in $x_0$: $g(x_0)=\\lim_{x\\to x_0^+}h(x)$. </li><li><b>Derivabilità</b> in $x_0$: <em>serve la continuità</em>, e in più $g'(x_0)=\\lim_{x\\to x_0^+}h'(x)$, cioè derivata sinistra uguale a derivata destra. </li></ul> Si ottengono due equazioni nei due parametri.</p>"
},
{
"k": "attenzione",
"html": "<p><b>Errore da evitare.</b> Imporre solo l'uguaglianza delle derivate, dimenticando la continuità: una funzione discontinua non è mai derivabile.</p>"
},
{
"k": "es",
"n": 30
},
{
"k": "es",
"n": 31
},
{
"k": "es",
"n": 32
},
{
"k": "es",
"n": 33
}
]
}
]
}
],
"simulazioni": [
{
"key": "prima-prova",
"title": "Prima prova (lezioni 1–21)",
"minuti": 120,
"desc": "Un esercizio per ciascun tipo di quesito della prova dell'11 novembre, nello stesso ordine.",
"slots": [
{
"label": "Calcolo combinatorio",
"pool": [
{
"cap": "R1",
"sec": 1
},
{
"cap": "1",
"sec": 5
},
{
"cap": "7",
"sec": 3,
"sub": "Calcolo combinatorio"
}
]
},
{
"label": "Percentuali",
"pool": [
{
"cap": "2",
"sec": 11
},
{
"cap": "3",
"sec": 1
},
{
"cap": "7",
"sec": 3,
"sub": "Percentuali e progressioni"
}
]
},
{
"label": "Progressioni geometriche",
"pool": [
{
"cap": "R1",
"sec": 2
}
]
},
{
"label": "Disequazione esponenziale o logaritmica",
"pool": [
{
"cap": "R1",
"sec": 3
},
{
"cap": "3",
"sec": 9
}
]
},
{
"label": "Limite di successione",
"pool": [
{
"cap": "R1",
"sec": 7
},
{
"cap": "5",
"sec": 4
},
{
"cap": "5",
"sec": 7
},
{
"cap": "7",
"sec": 3,
"sub": "Limiti di successioni"
}
]
},
{
"label": "Derivate",
"pool": [
{
"cap": "6",
"sec": 7
},
{
"cap": "7",
"sec": 1
},
{
"cap": "7",
"sec": 3,
"sub": "Calcolo di derivate"
}
]
},
{
"label": "Disequazione fratta e irrazionale",
"pool": [
{
"cap": "R1",
"sec": 4
},
{
"cap": "R1",
"sec": 5
},
{
"cap": "2",
"sec": 3
},
{
"cap": "3",
"sec": 6
}
]
},
{
"label": "Trigonometria e domini",
"pool": [
{
"cap": "R1",
"sec": 6
},
{
"cap": "4",
"sec": 5
},
{
"cap": "4",
"sec": 7
},
{
"cap": "5",
"sec": 1
}
]
},
{
"label": "Limiti di funzioni",
"pool": [
{
"cap": "R1",
"sec": 8
},
{
"cap": "6",
"sec": 3
},
{
"cap": "7",
"sec": 3,
"sub": "Limiti di funzioni"
}
]
},
{
"label": "Retta tangente",
"pool": [
{
"cap": "R1",
"sec": 9
}
]
},
{
"label": "Asintoti",
"pool": [
{
"cap": "R1",
"sec": 10
},
{
"cap": "6",
"sec": 4
}
]
},
{
"label": "Continuità e derivabilità con parametri",
"pool": [
{
"cap": "R1",
"sec": 11
}
]
}
]
},
{
"key": "seconda-prova",
"title": "Seconda prova (lezioni 22–35)",
"minuti": 120,
"desc": "Calcolo differenziale, integrali, algebra lineare, probabilità e statistica.",
"slots": [
{
"label": "Teoremi del calcolo differenziale",
"pool": [
{
"cap": "8",
"sec": 1
},
{
"cap": "8",
"sec": 2
}
]
},
{
"label": "Studio di funzione",
"pool": [
{
"cap": "8",
"sec": 3
},
{
"cap": "8",
"sec": 4
},
{
"cap": "8",
"sec": 7
}
]
},
{
"label": "Taylor e limiti",
"pool": [
{
"cap": "8",
"sec": 5
},
{
"cap": "8",
"sec": 6
}
]
},
{
"label": "Integrale e teorema fondamentale",
"pool": [
{
"cap": "9",
"sec": 1
}
]
},
{
"label": "Primitive",
"pool": [
{
"cap": "9",
"sec": 2
}
]
},
{
"label": "Funzioni razionali e aree",
"pool": [
{
"cap": "9",
"sec": 3
}
]
},
{
"label": "Vettori e rette",
"pool": [
{
"cap": "10",
"sec": 1
}
]
},
{
"label": "Piani, matrici, trasformazioni",
"pool": [
{
"cap": "10",
"sec": 2
}
]
},
{
"label": "Determinante e Cramer",
"pool": [
{
"cap": "10",
"sec": 3
}
]
},
{
"label": "Rango e Rouché–Capelli",
"pool": [
{
"cap": "10",
"sec": 4
}
]
},
{
"label": "Eventi e probabilità",
"pool": [
{
"cap": "11",
"sec": 1
}
]
},
{
"label": "Indipendenza e probabilità condizionata",
"pool": [
{
"cap": "11",
"sec": 2
}
]
},
{
"label": "Distribuzione e binomiale",
"pool": [
{
"cap": "11",
"sec": 3
}
]
},
{
"label": "Media e varianza",
"pool": [
{
"cap": "11",
"sec": 4
}
]
},
{
"label": "Variabili continue e normale",
"pool": [
{
"cap": "12",
"sec": 5
},
{
"cap": "12",
"sec": 6
}
]
},
{
"label": "Statistica",
"pool": [
{
"cap": "12",
"sec": 7
}
]
}
]
},
{
"key": "analisi",
"title": "Derivate e integrali",
"minuti": 60,
"desc": "Teoremi del calcolo differenziale, Taylor, primitive, funzioni razionali e aree.",
"slots": [
{
"label": "Teoremi del calcolo differenziale",
"pool": [
{
"cap": "8",
"sec": 1
},
{
"cap": "8",
"sec": 2
}
]
},
{
"label": "Taylor e limiti",
"pool": [
{
"cap": "8",
"sec": 5
},
{
"cap": "8",
"sec": 6
}
]
},
{
"label": "Primitive",
"pool": [
{
"cap": "9",
"sec": 2
}
]
},
{
"label": "Funzioni razionali e aree",
"pool": [
{
"cap": "9",
"sec": 3
}
]
}
]
},
{
"key": "algebra-lineare",
"title": "Algebra lineare",
"minuti": 60,
"desc": "Vettori e rette, piani e matrici, determinante e Cramer, rango e Rouché–Capelli.",
"slots": [
{
"label": "Vettori e rette",
"pool": [
{
"cap": "10",
"sec": 1
}
]
},
{
"label": "Piani, matrici, trasformazioni",
"pool": [
{
"cap": "10",
"sec": 2
}
]
},
{
"label": "Determinante e Cramer",
"pool": [
{
"cap": "10",
"sec": 3
}
]
},
{
"label": "Rango e Rouché–Capelli",
"pool": [
{
"cap": "10",
"sec": 4
}
]
}
]
},
{
"key": "probabilita",
"title": "Probabilità e statistica",
"minuti": 60,
"desc": "Eventi, indipendenza e probabilità condizionata, binomiale, media e varianza, variabili continue e normale, statistica.",
"slots": [
{
"label": "Eventi e probabilità",
"pool": [
{
"cap": "11",
"sec": 1
}
]
},
{
"label": "Indipendenza e probabilità condizionata",
"pool": [
{
"cap": "11",
"sec": 2
}
]
},
{
"label": "Distribuzione e binomiale",
"pool": [
{
"cap": "11",
"sec": 3
}
]
},
{
"label": "Media e varianza",
"pool": [
{
"cap": "11",
"sec": 4
}
]
},
{
"label": "Variabili continue e normale",
"pool": [
{
"cap": "12",
"sec": 5
},
{
"cap": "12",
"sec": 6
}
]
},
{
"label": "Statistica",
"pool": [
{
"cap": "12",
"sec": 7
}
]
}
]
}
],
"totale": 509
};
window.FILE_DATI = ["scheda01", "scheda02", "scheda03", "scheda04", "scheda05", "scheda06", "scheda07", "scheda08", "scheda09", "scheda10", "scheda11", "scheda12", "scheda-recupero-1"];
