// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("1", [
{
"n": 1,
"level": 1,
"text": "<p>Siano $U=\\{1,2,\\ldots,12\\}$, $A$ l'insieme dei multipli di $2$, $B$ quello dei multipli di $3$, $C$ quello dei divisori di $12$ (tutti in $U$). Scrivere per elencazione <span class=\"dm\">$$\\begin{gather*}\nA\\cap B\\cap C,\\qquad (A\\cup B)\\setminus C,\\\\\nC^{c},\\qquad A\\cap(B\\cup C).\n\\end{gather*}$$</span></p>",
"steps": [
"<p>$A=\\{2,4,6,8,10,12\\}$, $B=\\{3,6,9,12\\}$, $C=\\{1,2,3,4,6,12\\}$. Si ha $A\\cap B\\cap C=\\{6,12\\}$, $(A\\cup B)\\setminus C=\\{8,9,10\\}$, $C^{c}=\\{5,7,8,9,10,11\\}$, $A\\cap(B\\cup C)=\\{2,4,6,12\\}$.</p>"
],
"sec": 1,
"id": "1-1"
},
{
"n": 2,
"level": 1,
"text": "<p>Descrivere mediante una proprietà caratteristica gli insiemi <span class=\"dm\">$$\\{1,4,9,16,25\\},\\qquad\\{\\ldots,-6,-3,0,3,6,\\ldots\\},\\qquad\\Bigl\\{\\frac12,\\frac14,\\frac18,\\frac1{16}\\Bigr\\}.$$</span></p>",
"steps": [
"<p>$\\{n^{2}\\colon n\\in\\N,\\ n\\le5\\}$;  $\\{3k\\colon k\\in\\Z\\}$;  $\\{2^{-n}\\colon n\\in\\N,\\ n\\le4\\}$.</p>"
],
"sec": 1,
"id": "1-2"
},
{
"n": 3,
"level": 1,
"text": "<p>Scrivere per elencazione gli insiemi <span class=\"dm\">$$\\{x\\in\\N\\colon x^{2}-5x+6=0\\},\\quad\\{x\\in\\Z\\colon |x|&lt;3\\},\\quad\\{x\\in\\N\\colon 3x+1&lt;11\\}.$$</span></p>",
"steps": [
"<p>$\\{2,3\\}$;  $\\{-2,-1,0,1,2\\}$;  $\\{1,2,3\\}$.</p>"
],
"sec": 1,
"id": "1-3"
},
{
"n": 4,
"level": 1,
"text": "<p>Stabilire quali delle seguenti affermazioni sono vere: <span class=\"dm\">$$\\begin{gather*}\n\\emptyset\\in\\emptyset,\\qquad\\emptyset\\subseteq\\emptyset,\\qquad\\emptyset\\in\\{\\emptyset\\},\\\\\n\\{1\\}\\subseteq\\{\\{1\\},2\\},\\qquad\\{1\\}\\in\\{\\{1\\},2\\},\\qquad\\{1,2\\}\\subseteq\\{1,2,\\{1,2\\}\\}.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>Sono vere la seconda, la terza, la quinta e la sesta.</p>"
],
"sec": 1,
"id": "1-4"
},
{
"n": 5,
"level": 2,
"text": "<p>Scrivere l'insieme delle parti di $\\{1,\\{2\\}\\}$.</p>",
"steps": [
"<p>$\\bigl\\{\\emptyset,\\ \\{1\\},\\ \\{\\{2\\}\\},\\ \\{1,\\{2\\}\\}\\bigr\\}$.</p>"
],
"sec": 1,
"id": "1-5"
},
{
"n": 6,
"level": 2,
"text": "<p>Provare le <i>leggi di assorbimento</i>: $A\\cup(A\\cap B)=A$ e $A\\cap(A\\cup B)=A$.</p>",
"steps": [
"<p>Poiché $A\\cap B\\subseteq A$, unire $A\\cap B$ ad $A$ non aggiunge elementi: $A\\cup(A\\cap B)=A$. Poiché $A\\subseteq A\\cup B$, gli elementi comuni ad $A$ e ad $A\\cup B$ sono esattamente quelli di $A$: $A\\cap(A\\cup B)=A$.</p>"
],
"sec": 1,
"id": "1-6"
},
{
"n": 7,
"level": 2,
"text": "<p>Dimostrare o confutare con un controesempio: <ol class=\"alfa\"><li>se $A\\setminus B=B\\setminus A$, allora $A=B$; </li><li>se $A\\cup B=A\\cup C$, allora $B=C$; </li><li>$A\\cap B=A$ se e solo se $A\\subseteq B$. </li></ol>",
"steps": [
"<p>(1) Vera: se esistesse $x\\in A\\setminus B$, sarebbe $x\\in B\\setminus A$, e quindi $x\\in B$, assurdo; dunque $A\\setminus B=\\emptyset$, cioè $A\\subseteq B$, e analogamente $B\\subseteq A$. (2) Falsa: $A=\\{1,2\\}$, $B=\\{1\\}$, $C=\\{2\\}$. (3) Vera.</p>"
],
"sec": 1,
"id": "1-7"
},
{
"n": 8,
"level": 1,
"text": "<p>Sia $U$ l'insieme delle specie presenti in una riserva, $M$ l'insieme dei mammiferi, $N$ quello delle specie notturne, $P$ quello delle specie protette. Esprimere mediante operazioni tra insiemi: (a) i mammiferi notturni non protetti; (b) le specie che non sono né mammiferi né protette; (c) le specie protette che non sono mammiferi notturni.</p>",
"steps": [
"<p>(a) $M\\cap N\\cap P^{c}$;</p>",
"<p>(b) $M^{c}\\cap P^{c}$;</p>",
"<p>(c) $P\\setminus(M\\cap N)$.</p>"
],
"sec": 1,
"id": "1-8"
},
{
"n": 9,
"level": 2,
"text": "<p>Si definisce <i>differenza simmetrica</i> di $A$ e $B$ l'insieme $A\\,\\Delta\\,B=(A\\setminus B)\\cup(B\\setminus A)$. Provare che <span class=\"dm\">$$A\\,\\Delta\\,B=(A\\cup B)\\setminus(A\\cap B).$$</span> Calcolare $N\\,\\Delta\\,S$ per i due stagni dell'Esempio 1.1 degli appunti, e interpretare il risultato.</p>",
"steps": [
"<p>$N\\,\\Delta\\,S=\\{g,c,p,a,s\\}$: le specie osservate in uno solo dei due stagni.</p>"
],
"sec": 1,
"id": "1-9"
},
{
"n": 10,
"level": 1,
"text": "<p>Scrivere con i quantificatori, e poi negare senza usare “non è vero che”: (a) “ogni campione ha pH minore di $8$”; (b) “esiste una specie presente in tutti i siti”; (c) “in ogni sito c'è almeno una specie protetta”.</p>",
"steps": [
"<p>(a) $\\forall$ campione $c$: $\\mathrm{pH}(c)&lt;8$; negazione: esiste un campione con pH maggiore o uguale a $8$.</p>",
"<p>(b) $\\exists$ specie $s$ $\\forall$ sito $x$: $s$ è presente in $x$; negazione: per ogni specie esiste un sito in cui non è presente.</p>",
"<p>(c) $\\forall$ sito $x$ $\\exists$ specie protetta $s$ presente in $x$; negazione: esiste un sito in cui non c'è alcuna specie protetta.</p>"
],
"sec": 2,
"id": "1-10"
},
{
"n": 11,
"level": 1,
"text": "<p>Stabilire se sono vere o false: (a) $\\forall n\\in\\N:\\ n^2\\ge n$;  (b) $\\exists n\\in\\N:\\ n^2=2n$;  (c) $\\forall n\\in\\N\\ \\exists m\\in\\N:\\ m&gt;n$;  (d) $\\exists m\\in\\N\\ \\forall n\\in\\N:\\ m&gt;n$.</p>",
"steps": [
"<p>(a) vera;</p>",
"<p>(b) vera ($n=2$);</p>",
"<p>(c) vera (basta $m=n+1$);</p>",
"<p>(d) falsa: nessun naturale è maggiore di tutti i naturali (non lo è di sé stesso). La (c) e la (d) differiscono solo per l'ordine dei quantificatori.</p>"
],
"sec": 2,
"id": "1-11"
},
{
"n": 12,
"level": 2,
"text": "<p>Sia $A\\subseteq\\R$. Scrivere con i quantificatori la frase “esiste un numero reale maggiore o uguale a tutti gli elementi di $A$” (cioè: $A$ è limitato superiormente), e scriverne la negazione.</p>",
"steps": [
"<p>$\\exists\\,M\\in\\R\\ \\forall x\\in A:\\ x\\le M$. Negazione: $\\forall M\\in\\R\\ \\exists\\,x\\in A:\\ x&gt;M$ (per quanto grande si scelga $M$, c'è un elemento di $A$ che lo supera).</p>"
],
"sec": 2,
"id": "1-12"
},
{
"n": 13,
"level": 1,
"text": "<p>Siano $|A|=3$ e $|B|=4$. Quanti elementi hanno $A\\times B$, $\\mathcal P(A)$, $\\mathcal P(A\\times B)$?</p>",
"steps": [
"<p>$12$, $8$, $2^{12}=4096$.</p>"
],
"sec": 3,
"id": "1-13"
},
{
"n": 14,
"level": 1,
"text": "<p>Elencare gli elementi di $\\{0,1\\}\\times\\{a,b,c\\}$ e di $\\{a,b,c\\}\\times\\{0,1\\}$. I due insiemi sono uguali?</p>",
"steps": [
"<p>$\\{(0,a),(0,b),(0,c),(1,a),(1,b),(1,c)\\}$ e $\\{(a,0),(a,1),(b,0),(b,1),(c,0),(c,1)\\}$. Non sono uguali: le coppie sono ordinate, e $(0,a)\\ne(a,0)$. Hanno però lo stesso numero di elementi, $6$.</p>"
],
"sec": 3,
"id": "1-14"
},
{
"n": 15,
"level": 1,
"text": "<p>Un piano di monitoraggio prevede $4$ siti ($s_1,\\dots,s_4$) e $3$ campagne di prelievo (primavera, estate, autunno). Quanti prelievi si fanno in tutto? Elencare quelli relativi al sito $s_1$.</p>",
"steps": [
"<p>$|S\\times C|=4\\cdot3=12$. Per il sito $s_1$: $(s_1,\\text{primavera})$, $(s_1,\\text{estate})$, $(s_1,\\text{autunno})$.</p>"
],
"sec": 3,
"id": "1-15"
},
{
"n": 16,
"level": 1,
"text": "<p>Siano $A=\\{\\text{rosso},\\text{verde}\\}$ e $B=\\{1,2,3\\}$. Quante sono le coppie $(a,b)$ con $a\\in A$ e $b\\in B$? Quante di esse hanno $b$ dispari?</p>",
"steps": [
"<p>$|A\\times B|=6$; con $b$ dispari: $2\\cdot2=4$.</p>"
],
"sec": 3,
"id": "1-16"
},
{
"n": 17,
"level": 2,
"text": "<p>In un'indagine su $80$ siti, la specie $X$ è presente in $50$ siti, la specie $Y$ in $35$, e $10$ siti non ospitano nessuna delle due. In quanti siti sono presenti entrambe? In quanti soltanto $X$?</p>",
"steps": [
"<p>$|X\\cup Y|=70$, quindi $|X\\cap Y|=50+35-70=15$; soltanto $X$: $35$; soltanto $Y$: $20$.</p>"
],
"sec": 3,
"id": "1-17"
},
{
"n": 18,
"level": 2,
"text": "<p>Su $60$ campioni di suolo, $25$ superano la soglia per i nitrati ($N$), $20$ quella per i fosfati ($F$), $15$ quella per i metalli pesanti ($M$). Inoltre $|N\\cap F|=8$, $|N\\cap M|=5$, $|F\\cap M|=4$, e $2$ campioni superano tutte e tre le soglie. Quanti campioni superano almeno una soglia? Quanti nessuna? Quanti esattamente una?</p>",
"steps": [
"<p>Almeno una: $25+20+15-8-5-4+2=45$; nessuna: $15$. Soltanto $N$: $25-8-5+2=14$; soltanto $F$: $10$; soltanto $M$: $8$; esattamente una: $32$.</p>"
],
"sec": 3,
"id": "1-18"
},
{
"n": 19,
"level": 2,
"text": "<p>Stabilire quali delle seguenti famiglie sono partizioni dell'intervallo $[0,14]$ dei valori di pH: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) } [0,7[,\\ \\{7\\},\\ ]7,14];\\qquad \\text{(b) } [0,6],\\ [6,8],\\ [8,14];\\\\\n\\text{(c) } [0,6[,\\ [6,8[,\\ ]8,14].\n\\end{gather*}$$</span></p>",
"steps": [
"<p>Solo (a). In</p>",
"<p>(b) i valori $6$ e $8$ appartengono a due classi; in</p>",
"<p>(c) il valore $8$ non appartiene ad alcuna classe.</p>"
],
"sec": 3,
"id": "1-19"
},
{
"n": 20,
"level": 2,
"text": "<p>Tre siti ospitano le specie $A=\\{1,2,3,4,5,6\\}$, $B=\\{4,5,6,7,8\\}$, $C=\\{1,2,9\\}$. Calcolare l'indice di Jaccard (ossia il numero $J(X,Y):=|X\\cap Y|/|X\\cup Y|$) per ciascuna coppia di siti. Quali sono i due siti più simili?</p>",
"steps": [
"<p>$J(A,B)=\\frac38$, $J(A,C)=\\frac27$, $J(B,C)=0$. I più simili sono $A$ e $B$.</p>"
],
"sec": 3,
"id": "1-20"
},
{
"n": 21,
"level": 2,
"text": "<p>Trenta campioni d'acqua sono classificati come “acidi”, “neutri” o “basici”, e le tre classi formano una partizione. Se $12$ campioni sono acidi e $7$ neutri, quanti sono basici? Perché, per rispondere, è importante che le classi formino una partizione?</p>",
"steps": [
"<p>$30-12-7=11$. Poiché le classi sono disgiunte e la loro unione è tutto l'insieme dei campioni, le numerosità si sommano (principio di addizione): ogni campione è contato una e una sola volta.</p>"
],
"sec": 3,
"id": "1-21"
},
{
"n": 22,
"level": 3,
"text": "<p>Siano $A$ e $B$ insiemi finiti. Provare che $|A\\setminus B|=|A|-|A\\cap B|$, e che se $A\\subseteq B$ allora $|A|\\le|B|$.</p>",
"steps": [
"<p>$A$ è unione disgiunta di $A\\setminus B$ e $A\\cap B$. Se $A\\subseteq B$, $B$ è unione disgiunta di $A$ e $B\\setminus A$, dunque $|B|=|A|+|B\\setminus A|\\ge|A|$.</p>"
],
"sec": 3,
"id": "1-22"
},
{
"n": 23,
"level": 1,
"text": "<p>Sia $\\mathbb I=\\{n\\in\\N\\colon 2^{n}\\ge n+1\\}$. Verificare che $1\\in\\mathbb I$ e che, se $n\\in\\mathbb I$, allora $n+1\\in\\mathbb I$. Che cosa si conclude, per il principio di induzione?</p>",
"steps": [
"<p>$2^1=2\\ge2$, quindi $1\\in\\mathbb I$. Se $2^n\\ge n+1$, allora $2^{n+1}=2\\cdot2^n\\ge2(n+1)=2n+2\\ge n+2$, quindi $n+1\\in\\mathbb I$. Per il principio di induzione $\\mathbb I=\\N$: $2^n\\ge n+1$ per ogni $n\\in\\N$.</p>"
],
"sec": 4,
"id": "1-23"
},
{
"n": 24,
"level": 1,
"text": "<p>Provare per induzione che, per ogni $n\\in\\N$, <span class=\"dm\">$$\\sum_{k=1}^{n}k(k+1)=\\frac{n(n+1)(n+2)}{3}.$$</span></p>",
"steps": [
"<p>Per $n=1$: $2=2$. Passo: $\\frac{n(n+1)(n+2)}{3}+(n+1)(n+2)=\\frac{(n+1)(n+2)(n+3)}{3}$.</p>"
],
"sec": 4,
"id": "1-24"
},
{
"n": 25,
"level": 1,
"text": "<p>Provare per induzione che, per ogni $n\\in\\N$, <span class=\"dm\">$$\\sum_{k=1}^{n}\\frac{1}{k(k+1)}=\\frac{n}{n+1}.$$</span></p>",
"steps": [
"<p>Passo: $\\frac{n}{n+1}+\\frac{1}{(n+1)(n+2)}=\\frac{n^{2}+2n+1}{(n+1)(n+2)}=\\frac{n+1}{n+2}$.</p>"
],
"sec": 4,
"id": "1-25"
},
{
"n": 26,
"level": 2,
"text": "<p>Sia $q\\ne1$. Provare per induzione che, per ogni $n\\in\\N_{0}$, <span class=\"dm\">$$\\sum_{k=0}^{n}q^{k}=\\frac{1-q^{n+1}}{1-q}.$$</span></p>",
"steps": [
"<p>Per $n=0$: $1=\\frac{1-q}{1-q}$. Passo: $\\frac{1-q^{n+1}}{1-q}+q^{n+1}=\\frac{1-q^{n+1}+q^{n+1}-q^{n+2}}{1-q}=\\frac{1-q^{n+2}}{1-q}$.</p>"
],
"sec": 4,
"id": "1-26"
},
{
"n": 27,
"level": 2,
"text": "<p>Provare che $n^{3}-n$ è divisibile per $3$ per ogni $n\\in\\N$.</p>",
"steps": [
"<p>Per $n=1$ si ha $0$. Passo: $(n+1)^{3}-(n+1)=(n^{3}-n)+3(n^{2}+n)$.</p>"
],
"sec": 4,
"id": "1-27"
},
{
"n": 28,
"level": 2,
"text": "<p>Provare che $2^{n}&gt;n^{2}$ per ogni $n\\ge5$. Per quali $n\\le4$ la disuguaglianza è falsa?</p>",
"steps": [
"<p>Base: $32&gt;25$. Passo: $2^{n+1}=2\\cdot2^{n}&gt;2n^{2}\\ge(n+1)^{2}$, perché $n^{2}-2n-1=(n-1)^{2}-2\\ge0$ per $n\\ge3$. La disuguaglianza è falsa per $n=2,3,4$ (vera per $n=1$).</p>"
],
"sec": 4,
"id": "1-28"
},
{
"n": 29,
"level": 2,
"text": "<p>Una popolazione conta $P_{1}=100$ individui e aumenta di $20$ individui ogni anno: $P_{n+1}=P_{n}+20$. Un'altra conta $Q_{1}=100$ individui e aumenta del $10\\,\\%$ ogni anno: $Q_{n+1}=1{,}1\\,Q_{n}$. Congetturare formule esplicite per $P_{n}$ e $Q_{n}$ e dimostrarle per induzione.</p>",
"steps": [
"<p>$P_{n}=100+20(n-1)$,  $Q_{n}=100\\cdot1{,}1^{\\,n-1}$.</p>"
],
"sec": 4,
"id": "1-29"
},
{
"n": 30,
"level": 3,
"text": "<p>Trovare l'errore nel seguente ragionamento, che “dimostra” che tutti i cavalli hanno lo stesso colore. <i>Sia $P(n)$: “in ogni gruppo di $n$ cavalli, tutti hanno lo stesso colore”. $P(1)$ è ovvia. Supponiamo $P(n)$ vera e consideriamo $n+1$ cavalli $c_{1},\\ldots,c_{n+1}$. Per l'ipotesi induttiva, $c_{1},\\ldots,c_{n}$ hanno lo stesso colore, e anche $c_{2},\\ldots,c_{n+1}$. Poiché i due gruppi hanno cavalli in comune, tutti gli $n+1$ cavalli hanno lo stesso colore.</i></p>",
"steps": [
"<p>Il passo da $n=1$ a $n=2$ non funziona: i gruppi $\\{c_{1}\\}$ e $\\{c_{2}\\}$ non hanno cavalli in comune.</p>"
],
"sec": 4,
"id": "1-30"
},
{
"n": 31,
"level": 1,
"text": "<p>Quanti codici di $4$ cifre (da $0$ a $9$) esistono? Quanti hanno le cifre tutte diverse?</p>",
"steps": [
"<p>$10^{4}$;  $10\\cdot9\\cdot8\\cdot7=5040$.</p>"
],
"sec": 5,
"id": "1-31"
},
{
"n": 32,
"level": 1,
"text": "<p>In quanti modi si possono disporre $6$ provette in un portaprovette con $6$ posti?</p>",
"steps": [
"<p>$6!=720$.</p>"
],
"sec": 5,
"id": "1-32"
},
{
"n": 33,
"level": 1,
"text": "<p>Calcolare $\\binom83$, $\\binom{10}{5}$, $\\binom{20}{2}$, $\\binom{20}{18}$.</p>",
"steps": [
"<p>$56$, $252$, $190$, $190$.</p>"
],
"sec": 5,
"id": "1-33"
},
{
"n": 34,
"level": 1,
"text": "<p>Tra $12$ studenti si devono scegliere un responsabile, un vice e un segretario di un gruppo di lavoro. In quanti modi? E se si devono scegliere semplicemente $3$ rappresentanti?</p>",
"steps": [
"<p>$D_{12,3}=1320$;  $\\binom{12}{3}=220$.</p>"
],
"sec": 5,
"id": "1-34"
},
{
"n": 35,
"level": 2,
"text": "<p>Una riserva ha $9$ sentieri. Un'escursione ne percorre $3$ distinti, uno dopo l'altro. Quante escursioni diverse sono possibili? E se si tiene conto solo di quali sentieri si percorrono?</p>",
"steps": [
"<p>$9\\cdot8\\cdot7=504$;  $\\binom93=84$.</p>"
],
"sec": 5,
"id": "1-35"
},
{
"n": 36,
"level": 2,
"text": "<p>In un campione di $15$ insetti, $5$ sono coleotteri. Se ne scelgono $4$ da esaminare. Quante scelte contengono esattamente $2$ coleotteri? Quante almeno un coleottero?</p>",
"steps": [
"<p>$\\binom52\\binom{10}{2}=450$;  $\\binom{15}{4}-\\binom{10}{4}=1365-210=1155$.</p>"
],
"sec": 5,
"id": "1-36"
},
{
"n": 37,
"level": 2,
"text": "<p>Quante sequenze di DNA di lunghezza $5$ contengono almeno una volta la base A?</p>",
"steps": [
"<p>Dal totale si tolgono quelle senza A: $4^{5}-3^{5}=1024-243=781$.</p>"
],
"sec": 5,
"id": "1-37"
},
{
"n": 38,
"level": 2,
"text": "<p>Quanti sottoinsiemi di $\\{1,2,\\ldots,10\\}$ contengono il numero $1$? Quanti hanno esattamente $3$ elementi e contengono il numero $1$?</p>",
"steps": [
"<p>$2^{9}=512$;  $\\binom92=36$.</p>"
],
"sec": 5,
"id": "1-38"
},
{
"n": 39,
"level": 2,
"text": "<p>In una riunione ciascun partecipante stringe la mano a tutti gli altri, e le strette di mano sono $45$. Quanti sono i partecipanti?</p>",
"steps": [
"<p>$\\binom n2=\\frac{n(n-1)}{2}=45$, da cui $n=10$.</p>"
],
"sec": 5,
"id": "1-39"
},
{
"n": 40,
"level": 2,
"text": "<p>Quante stringhe di $8$ cifre binarie contengono esattamente tre cifre $1$? Quante contengono almeno una cifra $1$?</p>",
"steps": [
"<p>$\\binom83=56$;  $2^{8}-1=255$.</p>"
],
"sec": 5,
"id": "1-40"
},
{
"n": 41,
"level": 2,
"text": "<p>Un esperimento combina $4$ temperature, $3$ salinità e $2$ specie di alghe, con $3$ repliche per trattamento. Quante unità sperimentali servono? Se ogni vasca contiene $6$ unità, quante vasche servono?</p>",
"steps": [
"<p>$4\\cdot3\\cdot2\\cdot3=72$ unità; $12$ vasche.</p>"
],
"sec": 5,
"id": "1-41"
},
{
"n": 42,
"level": 2,
"text": "<p>Scrivere la riga $n=7$ del triangolo di Tartaglia e verificare che la somma dei suoi elementi è $2^{7}$.</p>",
"steps": [
"<p>$1,7,21,35,35,21,7,1$; somma $128$.</p>"
],
"sec": 5,
"id": "1-42"
},
{
"n": 43,
"level": 2,
"text": "<p>Determinare il coefficiente di $x^{3}$ nello sviluppo di $(1+2x)^{6}$ e il termine che non contiene $x$ nello sviluppo di $\\left(x+\\frac1x\\right)^{6}$.</p>",
"steps": [
"<p>$\\binom63\\,2^{3}=160$;  $\\binom63=20$.</p>"
],
"sec": 5,
"id": "1-43"
},
{
"n": 44,
"level": 3,
"text": "<p>Quanti sono gli anagrammi (anche privi di significato) della parola NATURA? E della parola AMBIENTE? (Suggerimento: contare prima gli anagrammi supponendo le lettere uguali distinguibili, poi chiedersi quante volte è stato contato ciascun anagramma.)</p>",
"steps": [
"<p>$\\frac{6!}{2!}=360$;  $\\frac{8!}{2!}=20\\,160$.</p>"
],
"sec": 5,
"id": "1-44"
},
{
"n": 45,
"level": 1,
"text": "<p>Un menù offre $3$ primi, $4$ secondi e $2$ dolci. Quanti pasti diversi (un primo, un secondo e un dolce) si possono comporre?</p>",
"steps": [
"<p>$3\\cdot4\\cdot2=24$ (principio di moltiplicazione).</p>"
],
"sec": 5,
"id": "1-45"
},
{
"n": 46,
"level": 1,
"text": "<p>Calcolare $5!$,  $\\dfrac{7!}{5!}$,  $\\dfrac{10!}{8!\\,2!}$ senza calcolare i fattoriali per intero.</p>",
"steps": [
"<p>$120$;  $7\\cdot6=42$;  $\\frac{10\\cdot9}{2}=45$.</p>"
],
"sec": 5,
"id": "1-46"
},
{
"n": 47,
"level": 3,
"text": "<p>Provare che $k\\binom nk=n\\binom{n-1}{k-1}$ per $1\\le k\\le n$, sia con la formula per $\\binom nk$ sia con un argomento combinatorio. (Suggerimento: contare in due modi le commissioni di $k$ persone scelte tra $n$, con un presidente scelto tra i membri della commissione.)</p>",
"steps": [
"<p>Con la formula: $k\\binom nk=k\\frac{n!}{k!(n-k)!}=\\frac{n!}{(k-1)!(n-k)!}=n\\frac{(n-1)!}{(k-1)!(n-k)!}=n\\binom{n-1}{k-1}$. Contando in due modi: si sceglie la commissione ($\\binom nk$ modi) e poi il presidente al suo interno ($k$ modi); oppure si sceglie prima il presidente ($n$ modi) e poi gli altri $k-1$ membri fra le $n-1$ persone rimaste ($\\binom{n-1}{k-1}$ modi).</p>"
],
"sec": 5,
"id": "1-47"
},
{
"n": 48,
"level": 3,
"text": "<p>Provare che, per $n\\in\\N$, <span class=\"dm\">$$\\sum_{k=0}^{n}(-1)^{k}\\binom nk=0.$$</span> Dedurre che un insieme con $n$ elementi ha tanti sottoinsiemi con un numero pari di elementi quanti con un numero dispari, cioè $2^{n-1}$.</p>",
"steps": [
"<p>Con $a=1$, $b=-1$ nel binomio di Newton: $0=(1-1)^n=\\sum_{k=0}^n\\binom nk(-1)^k$. La somma dei $\\binom nk$ con $k$ pari è quindi uguale a quella con $k$ dispari; poiché in tutto i sottoinsiemi sono $2^n$, ciascuna delle due somme vale $2^{n-1}$ (per $n\\ge1$).</p>"
],
"sec": 5,
"id": "1-48"
},
{
"n": 49,
"level": 1,
"text": "<p>Scrivere come frazioni ridotte ai minimi termini: $0{,}\\overline{7}$,  $0{,}1\\overline{2}$,  $0{,}0\\overline{45}$,  $3{,}\\overline{142}$.</p>",
"steps": [
"<p>$\\frac79$;  $\\frac{11}{90}$;  $\\frac{1}{22}$;  $\\frac{3139}{999}$.</p>"
],
"sec": 6,
"id": "1-49"
},
{
"n": 50,
"level": 1,
"text": "<p>Calcolare la rappresentazione decimale di $\\frac38$, $\\frac7{12}$, $\\frac{13}{40}$, $\\frac{5}{6}$. Quali sono finite? Formulare una congettura sui denominatori delle frazioni (ridotte) che hanno rappresentazione finita.</p>",
"steps": [
"<p>$0{,}375$; $0{,}58\\overline{3}$; $0{,}325$; $0{,}8\\overline{3}$. Una frazione ridotta ai minimi termini ha rappresentazione finita se e solo se il denominatore non ha fattori primi diversi da $2$ e $5$.</p>"
],
"sec": 6,
"id": "1-50"
},
{
"n": 51,
"level": 2,
"text": "<p>Calcolare le rappresentazioni decimali di $\\frac17$ e di $\\frac{1}{13}$. Confrontare la lunghezza del periodo con la stima che si ricava dalla dimostrazione del Teorema 3.2 degli appunti.</p>",
"steps": [
"<p>$\\frac17=0{,}\\overline{142857}$, $\\frac1{13}=0{,}\\overline{076923}$: entrambi hanno periodo di $6$ cifre (la stima dà al più $6$ e $12$).</p>"
],
"sec": 6,
"id": "1-51"
},
{
"n": 52,
"level": 2,
"text": "<p>Siano $q\\in\\Q$ e $x\\notin\\Q$. Provare che $q+x\\notin\\Q$ e che, se $q\\ne0$, $qx\\notin\\Q$.</p>",
"steps": [
"<p>Se fosse $q+x=r\\in\\Q$, si avrebbe $x=r-q\\in\\Q$, assurdo. Analogamente $x=\\frac{qx}{q}$.</p>"
],
"sec": 6,
"id": "1-52"
},
{
"n": 53,
"level": 2,
"text": "<p>La somma di due numeri irrazionali è sempre irrazionale? E il prodotto?</p>",
"steps": [
"<p>No in entrambi i casi: $\\sqrt2+(-\\sqrt2)=0$, $\\sqrt2\\cdot\\sqrt2=2$.</p>"
],
"sec": 6,
"id": "1-53"
},
{
"n": 54,
"level": 2,
"text": "<p>Usando l'esercizio precedente e l'irrazionalità di $\\sqrt2$, provare che $3\\sqrt2$,  $1+\\sqrt2$  e  $\\frac{\\sqrt2}{5}$ sono irrazionali.</p>",
"steps": [
"<p>$3\\sqrt2$ e $\\frac{\\sqrt2}5$ sono prodotti di un razionale non nullo ($3$ e $\\frac15$) per l'irrazionale $\\sqrt2$; $1+\\sqrt2$ è somma di un razionale e di un irrazionale.</p>"
],
"sec": 6,
"id": "1-54"
},
{
"n": 55,
"level": 1,
"text": "<p>Stabilire quali dei seguenti numeri sono razionali, giustificando la risposta (nel secondo, a ogni blocco si aggiunge un $1$): <span class=\"dm\">$$\\begin{gather*}\n0{,}\\overline{12},\\qquad 0{,}12112111211112\\ldots,\\qquad \\sqrt{\\tfrac{16}{9}},\\\\\n3{,}14,\\qquad \\sqrt2\\cdot\\sqrt8 .\n\\end{gather*}$$</span></p>",
"steps": [
"<p>$0{,}\\overline{12}=\\frac{12}{99}=\\frac4{33}$ è razionale (periodico); il secondo non è periodico, quindi è irrazionale; $\\sqrt{16/9}=\\frac43$; $3{,}14=\\frac{157}{50}$; $\\sqrt2\\cdot\\sqrt8=\\sqrt{16}=4$. Sono tutti razionali tranne il secondo.</p>"
],
"sec": 7,
"id": "1-55"
},
{
"n": 56,
"level": 1,
"text": "<p>Disporre in ordine crescente: <span class=\"dm\">$$\\begin{gather*}\n1{,}41,\\qquad \\sqrt2=1{,}41421\\ldots,\\qquad 1{,}4142,\\\\\n\\tfrac{99}{70},\\qquad 1{,}\\overline{41}.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>$\\frac{99}{70}=1{,}4\\overline{142857}=1{,}41428\\ldots$ e $1{,}\\overline{41}=1{,}414141\\ldots$. L'ordine è $1{,}41&lt;1{,}\\overline{41}&lt;1{,}4142&lt;\\sqrt2&lt;\\frac{99}{70}$.</p>"
],
"sec": 7,
"id": "1-56"
},
{
"n": 57,
"level": 2,
"text": "<p>Trovare un numero razionale e un numero irrazionale compresi fra $0{,}4999$ e $0{,}5$.</p>",
"steps": [
"<p>Ad esempio $0{,}49995$ (razionale) e $0{,}4999+\\sqrt2\\cdot10^{-5}=0{,}49991414\\ldots$ (irrazionale: somma di un razionale e di un irrazionale, esercizio della sezione precedente).</p>"
],
"sec": 7,
"id": "1-57"
},
{
"n": 58,
"level": 2,
"text": "<p>Mostrare con un controesempio che da $x&lt;y$ non segue $x^2&lt;y^2$. Provare che invece l'implicazione vale se $0\\le x&lt;y$.</p>",
"steps": [
"<p>$-3&lt;1$ ma $9&gt;1$. Se $0\\le x&lt;y$, moltiplicando $x&lt;y$ per $x\\ge0$ e per $y&gt;0$ si ha $x^2\\le xy&lt;y^2$.</p>"
],
"sec": 7,
"id": "1-58"
},
{
"n": 59,
"level": 1,
"text": "<p>Scrivere come intervalli (o unioni di intervalli) e rappresentare sulla retta: <span class=\"dm\">$$\\begin{gather*}\n\\{x\\colon -2&lt;x\\le5\\},\\qquad \\{x\\colon x\\ge3\\}\\cap\\{x\\colon x&lt;7\\},\\\\\n\\{x\\colon x&lt;0\\}\\cup\\{x\\colon x\\ge1\\},\\qquad \\R\\setminus[0,1[.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>$]-2,5]$;  $[3,7[$;  $]-\\infty,0[\\,\\cup\\,[1,+\\infty[$;  $]-\\infty,0[\\,\\cup\\,[1,+\\infty[$ (il terzo e il quarto coincidono).</p>"
],
"sec": 8,
"id": "1-59"
},
{
"n": 60,
"level": 1,
"text": "<p>Scrivere con un'unica disuguaglianza che contiene un valore assoluto: $]1,5[$;  $[-4,2]$;  $]-\\infty,-1[\\,\\cup\\,]1,+\\infty[$;  un intervallo chiuso $[a,b]$ qualsiasi.</p>",
"steps": [
"<p>$|x-3|&lt;2$;  $|x+1|\\le3$;  $|x|&gt;1$;  $\\bigl|x-\\frac{a+b}2\\bigr|\\le\\frac{b-a}2$ (centro e semiampiezza).</p>"
],
"sec": 8,
"id": "1-60"
},
{
"n": 61,
"level": 2,
"text": "<p>Un protocollo prescrive che il pH di una vasca sia $7{,}2$ con una tolleranza di $0{,}3$. Scrivere la condizione con il valore assoluto e come intervallo. Stesso esercizio per una temperatura di $20\\,{}^\\circ$C con tolleranza $1{,}5\\,{}^\\circ$C.</p>",
"steps": [
"<p>$|\\mathrm{pH}-7{,}2|\\le0{,}3$, cioè $[6{,}9;\\,7{,}5]$. $|T-20|\\le1{,}5$, cioè $[18{,}5;\\,21{,}5]$.</p>"
],
"sec": 8,
"id": "1-61"
},
{
"n": 62,
"level": 2,
"text": "<p>Calcolare $|x-2|+|x+3|$ per $x=0$, $x=5$, $x=-4$. In tutti e tre i casi il risultato è almeno $5$: perché, pensando alle distanze sulla retta?</p>",
"steps": [
"<p>$5$, $11$, $7$. $|x-2|+|x+3|$ è la somma delle distanze di $x$ da $2$ e da $-3$: non può essere minore della distanza fra $2$ e $-3$, che è $5$ (è la disuguaglianza triangolare). Vale esattamente $5$ quando $x$ sta fra $-3$ e $2$.</p>"
],
"sec": 8,
"id": "1-62"
},
{
"n": 63,
"level": 1,
"text": "<p>Calcolare $|-3|$,  $|2-5|$,  $|\\sqrt2-2|$,  $|3-\\pi|$. Verificare poi la disuguaglianza $|x+y|\\le|x|+|y|$ per $x=3,\\ y=4$ e per $x=3,\\ y=-4$: in quale dei due casi vale l'uguaglianza?</p>",
"steps": [
"<p>$3$;  $3$;  $2-\\sqrt2$;  $\\pi-3$. Per $x=3$, $y=4$: $7=7$, uguaglianza. Per $x=3$, $y=-4$: $|{-1}|=1&lt;7$. L'uguaglianza vale quando $x$ e $y$ hanno lo stesso segno.</p>"
],
"sec": 8,
"id": "1-63"
},
{
"n": 64,
"level": 2,
"text": "<p>In un monitoraggio si vogliono scegliere $3$ siti tra $10$ e, in ciascun sito scelto, campionare in $2$ delle $4$ stagioni. In quanti modi si può costruire il piano di campionamento?</p>",
"steps": [
"<p>$\\binom{10}{3}\\cdot\\binom42^{3}=120\\cdot216=25\\,920$.</p>"
],
"sec": 9,
"id": "1-64"
},
{
"n": 65,
"level": 1,
"text": "<p>In una stazione si registrano le temperature $12{,}4$; $13{,}1$; $12{,}9$; $13{,}6\\ ^\\circ$C. Scrivere il più piccolo intervallo chiuso che le contiene tutte, e scriverlo nella forma $|T-c|\\le\\delta$.</p>",
"steps": [
"<p>$[12{,}4;\\,13{,}6]$; centro $c=13$, semiampiezza $\\delta=0{,}6$: $|T-13|\\le0{,}6$.</p>"
],
"sec": 9,
"id": "1-65"
},
{
"n": 66,
"level": 3,
"text": "<p>Un'indagine su $200$ laghi rileva che il $40\\,\\%$ ha concentrazioni elevate di fosforo, il $25\\,\\%$ ha fioriture algali e $30$ laghi presentano entrambe le condizioni. Quanti laghi non presentano nessuna delle due condizioni? Quale percentuale dei laghi con fioriture algali ha concentrazioni elevate di fosforo?</p>",
"steps": [
"<p>$80$ laghi con fosforo elevato, $50$ con fioriture; almeno una condizione: $80+50-30=100$; nessuna: $100$. Dei $50$ laghi con fioriture, $30$ hanno fosforo elevato: il $60\\,\\%$.</p>"
],
"sec": 9,
"id": "1-66"
}
]);
