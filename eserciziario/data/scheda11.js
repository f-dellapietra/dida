// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("11", [
{
"n": 1,
"level": 1,
"text": "<p>Si lancia un dado; siano $E_1$ = “esce un multiplo di $3$” ed $E_2$ = “esce un numero dispari”. Scrivere gli eventi come sottoinsiemi di $\\mathcal S=\\{1,2,3,4,5,6\\}$ e calcolare $P(E_1)$, $P(E_2)$, $P(E_1\\cap E_2)$, $P(E_1\\cup E_2)$, $P(E_2^c)$.</p>",
"steps": [
"<p>$E_1=\\{3,6\\}$, $P(E_1)=\\frac13$; $E_2=\\{1,3,5\\}$, $P(E_2)=\\frac12$; $E_1\\cap E_2=\\{3\\}$, $P=\\frac16$; $E_1\\cup E_2=\\{1,3,5,6\\}$, $P=\\frac23$ (oppure $\\frac13+\\frac12-\\frac16$); $E_2^c=\\{2,4,6\\}$, $P=\\frac12$.</p>"
],
"sec": 1,
"id": "11-1",
"q": [
{
"t": "fin",
"r": "{3,6}",
"p": "$E_1=$"
},
{
"t": "num",
"r": "1/3",
"p": "$P(E_1)=$"
},
{
"t": "num",
"r": "1/2",
"p": "$P(E_2)=$"
},
{
"t": "num",
"r": "1/6",
"p": "$P(E_1\\cap E_2)=$"
},
{
"t": "num",
"r": "2/3",
"p": "$P(E_1\\cup E_2)=$"
},
{
"t": "num",
"r": "1/2",
"p": "$P(E_2^c)=$"
}
],
"mode": "scritta"
},
{
"n": 2,
"level": 1,
"text": "<p>Si lanciano due dadi. Calcolare la probabilità che: (a) la somma sia $5$; (b) la somma sia al più $4$; (c) il prodotto dei due numeri sia pari.</p>",
"steps": [
"<p>I $36$ risultati sono equiprobabili. (a) $(1,4),\\allowbreak(2,3),\\allowbreak(3,2),\\allowbreak(4,1)$: $\\frac4{36}=\\frac19$.</p>",
"<p>(b) somme $2$, $3$, $4$: $1+2+3=6$ coppie, $\\frac16$.</p>",
"<p>(c) Il prodotto è dispari solo se i due numeri sono dispari: $3\\cdot3=9$ coppie; con l'evento opposto, $1-\\frac9{36}=\\frac34$.</p>"
],
"sec": 1,
"id": "11-2",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{1}{9}$",
"$\\frac{1}{12}$",
"$\\frac{5}{36}$",
"$\\frac{1}{6}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{1}{6}$",
"$\\frac{1}{12}$",
"$\\frac{1}{9}$",
"$\\frac{1}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac{3}{4}$",
"$\\frac{1}{2}$",
"$\\frac{1}{4}$",
"$\\frac{2}{3}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 3,
"level": 1,
"text": "<p>Si lancia un dado $20$ volte e si ottiene <span class=\"dm\">$$3,\\ 6,\\ 1,\\ 6,\\ 2,\\ 5,\\ 6,\\ 4,\\ 1,\\ 3,\\ 6,\\ 2,\\ 5,\\ 1,\\ 4,\\ 6,\\ 3,\\ 2,\\ 6,\\ 5 .$$</span> (a) Calcolare la frequenza assoluta e la frequenza relativa del risultato $6$. (b) Calcolare la frequenza relativa dei risultati pari e confrontarla con la probabilità di ottenere un numero pari.</p>",
"steps": [
"<p>(a) $F(6)=6$, $f(6)=\\frac6{20}=0{,}3$.</p>",
"<p>(b) I pari sono $6,6,2,6,4,6,2,4,6,2,6$: $F=11$, $f=\\frac{11}{20}=0{,}55$, vicina ma non uguale alla probabilità $\\frac36=\\frac12$. Frequenza (osservata) e probabilità (del modello) sono cose diverse.</p>"
],
"sec": 1,
"id": "11-3",
"q": [
{
"t": "mc",
"p": "(a) frequenza assoluta del $6$:",
"o": [
"$6$",
"$5$",
"$3$",
"$7$"
],
"k": 0
},
{
"t": "mc",
"p": "(a) frequenza relativa del $6$:",
"o": [
"$0{,}3$",
"$\\frac16$",
"$0{,}6$",
"$0{,}25$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) frequenza relativa dei pari:",
"o": [
"$0{,}55$",
"$0{,}5$",
"$0{,}45$",
"$0{,}6$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 4,
"level": 2,
"text": "<p>Si lanciano $3$ monete. Scrivere lo spazio degli eventi e calcolare la probabilità di: (a) ottenere esattamente due teste; (b) ottenere almeno una testa (usare l'evento opposto); (c) ottenere tre risultati uguali.</p>",
"steps": [
"<p>$\\mathcal S=\\{TTT,TTC,TCT,CTT,TCC,CTC,CCT,CCC\\}$, $8$ eventi equiprobabili. (a) $TTC,TCT,CTT$: $\\frac38$.</p>",
"<p>(b) L'opposto è $CCC$: $1-\\frac18=\\frac78$.</p>",
"<p>(c) $TTT$, $CCC$: $\\frac28=\\frac14$.</p>"
],
"sec": 1,
"id": "11-4",
"q": [
{
"t": "num",
"r": "3/8",
"p": "(a)"
},
{
"t": "num",
"r": "7/8",
"p": "(b)"
},
{
"t": "num",
"r": "1/4",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 5,
"level": 2,
"text": "<p>In un'area protetta il $40\\%$ degli stagni ospita la specie di anfibio $A$, il $25\\%$ la specie $B$ e il $10\\%$ entrambe. Si sceglie uno stagno a caso. Calcolare la probabilità che ospiti: (a) almeno una delle due specie; (b) nessuna delle due; (c) solo la specie $A$.</p>",
"steps": [
"<p>(a) $P(A\\cup B)=0{,}40+0{,}25-0{,}10=0{,}55$.</p>",
"<p>(b) È l'opposto: $1-0{,}55=0{,}45$.</p>",
"<p>(c) $A$ è l'unione degli eventi incompatibili “$A$ e $B$” e “solo $A$”: $0{,}40-0{,}10=0{,}30$.</p>"
],
"sec": 1,
"id": "11-5",
"q": [
{
"t": "num",
"r": "0.55",
"p": "(a)"
},
{
"t": "num",
"r": "0.45",
"p": "(b)"
},
{
"t": "num",
"r": "0.3",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 6,
"level": 2,
"text": "<p>Un'urna contiene $2$ palline bianche e $4$ nere. Se ne estraggono $2$ senza rimettere la prima nell'urna. Calcolare la probabilità che: (a) siano entrambe bianche; (b) ci sia almeno una bianca. (c) Quanto vale la probabilità (a) se la prima pallina viene rimessa nell'urna?</p>",
"steps": [
"<p>Senza reimmissione le coppie (non ordinate) sono $\\binom62=15$, equiprobabili. (a) Una sola coppia è di due bianche: $\\frac1{15}$.</p>",
"<p>(b) Le coppie di due nere sono $\\binom42=6$: $1-\\frac6{15}=\\frac35$.</p>",
"<p>(c) Con reimmissione le estrazioni ordinate sono $36$, quelle con due bianche $4$: $\\frac4{36}=\\frac19$.</p>"
],
"sec": 1,
"id": "11-6",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{1}{15}$",
"$\\frac{1}{9}$",
"$\\frac{2}{15}$",
"$\\frac{1}{30}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{3}{5}$",
"$\\frac{2}{5}$",
"$\\frac{8}{15}$",
"$\\frac{2}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac{1}{9}$",
"$\\frac{1}{15}$",
"$\\frac{1}{3}$",
"$\\frac{2}{9}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 7,
"level": 2,
"text": "<p>Quale delle seguenti affermazioni è vera? (a) Due eventi opposti sono sempre incompatibili. (b) Due eventi incompatibili sono sempre opposti. (c) Se $P(E_1)+P(E_2)=1$, allora $E_1$ ed $E_2$ sono opposti. (d) Se $E_1$ ed $E_2$ sono incompatibili, allora $P(E_1\\cup E_2)=P(E_1)\\cdot P(E_2)$.</p>",
"steps": [
"<p>Solo la (a): $E\\cap E^c=\\emptyset$. La</p>",
"<p>(b) è falsa: con un dado, “esce $1$” ed “esce $2$” sono incompatibili, ma non opposti. La</p>",
"<p>(c) è falsa: “esce $1$, $2$ o $3$” ed “esce $3$, $4$ o $5$” hanno probabilità $\\frac12$ ciascuno, ma non sono opposti (hanno in comune il $3$). La</p>",
"<p>(d) è falsa: per eventi incompatibili le probabilità si <em>sommano</em>.</p>"
],
"sec": 1,
"id": "11-7",
"q": [
{
"t": "mc",
"p": "L'affermazione vera è la",
"o": [
"(a)",
"(b)",
"(c)",
"(d)"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 8,
"level": 3,
"text": "<p>Da un mazzo di $40$ carte (quattro semi, con un asso per seme) se ne estraggono $2$. Calcolare la probabilità che: (a) siano due assi; (b) ci sia almeno un asso.</p>",
"steps": [
"<p>Le coppie di carte sono $\\binom{40}2=780$. (a) Le coppie di assi sono $\\binom42=6$: $\\frac6{780}=\\frac1{130}$.</p>",
"<p>(b) Le coppie senza assi sono $\\binom{36}2=630$: $1-\\frac{630}{780}=\\frac{150}{780}=\\frac5{26}\\approx0{,}19$.</p>"
],
"sec": 1,
"id": "11-8",
"q": [
{
"t": "num",
"r": "1/130",
"p": "(a)"
},
{
"t": "num",
"r": "5/26",
"p": "(b)"
}
],
"mode": "scritta"
},
{
"n": 9,
"level": 1,
"text": "<p>Si lanciano una moneta e un dado. (a) Calcolare la probabilità di ottenere croce e un numero maggiore o uguale a $5$. (b) Gli eventi $E_C$ = “esce croce” ed $E_{\\ge5}$ = “esce un numero maggiore o uguale a $5$” sono indipendenti?</p>",
"steps": [
"<p>(a) In $\\mathcal S_m\\times\\mathcal S_d$ ($12$ eventi equiprobabili) l'evento è $\\{(C,5),\\allowbreak(C,6)\\}$: $\\frac2{12}=\\frac16$.</p>",
"<p>(b) Sì: $P(E_C)\\cdot P(E_{\\ge5})=\\frac12\\cdot\\frac13=\\frac16=P(E_C\\cap E_{\\ge5})$.</p>"
],
"sec": 2,
"id": "11-9",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{1}{6}$",
"$\\frac{1}{12}$",
"$\\frac{1}{3}$",
"$\\frac{1}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) gli eventi $E_C$ ed $E_{\\ge5}$",
"o": [
"sono indipendenti",
"non sono indipendenti",
"sono incompatibili"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 10,
"level": 1,
"text": "<p>Si lancia un dado; siano $E_1$ = “esce un numero pari” ed $E_2$ = “esce un numero maggiore o uguale a $4$”. Calcolare $P(E_1\\cap E_2)$ e $P(E_2\\mid E_1)$. Gli eventi sono indipendenti?</p>",
"steps": [
"<p>$E_1\\cap E_2=\\{4,6\\}$, $P=\\frac13$. $P(E_2\\mid E_1)=\\frac{|E_1\\cap E_2|}{|E_1|}=\\frac23$. Non sono indipendenti: $P(E_2\\mid E_1)=\\frac23\\ne\\frac12=P(E_2)$ (equivalentemente $\\frac13\\ne\\frac12\\cdot\\frac12$).</p>"
],
"sec": 2,
"id": "11-10",
"q": [
{
"t": "mc",
"p": "$P(E_1\\cap E_2)=$",
"o": [
"$\\frac{1}{3}$",
"$\\frac{1}{4}$",
"$\\frac{1}{2}$",
"$\\frac{1}{6}$"
],
"k": 0
},
{
"t": "mc",
"p": "$P(E_2\\mid E_1)=$",
"o": [
"$\\frac{2}{3}$",
"$\\frac{1}{2}$",
"$\\frac{1}{3}$",
"$\\frac{1}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "Gli eventi $E_1$ ed $E_2$",
"o": [
"non sono indipendenti",
"sono indipendenti",
"sono incompatibili"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 11,
"level": 2,
"text": "<p>Un'urna contiene $3$ palline numerate da $1$ a $3$. Se ne estrae una e, senza rimetterla nell'urna, un'altra. (a) Scrivere lo spazio degli eventi $\\mathcal S$. (b) Siano $E_A$ = “la prima estratta è dispari” ed $E_B$ = “la seconda estratta è la $2$”. Calcolare $P(E_A)$, $P(E_B)$ e $P(E_B\\mid E_A)$. (c) Gli eventi sono indipendenti?</p>",
"steps": [
"<p>(a) $\\mathcal S=\\{(1,2),\\allowbreak(1,3),\\allowbreak(2,1),\\allowbreak(2,3),\\allowbreak(3,1),\\allowbreak(3,2)\\}$, $6$ eventi equiprobabili.</p>",
"<p>(b) $E_A=\\{(1,2),\\allowbreak(1,3),\\allowbreak(3,1),\\allowbreak(3,2)\\}$, $P(E_A)=\\frac23$; $E_B=\\{(1,2),\\allowbreak(3,2)\\}$, $P(E_B)=\\frac13$; $E_A\\cap E_B=E_B$, quindi $P(E_B\\mid E_A)=\\frac{1/3}{2/3}=\\frac12$.</p>",
"<p>(c) No: $\\frac12\\ne\\frac13$. Sapere che la prima è dispari rende più probabile che la $2$ sia rimasta nell'urna.</p>"
],
"sec": 2,
"id": "11-11",
"q": [
{
"t": "num",
"r": "6",
"p": "(a) numero di eventi elementari:"
},
{
"t": "num",
"r": "2/3",
"p": "(b) $P(E_A)=$"
},
{
"t": "num",
"r": "1/3",
"p": "$P(E_B)=$"
},
{
"t": "num",
"r": "1/2",
"p": "$P(E_B\\mid E_A)=$"
},
{
"t": "mc",
"p": "(c) gli eventi $E_A$ ed $E_B$",
"o": [
"non sono indipendenti",
"sono indipendenti",
"sono incompatibili"
],
"k": 0
}
],
"mode": "scritta"
},
{
"n": 12,
"level": 2,
"text": "<p>Si lanciano due dadi. Calcolare: (a) la probabilità che la somma sia almeno $10$ sapendo che il primo dado ha dato $6$; (b) la probabilità di un doppio sapendo che la somma è almeno $10$; (c) la probabilità che il primo dado abbia dato $6$ sapendo che la somma è almeno $10$.</p>",
"steps": [
"<p>(a) Il secondo deve dare almeno $4$: $\\frac36=\\frac12$.</p>",
"<p>(b) Le coppie con somma almeno $10$ sono $(4,6),\\allowbreak(5,5),\\allowbreak(6,4),\\allowbreak(5,6),\\allowbreak(6,5),\\allowbreak(6,6)$; i doppi sono $2$: $\\frac26=\\frac13$.</p>",
"<p>(c) Fra le $6$ coppie, quelle con il primo dado $6$ sono $3$: $\\frac12$.</p>"
],
"sec": 2,
"id": "11-12",
"q": [
{
"t": "num",
"r": "1/2",
"p": "(a)"
},
{
"t": "num",
"r": "1/3",
"p": "(b)"
},
{
"t": "num",
"r": "1/2",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 13,
"level": 2,
"text": "<p>Su $200$ campioni di suolo, $60$ contengono metalli pesanti, $50$ sono acidi e $20$ sono sia acidi sia contaminati da metalli. Si sceglie un campione a caso. (a) Qual è la probabilità che sia acido, sapendo che contiene metalli? (b) Qual è la probabilità che contenga metalli, sapendo che è acido? (c) Gli eventi “contiene metalli” ed “è acido” sono indipendenti?</p>",
"steps": [
"<p>(a) $\\frac{20}{60}=\\frac13$.</p>",
"<p>(b) $\\frac{20}{50}=\\frac25$.</p>",
"<p>(c) No: $P(\\text{metalli})\\cdot P(\\text{acido})=0{,}3\\cdot0{,}25=0{,}075\\ne0{,}1=P(\\text{entrambi})$; anche $P(\\text{acido}\\mid\\text{metalli})=\\frac13\\ne\\frac14=P(\\text{acido})$.</p>"
],
"sec": 2,
"id": "11-13",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{1}{3}$",
"$\\frac{1}{10}$",
"$\\frac{2}{5}$",
"$\\frac{1}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{2}{5}$",
"$\\frac{1}{3}$",
"$\\frac{1}{10}$",
"$\\frac{1}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) gli eventi",
"o": [
"non sono indipendenti",
"sono indipendenti",
"sono incompatibili"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 14,
"level": 2,
"text": "<p>Una stazione di monitoraggio ha due sensori che funzionano in modo indipendente: il primo con probabilità $0{,}9$, il secondo con probabilità $0{,}8$. Calcolare la probabilità che: (a) funzionino entrambi; (b) funzioni almeno uno dei due; (c) non funzioni nessuno dei due.</p>",
"steps": [
"<p>(a) Per l'indipendenza $0{,}9\\cdot0{,}8=0{,}72$.</p>",
"<p>(b) $0{,}9+0{,}8-0{,}72=0{,}98$.</p>",
"<p>(c) È l'opposto di (b): $0{,}02$ (anche $0{,}1\\cdot0{,}2$).</p>"
],
"sec": 2,
"id": "11-14",
"q": [
{
"t": "num",
"r": "0.72",
"p": "(a)"
},
{
"t": "num",
"r": "0.98",
"p": "(b)"
},
{
"t": "num",
"r": "0.02",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 15,
"level": 2,
"text": "<p>Due eventi $E_1$ ed $E_2$ hanno $P(E_1)=0{,}3$ e $P(E_2)=0{,}4$. (a) Se sono incompatibili, sono anche indipendenti? (b) Se invece sono indipendenti, quanto vale $P(E_1\\cup E_2)$?</p>",
"steps": [
"<p>(a) No: $P(E_1\\cap E_2)=0\\ne0{,}12=P(E_1)P(E_2)$.</p>",
"<p>(b) $P(E_1\\cap E_2)=0{,}12$, quindi $P(E_1\\cup E_2)=0{,}3+0{,}4-0{,}12=0{,}58$.</p>"
],
"sec": 2,
"id": "11-15",
"q": [
{
"t": "mc",
"p": "(a) se sono incompatibili,",
"o": [
"non sono indipendenti",
"sono indipendenti",
"sono opposti"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $P(E_1\\cup E_2)=$",
"o": [
"$0{,}58$",
"$0{,}7$",
"$0{,}12$",
"$0{,}82$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 16,
"level": 3,
"text": "<p>Un'urna contiene $4$ palline numerate da $1$ a $4$; se ne estraggono due, una dopo l'altra. Siano $E_A$ = “la prima estratta è pari” ed $E_B$ = “la seconda estratta è pari”. Calcolare $P(E_B)$ e $P(E_B\\mid E_A)$: (a) se la prima pallina viene rimessa nell'urna; (b) se non viene rimessa. In quale dei due casi gli eventi sono indipendenti?</p>",
"steps": [
"<p>(a) $16$ coppie ordinate equiprobabili; $E_B$ ne contiene $8$: $P(E_B)=\\frac12$; $E_A\\cap E_B$ ne contiene $4$, $P(E_B\\mid E_A)=\\frac4{8}=\\frac12$: indipendenti.</p>",
"<p>(b) $12$ coppie; $E_B$ ne contiene $6$ ($3$ scelte della prima per ognuna delle due pari): $P(E_B)=\\frac12$; $E_A\\cap E_B=\\{(2,4),\\allowbreak(4,2)\\}$, $P(E_B\\mid E_A)=\\frac2{6}=\\frac13\\ne\\frac12$: non indipendenti.</p>"
],
"sec": 2,
"id": "11-16",
"q": [
{
"t": "num",
"r": "1/2",
"p": "(a) $P(E_B)=$"
},
{
"t": "num",
"r": "1/2",
"p": "$P(E_B\\mid E_A)=$"
},
{
"t": "num",
"r": "1/2",
"p": "(b) $P(E_B)=$"
},
{
"t": "num",
"r": "1/3",
"p": "$P(E_B\\mid E_A)=$"
},
{
"t": "mc",
"p": "Gli eventi sono indipendenti",
"o": [
"solo con la reimmissione",
"solo senza la reimmissione",
"in entrambi i casi",
"in nessuno dei due casi"
],
"k": 0
}
],
"mode": "scritta"
},
{
"n": 17,
"level": 1,
"text": "<p>Calcolare $5!$, $6!$, $\\dbinom73$, $\\dbinom{10}2$ e $\\dbinom{10}8$. Perché gli ultimi due sono uguali?</p>",
"steps": [
"<p>$5!=120$, $6!=720$, $\\binom73=\\frac{7\\cdot6\\cdot5}{3\\cdot2}=35$, $\\binom{10}2=\\frac{10\\cdot9}2=45=\\binom{10}8$: scegliere gli $8$ oggetti da prendere equivale a scegliere i $2$ da lasciare, $\\binom nk=\\binom n{n-k}$.</p>"
],
"sec": 3,
"id": "11-17",
"q": [
{
"t": "num",
"r": "120",
"p": "$5!=$"
},
{
"t": "num",
"r": "720",
"p": "$6!=$"
},
{
"t": "num",
"r": "35",
"p": "$\\binom73=$"
},
{
"t": "num",
"r": "45",
"p": "$\\binom{10}2=$"
},
{
"t": "num",
"r": "45",
"p": "$\\binom{10}8=$"
}
],
"mode": "scritta"
},
{
"n": 18,
"level": 1,
"text": "<p>(a) In quanti ordini diversi si possono analizzare $4$ campioni? (b) In quanti modi si possono scegliere $2$ specie fra $7$ per uno studio? (c) Fra $7$ volontari se ne scelgono due, uno per i rilievi e uno per le foto: in quanti modi?</p>",
"steps": [
"<p>(a) $4!=24$.</p>",
"<p>(b) L'ordine non conta: $\\binom72=21$.</p>",
"<p>(c) L'ordine conta: $7\\cdot6=42$.</p>"
],
"sec": 3,
"id": "11-18",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$24$",
"$16$",
"$4$",
"$12$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$21$",
"$42$",
"$14$",
"$49$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$42$",
"$21$",
"$49$",
"$13$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 19,
"level": 2,
"text": "<p>Si lancia $4$ volte una moneta; sia $X$ il numero di teste. Scrivere la distribuzione di probabilità di $X$ e calcolare $P(X\\ge3)$.</p>",
"steps": [
"<p>$P(X=k)=\\binom4k\\frac1{16}$: $P(X=0)=\\frac1{16}$, $P(X=1)=\\frac4{16}=\\frac14$, $P(X=2)=\\frac6{16}=\\frac38$, $P(X=3)=\\frac14$, $P(X=4)=\\frac1{16}$. $P(X\\ge3)=\\frac{4+1}{16}=\\frac5{16}$.</p>"
],
"sec": 3,
"id": "11-19",
"q": [
{
"t": "tup",
"r": "(1/16,1/4,3/8,1/4,1/16)",
"p": "$\\bigl(P(X=0),P(X=1),P(X=2),P(X=3),P(X=4)\\bigr)=$"
},
{
"t": "num",
"r": "5/16",
"p": "$P(X\\ge3)=$"
}
],
"mode": "scritta"
},
{
"n": 20,
"level": 2,
"text": "<p>Si lanciano due dadi; sia $X$ il più grande dei due numeri usciti. (a) Calcolare $P(X=1)$, $P(X=3)$ e $P(X=6)$. (b) Calcolare $P(X\\le3)$.</p>",
"steps": [
"<p>(a) $X=k$ quando un dado dà $k$ e l'altro al più $k$: le coppie sono $2k-1$, quindi $P(X=k)=\\frac{2k-1}{36}$: $P(X=1)=\\frac1{36}$, $P(X=3)=\\frac5{36}$, $P(X=6)=\\frac{11}{36}$.</p>",
"<p>(b) Entrambi i dadi danno al più $3$: $\\frac{9}{36}=\\frac14$.</p>"
],
"sec": 3,
"id": "11-20",
"q": [
{
"t": "mc",
"p": "(a) $P(X=1)=$",
"o": [
"$\\frac{1}{36}$",
"$\\frac{1}{6}$",
"$\\frac{1}{18}$",
"$\\frac{1}{12}$"
],
"k": 0
},
{
"t": "mc",
"p": "$P(X=3)=$",
"o": [
"$\\frac{5}{36}$",
"$\\frac{1}{6}$",
"$\\frac{1}{12}$",
"$\\frac{1}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "$P(X=6)=$",
"o": [
"$\\frac{11}{36}$",
"$\\frac{1}{6}$",
"$\\frac{1}{3}$",
"$\\frac{5}{18}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $P(X\\le3)=$",
"o": [
"$\\frac{1}{4}$",
"$\\frac{1}{2}$",
"$\\frac{5}{36}$",
"$\\frac{1}{12}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 21,
"level": 2,
"text": "<p>Si lancia $8$ volte una moneta non truccata. Calcolare: (a) $P(E_{T=4})$; (b) la probabilità che non esca mai $T$; (c) la probabilità che $T$ esca almeno una volta.</p>",
"steps": [
"<p>$|\\mathcal S|=2^8=256$. (a) $\\binom84\\frac1{256}=\\frac{70}{256}=\\frac{35}{128}\\approx0{,}27$.</p>",
"<p>(b) $\\frac1{256}$.</p>",
"<p>(c) Opposto di (b): $\\frac{255}{256}$.</p>"
],
"sec": 3,
"id": "11-21",
"q": [
{
"t": "num",
"r": "35/128",
"p": "(a) $P(E_{T=4})=$"
},
{
"t": "num",
"r": "1/256",
"p": "(b)"
},
{
"t": "num",
"r": "255/256",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 22,
"level": 2,
"text": "<p>Ogni seme di una specie germina con probabilità $0{,}7$, indipendentemente dagli altri. Se ne seminano $4$; sia $X$ il numero di semi germinati. Calcolare (a) $P(X=4)$; (b) $P(X=3)$; (c) $P(X\\ge3)$.</p>",
"steps": [
"<p>Binomiale con $n=4$, $p=0{,}7$, $q=0{,}3$. (a) $0{,}7^4=0{,}2401$.</p>",
"<p>(b) $\\binom43\\,0{,}7^3\\cdot0{,}3=4\\cdot0{,}343\\cdot0{,}3=0{,}4116$.</p>",
"<p>(c) $0{,}2401+0{,}4116=0{,}6517$.</p>"
],
"sec": 3,
"id": "11-22",
"q": [
{
"t": "mc",
"p": "(a) $P(X=4)=$",
"o": [
"$0{,}2401$",
"$0{,}0081$",
"$0{,}28$",
"$0{,}7$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $P(X=3)=$",
"o": [
"$0{,}4116$",
"$0{,}1029$",
"$0{,}0756$",
"$0{,}75$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) $P(X\\ge3)=$",
"o": [
"$0{,}6517$",
"$0{,}3483$",
"$0{,}4116$",
"$0{,}9163$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 23,
"level": 2,
"text": "<p>Una macchina di Galton ha $5$ file di chiodi e le scatole $0,1,\\dots,5$. (a) Qual è la probabilità che una pallina cada nella scatola $2$? (b) Qual è la probabilità che cada in una delle due scatole estreme, $0$ o $5$? (c) Quali sono le scatole più probabili?</p>",
"steps": [
"<p>$P(k)=\\binom5k\\frac1{32}$. (a) $\\frac{10}{32}=\\frac5{16}$.</p>",
"<p>(b) $\\frac{1+1}{32}=\\frac1{16}$.</p>",
"<p>(c) La $2$ e la $3$, con $\\binom52=\\binom53=10$ cammini ciascuna.</p>"
],
"sec": 3,
"id": "11-23",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{5}{16}$",
"$\\frac{1}{32}$",
"$\\frac{1}{5}$",
"$\\frac{3}{16}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{1}{16}$",
"$\\frac{1}{32}$",
"$\\frac{1}{8}$",
"$\\frac{1}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) le scatole più probabili:",
"o": [
"la $2$ e la $3$",
"solo la $2$",
"la $0$ e la $5$",
"sono tutte ugualmente probabili"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 24,
"level": 3,
"text": "<p>I semi di un lotto germinano ciascuno con probabilità $0{,}9$. Se ne seminano $10$ in vaschette separate. (a) Qual è la probabilità che germinino tutti? (b) Qual è la probabilità che ne germinino almeno $9$? (c) Se i $10$ semi fossero nella stessa vaschetta, il modello binomiale sarebbe ancora adatto? Perché?</p>",
"steps": [
"<p>(a) $0{,}9^{10}\\approx0{,}349$.</p>",
"<p>(b) $0{,}9^{10}+10\\cdot0{,}9^9\\cdot0{,}1\\approx0{,}349+0{,}387=0{,}736$.</p>",
"<p>(c) Meno: la binomiale richiede prove indipendenti; semi della stessa vaschetta condividono terra, acqua e luce, e possono fallire tutti insieme (per esempio se la vaschetta si secca).</p>"
],
"sec": 3,
"id": "11-24",
"q": [
{
"t": "num",
"r": "0.3487",
"p": "(a) (tre cifre decimali)",
"tol": 0.001
},
{
"t": "num",
"r": "0.7361",
"p": "(b) (tre cifre decimali)",
"tol": 0.001
},
{
"t": "mc",
"p": "(c)",
"o": [
"no: le germinazioni non sarebbero più indipendenti",
"sì: la probabilità di germinare di ogni seme resta $0{,}9$",
"no: con $10$ semi la binomiale non si può usare",
"sì: basta che i semi vengano dallo stesso lotto"
],
"k": 0
}
],
"mode": "scritta"
},
{
"n": 25,
"level": 1,
"text": "<p>In $8$ vaschette con $10$ semi ciascuna germinano rispettivamente $7$, $9$, $8$, $6$, $8$, $10$, $7$, $9$ semi. Sia $X$ il numero di semi germinati in una vaschetta. (a) Calcolare la media empirica $m_8$. (b) Calcolare le frequenze relative $f_8(7)$, $f_8(8)$, $f_8(9)$ e verificare che $m_8=\\sum_kk\\,f_8(k)$.</p>",
"steps": [
"<p>(a) $m_8=\\frac{7+9+8+6+8+10+7+9}8=\\frac{64}8=8$.</p>",
"<p>(b) $f_8(7)=f_8(8)=f_8(9)=\\frac28=\\frac14$, $f_8(6)=f_8(10)=\\frac18$; $6\\cdot\\frac18+7\\cdot\\frac14+8\\cdot\\frac14+9\\cdot\\frac14+10\\cdot\\frac18=\\frac{6+14+16+18+10}8=8$.</p>"
],
"sec": 4,
"id": "11-25",
"q": [
{
"t": "num",
"r": "8",
"p": "(a) $m_8=$"
},
{
"t": "num",
"r": "1/4",
"p": "(b) $f_8(7)=$"
},
{
"t": "num",
"r": "1/4",
"p": "$f_8(8)=$"
},
{
"t": "num",
"r": "1/4",
"p": "$f_8(9)=$"
}
],
"mode": "scritta"
},
{
"n": 26,
"level": 1,
"text": "<p>Una variabile aleatoria $X$ assume i valori $0$, $1$, $2$ con probabilità $0{,}5$, $0{,}3$, $0{,}2$. Calcolare $\\langle X\\rangle$, $\\langle X^2\\rangle$ e la varianza.</p>",
"steps": [
"<p>$\\langle X\\rangle=0\\cdot0{,}5+1\\cdot0{,}3+2\\cdot0{,}2=0{,}7$; $\\langle X^2\\rangle=0{,}3+4\\cdot0{,}2=1{,}1$; $\\sigma^2=1{,}1-0{,}7^2=0{,}61$ (e $\\sigma\\approx0{,}78$).</p>"
],
"sec": 4,
"id": "11-26",
"q": [
{
"t": "mc",
"p": "$\\langle X\\rangle=$",
"o": [
"$0{,}7$",
"$1$",
"$0{,}5$",
"$1{,}1$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\langle X^2\\rangle=$",
"o": [
"$1{,}1$",
"$0{,}49$",
"$0{,}7$",
"$1{,}4$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sigma^2=$",
"o": [
"$0{,}61$",
"$0{,}4$",
"$1{,}1$",
"$0{,}21$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 27,
"level": 2,
"text": "<p>Per giocare si pagano $2$ euro; si lancia un dado e si ricevono tanti euro quanto è il numero uscito. Sia $V$ la vincita netta. Calcolare il valore atteso di $V$. Il gioco conviene al giocatore?</p>",
"steps": [
"<p>$V=X-2$, con $X$ il risultato del dado: $\\langle V\\rangle=\\sum_{k=1}^6(k-2)\\frac16=\\frac72-2=\\frac32$. Sì: in media il giocatore guadagna $1{,}50$ euro a partita.</p>"
],
"sec": 4,
"id": "11-27",
"q": [
{
"t": "mc",
"p": "$\\langle V\\rangle=$",
"o": [
"$\\frac{3}{2}$",
"$\\frac{7}{2}$",
"$- \\frac{1}{2}$",
"$\\frac{1}{2}$"
],
"k": 0
},
{
"t": "mc",
"p": "Il gioco",
"o": [
"conviene al giocatore",
"non conviene al giocatore",
"è equo"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 28,
"level": 2,
"text": "<p>In una popolazione di anfibi il $30\\%$ degli individui è infetto da un fungo. Si catturano $20$ individui (le catture sono indipendenti); sia $X$ il numero di infetti. Calcolare il valore atteso, la varianza e la deviazione standard di $X$.</p>",
"steps": [
"<p>Binomiale con $n=20$, $p=0{,}3$: $\\langle X\\rangle=np=6$, $\\sigma^2=np(1-p)=4{,}2$, $\\sigma=\\sqrt{4{,}2}\\approx2{,}05$.</p>"
],
"sec": 4,
"id": "11-28",
"q": [
{
"t": "num",
"r": "6",
"p": "$\\langle X\\rangle=$"
},
{
"t": "num",
"r": "4.2",
"p": "$\\sigma^2=$"
},
{
"t": "num",
"r": "sqrt(4.2)",
"p": "$\\sigma\\approx$ (due cifre decimali)",
"tol": 0.01
}
],
"mode": "scritta"
},
{
"n": 29,
"level": 2,
"text": "<p>Si lancia un dado a quattro facce, numerate da $1$ a $4$, tutte con la stessa probabilità; sia $X$ il risultato. Calcolare $\\langle X\\rangle$, $\\langle X^2\\rangle$ e la varianza $\\sigma^2$.</p>",
"steps": [
"<p>$\\langle X\\rangle=\\frac{1+2+3+4}4=\\frac52$; $\\langle X^2\\rangle=\\frac{1+4+9+16}4=\\frac{15}2$; $\\sigma^2=\\frac{15}2-\\frac{25}4=\\frac54$.</p>"
],
"sec": 4,
"id": "11-29",
"q": [
{
"t": "mc",
"p": "$\\langle X\\rangle=$",
"o": [
"$\\frac{5}{2}$",
"$2$",
"$3$",
"$\\frac{10}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\langle X^2\\rangle=$",
"o": [
"$\\frac{15}{2}$",
"$\\frac{25}{4}$",
"$30$",
"$\\frac{5}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sigma^2=$",
"o": [
"$\\frac{5}{4}$",
"$\\frac{5}{2}$",
"$\\frac{1}{2}$",
"$\\frac{15}{2}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 30,
"level": 3,
"text": "<p>La variabile $X$ vale $-1$ e $1$, ciascuno con probabilità $\\frac12$; la variabile $Y$ vale $-3$, $0$, $3$ con probabilità $\\frac16$, $\\frac23$, $\\frac16$. Verificare che $\\langle X\\rangle=\\langle Y\\rangle$ e calcolare le due varianze. Quale delle due variabili è più dispersa intorno alla media?</p>",
"steps": [
"<p>$\\langle X\\rangle=\\langle Y\\rangle=0$. $\\sigma_X^2=\\frac12+\\frac12=1$; $\\sigma_Y^2=9\\cdot\\frac16+0+9\\cdot\\frac16=3$. È più dispersa $Y$: assume spesso il valore $0$, ma quando se ne allontana lo fa di molto.</p>"
],
"sec": 4,
"id": "11-30",
"q": [
{
"t": "num",
"r": "1",
"p": "$\\sigma_X^2=$"
},
{
"t": "num",
"r": "3",
"p": "$\\sigma_Y^2=$"
},
{
"t": "mc",
"p": "È più dispersa",
"o": [
"$Y$",
"$X$",
"nessuna delle due: hanno la stessa media"
],
"k": 0
}
],
"mode": "scritta"
}
]);
