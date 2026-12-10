// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("7", [
{
"n": 1,
"level": 1,
"text": "<p>Derivare:  (a) $x^3\\sin x$;  (b) $\\dfrac{x^2+1}{x-1}$;  (c) $e^{-x^2}$;  (d) $\\log(\\cos x)$;  (e) $(3x-2)^7$;  (f) $\\sqrt{x^2+9}$.</p>",
"steps": [
"<p>(a) $3x^2\\sin x+x^3\\cos x$.</p>",
"<p>(b) $\\frac{2x(x-1)-(x^2+1)}{(x-1)^2}=\\frac{x^2-2x-1}{(x-1)^2}$.</p>",
"<p>(c) $-2x\\,e^{-x^2}$.</p>",
"<p>(d) $\\frac{-\\sin x}{\\cos x}=-\\tan x$, dove $\\cos x&gt;0$.</p>",
"<p>(e) $21(3x-2)^6$.</p>",
"<p>(f) $\\frac x{\\sqrt{x^2+9}}$.</p>"
],
"sec": 1,
"id": "7-1",
"q": [
{
"t": "expr",
"r": "3x^2 sin(x) + x^3 cos(x)",
"p": "(a)"
},
{
"t": "expr",
"r": "(x^2-2x-1)/(x-1)^2",
"p": "(b)"
},
{
"t": "expr",
"r": "-2x e^(-x^2)",
"p": "(c)"
},
{
"t": "expr",
"r": "-tan(x)",
"p": "(d)"
},
{
"t": "expr",
"r": "21(3x-2)^6",
"p": "(e)"
},
{
"t": "expr",
"r": "x/sqrt(x^2+9)",
"p": "(f)"
}
],
"mode": "scritta"
},
{
"n": 2,
"level": 2,
"text": "<p>Derivare:  (a) $e^x\\sin2x$;  (b) $\\log\\dfrac{x+1}{x^2+1}$;  (c) $x^x$ per $x&gt;0$ (si scriva $x^x=e^{x\\log x}$);  (d) $\\sin^3(x^2)$.</p>",
"steps": [
"<p>(a) $e^x(\\sin2x+2\\cos2x)$.</p>",
"<p>(b) Con le proprietà del logaritmo, $\\log(x+1)-\\log(x^2+1)$: derivata $\\frac1{x+1}-\\frac{2x}{x^2+1}$, per $x&gt;-1$.</p>",
"<p>(c) $e^{x\\log x}(\\log x+1)=x^x(\\log x+1)$.</p>",
"<p>(d) Tre funzioni annidate: $3\\sin^2(x^2)\\cdot\\cos(x^2)\\cdot2x=6x\\sin^2(x^2)\\cos(x^2)$.</p>"
],
"sec": 1,
"id": "7-2",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$e^x(\\sin2x+2\\cos2x)$",
"$e^x(\\sin2x+\\cos2x)$",
"$2e^x\\cos2x$",
"$e^x(\\sin2x-2\\cos2x)$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac1{x+1}-\\frac{2x}{x^2+1}$",
"$\\frac{x^2+1}{x+1}$",
"$\\frac1{x+1}+\\frac{2x}{x^2+1}$",
"$\\frac1{x+1}-\\frac1{x^2+1}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$x^x(\\log x+1)$",
"$x\\cdot x^{x-1}=x^x$",
"$x^x\\log x$",
"$x^{x-1}(\\log x+1)$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$6x\\sin^2(x^2)\\cos(x^2)$",
"$3\\sin^2(x^2)\\cos(x^2)$",
"$3\\sin^2(2x)$",
"$6x\\cos^3(x^2)$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 3,
"level": 2,
"text": "<p>(a) Con la regola della funzione inversa, ricavare $(\\log y)'=\\frac1y$ da $(e^x)'=e^x$, e $(\\sqrt y)'=\\frac1{2\\sqrt y}$ da $(x^2)'=2x$ (per $x&gt;0$).  (b) Derivare $\\arctan(e^x)$ e $\\arcsin\\sqrt x$ (per $0&lt;x&lt;1$).</p>",
"steps": [
"<p>(a) Se $y=e^x$, allora $(\\log y)'=\\frac1{e^x}=\\frac1y$; se $y=x^2$ con $x&gt;0$, allora $(\\sqrt y)'=\\frac1{2x}=\\frac1{2\\sqrt y}$.</p>",
"<p>(b) $\\frac{e^x}{1+e^{2x}}$;  $\\frac1{\\sqrt{1-x}}\\cdot\\frac1{2\\sqrt x}=\\frac1{2\\sqrt{x(1-x)}}$.</p>"
],
"sec": 1,
"id": "7-3",
"q": [
{
"t": "expr",
"r": "e^x/(1+e^(2x))",
"p": "(b) la derivata di $\\arctan(e^x)$:"
},
{
"t": "expr",
"r": "1/(2 sqrt(x(1-x)))",
"p": "(b) la derivata di $\\arcsin\\sqrt x$:",
"punti": [
0.1,
0.25,
0.4,
0.6,
0.75,
0.9
]
}
],
"mode": "scritta"
},
{
"n": 4,
"level": 1,
"text": "<p>Scrivere l'equazione della retta tangente:  (a) a $y=\\log x$ in $x_0=e$;  (b) a $y=x^3-2x$ in $x_0=-1$;  (c) a $y=\\tan x$ in $x_0=\\frac\\pi4$.</p>",
"steps": [
"<p>(a) $f(e)=1$, $f'(e)=\\frac1e$: $y=1+\\frac{x-e}e=\\frac xe$ (passa per l'origine).</p>",
"<p>(b) $f(-1)=1$, $f'(-1)=3-2=1$: $y=x+2$.</p>",
"<p>(c) $f\\bigl(\\frac\\pi4\\bigr)=1$, $f'\\bigl(\\frac\\pi4\\bigr)=\\frac1{\\cos^2(\\pi/4)}=2$: $y=1+2\\bigl(x-\\frac\\pi4\\bigr)$.</p>"
],
"sec": 1,
"id": "7-4",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$y=\\frac xe$",
"$y=x-e+1$",
"$y=\\frac xe+1$",
"$y=e\\,x-e^2+1$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$y=x+2$",
"$y=x$",
"$y=-5x-4$",
"$y=x-2$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$y=1+2\\bigl(x-\\frac\\pi4\\bigr)$",
"$y=1+\\bigl(x-\\frac\\pi4\\bigr)$",
"$y=2x$",
"$y=1+\\sqrt2\\bigl(x-\\frac\\pi4\\bigr)$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 5,
"level": 2,
"text": "<p>Con l'approssimazione lineare stimare $\\sqrt{4{,}1}$, $\\log(1{,}02)$ ed $e^{0{,}03}$, e confrontare con la calcolatrice.</p>",
"steps": [
"<p>$\\sqrt{4+h}\\approx2+\\frac h4$: $\\sqrt{4{,}1}\\approx2{,}025$ (calcolatrice $2{,}02485$). $\\log(1+h)\\approx h$: $\\log1{,}02\\approx0{,}02$ (calcolatrice $0{,}01980$). $e^h\\approx1+h$: $e^{0{,}03}\\approx1{,}03$ (calcolatrice $1{,}03045$). L'errore è dell'ordine di $h^2$.</p>"
],
"sec": 1,
"id": "7-5",
"q": [
{
"t": "num",
"r": "2.025",
"p": "$\\sqrt{4{,}1}\\approx$"
},
{
"t": "num",
"r": "0.02",
"p": "$\\log(1{,}02)\\approx$"
},
{
"t": "num",
"r": "1.03",
"p": "$e^{0{,}03}\\approx$"
}
],
"mode": "scritta"
},
{
"n": 6,
"level": 2,
"text": "<p>Il raggio di una sfera è misurato in $r=5$ cm, con un errore di $0{,}1$ cm. Stimare con l'approssimazione lineare l'errore sul volume $V=\\frac43\\pi r^3$, assoluto e relativo.</p>",
"steps": [
"<p>$\\Delta V\\approx V'(r)\\,\\Delta r=4\\pi r^2\\cdot0{,}1=10\\pi\\approx31{,}4$ cm$^3$, su un volume di circa $523{,}6$ cm$^3$: errore relativo $\\approx6\\%$, cioè tre volte l'errore relativo sul raggio ($2\\%$), perché $V$ è proporzionale a $r^3$.</p>"
],
"sec": 1,
"id": "7-6",
"q": [
{
"t": "mc",
"p": "l'errore assoluto sul volume (in cm$^3$):",
"o": [
"$10\\pi\\approx31{,}4$",
"$\\frac{4\\pi}3\\cdot0{,}1^3$",
"$100\\pi\\approx314$",
"$\\frac{10\\pi}3\\approx10{,}5$"
],
"k": 0
},
{
"t": "mc",
"p": "l'errore relativo:",
"o": [
"$6\\%$, il triplo di quello sul raggio",
"$2\\%$, come quello sul raggio",
"$8\\%$",
"$0{,}6\\%$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 7,
"level": 3,
"text": "<p>Con gli sviluppi al primo ordine calcolare:  (a) $\\displaystyle\\lim_{x\\to0}\\frac{e^{2x}-1-\\sin x}x$;  (b) $\\displaystyle\\lim_{x\\to0}\\frac{\\sqrt{1+2x}-\\cos x}x$;  (c) $\\displaystyle\\lim_{x\\to0}\\frac{(1+x)^5-1}{\\sin3x}$.</p>",
"steps": [
"<p>(a) $e^{2x}=1+2x+o(x)$, $\\sin x=x+o(x)$: il numeratore è $x+o(x)$, limite $1$.</p>",
"<p>(b) $\\sqrt{1+2x}=1+x+o(x)$, $\\cos x=1+o(x)$: limite $1$.</p>",
"<p>(c) $\\frac{5x+o(x)}{3x+o(x)}\\to\\frac53$.</p>"
],
"sec": 1,
"id": "7-7",
"q": [
{
"t": "num",
"r": "1",
"p": "(a)"
},
{
"t": "num",
"r": "1",
"p": "(b)"
},
{
"t": "num",
"r": "5/3",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 8,
"level": 1,
"text": "<p>Trovare massimo e minimo assoluti con il metodo dei candidati:  (a) $x^3-3x^2+1$ su $[-1,3]$;  (b) $x+\\dfrac4x$ su $[1,4]$;  (c) $|x^2-1|$ su $[-2,2]$.</p>",
"steps": [
"<p>(a) $f'=3x^2-6x$, critici $0$ e $2$; $f(-1)=-3$, $f(0)=1$, $f(2)=-3$, $f(3)=1$: massimo $1$ in $0$ e in $3$, minimo $-3$ in $-1$ e in $2$.</p>",
"<p>(b) $f'=1-\\frac4{x^2}$, critico $2$; $f(1)=5$, $f(2)=4$, $f(4)=5$: massimo $5$ in $1$ e $4$, minimo $4$ in $2$.</p>",
"<p>(c) Candidati: estremi $\\pm2$ (valore $3$), punti di non derivabilità $\\pm1$ (valore $0$), punto critico $0$ (valore $1$): massimo $3$, minimo $0$.</p>"
],
"sec": 2,
"id": "7-8",
"q": [
{
"t": "tup",
"r": "(1, -3)",
"p": "(a) (massimo, minimo) $=$"
},
{
"t": "tup",
"r": "(5, 4)",
"p": "(b) (massimo, minimo) $=$"
},
{
"t": "tup",
"r": "(3, 0)",
"p": "(c) (massimo, minimo) $=$"
}
],
"mode": "scritta"
},
{
"n": 9,
"level": 2,
"text": "<p>Una funzione derivabile su $[0,4]$ ha il massimo in $x=4$, e la sua derivata sinistra in $4$ vale $3$. Questo contraddice il teorema di Fermat? E se il massimo fosse in $x=2$, con $f'(2)=3$?</p>",
"steps": [
"<p>Nel primo caso no: Fermat vale per i punti <em>interni</em>, e $4$ è un estremo dell'intervallo. Nel secondo caso sì: in un punto interno di massimo in cui $f$ è derivabile deve essere $f'=0$; quindi una tale funzione non esiste.</p>"
],
"sec": 2,
"id": "7-9",
"q": [
{
"t": "mc",
"p": "Massimo in $x=4$ con derivata sinistra $3$: contraddice Fermat?",
"o": [
"no: Fermat vale nei punti interni, e $4$ è un estremo",
"sì: nel punto di massimo la derivata deve essere $0$",
"no: perché la derivata sinistra è positiva",
"sì: la funzione non può essere derivabile in $4$"
],
"k": 0
},
{
"t": "mc",
"p": "E con il massimo in $x=2$ e $f'(2)=3$?",
"o": [
"sì: in un punto interno di massimo deve essere $f'=0$; una tale funzione non esiste",
"no: Fermat vale solo agli estremi",
"no: basta che $f'(2)&gt;0$",
"dipende da $f''(2)$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 10,
"level": 2,
"text": "<p>Fra i rettangoli inscritti in un semicerchio di raggio $R$, con un lato sul diametro, trovare quello di area massima.</p>",
"steps": [
"<p>Con il lato sul diametro lungo $2x$ e l'altezza $\\sqrt{R^2-x^2}$: $A=2x\\sqrt{R^2-x^2}$ per $0\\le x\\le R$. Conviene il quadrato $A^2=4x^2(R^2-x^2)$, con derivata $8xR^2-16x^3$, nulla in $x=\\frac R{\\sqrt2}$; agli estremi l'area è $0$. Il rettangolo ha lati $\\sqrt2\\,R$ e $\\frac R{\\sqrt2}$, e area $R^2$.</p>"
],
"sec": 2,
"id": "7-10",
"q": [
{
"t": "mc",
"o": [
"lati $\\sqrt2\\,R$ e $\\frac R{\\sqrt2}$, area $R^2$",
"il quadrato di lato $R$, area $R^2$",
"lati $R$ e $\\frac R2$, area $\\frac{R^2}2$",
"lati $\\sqrt3\\,R$ e $\\frac R2$, area $\\frac{\\sqrt3}2R^2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 11,
"level": 2,
"text": "<p>Un recinto rettangolare di $200$ m$^2$ ha un lato lungo un muro, dove la rete non serve. Quali dimensioni rendono minima la rete? Quanta rete servirebbe per un recinto a semicerchio della stessa area, con il diametro sul muro?</p>",
"steps": [
"<p>Con $x$ i lati perpendicolari al muro: rete $L(x)=2x+\\frac{200}x$ per $x&gt;0$, che tende a $+\\infty$ agli estremi; $L'=2-\\frac{200}{x^2}=0$ per $x=10$: recinto $10\\times20$ m, $40$ m di rete. Semicerchio: $\\frac12\\pi r^2=200$, $r\\approx11{,}28$ m, rete $\\pi r\\approx35{,}4$ m. È il problema di Didone (§20.6).</p>"
],
"sec": 2,
"id": "7-11",
"q": [
{
"t": "num",
"r": "10",
"p": "il lato perpendicolare al muro (m):"
},
{
"t": "num",
"r": "20",
"p": "il lato parallelo al muro (m):"
},
{
"t": "num",
"r": "40",
"p": "la rete (m):"
},
{
"t": "num",
"r": "20sqrt(pi)",
"p": "la rete per il semicerchio (m, con un decimale):",
"tol": 0.1
}
],
"mode": "scritta"
},
{
"n": 12,
"level": 3,
"text": "<p>Tre villaggi sono ai vertici di un triangolo equilatero di lato $6$ km. Dove conviene mettere il punto di raccordo della rete di strade più corta? Quanto è lunga la rete? Confrontarla con la rete fatta da due lati del triangolo.</p>",
"steps": [
"<p>Per la regola dei $120^\\circ$ il raccordo è il centro del triangolo, che vede ogni lato sotto un angolo di $120^\\circ$. Dista $\\frac6{\\sqrt3}=2\\sqrt3$ km da ciascun vertice: la rete è lunga $6\\sqrt3\\approx10{,}39$ km, contro i $12$ km di due lati.</p>"
],
"sec": 2,
"id": "7-12",
"q": [
{
"t": "mc",
"p": "la lunghezza della rete più corta (km):",
"o": [
"$6\\sqrt3\\approx10{,}39$",
"$12$",
"$9$",
"$3\\sqrt3+3\\approx8{,}20$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 13,
"level": 1,
"text": "<p>Con una corda lunga $60$ m si recinta (a) un quadrato, (b) un esagono regolare, (c) un cerchio. Calcolare le tre aree.</p>",
"steps": [
"<p>(a) $15^2=225$ m$^2$.</p>",
"<p>(b) Sei triangoli equilateri di lato $10$: $6\\cdot\\frac{\\sqrt3}4\\cdot100\\approx259{,}8$ m$^2$.</p>",
"<p>(c) $\\frac{60^2}{4\\pi}\\approx286{,}5$ m$^2$. Il cerchio vince, come dice la disuguaglianza isoperimetrica.</p>"
],
"sec": 2,
"id": "7-13",
"q": [
{
"t": "num",
"r": "225",
"p": "(a) il quadrato (m$^2$):"
},
{
"t": "num",
"r": "150sqrt(3)",
"p": "(b) l'esagono (m$^2$, con un decimale):",
"tol": 0.1
},
{
"t": "num",
"r": "900/pi",
"p": "(c) il cerchio (m$^2$, con un decimale):",
"tol": 0.1
}
],
"mode": "scritta"
},
{
"n": 14,
"level": 1,
"text": "<p>(a) In quanti modi si possono disporre $5$ libri diversi su uno scaffale? (b) Quante “parole” di $4$ lettere (anche prive di senso) si possono scrivere con le $21$ lettere dell'alfabeto italiano? E quante senza lettere ripetute? (c) In un'aiuola ci sono $10$ piante, e se ne scelgono $3$ da campionare: in quanti modi?</p>",
"steps": [
"<p>(a) Permutazioni: $5!=120$.</p>",
"<p>(b) Disposizioni con ripetizione: $21^4=194\\,481$; senza ripetizione: $21\\cdot20\\cdot19\\cdot18=143\\,640$.</p>",
"<p>(c) L'ordine non conta: $\\binom{10}3=\\frac{10\\cdot9\\cdot8}{3!}=120$. <i>In breve:</i> <em>Permutazioni</em> di $n$ oggetti: $n!$. <em>Disposizioni</em> di $k$ oggetti scelti fra $n$ (l'ordine conta): $n^k$ con ripetizione, $n(n-1)\\cdots(n-k+1)$ senza. <em>Combinazioni</em> (l'ordine non conta): $\\binom nk=\\frac{n!}{k!\\,(n-k)!}$.</p>"
],
"sec": 3,
"sub": "Calcolo combinatorio",
"id": "7-14",
"q": [
{
"t": "num",
"r": "120",
"p": "(a)"
},
{
"t": "num",
"r": "194481",
"p": "(b) con ripetizione:"
},
{
"t": "num",
"r": "143640",
"p": "(b) senza lettere ripetute:"
},
{
"t": "num",
"r": "120",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 15,
"level": 2,
"text": "<p>(a) Un test ha $10$ domande vero/falso. Quanti sono i modi di rispondere a tutte? In quanti modi si possono dare esattamente $7$ risposte giuste? (b) Calcolare il coefficiente di $x^3$ nello sviluppo di $(2+x)^5$. (c) Da un gruppo di $6$ biologi e $4$ geologi si forma una commissione di $3$ persone. Quante commissioni contengono almeno un geologo?</p>",
"steps": [
"<p>(a) $2^{10}=1024$; per scegliere quali $7$ domande sono giuste: $\\binom{10}7=120$.</p>",
"<p>(b) Binomio di Newton: il termine con $x^3$ è $\\binom53\\,2^2x^3$, e il coefficiente è $10\\cdot4=40$.</p>",
"<p>(c) Conviene contare il complementare: tutte le commissioni sono $\\binom{10}3=120$, quelle di soli biologi $\\binom63=20$; quindi $120-20=100$. <i>In breve:</i> $n$ scelte fra due possibilità: $2^n$; scegliere <em>quali</em> $k$ fra $n$: $\\binom nk$. Binomio di Newton: $(a+b)^n=\\sum_{k=0}^n\\binom nk a^{n-k}b^k$. “Almeno uno”: conviene contare il complementare (tutti meno “nessuno”).</p>"
],
"sec": 3,
"sub": "Calcolo combinatorio",
"id": "7-15",
"q": [
{
"t": "mc",
"p": "(a) i modi di rispondere a tutte:",
"o": [
"$1024$",
"$20$",
"$100$",
"$10!$"
],
"k": 0
},
{
"t": "mc",
"p": "(a) i modi con esattamente $7$ risposte giuste:",
"o": [
"$120$",
"$7$",
"$2^7=128$",
"$\\frac{10!}{7!}=720$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) il coefficiente di $x^3$:",
"o": [
"$40$",
"$10$",
"$80$",
"$20$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) le commissioni con almeno un geologo:",
"o": [
"$100$",
"$120$",
"$4\\cdot\\binom92=144$",
"$60$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 16,
"level": 1,
"text": "<p>Una popolazione di $2000$ individui aumenta del $10\\%$ il primo anno, diminuisce del $10\\%$ il secondo, aumenta del $20\\%$ il terzo. (a) Quanti individui ci sono dopo tre anni? (b) Qual è la variazione percentuale complessiva? (c) Quale tasso annuo costante darebbe lo stesso risultato in tre anni?</p>",
"steps": [
"<p>(a) $2000\\cdot1{,}1\\cdot0{,}9\\cdot1{,}2=2376$.</p>",
"<p>(b) $\\frac{2376}{2000}=1{,}188$: $+18{,}8\\%$ (non $+20\\%$: le variazioni si moltiplicano, non si sommano).</p>",
"<p>(c) $(1+p)^3=1{,}188$, quindi $1+p=\\sqrt[3]{1{,}188}\\approx1{,}059$: circa $5{,}9\\%$ all'anno. <i>In breve:</i> Aumentare del $p\\%$ vuol dire moltiplicare per $1+\\frac p{100}$, diminuire del $p\\%$ per $1-\\frac p{100}$: le variazioni successive si <em>moltiplicano</em>, non si sommano. Un tasso costante $p$ per $n$ periodi dà il fattore $(1+p)^n$.</p>"
],
"sec": 3,
"sub": "Percentuali e progressioni",
"id": "7-16",
"q": [
{
"t": "num",
"r": "2376",
"p": "(a) individui dopo tre anni:"
},
{
"t": "num",
"r": "18.8",
"p": "(b) la variazione complessiva, in percentuale:"
},
{
"t": "num",
"r": "5.9",
"p": "(c) il tasso annuo, in percentuale (con un decimale):",
"tol": 0.06
}
],
"mode": "scritta"
},
{
"n": 17,
"level": 1,
"text": "<p>Un prezzo viene scontato del $20\\%$ e poi aumentato del $20\\%$. (a) Il prezzo finale è maggiore, minore o uguale a quello iniziale, e di quanto per cento? (b) Di quanto per cento si sarebbe dovuto aumentare il prezzo scontato per tornare a quello iniziale?</p>",
"steps": [
"<p>(a) $0{,}8\\cdot1{,}2=0{,}96$: il prezzo è diminuito del $4\\%$.</p>",
"<p>(b) Serve $0{,}8\\,(1+p)=1$, cioè $1+p=1{,}25$: un aumento del $25\\%$. <i>In breve:</i> $(1-p)(1+p)=1-p^2&lt;1$: uno sconto e un aumento della stessa percentuale non si compensano. Per annullare il fattore $f$ serve il fattore $\\frac1f$.</p>"
],
"sec": 3,
"sub": "Percentuali e progressioni",
"id": "7-17",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"minore del $4\\%$",
"uguale",
"maggiore del $4\\%$",
"minore del $2\\%$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"del $25\\%$",
"del $20\\%$",
"del $24\\%$",
"del $40\\%$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 18,
"level": 2,
"text": "<p>(a) Calcolare $1+2+4+\\dots+2^{10}$. (b) Un paziente assume ogni giorno, alla stessa ora, una dose di $100$ mg di un farmaco; in un giorno l'organismo ne elimina il $40\\%$, cioè ne resta il $60\\%$. Mostrare che subito dopo la $n$-esima dose la quantità nell'organismo è <span class=\"dm\">$$Q_n=100\\,\\bigl(1+0{,}6+0{,}6^2+\\dots+0{,}6^{n-1}\\bigr)\\ \\text{mg},$$</span> e calcolarla con la formula della somma geometrica. Quanto vale dopo $5$ dosi? A che cosa tende per $n\\to\\infty$?</p>",
"steps": [
"<p>(a) È una somma geometrica di ragione $2$ con $11$ termini: $\\frac{2^{11}-1}{2-1}=2047$.</p>",
"<p>(b) Dopo la prima dose: $100$; prima della seconda ne resta $60$, e con la seconda dose $100+60$; prima della terza ne resta $0{,}6(100+60)=60+36$, e con la terza $100+60+36=100(1+0{,}6+0{,}6^2)$; e così via. Per la formula, $Q_n=100\\cdot\\frac{1-0{,}6^n}{1-0{,}6}=250\\,(1-0{,}6^n)$. Dopo $5$ dosi: $250\\,(1-0{,}07776)\\approx230{,}6$ mg. Poiché $0{,}6^n\\to0$, $Q_n\\to250$ mg: la quantità si stabilizza. <i>In breve:</i> Somma geometrica: $1+q+q^2+\\dots+q^{n-1}=\\frac{1-q^n}{1-q}$ per $q\\ne1$. Se $|q|&lt;1$, allora $q^n\\to0$ e la somma tende a $\\frac1{1-q}$.</p>"
],
"sec": 3,
"sub": "Percentuali e progressioni",
"id": "7-18",
"q": [
{
"t": "num",
"r": "2047",
"p": "(a)"
},
{
"t": "num",
"r": "230.56",
"p": "(b) $Q_5$ (mg, con un decimale):",
"tol": 0.1
},
{
"t": "num",
"r": "250",
"p": "(b) il limite di $Q_n$ (mg):"
}
],
"mode": "scritta"
},
{
"n": 19,
"level": 1,
"text": "<p>Risolvere:  (a) $\\dfrac{x^2-5x+6}{x-1}\\le0$;  (b) $|2x-3|&lt;x$;  (c) $\\sqrt{x+3}&gt;x-3$.</p>",
"steps": [
"<p>(a) Numeratore $(x-2)(x-3)$, denominatore $x-1$; tabella dei segni: $x&lt;1$ oppure $2\\le x\\le3$.</p>",
"<p>(b) Serve $x&gt;0$; poi $-x&lt;2x-3&lt;x$, cioè $x&gt;1$ e $x&lt;3$: $1&lt;x&lt;3$.</p>",
"<p>(c) Dominio $x\\ge-3$. Se $x&lt;3$ il secondo membro è negativo e la disequazione è vera: $-3\\le x&lt;3$. Se $x\\ge3$ si eleva al quadrato: $x+3&gt;x^2-6x+9$, cioè $x^2-7x+6&lt;0$, $1&lt;x&lt;6$: quindi $3\\le x&lt;6$. In tutto: $-3\\le x&lt;6$. <i>In breve:</i> <em>Fratte</em>: tutto a un membro, segno di numeratore e denominatore, tabella dei segni; il denominatore non si annulla. <em>Modulo</em>: $|A|&lt;B\\iff-B&lt;A&lt;B$. <em>Irrazionali</em>: $\\sqrt A&gt;B$ se $B&lt;0$ e $A\\ge0$, oppure se $B\\ge0$ e $A&gt;B^2$.</p>"
],
"sec": 3,
"sub": "Disequazioni",
"id": "7-19",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$x&lt;1$ oppure $2\\le x\\le3$",
"$1&lt;x\\le2$ oppure $x\\ge3$",
"$2\\le x\\le3$",
"$x\\le1$ oppure $2\\le x\\le3$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$1&lt;x&lt;3$",
"$x&lt;3$",
"$x&gt;1$",
"$\\frac32&lt;x&lt;3$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$-3\\le x&lt;6$",
"$1&lt;x&lt;6$",
"$3\\le x&lt;6$",
"$x\\ge-3$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 20,
"level": 2,
"text": "<p>Risolvere:  (a) $4^x-3\\cdot2^x-4&gt;0$;  (b) $\\log_2(x-1)+\\log_2(x+1)\\le3$;  (c) $(\\log x)^2-\\log x-2\\ge0$.</p>",
"steps": [
"<p>(a) Con $t=2^x&gt;0$: $t^2-3t-4=(t-4)(t+1)&gt;0$; poiché $t+1&gt;0$, serve $t&gt;4$, cioè $x&gt;2$.</p>",
"<p>(b) Dominio $x&gt;1$; $\\log_2(x^2-1)\\le3$, cioè $x^2-1\\le8$, $|x|\\le3$: con il dominio, $1&lt;x\\le3$.</p>",
"<p>(c) Con $t=\\log x$ ($x&gt;0$): $(t-2)(t+1)\\ge0$, cioè $t\\le-1$ oppure $t\\ge2$: $0&lt;x\\le\\frac1e$ oppure $x\\ge e^2$. <i>In breve:</i> <em>Esponenziali</em>: con $t=a^x&gt;0$ si passa a una disequazione algebrica; poi si torna a $x$ ricordando che $a^x$ è crescente se $a&gt;1$. <em>Logaritmi</em>: prima il dominio (argomenti $&gt;0$), poi $\\log_aA+\\log_aB=\\log_a(AB)$, e $\\log_a$ crescente se $a&gt;1$.</p>"
],
"sec": 3,
"sub": "Disequazioni",
"id": "7-20",
"q": [
{
"t": "set",
"r": "]2, +inf[",
"p": "(a)"
},
{
"t": "set",
"r": "]1, 3]",
"p": "(b)"
},
{
"t": "set",
"r": "]0, 1/e] U [e^2, +inf[",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 21,
"level": 2,
"text": "<p>Risolvere in $[0,2\\pi]$:  (a) $2\\sin x-1\\ge0$;  (b) $2\\cos^2x-\\cos x-1&lt;0$.  Risolvere in $\\bigl]-\\frac\\pi2,\\frac\\pi2\\bigr[$:  (c) $\\tan x&gt;1$.</p>",
"steps": [
"<p>(a) $\\sin x\\ge\\frac12$: $\\frac\\pi6\\le x\\le\\frac{5\\pi}6$.</p>",
"<p>(b) Con $t=\\cos x$: $(2t+1)(t-1)&lt;0$, cioè $-\\frac12&lt;\\cos x&lt;1$: $0&lt;x&lt;\\frac{2\\pi}3$ oppure $\\frac{4\\pi}3&lt;x&lt;2\\pi$ (si escludono $0$ e $2\\pi$, dove $\\cos x=1$).</p>",
"<p>(c) $\\frac\\pi4&lt;x&lt;\\frac\\pi2$. <i>In breve:</i> Si risolve l'equazione associata nell'intervallo dato e si legge il segno sulla circonferenza goniometrica (o sul grafico). Con $t=\\sin x$ o $t=\\cos x$ si passa a una disequazione algebrica, ricordando che $-1\\le t\\le1$. $\\tan x$ è crescente in $\\bigl]-\\frac\\pi2,\\frac\\pi2\\bigr[$.</p>"
],
"sec": 3,
"sub": "Disequazioni",
"id": "7-21",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac\\pi6\\le x\\le\\frac{5\\pi}6$",
"$\\frac\\pi6\\le x\\le\\frac\\pi2$",
"$\\frac\\pi3\\le x\\le\\frac{2\\pi}3$",
"$0\\le x\\le\\frac\\pi6$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$0&lt;x&lt;\\frac{2\\pi}3$ oppure $\\frac{4\\pi}3&lt;x&lt;2\\pi$",
"$\\frac{2\\pi}3&lt;x&lt;\\frac{4\\pi}3$",
"$0\\le x&lt;\\frac{2\\pi}3$ oppure $\\frac{4\\pi}3&lt;x\\le2\\pi$",
"$0&lt;x&lt;\\frac\\pi3$ oppure $\\frac{5\\pi}3&lt;x&lt;2\\pi$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac\\pi4&lt;x&lt;\\frac\\pi2$",
"$-\\frac\\pi2&lt;x&lt;\\frac\\pi4$",
"$x&gt;\\frac\\pi4$",
"$\\frac\\pi4&lt;x&lt;\\frac{3\\pi}4$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 22,
"level": 1,
"text": "<p>Determinare il dominio di:  (a) $\\sqrt{\\dfrac{x-1}{x+2}}$;  (b) $\\log(4-x^2)$;  (c) $\\dfrac1{e^x-1}$;  (d) $\\arcsin(2x-1)$.</p>",
"steps": [
"<p>(a) $\\frac{x-1}{x+2}\\ge0$: $x&lt;-2$ oppure $x\\ge1$.</p>",
"<p>(b) $4-x^2&gt;0$: $-2&lt;x&lt;2$.</p>",
"<p>(c) $e^x\\ne1$: $x\\ne0$.</p>",
"<p>(d) $-1\\le2x-1\\le1$: $0\\le x\\le1$. <i>In breve:</i> Le condizioni di esistenza, da mettere a sistema: radice di indice pari, radicando $\\ge0$; logaritmo, argomento $&gt;0$; denominatore $\\ne0$; $\\arcsin$ e $\\arccos$, argomento fra $-1$ e $1$.</p>"
],
"sec": 3,
"sub": "Campi di esistenza",
"id": "7-22",
"q": [
{
"t": "set",
"r": "]-inf, -2[ U [1, +inf[",
"p": "(a)"
},
{
"t": "set",
"r": "]-2, 2[",
"p": "(b)"
},
{
"t": "set",
"r": "]-inf, 0[ U ]0, +inf[",
"p": "(c)"
},
{
"t": "set",
"r": "[0, 1]",
"p": "(d)"
}
],
"mode": "scritta"
},
{
"n": 23,
"level": 2,
"text": "<p>Determinare il dominio di:  (a) $\\sqrt{\\log(x-2)}$;  (b) $\\log(\\sin x)$ in $[0,2\\pi]$;  (c) $\\sqrt{2-|x-1|}$;  (d) $\\dfrac1{\\sqrt{x^2-3x}}+\\log(5-x)$;  (e) $\\arccos(\\log x)$.</p>",
"steps": [
"<p>(a) $x&gt;2$ e $\\log(x-2)\\ge0$, cioè $x-2\\ge1$: $x\\ge3$.</p>",
"<p>(b) $\\sin x&gt;0$: $0&lt;x&lt;\\pi$.</p>",
"<p>(c) $|x-1|\\le2$: $-1\\le x\\le3$.</p>",
"<p>(d) $x^2-3x&gt;0$ ($x&lt;0$ oppure $x&gt;3$) e $x&lt;5$: $x&lt;0$ oppure $3&lt;x&lt;5$.</p>",
"<p>(e) $x&gt;0$ e $-1\\le\\log x\\le1$: $\\frac1e\\le x\\le e$. <i>In breve:</i> In una composizione ogni funzione impone le sue condizioni, anche su ciò che sta dentro: in $\\sqrt{\\log(x-2)}$ servono $x-2&gt;0$ (logaritmo) e $\\log(x-2)\\ge0$ (radice). $\\log t\\ge0\\iff t\\ge1$; $\\sin x&gt;0$ in $]0,\\pi[$.</p>"
],
"sec": 3,
"sub": "Campi di esistenza",
"id": "7-23",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$x\\ge3$",
"$x&gt;2$",
"$x\\ge2$",
"$x&gt;3$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$0&lt;x&lt;\\pi$",
"$0\\le x\\le\\pi$",
"$\\pi&lt;x&lt;2\\pi$",
"$0&lt;x&lt;\\frac\\pi2$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$-1\\le x\\le3$",
"$-1&lt;x&lt;3$",
"$x\\le3$",
"$-3\\le x\\le1$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$x&lt;0$ oppure $3&lt;x&lt;5$",
"$0&lt;x&lt;3$",
"$x\\le0$ oppure $3\\le x&lt;5$",
"$3&lt;x&lt;5$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$\\frac1e\\le x\\le e$",
"$-1\\le x\\le1$",
"$0&lt;x\\le e$",
"$1\\le x\\le e$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 24,
"level": 1,
"text": "<p>Calcolare:  (a) $\\dfrac{3n^2-n}{1-2n^2}$;  (b) $\\sqrt{n^2+n}-n$;  (c) $\\dfrac{2^n+n^3}{3^n}$;  (d) $n\\sin\\dfrac2n$;  (e) $\\Bigl(1+\\dfrac3n\\Bigr)^n$.</p>",
"steps": [
"<p>(a) $-\\frac32$ (stesso grado: rapporto dei coefficienti direttivi).</p>",
"<p>(b) Razionalizzando, $\\frac n{\\sqrt{n^2+n}+n}=\\frac1{\\sqrt{1+1/n}+1}\\to\\frac12$.</p>",
"<p>(c) $\\bigl(\\frac23\\bigr)^n+\\frac{n^3}{3^n}\\to0$ (gerarchia).</p>",
"<p>(d) $2\\cdot\\frac{\\sin(2/n)}{2/n}\\to2$.</p>",
"<p>(e) $\\Bigl[\\bigl(1+\\frac1{n/3}\\bigr)^{n/3}\\Bigr]^3\\to e^3$. <i>In breve:</i> Quoziente di polinomi: si raccoglie la potenza più alta. $\\infty-\\infty$ con le radici: si razionalizza. Gerarchia: $n^\\alpha\\ll b^n$ ($b&gt;1$). Limiti notevoli con $a_n\\to0$: $\\frac{\\sin a_n}{a_n}\\to1$; e $\\bigl(1+\\frac1{a_n}\\bigr)^{a_n}\\to e$ con $a_n\\to\\pm\\infty$.</p>"
],
"sec": 3,
"sub": "Limiti di successioni",
"id": "7-24",
"q": [
{
"t": "num",
"r": "-3/2",
"p": "(a)"
},
{
"t": "num",
"r": "1/2",
"p": "(b)"
},
{
"t": "num",
"r": "0",
"p": "(c)"
},
{
"t": "num",
"r": "2",
"p": "(d)"
},
{
"t": "num",
"r": "e^3",
"p": "(e)"
}
],
"mode": "scritta"
},
{
"n": 25,
"level": 2,
"text": "<p>Calcolare:  (a) $\\Bigl(\\dfrac{n-1}{n+1}\\Bigr)^n$;  (b) $n\\bigl(e^{1/n}-1\\bigr)$;  (c) $n^2\\Bigl(1-\\cos\\dfrac1n\\Bigr)$;  (d) $\\dfrac{(\\log n)^2}{\\sqrt n}$;  (e) $\\dfrac{n^2+2^n}{n!}$.</p>",
"steps": [
"<p>(a) $\\frac{n-1}{n+1}=1-\\frac2{n+1}=1+\\frac1{a_n}$ con $a_n=-\\frac{n+1}2\\to-\\infty$; l'esponente è $n=a_n\\cdot\\frac{-2n}{n+1}$, con $\\frac{-2n}{n+1}\\to-2$: il limite è $e^{-2}$.</p>",
"<p>(b) Con $a_n=\\frac1n\\to0$: $\\frac{e^{a_n}-1}{a_n}\\to1$.</p>",
"<p>(c) $\\frac{1-\\cos a_n}{a_n^2}\\to\\frac12$, con $a_n=\\frac1n$.</p>",
"<p>(d) $0$ (gerarchia: ogni potenza di $n$ batte ogni potenza del logaritmo).</p>",
"<p>(e) $0$: il fattoriale batte sia le potenze sia gli esponenziali. <i>In breve:</i> La forma $1^\\infty$ si riconduce a $\\bigl(1+\\frac1{a_n}\\bigr)^{a_n}\\to e$. Con $a_n\\to0$: $\\frac{e^{a_n}-1}{a_n}\\to1$, $\\frac{1-\\cos a_n}{a_n^2}\\to\\frac12$. Gerarchia: $\\log n\\ll n^\\alpha\\ll b^n\\ll n!$.</p>"
],
"sec": 3,
"sub": "Limiti di successioni",
"id": "7-25",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$e^{-2}$",
"$1$",
"$e^2$",
"$0$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$1$",
"$0$",
"$e$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac12$",
"$0$",
"$1$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$0$",
"$+\\infty$",
"$1$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$0$",
"$+\\infty$",
"$1$",
"$2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 26,
"level": 1,
"text": "<p>Calcolare:  (a) $\\lim\\limits_{x\\to2}\\dfrac{x^2-4}{x^2-3x+2}$;  (b) $\\lim\\limits_{x\\to+\\infty}\\dfrac{2x^3+1}{x^3-x}$;  (c) $\\lim\\limits_{x\\to0}\\dfrac{\\sin3x}{2x}$;  (d) $\\lim\\limits_{x\\to0}\\dfrac{e^{2x}-1}{\\sin x}$;  (e) $\\lim\\limits_{x\\to0}\\dfrac{\\log(1+3x)}x$;  (f) $\\lim\\limits_{x\\to+\\infty}x\\,e^{-x}$.</p>",
"steps": [
"<p>(a) $\\frac{(x-2)(x+2)}{(x-2)(x-1)}=\\frac{x+2}{x-1}\\to4$.</p>",
"<p>(b) $2$.</p>",
"<p>(c) $\\frac32\\cdot\\frac{\\sin3x}{3x}\\to\\frac32$.</p>",
"<p>(d) $\\frac{e^{2x}-1}{2x}\\cdot\\frac x{\\sin x}\\cdot2\\to2$.</p>",
"<p>(e) $3\\cdot\\frac{\\log(1+3x)}{3x}\\to3$.</p>",
"<p>(f) $\\frac x{e^x}\\to0$ (gerarchia). <i>In breve:</i> $\\frac00$ con polinomi: si scompone e si semplifica il fattore che si annulla. Limiti notevoli per $x\\to0$: $\\frac{\\sin x}x$, $\\frac{e^x-1}x$, $\\frac{\\log(1+x)}x\\to1$; per $x\\to+\\infty$ l'esponenziale batte ogni potenza.</p>"
],
"sec": 3,
"sub": "Limiti di funzioni",
"id": "7-26",
"q": [
{
"t": "num",
"r": "4",
"p": "(a)"
},
{
"t": "num",
"r": "2",
"p": "(b)"
},
{
"t": "num",
"r": "3/2",
"p": "(c)"
},
{
"t": "num",
"r": "2",
"p": "(d)"
},
{
"t": "num",
"r": "3",
"p": "(e)"
},
{
"t": "num",
"r": "0",
"p": "(f)"
}
],
"mode": "scritta"
},
{
"n": 27,
"level": 2,
"text": "<p>Calcolare:  (a) $\\lim\\limits_{x\\to0}\\dfrac{1-\\cos2x}{x\\tan x}$;  (b) $\\lim\\limits_{x\\to+\\infty}\\Bigl(1-\\dfrac2x\\Bigr)^x$;  (c) $\\lim\\limits_{x\\to0^+}x\\log x$;  (d) $\\lim\\limits_{x\\to1}\\dfrac{\\log x}{x^2-1}$;  (e) $\\lim\\limits_{x\\to+\\infty}x\\bigl(\\log(x+1)-\\log x\\bigr)$;  (f) $\\lim\\limits_{x\\to0}\\dfrac{\\sqrt{1+x}-1}{e^x-1}$.</p>",
"steps": [
"<p>(a) $4\\cdot\\frac{1-\\cos2x}{(2x)^2}\\cdot\\frac x{\\tan x}\\to4\\cdot\\frac12\\cdot1=2$.</p>",
"<p>(b) Con $t=-\\frac x2\\to-\\infty$: $\\bigl(1+\\frac1t\\bigr)^{-2t}\\to e^{-2}$.</p>",
"<p>(c) Con $t=\\frac1x\\to+\\infty$: $-\\frac{\\log t}t\\to0$.</p>",
"<p>(d) Con $t=x-1\\to0$: $\\frac{\\log(1+t)}t\\cdot\\frac1{x+1}\\to1\\cdot\\frac12=\\frac12$.</p>",
"<p>(e) $x\\log\\bigl(1+\\frac1x\\bigr)$; con $t=\\frac1x\\to0^+$: $\\frac{\\log(1+t)}t\\to1$.</p>",
"<p>(f) $\\frac{(1+x)^{1/2}-1}x\\cdot\\frac x{e^x-1}\\to\\frac12\\cdot1=\\frac12$. <i>In breve:</i> <em>Cambio di variabile</em>: si pone $t=g(x)$, si dice dove va $t$, e ci si riconduce a un limite notevole. Utili: $\\bigl(1+\\frac ax\\bigr)^x\\to e^a$ per $x\\to\\pm\\infty$; $x\\log x\\to0$ per $x\\to0^+$; $\\frac{(1+x)^\\alpha-1}x\\to\\alpha$ per $x\\to0$.</p>"
],
"sec": 3,
"sub": "Limiti di funzioni",
"id": "7-27",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$2$",
"$\\frac12$",
"$1$",
"$4$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$e^{-2}$",
"$e^2$",
"$1$",
"$0$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$0$",
"$-\\infty$",
"$1$",
"$-1$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$\\frac12$",
"$0$",
"$1$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$1$",
"$0$",
"$+\\infty$",
"$e$"
],
"k": 0
},
{
"t": "mc",
"p": "(f)",
"o": [
"$\\frac12$",
"$1$",
"$0$",
"$2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 28,
"level": 2,
"text": "<p>(a) Trovare tutti gli asintoti di $f(x)=\\dfrac{x^2+1}{x-1}$. (b) Calcolare i limiti destro e sinistro di $e^{1/x}$ in $0$, e classificare il punto di discontinuità. (c) Per quali $a$ e $b$ la funzione che vale $ax+b$ per $x&lt;0$ e $e^{2x}$ per $x\\ge0$ è continua in $0$? Per quali è anche derivabile in $0$?</p>",
"steps": [
"<p>(a) Verticale $x=1$ (limiti $\\pm\\infty$); obliquo: $m=\\lim\\frac{f(x)}x=1$, $q=\\lim\\bigl(f(x)-x\\bigr)=\\lim\\frac{x+1}{x-1}=1$: $y=x+1$, da entrambe le parti.</p>",
"<p>(b) Per $x\\to0^+$, $\\frac1x\\to+\\infty$ e $e^{1/x}\\to+\\infty$; per $x\\to0^-$, $e^{1/x}\\to0$: discontinuità di seconda specie.</p>",
"<p>(c) Continuità: $b=e^0=1$. Derivabilità: la derivata sinistra è $a$, la destra è $2e^0=2$: serve $a=2$ (e $b=1$). <i>In breve:</i> Asintoto verticale: un limite laterale infinito. Obliquo: $m=\\lim\\frac{f(x)}x$, $q=\\lim\\bigl(f(x)-mx\\bigr)$, entrambi finiti. Seconda specie: un limite laterale infinito o inesistente. Continua in $x_0$: limiti laterali uguali a $f(x_0)$; derivabile: derivate laterali uguali (e continuità).</p>"
],
"sec": 3,
"sub": "Limiti di funzioni",
"id": "7-28",
"q": [
{
"t": "num",
"r": "1",
"p": "(a) l'asintoto verticale: $x=$"
},
{
"t": "expr",
"r": "x+1",
"p": "(a) l'asintoto obliquo: $y=$"
},
{
"t": "mc",
"p": "(b) il punto $0$ è una discontinuità",
"o": [
"di seconda specie",
"eliminabile",
"di prima specie (salto)",
"non è una discontinuità"
],
"k": 0
},
{
"t": "tup",
"r": "(2, 1)",
"p": "(c) per la derivabilità: $(a,b)=$"
}
],
"mode": "scritta"
},
{
"n": 29,
"level": 1,
"text": "<p>Derivare:  (a) $x^3-4x+2$;  (b) $x^2\\sin x$;  (c) $\\dfrac{x-1}{x+1}$;  (d) $e^{3x}$;  (e) $\\log(x^2+1)$;  (f) $\\sqrt{4-x^2}$;  (g) $\\sin^2x$;  (h) $x\\,e^{-x}$.</p>",
"steps": [
"<p>(a) $3x^2-4$;</p>",
"<p>(b) $2x\\sin x+x^2\\cos x$;</p>",
"<p>(c) $\\frac{(x+1)-(x-1)}{(x+1)^2}=\\frac2{(x+1)^2}$;</p>",
"<p>(d) $3e^{3x}$;</p>",
"<p>(e) $\\frac{2x}{x^2+1}$;</p>",
"<p>(f) $-\\frac x{\\sqrt{4-x^2}}$, per $|x|&lt;2$;</p>",
"<p>(g) $2\\sin x\\cos x$;</p>",
"<p>(h) $e^{-x}-x\\,e^{-x}=(1-x)\\,e^{-x}$. <i>In breve:</i> $(fg)'=f'g+fg'$;  $\\bigl(\\frac fg\\bigr)'=\\frac{f'g-fg'}{g^2}$;  composta: $\\bigl(g(f(x))\\bigr)'=g'\\bigl(f(x)\\bigr)\\,f'(x)$. Tabella: $(e^x)'=e^x$, $(\\log x)'=\\frac1x$, $(\\sqrt x)'=\\frac1{2\\sqrt x}$, $(\\sin x)'=\\cos x$, $(\\cos x)'=-\\sin x$.</p>"
],
"sec": 3,
"sub": "Calcolo di derivate",
"id": "7-29",
"q": [
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac2{(x+1)^2}$",
"$\\frac{-2}{(x+1)^2}$",
"$\\frac{2x}{(x+1)^2}$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$\\frac{2x}{x^2+1}$",
"$\\frac1{x^2+1}$",
"$\\frac{2x}{x^2}$",
"$2x\\log(x^2+1)$"
],
"k": 0
},
{
"t": "mc",
"p": "(f)",
"o": [
"$-\\frac x{\\sqrt{4-x^2}}$",
"$\\frac1{2\\sqrt{4-x^2}}$",
"$-\\frac{2x}{\\sqrt{4-x^2}}$",
"$\\frac x{\\sqrt{4-x^2}}$"
],
"k": 0
},
{
"t": "mc",
"p": "(g)",
"o": [
"$2\\sin x\\cos x$",
"$2\\cos x$",
"$\\cos^2x$",
"$2\\sin x$"
],
"k": 0
},
{
"t": "mc",
"p": "(h)",
"o": [
"$(1-x)e^{-x}$",
"$-e^{-x}$",
"$(1+x)e^{-x}$",
"$-xe^{-x}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 30,
"level": 2,
"text": "<p>Derivare:  (a) $e^{x^2}\\cos x$;  (b) $\\log(\\sin x)$;  (c) $(x^2+1)^{10}$;  (d) $\\tan(x^2)$;  (e) $\\sqrt x\\,\\log x$;  (f) $\\log\\dfrac{1+x}{1-x}$.</p>",
"steps": [
"<p>(a) $e^{x^2}(2x\\cos x-\\sin x)$;</p>",
"<p>(b) $\\frac{\\cos x}{\\sin x}$, dove $\\sin x&gt;0$;</p>",
"<p>(c) $20x\\,(x^2+1)^9$;</p>",
"<p>(d) $\\frac{2x}{\\cos^2(x^2)}=2x\\bigl(1+\\tan^2(x^2)\\bigr)$ (attenzione: non è $\\tan^2x$);</p>",
"<p>(e) $\\frac{\\log x}{2\\sqrt x}+\\frac{\\sqrt x}x=\\frac{\\log x+2}{2\\sqrt x}$, per $x&gt;0$;</p>",
"<p>(f) scrivendo $\\log(1+x)-\\log(1-x)$: $\\frac1{1+x}+\\frac1{1-x}=\\frac2{1-x^2}$, per $|x|&lt;1$. <i>In breve:</i> Più funzioni annidate: si deriva dall'esterno verso l'interno, moltiplicando le derivate. Prima di derivare conviene semplificare con le proprietà del logaritmo. $(\\tan u)'=\\frac{u'}{\\cos^2u}=u'(1+\\tan^2u)$.</p>"
],
"sec": 3,
"sub": "Calcolo di derivate",
"id": "7-30",
"q": [
{
"t": "expr",
"r": "e^(x^2)(2x cos(x) - sin(x))",
"p": "(a)"
},
{
"t": "expr",
"r": "cos(x)/sin(x)",
"p": "(b)"
},
{
"t": "expr",
"r": "20x(x^2+1)^9",
"p": "(c)"
},
{
"t": "expr",
"r": "2x/cos(x^2)^2",
"p": "(d)"
},
{
"t": "expr",
"r": "(log(x)+2)/(2sqrt(x))",
"p": "(e)"
},
{
"t": "expr",
"r": "2/(1-x^2)",
"p": "(f)",
"punti": [
-0.8,
-0.5,
-0.2,
0.1,
0.3,
0.6,
0.9
]
}
],
"mode": "scritta"
},
{
"n": 31,
"level": 2,
"text": "<p>Scrivere l'equazione della retta tangente:  (a) a $y=\\log(1+x)$ in $x_0=0$;  (b) a $y=x^2e^x$ in $x_0=1$;  (c) a $y=e^{-x^2}$ in $x_0=1$.</p>",
"steps": [
"<p>(a) $f(0)=0$, $f'(0)=1$: $y=x$.</p>",
"<p>(b) $f(1)=e$, $f'(x)=(x^2+2x)\\,e^x$, $f'(1)=3e$: $y=e+3e(x-1)$.</p>",
"<p>(c) $f(1)=\\frac1e$, $f'(x)=-2x\\,e^{-x^2}$, $f'(1)=-\\frac2e$: $y=\\frac1e-\\frac2e\\,(x-1)$, cioè $y=\\frac{3-2x}e$. <i>In breve:</i> Retta tangente al grafico di $f$ in $x_0$: $y=f(x_0)+f'(x_0)(x-x_0)$. Servono due numeri: il valore $f(x_0)$ e la pendenza $f'(x_0)$.</p>"
],
"sec": 3,
"sub": "Calcolo di derivate",
"id": "7-31",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$y=x$",
"$y=x+1$",
"$y=0$",
"$y=2x$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$y=e+3e(x-1)$",
"$y=e+2e(x-1)$",
"$y=3e\\,x$",
"$y=e+e(x-1)$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$y=\\frac{3-2x}e$",
"$y=\\frac{1+2x}e$",
"$y=\\frac{1-2x}e$",
"$y=\\frac{2x-1}e$"
],
"k": 0
}
],
"mode": "mc"
}
]);
