// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("R1", [
{
"n": 1,
"level": 1,
"text": "<p>Dite se conta l'ordine e calcolate.  (a) In un consiglio di $9$ persone si eleggono presidente, vicepresidente e segretario.  (b) Fra le stesse $9$ persone si sceglie una commissione di $3$ membri.  (c) Quante parole di $4$ lettere tutte diverse si formano con le lettere A, B, C, D, E, F?  (d) Fra $11$ campioni d'acqua se ne scelgono $4$ da mandare in laboratorio.</p>",
"steps": [
"<p>(a) Conta l'ordine (le cariche sono diverse): $D_{9,3}=9\\cdot8\\cdot7=504$.</p>",
"<p>(b) Non conta: $\\binom93=\\frac{504}{3!}=84$.</p>",
"<p>(c) Conta: $D_{6,4}=6\\cdot5\\cdot4\\cdot3=360$.</p>",
"<p>(d) Non conta: $\\binom{11}4=330$.</p>"
],
"sec": 1,
"id": "R1-1",
"q": [
{
"t": "mc",
"p": "(a) Presidente, vice e segretario fra $9$:",
"o": [
"conta l'ordine: $504$",
"non conta l'ordine: $84$",
"conta l'ordine: $729$",
"non conta l'ordine: $27$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) Una commissione di $3$ fra $9$:",
"o": [
"non conta l'ordine: $84$",
"conta l'ordine: $504$",
"non conta l'ordine: $27$",
"conta l'ordine: $729$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) Parole di $4$ lettere diverse con A, B, C, D, E, F:",
"o": [
"conta l'ordine: $360$",
"non conta l'ordine: $15$",
"conta l'ordine: $1296$",
"conta l'ordine: $24$"
],
"k": 0
},
{
"t": "mc",
"p": "(d) $4$ campioni fra $11$:",
"o": [
"non conta l'ordine: $330$",
"conta l'ordine: $7920$",
"non conta l'ordine: $44$",
"conta l'ordine: $14\\,641$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 2,
"level": 2,
"text": "<p>In un'area protetta ci sono $12$ stazioni di monitoraggio, $4$ delle quali vicino al fiume. Se ne ispezionano $5$. In quanti modi si possono scegliere:  (a) in tutto;  (b) con esattamente $2$ stazioni vicino al fiume;  (c) con almeno una stazione vicino al fiume?</p>",
"steps": [
"<p>(a) $\\binom{12}5=792$.</p>",
"<p>(b) Si scelgono $2$ stazioni fra le $4$ vicino al fiume e $3$ fra le altre $8$: $\\binom42\\binom83=6\\cdot56=336$.</p>",
"<p>(c) Conviene il complementare: le scelte <em>senza</em> stazioni vicino al fiume sono $\\binom85=56$, quindi $792-56=736$.</p>"
],
"sec": 1,
"id": "R1-2",
"q": [
{
"t": "num",
"r": "792",
"p": "(a) in tutto:"
},
{
"t": "num",
"r": "336",
"p": "(b) esattamente $2$ vicino al fiume:"
},
{
"t": "num",
"r": "736",
"p": "(c) almeno una vicino al fiume:"
}
],
"mode": "scritta"
},
{
"n": 3,
"level": 2,
"text": "<p>Un'escursione tocca $3$ rifugi scelti fra $8$. (a) Quanti percorsi diversi ci sono, se conta l'ordine in cui si visitano?  (b) Quante scelte dei rifugi ci sono, se conta solo quali si visitano?  (c) Spiegate perché il primo numero è $6$ volte il secondo.</p>",
"steps": [
"<p>(a) $D_{8,3}=336$.</p>",
"<p>(b) $\\binom83=56$.</p>",
"<p>(c) Ogni scelta di $3$ rifugi si può percorrere in $3!=6$ ordini diversi: $336=56\\cdot6$.</p>"
],
"sec": 1,
"id": "R1-3",
"q": [
{
"t": "mc",
"p": "(a) Percorsi, se conta l'ordine:",
"o": [
"$336$",
"$56$",
"$512$",
"$24$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) Scelte, se conta solo quali rifugi:",
"o": [
"$56$",
"$336$",
"$24$",
"$512$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) Il primo numero è $6$ volte il secondo perché:",
"o": [
"ogni scelta di $3$ rifugi si percorre in $3!=6$ ordini",
"ci sono $6$ rifugi non visitati",
"$8-2=6$",
"ogni rifugio si visita in $6$ modi"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 4,
"level": 1,
"text": "<p>Calcolate la somma $3+6+12+\\dots+384$. Quanti sono gli addendi?</p>",
"steps": [
"<p>$q=2$ e $384=3\\cdot2^7$, quindi l'ultimo termine è $a_8$: gli addendi sono $8$. Somma: $3\\cdot\\frac{2^8-1}{2-1}=3\\cdot255=765$.</p>"
],
"sec": 2,
"id": "R1-4",
"q": [
{
"t": "num",
"r": "8",
"p": "numero degli addendi:"
},
{
"t": "num",
"r": "765",
"p": "la somma:"
}
],
"mode": "scritta"
},
{
"n": 5,
"level": 2,
"text": "<p>Una coltura di batteri triplica ogni ora; alla fine della prima ora ci sono $600$ batteri.  (a) Quanti batteri ci sono alla fine della sesta ora?  (b) Alla fine di quale ora si superano per la prima volta $10^6$ batteri?</p>",
"steps": [
"<p>$a_n=600\\cdot3^{\\,n-1}$. (a) $a_6=600\\cdot3^5=145\\,800$.</p>",
"<p>(b) Serve $3^{\\,n-1}&gt;\\frac{10^6}{600}\\approx1666{,}7$, cioè $n-1&gt;\\frac{\\log1666{,}7}{\\log3}\\approx6{,}76$: la prima ora intera è $n=8$ (controllo: $a_7=437\\,400$, $a_8=1\\,312\\,200$).</p>"
],
"sec": 2,
"id": "R1-5",
"q": [
{
"t": "mc",
"p": "(a) Alla fine della sesta ora:",
"o": [
"$145800$",
"$437400$",
"$3600$",
"$10800$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) Si superano $10^6$ batteri alla fine dell'ora:",
"o": [
"$8$",
"$7$",
"$6$",
"$9$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 6,
"level": 1,
"text": "<p>Risolvete:  (a) $\\Bigl(\\dfrac13\\Bigr)^{x-1}&gt;9$;  (b) $0{,}5^{\\,2x}\\le0{,}125$;  (c) $2^{x^2}&lt;16$.</p>",
"steps": [
"<p>(a) $9=\\bigl(\\frac13\\bigr)^{-2}$ e la base è minore di $1$: $x-1&lt;-2$, cioè $x&lt;-1$.</p>",
"<p>(b) $0{,}125=0{,}5^3$, base minore di $1$: $2x\\ge3$, cioè $x\\ge\\frac32$.</p>",
"<p>(c) $16=2^4$, base maggiore di $1$: $x^2&lt;4$, cioè $-2&lt;x&lt;2$.</p>"
],
"sec": 3,
"id": "R1-6",
"q": [
{
"t": "set",
"r": "]-inf, -1[",
"p": "(a)"
},
{
"t": "set",
"r": "[3/2, +inf[",
"p": "(b)"
},
{
"t": "set",
"r": "]-2, 2[",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 7,
"level": 2,
"text": "<p>Risolvete:  (a) $\\log_{1/2}(x-3)\\ge-2$;  (b) $\\log_3(2x+1)&lt;2$;<br>(c) $\\log x+\\log(x-2)&lt;\\log3$.</p>",
"steps": [
"<p>(a) Esistenza: $x&gt;3$. Poiché $-2=\\log_{1/2}4$ e la base è minore di $1$: $x-3\\le4$. Soluzione: $3&lt;x\\le7$.</p>",
"<p>(b) Esistenza: $x&gt;-\\frac12$; $2x+1&lt;9$, cioè $x&lt;4$. Soluzione: $-\\frac12&lt;x&lt;4$.</p>",
"<p>(c) Esistenza: $x&gt;2$. La disequazione diventa $\\log\\bigl(x(x-2)\\bigr)&lt;\\log3$, cioè $x^2-2x-3&lt;0$, $-1&lt;x&lt;3$. Con l'esistenza: $2&lt;x&lt;3$.</p>"
],
"sec": 3,
"id": "R1-7",
"q": [
{
"t": "mc",
"p": "(a) $\\log_{1/2}(x-3)\\ge-2$:",
"o": [
"$3&lt;x\\le7$",
"$x\\ge7$",
"$x\\le7$",
"$3&lt;x\\le\\frac{13}4$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $\\log_3(2x+1)&lt;2$:",
"o": [
"$-\\frac12&lt;x&lt;4$",
"$x&lt;4$",
"$-\\frac12&lt;x&lt;\\frac52$",
"$x&gt;4$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) $\\log x+\\log(x-2)&lt;\\log3$:",
"o": [
"$2&lt;x&lt;3$",
"$-1&lt;x&lt;3$",
"$x&gt;2$",
"$0&lt;x&lt;3$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 8,
"level": 2,
"text": "<p>La massa di una sostanza radioattiva, in grammi, è $m(t)=80\\cdot0{,}9^{\\,t}$ dopo $t$ anni. Dopo quanti anni interi la massa scende per la prima volta sotto $20$ grammi? Attenzione al verso quando dividete per $\\log0{,}9$.</p>",
"steps": [
"<p>$0{,}9^{\\,t}&lt;\\frac14$. Passando ai logaritmi: $t\\log0{,}9&lt;\\log\\frac14$. Poiché $\\log0{,}9&lt;0$, dividendo il verso si inverte: $t&gt;\\frac{\\log(1/4)}{\\log0{,}9}\\approx13{,}16$. Quindi dopo $14$ anni.</p>"
],
"sec": 3,
"id": "R1-8",
"q": [
{
"t": "num",
"r": "14",
"p": "anni:"
}
],
"mode": "scritta"
},
{
"n": 9,
"level": 1,
"text": "<p>Risolvete:  (a) $\\dfrac{x+3}{x-2}\\ge2$;  (b) $\\dfrac3x&lt;\\dfrac1{x+4}$.</p>",
"steps": [
"<p>(a) $\\frac{x+3-2(x-2)}{x-2}=\\frac{7-x}{x-2}\\ge0$: il numeratore è positivo o nullo per $x\\le7$, il denominatore è positivo per $x&gt;2$. Soluzione: $2&lt;x\\le7$.</p>",
"<p>(b) $\\frac{3(x+4)-x}{x(x+4)}=\\frac{2(x+6)}{x(x+4)}&lt;0$. Gli zeri sono $-6$, $-4$, $0$; dalla tabella dei segni: $x&lt;-6$ oppure $-4&lt;x&lt;0$.</p>"
],
"sec": 4,
"id": "R1-9",
"q": [
{
"t": "set",
"r": "]2, 7]",
"p": "(a)"
},
{
"t": "set",
"r": "]-inf, -6[ U ]-4, 0[",
"p": "(b)"
}
],
"mode": "scritta"
},
{
"n": 10,
"level": 2,
"text": "<p>Uno studente risolve $\\dfrac1{x-1}\\ge2$ così: «moltiplico per $x-1$: $1\\ge2x-2$, quindi $x\\le\\frac32$». Mostrate con un valore di $x$ che la conclusione è sbagliata, trovate l'errore e risolvete correttamente.</p>",
"steps": [
"<p>Per $x=0$ la conclusione dello studente è soddisfatta, ma $\\frac1{0-1}=-1&lt;2$. L'errore: per $x&lt;1$ il fattore $x-1$ è negativo e il verso si inverte. Correttamente: $\\frac{1-2(x-1)}{x-1}=\\frac{3-2x}{x-1}\\ge0$, quindi $1&lt;x\\le\\frac32$.</p>"
],
"sec": 4,
"id": "R1-10",
"q": [
{
"t": "mc",
"p": "Un valore che smentisce lo studente:",
"o": [
"$x=0$: soddisfa $x\\le\\frac32$, ma $\\frac1{0-1}=-1&lt;2$",
"$x=\\frac32$",
"$x=\\frac54$",
"$x=1{,}2$"
],
"k": 0
},
{
"t": "mc",
"p": "La soluzione corretta:",
"o": [
"$1&lt;x\\le\\frac32$",
"$x\\le\\frac32$",
"$x\\ge\\frac32$",
"$1\\le x\\le\\frac32$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 11,
"level": 2,
"text": "<p>Risolvete $\\dfrac{x^2-4}{x^2-6x+5}\\le0$.</p>",
"steps": [
"<p>$\\frac{(x-2)(x+2)}{(x-1)(x-5)}\\le0$. Zeri del numeratore: $\\pm2$, inclusi; zeri del denominatore: $1$ e $5$, esclusi. Dalla tabella dei segni: $-2\\le x&lt;1$ oppure $2\\le x&lt;5$.</p>"
],
"sec": 4,
"id": "R1-11",
"q": [
{
"t": "set",
"r": "[-2, 1[ U [2, 5[",
"p": "soluzioni:"
}
],
"mode": "scritta"
},
{
"n": 12,
"level": 1,
"text": "<p>Risolvete:  (a) $\\sqrt{x+5}&lt;x-1$;  (b) $\\sqrt{2x+6}\\ge x+1$.</p>",
"steps": [
"<p>(a) $x\\ge-5$, $x&gt;1$, $x+5&lt;x^2-2x+1$, cioè $x^2-3x-4&gt;0$: $x&lt;-1$ oppure $x&gt;4$. Mettendo insieme: $x&gt;4$.</p>",
"<p>(b) Primo sistema: $x+1&lt;0$ e $2x+6\\ge0$, cioè $-3\\le x&lt;-1$. Secondo sistema: $x\\ge-1$ e $2x+6\\ge x^2+2x+1$, cioè $x^2\\le5$: $-1\\le x\\le\\sqrt5$. Unione: $-3\\le x\\le\\sqrt5$.</p>"
],
"sec": 5,
"id": "R1-12",
"q": [
{
"t": "mc",
"p": "(a) $\\sqrt{x+5}&lt;x-1$:",
"o": [
"$x&gt;4$",
"$x&lt;-1$ oppure $x&gt;4$",
"$x&gt;1$",
"$-5\\le x&lt;-1$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $\\sqrt{2x+6}\\ge x+1$:",
"o": [
"$-3\\le x\\le\\sqrt5$",
"$-1\\le x\\le\\sqrt5$",
"$-\\sqrt5\\le x\\le\\sqrt5$",
"$x\\ge-3$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 13,
"level": 2,
"text": "<p>Risolvete $\\sqrt{x^2-16}&gt;x-2$.</p>",
"steps": [
"<p>Primo sistema: $x-2&lt;0$ e $x^2\\ge16$, cioè $x\\le-4$. Secondo sistema: $x\\ge2$ e $x^2-16&gt;x^2-4x+4$, cioè $x&gt;5$. Soluzione: $x\\le-4$ oppure $x&gt;5$. Chi dimentica il primo sistema perde tutta la semiretta $x\\le-4$.</p>"
],
"sec": 5,
"id": "R1-13",
"q": [
{
"t": "set",
"r": "]-inf, -4] U ]5, +inf[",
"p": "soluzioni:"
}
],
"mode": "scritta"
},
{
"n": 14,
"level": 1,
"text": "<p>Risolvete $2\\sin^2x-1\\le0$ nell'intervallo $[0,2\\pi]$.</p>",
"steps": [
"<p>$\\sin^2x\\le\\frac12$, cioè $|\\sin x|\\le\\frac{\\sqrt2}2$: $-\\frac{\\sqrt2}2\\le\\sin x\\le\\frac{\\sqrt2}2$. In $[0,2\\pi]$: $0\\le x\\le\\frac\\pi4$,  $\\frac{3\\pi}4\\le x\\le\\frac{5\\pi}4$,  $\\frac{7\\pi}4\\le x\\le2\\pi$.</p>"
],
"sec": 6,
"id": "R1-14",
"q": [
{
"t": "set",
"r": "[0, pi/4] U [3pi/4, 5pi/4] U [7pi/4, 2pi]",
"p": "in $[0,2\\pi]$:"
}
],
"mode": "scritta"
},
{
"n": 15,
"level": 2,
"text": "<p>Risolvete $\\cos^2x-\\cos x\\ge0$ nell'intervallo $[0,2\\pi]$. Attenzione ai punti isolati.</p>",
"steps": [
"<p>$\\cos x\\,(\\cos x-1)\\ge0$. Poiché $\\cos x-1\\le0$ sempre, serve $\\cos x\\le0$ oppure $\\cos x=1$. Soluzione: $\\frac\\pi2\\le x\\le\\frac{3\\pi}2$, più i punti isolati $x=0$ e $x=2\\pi$.</p>"
],
"sec": 6,
"id": "R1-15",
"q": [
{
"t": "mc",
"p": "$\\cos^2x-\\cos x\\ge0$ in $[0,2\\pi]$:",
"o": [
"$\\{0\\}\\cup\\bigl[\\frac\\pi2,\\frac{3\\pi}2\\bigr]\\cup\\{2\\pi\\}$",
"$\\bigl[\\frac\\pi2,\\frac{3\\pi}2\\bigr]$",
"$\\bigl[0,\\frac\\pi2\\bigr]\\cup\\bigl[\\frac{3\\pi}2,2\\pi\\bigr]$",
"$[0,2\\pi]$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 16,
"level": 2,
"text": "<p>Determinate il dominio di:<br>(a) $f(x)=\\log\\dfrac{x-1}{4-x}+\\sqrt x$;  (b) $g(x)=\\arcsin\\dfrac{x+1}3+\\dfrac1{x^2-4}$.</p>",
"steps": [
"<p>(a) $\\frac{x-1}{4-x}&gt;0$, cioè $1&lt;x&lt;4$, e $x\\ge0$: dominio $1&lt;x&lt;4$.</p>",
"<p>(b) Per l'arcoseno, solo sul suo argomento: $-1\\le\\frac{x+1}3\\le1$, cioè $-4\\le x\\le2$. Per la frazione: $x\\ne\\pm2$. Dominio: $-4\\le x&lt;-2$ oppure $-2&lt;x&lt;2$.</p>"
],
"sec": 6,
"id": "R1-16",
"q": [
{
"t": "set",
"r": "]1, 4[",
"p": "(a) dominio di $f$:"
},
{
"t": "set",
"r": "[-4, -2[ U ]-2, 2[",
"p": "(b) dominio di $g$:"
}
],
"mode": "scritta"
},
{
"n": 17,
"level": 1,
"text": "<p>Calcolate i limiti per $n\\to+\\infty$ e osservate che sono tutti della forma $1^\\infty$:  (a) $\\Bigl(1-\\dfrac1{2n}\\Bigr)^n$;  (b) $\\Bigl(1+\\dfrac1{n^3}\\Bigr)^{n^2}$;  (c) $\\Bigl(1+\\dfrac1{\\sqrt n}\\Bigr)^n$.</p>",
"steps": [
"<p>(a) $a_nb_n=-\\frac1{2n}\\cdot n=-\\frac12$: limite $e^{-1/2}=\\frac1{\\sqrt e}$.</p>",
"<p>(b) $a_nb_n=\\frac{n^2}{n^3}=\\frac1n\\to0$: limite $e^0=1$.</p>",
"<p>(c) $a_nb_n=\\frac n{\\sqrt n}=\\sqrt n\\to+\\infty$: limite $+\\infty$. La stessa forma $1^\\infty$ dà tre risultati diversi.</p>"
],
"sec": 7,
"id": "R1-17",
"q": [
{
"t": "mc",
"p": "(a) $\\bigl(1-\\frac1{2n}\\bigr)^n$:",
"o": [
"$\\frac1{\\sqrt e}$",
"$1$",
"$\\sqrt e$",
"$0$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $\\bigl(1+\\frac1{n^3}\\bigr)^{n^2}$:",
"o": [
"$1$",
"$e$",
"$+\\infty$",
"$0$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) $\\bigl(1+\\frac1{\\sqrt n}\\bigr)^n$:",
"o": [
"$+\\infty$",
"$e$",
"$1$",
"$\\sqrt e$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 18,
"level": 2,
"text": "<p>Calcolate $\\displaystyle\\lim_{n\\to+\\infty}\\Bigl(\\frac{n+3}{n+1}\\Bigr)^{2n}$.</p>",
"steps": [
"<p>$\\frac{n+3}{n+1}=1+\\frac2{n+1}$, quindi $a_n=\\frac2{n+1}$, $b_n=2n$ e $a_nb_n=\\frac{4n}{n+1}\\to4$. Limite: $e^4$.</p>"
],
"sec": 7,
"id": "R1-18",
"q": [
{
"t": "num",
"r": "e^4",
"p": "il limite:"
}
],
"mode": "scritta"
},
{
"n": 19,
"level": 2,
"text": "<p>Calcolate:  (a) $\\displaystyle\\lim_{n\\to+\\infty}n\\log\\Bigl(1+\\frac2n\\Bigr)$;  (b) $\\displaystyle\\lim_{n\\to+\\infty}\\sqrt n\\,\\bigl(e^{1/n}-1\\bigr)$. Entrambi sono della forma $\\infty\\cdot0$: i risultati sono uguali?</p>",
"steps": [
"<p>(a) $n\\log\\bigl(1+\\frac2n\\bigr)=2\\cdot\\frac{\\log(1+2/n)}{2/n}\\to2\\cdot1=2$.</p>",
"<p>(b) $\\sqrt n\\,(e^{1/n}-1)=\\frac{e^{1/n}-1}{1/n}\\cdot\\frac1{\\sqrt n}\\to1\\cdot0=0$. Sono diversi: $\\infty\\cdot0$ è indeterminata.</p>"
],
"sec": 7,
"id": "R1-19",
"q": [
{
"t": "mc",
"p": "(a) $n\\log\\bigl(1+\\frac2n\\bigr)\\to$",
"o": [
"$2$",
"$1$",
"$0$",
"$\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $\\sqrt n\\,\\bigl(e^{1/n}-1\\bigr)\\to$",
"o": [
"$0$",
"$1$",
"$2$",
"$\\infty$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 20,
"level": 1,
"text": "<p>Calcolate per $x\\to0$:  (a) $\\dfrac{\\sin5x}{2x}$;  (b) $\\dfrac{e^{3x}-1}{\\sin x}$;  (c) $\\dfrac{\\log(1+x^2)}{1-\\cos x}$.</p>",
"steps": [
"<p>(a) $\\frac52\\cdot\\frac{\\sin5x}{5x}\\to\\frac52$.</p>",
"<p>(b) $3\\cdot\\frac{e^{3x}-1}{3x}\\cdot\\frac x{\\sin x}\\to3$.</p>",
"<p>(c) $\\frac{\\log(1+x^2)}{x^2}\\cdot\\frac{x^2}{1-\\cos x}\\to1\\cdot2=2$.</p>"
],
"sec": 8,
"id": "R1-20",
"q": [
{
"t": "num",
"r": "5/2",
"p": "(a)"
},
{
"t": "num",
"r": "3",
"p": "(b)"
},
{
"t": "num",
"r": "2",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 21,
"level": 2,
"text": "<p>Calcolate:  (a) $\\displaystyle\\lim_{x\\to0}\\frac{\\sqrt[3]{1+x}-1}{\\sin2x}$;  (b) $\\displaystyle\\lim_{x\\to+\\infty}x\\sin\\frac2x$;  (c) $\\displaystyle\\lim_{x\\to0}\\frac{1-\\cos x}{x\\sin2x}$.</p>",
"steps": [
"<p>(a) $\\frac{(1+x)^{1/3}-1}x\\cdot\\frac{2x}{\\sin2x}\\cdot\\frac12\\to\\frac13\\cdot1\\cdot\\frac12=\\frac16$.</p>",
"<p>(b) Con $t=\\frac2x\\to0$: $x\\sin\\frac2x=2\\cdot\\frac{\\sin t}t\\to2$.</p>",
"<p>(c) $\\frac{1-\\cos x}{x^2}\\cdot\\frac{2x}{\\sin2x}\\cdot\\frac12\\to\\frac12\\cdot1\\cdot\\frac12=\\frac14$.</p>"
],
"sec": 8,
"id": "R1-21",
"q": [
{
"t": "mc",
"p": "(a) $\\lim_{x\\to0}\\frac{\\sqrt[3]{1+x}-1}{\\sin2x}$:",
"o": [
"$\\frac{1}{6}$",
"$\\frac{1}{3}$",
"$\\frac{2}{3}$",
"$0$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $\\lim_{x\\to+\\infty}x\\sin\\frac2x$:",
"o": [
"$2$",
"$0$",
"$1$",
"$\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) $\\lim_{x\\to0}\\frac{1-\\cos x}{x\\sin2x}$:",
"o": [
"$\\frac{1}{4}$",
"$\\frac{1}{2}$",
"$1$",
"$0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 22,
"level": 2,
"text": "<p>Trovate l'errore e correggete.  (a) «$\\displaystyle\\lim_{x\\to0}\\frac{e^{2x}-1}x=\\frac{e^0-1}0=\\frac00=0$.»  (b) «$\\displaystyle\\lim_{x\\to+\\infty}x\\sin\\frac1x=\\infty\\cdot\\sin0=\\infty\\cdot0=0$.»</p>",
"steps": [
"<p>In entrambi i casi si è «calcolata» una forma indeterminata. (a) $2\\cdot\\frac{e^{2x}-1}{2x}\\to2$.</p>",
"<p>(b) Con $t=\\frac1x\\to0^+$: $\\frac{\\sin t}t\\to1$.</p>"
],
"sec": 8,
"id": "R1-22",
"q": [
{
"t": "mc",
"p": "(a) Il valore corretto di $\\lim_{x\\to0}\\frac{e^{2x}-1}x$:",
"o": [
"$2$",
"$0$",
"$1$",
"$\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) Il valore corretto di $\\lim_{x\\to+\\infty}x\\sin\\frac1x$:",
"o": [
"$1$",
"$0$",
"$\\infty$",
"$2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 23,
"level": 1,
"text": "<p>Scrivete la retta tangente al grafico di $f(x)=x^2-3x$ nel punto di ascissa $x_0=2$.</p>",
"steps": [
"<p>$f(2)=-2$, $f'(x)=2x-3$, $f'(2)=1$: $y=-2+(x-2)$, cioè $y=x-4$.</p>"
],
"sec": 9,
"id": "R1-23",
"q": [
{
"t": "expr",
"r": "x-4",
"p": "$y=$"
}
],
"mode": "scritta"
},
{
"n": 24,
"level": 2,
"text": "<p>Scrivete la retta tangente al grafico di $f(x)=e^{2x}$ parallela alla retta $y=4x+1$.</p>",
"steps": [
"<p>$f'(x)=2e^{2x}=4$ dà $e^{2x_0}=2$, cioè $x_0=\\frac{\\log2}2$, e $f(x_0)=2$. Tangente: $y=2+4\\bigl(x-\\frac{\\log2}2\\bigr)$, cioè $y=4x+2-2\\log2$.</p>"
],
"sec": 9,
"id": "R1-24",
"q": [
{
"t": "mc",
"p": "La tangente parallela a $y=4x+1$:",
"o": [
"$y=4x+2-2\\log2$",
"$y=4x+2$",
"$y=4x+1$",
"$y=4x+2-\\log2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 25,
"level": 2,
"text": "<p>Scrivete la retta tangente al grafico di $f(x)=\\sqrt{x+1}$ parallela alla retta $y=\\dfrac x6$.</p>",
"steps": [
"<p>$f'(x)=\\frac1{2\\sqrt{x+1}}=\\frac16$ dà $\\sqrt{x_0+1}=3$, cioè $x_0=8$, e $f(8)=3$. Tangente: $y=3+\\frac16(x-8)$, cioè $y=\\frac x6+\\frac53$.</p>"
],
"sec": 9,
"id": "R1-25",
"q": [
{
"t": "expr",
"r": "x/6+5/3",
"p": "$y=$"
}
],
"mode": "scritta"
},
{
"n": 26,
"level": 2,
"text": "<p>In quale punto il grafico di $f(x)=x\\,e^{-x}$ ha la retta tangente orizzontale? Scrivetene l'equazione.</p>",
"steps": [
"<p>$f'(x)=e^{-x}-xe^{-x}=(1-x)e^{-x}=0$ per $x_0=1$; $f(1)=\\frac1e$. Tangente orizzontale: $y=\\frac1e$, nel punto $\\bigl(1,\\frac1e\\bigr)$.</p>"
],
"sec": 9,
"id": "R1-26",
"q": [
{
"t": "mc",
"p": "La tangente orizzontale:",
"o": [
"$y=\\frac1e$, nel punto $\\bigl(1,\\frac1e\\bigr)$",
"$y=0$, nel punto $(0,0)$",
"$y=e$, nel punto $(1,e)$",
"$y=1$, nel punto $(1,1)$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 27,
"level": 1,
"text": "<p>Trovate tutti gli asintoti di $f(x)=\\dfrac{2x^2+1}{x-1}$.</p>",
"steps": [
"<p>Dominio: $x\\ne1$. $\\lim_{x\\to1^\\pm}f(x)=\\pm\\infty$: asintoto verticale $x=1$. Per $x\\to\\pm\\infty$ il limite è $\\pm\\infty$; $m=\\lim\\frac{2x^2+1}{x^2-x}=2$, $q=\\lim\\Bigl(\\frac{2x^2+1}{x-1}-2x\\Bigr)=\\lim\\frac{2x+1}{x-1}=2$. Asintoto obliquo $y=2x+2$ sia a $+\\infty$ sia a $-\\infty$.</p>"
],
"sec": 10,
"id": "R1-27",
"q": [
{
"t": "num",
"r": "1",
"p": "asintoto verticale $x=$"
},
{
"t": "expr",
"r": "2x+2",
"p": "asintoto obliquo $y=$"
}
],
"mode": "scritta"
},
{
"n": 28,
"level": 2,
"text": "<p>Sia $f(x)=\\dfrac{\\log x}{x-1}$. Trovate il dominio e gli asintoti, e dite che tipo di discontinuità c'è in $x=1$.</p>",
"steps": [
"<p>Dominio: $x&gt;0$, $x\\ne1$. Per $x\\to0^+$: $\\log x\\to-\\infty$ e $x-1\\to-1$, quindi $f\\to+\\infty$: asintoto verticale $x=0$ (da destra). Per $x\\to1$: con $t=x-1\\to0$, $\\frac{\\log(1+t)}t\\to1$. Il limite è finito, quindi in $x=1$ c'è una discontinuità eliminabile e <em>nessun</em> asintoto. Per $x\\to+\\infty$: $f\\to0$, asintoto orizzontale $y=0$.</p>"
],
"sec": 10,
"id": "R1-28",
"q": [
{
"t": "mc",
"p": "Asintoti e discontinuità di $\\frac{\\log x}{x-1}$:",
"o": [
"asintoto verticale $x=0$, discontinuità eliminabile in $x=1$, asintoto orizzontale $y=0$",
"asintoti verticali $x=0$ e $x=1$, asintoto orizzontale $y=0$",
"asintoto verticale $x=1$, asintoto orizzontale $y=1$",
"asintoto verticale $x=0$, discontinuità di salto in $x=1$, nessun asintoto orizzontale"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 29,
"level": 3,
"text": "<p>Trovate gli asintoti di $f(x)=\\sqrt{x^2+4x}$, distinguendo $x\\to+\\infty$ e $x\\to-\\infty$.</p>",
"steps": [
"<p>Dominio: $x\\le-4$ oppure $x\\ge0$; non ci sono asintoti verticali. Ricordate che $\\sqrt{x^2}=|x|$. Per $x\\to+\\infty$: $m=\\lim\\frac{\\sqrt{x^2+4x}}x=1$, $q=\\lim\\bigl(\\sqrt{x^2+4x}-x\\bigr)=\\lim\\frac{4x}{\\sqrt{x^2+4x}+x}=2$: asintoto $y=x+2$. Per $x\\to-\\infty$: $\\sqrt{x^2+4x}=|x|\\sqrt{1+4/x}=-x\\sqrt{1+4/x}$, quindi $m=-1$, e $q=\\lim\\bigl(\\sqrt{x^2+4x}+x\\bigr)=\\lim\\frac{4x}{\\sqrt{x^2+4x}-x}=-2$: asintoto $y=-x-2$.</p>"
],
"sec": 10,
"id": "R1-29",
"q": [
{
"t": "expr",
"r": "x+2",
"p": "per $x\\to+\\infty$: $y=$"
},
{
"t": "expr",
"r": "-x-2",
"p": "per $x\\to-\\infty$: $y=$"
}
],
"mode": "scritta"
},
{
"n": 30,
"level": 1,
"text": "<p>Sia $f(x)=ax+b$ per $x&lt;0$ e $f(x)=e^{2x}$ per $x\\ge0$. Per quali $a$, $b$ la funzione $f$ è continua in $0$? E derivabile?</p>",
"steps": [
"<p>Continuità: $\\lim_{x\\to0^-}(ax+b)=b$ deve valere $e^0=1$, quindi $b=1$ (con $a$ qualsiasi). Derivabilità: inoltre $a=(e^{2x})'\\big|_{x=0}=2$. Quindi $a=2$, $b=1$.</p>"
],
"sec": 11,
"id": "R1-30",
"q": [
{
"t": "mc",
"p": "Continua in $0$ per:",
"o": [
"$b=1$, con $a$ qualsiasi",
"$a=2$, $b=1$",
"$b=0$, con $a$ qualsiasi",
"$a=1$, $b=1$"
],
"k": 0
},
{
"t": "mc",
"p": "Derivabile in $0$ per:",
"o": [
"$a=2$, $b=1$",
"$a=1$, $b=1$",
"$a=2$, $b=0$",
"$a=1$, $b=2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 31,
"level": 2,
"text": "<p>Sia $f(x)=x^2+a$ per $x\\le1$ e $f(x)=b\\log x+3$ per $x&gt;1$. Trovate $a$ e $b$ in modo che $f$ sia derivabile in $x=1$.</p>",
"steps": [
"<p>Continuità: $1+a=b\\log1+3=3$, quindi $a=2$. Derivate: a sinistra $2x\\big|_{x=1}=2$, a destra $\\frac bx\\big|_{x=1}=b$. Quindi $b=2$.</p>"
],
"sec": 11,
"id": "R1-31",
"q": [
{
"t": "num",
"r": "2",
"p": "$a=$"
},
{
"t": "num",
"r": "2",
"p": "$b=$"
}
],
"mode": "scritta"
},
{
"n": 32,
"level": 2,
"text": "<p>Sia $f(x)=x^2$ per $x\\le1$ e $f(x)=ax$ per $x&gt;1$. Esiste un valore di $a$ per cui $f$ è derivabile in $x=1$?</p>",
"steps": [
"<p>La continuità richiede $1=a$. Con $a=1$ la derivata sinistra è $2$ e quella destra è $1$: sono diverse. Quindi non esiste nessun valore di $a$: per $a=1$ la funzione è continua ma non derivabile, per $a\\ne1$ non è nemmeno continua.</p>"
],
"sec": 11,
"id": "R1-32",
"q": [
{
"t": "mc",
"p": "Esiste $a$ per cui $f$ è derivabile in $x=1$?",
"o": [
"no: la continuità richiede $a=1$, ma con $a=1$ le derivate sono $2$ e $1$",
"sì, $a=1$",
"sì, $a=2$",
"no: $f$ non è mai continua in $x=1$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 33,
"level": 3,
"text": "<p>Sia $f(x)=a\\sin x+b$ per $x\\le0$ e $f(x)=\\sqrt{x+4}$ per $x&gt;0$. (a) Per quali $a$, $b$ la funzione $f$ è continua in $0$?  (b) Per quali è derivabile?  (c) Per quali è continua ma non derivabile?</p>",
"steps": [
"<p>(a) $f(0)=b$ e $\\lim_{x\\to0^+}\\sqrt{x+4}=2$: $b=2$, con $a$ qualsiasi.</p>",
"<p>(b) Derivata sinistra $a\\cos0=a$, derivata destra $\\frac1{2\\sqrt{x+4}}\\big|_{x=0}=\\frac14$: $a=\\frac14$, $b=2$.</p>",
"<p>(c) $b=2$ e $a\\ne\\frac14$.</p>"
],
"sec": 11,
"id": "R1-33",
"q": [
{
"t": "num",
"r": "2",
"p": "(a) continua per $b=$"
},
{
"t": "num",
"r": "1/4",
"p": "(b) derivabile per $a=$"
}
],
"mode": "scritta"
}
]);
