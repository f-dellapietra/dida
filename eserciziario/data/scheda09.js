// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("9", [
{
"n": 1,
"level": 1,
"text": "<p>Sia $f(x)=x^2$ su $[0,1]$. Con la partizione in quattro parti uguali, calcolare la somma inferiore $s$ e la somma superiore $S$, e verificare che $s\\le\\frac13\\le S$.</p>",
"steps": [
"<p>$f$ è crescente: in ogni intervallo il minimo è a sinistra e il massimo a destra. $s=\\frac14\\bigl(0+\\frac1{16}+\\frac4{16}+\\frac9{16}\\bigr)=\\frac7{32}\\approx0{,}219$; $S=\\frac14\\bigl(\\frac1{16}+\\frac4{16}+\\frac9{16}+1\\bigr)=\\frac{15}{32}\\approx0{,}469$; e $\\frac13\\approx0{,}333$ sta in mezzo.</p>"
],
"sec": 1,
"id": "9-1",
"q": [
{
"t": "mc",
"p": "la somma inferiore $s=$",
"o": [
"$\\frac7{32}$",
"$\\frac{15}{32}$",
"$\\frac13$",
"$\\frac9{32}$"
],
"k": 0
},
{
"t": "mc",
"p": "la somma superiore $S=$",
"o": [
"$\\frac{15}{32}$",
"$\\frac7{32}$",
"$\\frac13$",
"$\\frac12$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 2,
"level": 1,
"text": "<p>Calcolare con la formula fondamentale:<br>(a) $\\displaystyle\\int_0^2(3x^2-2x+1)\\,dx$;  (b) $\\displaystyle\\int_1^e\\frac{dx}x$;  (c) $\\displaystyle\\int_0^\\pi\\sin x\\,dx$;  (d) $\\displaystyle\\int_0^1e^x\\,dx$;  (e) $\\displaystyle\\int_1^4\\sqrt x\\,dx$.</p>",
"steps": [
"<p>(a) $[x^3-x^2+x]_0^2=6$.</p>",
"<p>(b) $[\\log x]_1^e=1$.</p>",
"<p>(c) $[-\\cos x]_0^\\pi=2$.</p>",
"<p>(d) $e-1$.</p>",
"<p>(e) $\\bigl[\\frac23x^{3/2}\\bigr]_1^4=\\frac23(8-1)=\\frac{14}3$.</p>"
],
"sec": 1,
"id": "9-2",
"q": [
{
"t": "num",
"r": "6",
"p": "(a)"
},
{
"t": "num",
"r": "1",
"p": "(b)"
},
{
"t": "num",
"r": "2",
"p": "(c)"
},
{
"t": "num",
"r": "e-1",
"p": "(d)"
},
{
"t": "num",
"r": "14/3",
"p": "(e)"
}
],
"mode": "scritta"
},
{
"n": 3,
"level": 1,
"text": "<p>Calcolare il valor medio della funzione sull'intervallo e trovare i punti $c$ in cui la funzione lo assume:<br>(a) $x^2$ su $[0,3]$;  (b) $\\sin x$ su $[0,\\pi]$.</p>",
"steps": [
"<p>(a) $\\frac13\\int_0^3x^2\\,dx=3$, e $c^2=3$ per $c=\\sqrt3$.</p>",
"<p>(b) $\\frac1\\pi\\cdot2=\\frac2\\pi\\approx0{,}64$, e $\\sin c=\\frac2\\pi$ per $c=\\arcsin\\frac2\\pi\\approx0{,}69$ e per $c=\\pi-0{,}69\\approx2{,}45$.</p>"
],
"sec": 1,
"id": "9-3",
"q": [
{
"t": "mc",
"p": "(a) il valor medio:",
"o": [
"$3$",
"$9$",
"$1$",
"$\\frac32$"
],
"k": 0
},
{
"t": "mc",
"p": "(a) il punto:",
"o": [
"$c=\\sqrt3$",
"$c=\\frac32$",
"$c=3$",
"$c=9$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) il valor medio:",
"o": [
"$\\frac2\\pi$",
"$2$",
"$\\frac1\\pi$",
"$0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 4,
"level": 2,
"text": "<p>Calcolare la derivata delle funzioni integrali:<br>(a) $F(x)=\\displaystyle\\int_0^xe^{-t^2}dt$;  (b) $G(x)=\\displaystyle\\int_1^{x^2}\\log t\\,dt$  ($x&gt;0$);  (c) $H(x)=\\displaystyle\\int_x^{2x}\\frac{dt}t$  ($x&gt;0$). Che cosa si osserva in (c)?</p>",
"steps": [
"<p>(a) $F'(x)=e^{-x^2}$ (teorema fondamentale; una primitiva elementare non c'è).</p>",
"<p>(b) Con la derivata della composta: $G'(x)=\\log(x^2)\\cdot2x=4x\\log x$.</p>",
"<p>(c) $H(x)=\\log(2x)-\\log x=\\log2$ è costante: $H'=0$.</p>"
],
"sec": 1,
"id": "9-4",
"q": [
{
"t": "expr",
"r": "e^(-x^2)",
"p": "(a) $F'(x)=$"
},
{
"t": "expr",
"r": "4x log(x)",
"p": "(b) $G'(x)=$"
},
{
"t": "expr",
"r": "0",
"p": "(c) $H'(x)=$"
}
],
"mode": "scritta"
},
{
"n": 5,
"level": 2,
"text": "<p>Senza calcolare primitive, dire quanto valgono o quale è maggiore:<br>(a) $\\displaystyle\\int_{-1}^1x^3e^{x^2}dx$;  (b) $\\displaystyle\\int_0^{2\\pi}\\sin x\\,dx$;  (c) $\\displaystyle\\int_0^1x^2\\,dx$ e $\\displaystyle\\int_0^1x^3\\,dx$.</p>",
"steps": [
"<p>(a) $0$: la funzione è dispari e l'intervallo è simmetrico.</p>",
"<p>(b) $0$: le due metà si compensano.</p>",
"<p>(c) Su $[0,1]$ si ha $x^3\\le x^2$, quindi il primo è maggiore (per confronto): $\\frac13&gt;\\frac14$.</p>"
],
"sec": 1,
"id": "9-5",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$0$",
"$e$",
"$\\frac e2$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$0$",
"$2$",
"$4$",
"$-2$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"è maggiore $\\int_0^1x^2\\,dx$",
"è maggiore $\\int_0^1x^3\\,dx$",
"sono uguali",
"non si può dire senza calcolarli"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 6,
"level": 2,
"text": "<p>Calcolare (dividendo l'intervallo dove cambia il segno):  (a) $\\displaystyle\\int_{-1}^2|x|\\,dx$;  (b) $\\displaystyle\\int_0^{2\\pi}|\\sin x|\\,dx$.</p>",
"steps": [
"<p>(a) $\\int_{-1}^0(-x)\\,dx+\\int_0^2x\\,dx=\\frac12+2=\\frac52$.</p>",
"<p>(b) $2\\int_0^\\pi\\sin x\\,dx=4$.</p>"
],
"sec": 1,
"id": "9-6",
"q": [
{
"t": "num",
"r": "5/2",
"p": "(a)"
},
{
"t": "num",
"r": "4",
"p": "(b)"
}
],
"mode": "scritta"
},
{
"n": 7,
"level": 3,
"text": "<p>Sia $F(x)=\\displaystyle\\int_0^x(t^2-1)\\,e^{-t}\\,dt$. Trovare i punti critici di $F$ e dire se sono di massimo o di minimo locale, senza calcolare l'integrale.</p>",
"steps": [
"<p>$F'(x)=(x^2-1)e^{-x}$, nulla in $x=\\pm1$. $F'&gt;0$ per $|x|&gt;1$ e $F'&lt;0$ per $|x|&lt;1$: $F$ cresce, decresce, cresce. Massimo locale in $-1$, minimo locale in $1$.</p>"
],
"sec": 1,
"id": "9-7",
"q": [
{
"t": "mc",
"o": [
"massimo locale in $-1$, minimo locale in $1$",
"minimo locale in $-1$, massimo locale in $1$",
"minimo locale in $-1$ e in $1$",
"un solo punto critico, in $1$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 8,
"level": 1,
"text": "<p>Integrali immediati:<br>(a) $\\displaystyle\\int\\Bigl(x^3-\\frac2x+e^x\\Bigr)dx$;  (b) $\\displaystyle\\int(3\\cos x-2\\sin x)\\,dx$;  (c) $\\displaystyle\\int\\frac{dx}{1+x^2}$;  (d) $\\displaystyle\\int\\Bigl(\\sqrt x+\\frac1{\\sqrt x}\\Bigr)dx$;  (e) $\\displaystyle\\int\\frac{dx}{\\cos^2x}$.</p>",
"steps": [
"<p>(a) $\\frac{x^4}4-2\\log|x|+e^x+c$.</p>",
"<p>(b) $3\\sin x+2\\cos x+c$.</p>",
"<p>(c) $\\arctan x+c$.</p>",
"<p>(d) $\\frac23x^{3/2}+2\\sqrt x+c$.</p>",
"<p>(e) $\\tan x+c$.</p>"
],
"sec": 2,
"id": "9-8",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{x^4}4-2\\log|x|+e^x+c$",
"$\\frac{x^4}4+\\frac2{x^2}+e^x+c$",
"$3x^2+\\frac2{x^2}+e^x+c$",
"$\\frac{x^4}4-2\\log|x|+xe^x+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$3\\sin x+2\\cos x+c$",
"$3\\sin x-2\\cos x+c$",
"$-3\\sin x+2\\cos x+c$",
"$-3\\sin x-2\\cos x+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\arctan x+c$",
"$\\log(1+x^2)+c$",
"$x+\\frac{x^3}3+c$",
"$-\\frac{1}{(1+x^2)^2}+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$\\frac23x^{3/2}+2\\sqrt x+c$",
"$\\frac32x^{3/2}+2\\sqrt x+c$",
"$\\frac23x^{3/2}+\\frac12\\sqrt x+c$",
"$\\frac1{2\\sqrt x}-\\frac1{2x\\sqrt x}+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$\\tan x+c$",
"$-\\tan x+c$",
"$\\frac1{\\cos x}+c$",
"$\\log|\\cos x|+c$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 9,
"level": 1,
"text": "<p>Integrali quasi immediati (prima formula di sostituzione):<br>(a) $\\displaystyle\\int2x\\,e^{x^2}dx$;  (b) $\\displaystyle\\int\\cos x\\,\\sin^3x\\,dx$;  (c) $\\displaystyle\\int\\frac x{x^2+1}\\,dx$;  (d) $\\displaystyle\\int\\frac{\\log x}x\\,dx$;  (e) $\\displaystyle\\int e^{3x}dx$;  (f) $\\displaystyle\\int\\tan x\\,dx$.</p>",
"steps": [
"<p>(a) $e^{x^2}+c$.</p>",
"<p>(b) $\\frac{\\sin^4x}4+c$.</p>",
"<p>(c) $\\frac12\\log(x^2+1)+c$.</p>",
"<p>(d) $\\frac{\\log^2x}2+c$.</p>",
"<p>(e) $\\frac{e^{3x}}3+c$.</p>",
"<p>(f) $\\tan x=\\frac{\\sin x}{\\cos x}=-\\frac{(\\cos x)'}{\\cos x}$: $-\\log|\\cos x|+c$.</p>"
],
"sec": 2,
"id": "9-9",
"q": [
{
"t": "expr",
"r": "e^(x^2)",
"p": "(a)",
"cost": true
},
{
"t": "expr",
"r": "sin(x)^4/4",
"p": "(b)",
"cost": true
},
{
"t": "expr",
"r": "log(x^2+1)/2",
"p": "(c)",
"cost": true
},
{
"t": "expr",
"r": "log(x)^2/2",
"p": "(d)",
"cost": true
},
{
"t": "expr",
"r": "e^(3x)/3",
"p": "(e)",
"cost": true
},
{
"t": "expr",
"r": "-log(|cos(x)|)",
"p": "(f)",
"cost": true
}
],
"mode": "scritta"
},
{
"n": 10,
"level": 2,
"text": "<p>Calcolare, cambiando anche gli estremi di integrazione:<br>(a) $\\displaystyle\\int_0^1x(1+x^2)^3dx$;  (b) $\\displaystyle\\int_0^{\\pi/2}\\sin x\\cos^2x\\,dx$;  (c) $\\displaystyle\\int_1^e\\frac{\\log^2x}x\\,dx$.</p>",
"steps": [
"<p>(a) $t=1+x^2$, $dt=2x\\,dx$, $t$ da $1$ a $2$: $\\frac12\\int_1^2t^3dt=\\frac{16-1}8=\\frac{15}8$.</p>",
"<p>(b) $t=\\cos x$, $dt=-\\sin x\\,dx$, $t$ da $1$ a $0$: $\\int_0^1t^2dt=\\frac13$.</p>",
"<p>(c) $t=\\log x$, da $0$ a $1$: $\\int_0^1t^2dt=\\frac13$.</p>"
],
"sec": 2,
"id": "9-10",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{15}8$",
"$\\frac{15}4$",
"$4$",
"$\\frac{15}2$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac13$",
"$-\\frac13$",
"$1$",
"$\\frac23$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac13$",
"$\\frac12$",
"$1$",
"$\\frac e3$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 11,
"level": 2,
"text": "<p>Con la seconda formula di sostituzione, ponendo $x=t^2$ (cioè $t=\\sqrt x$):<br>(a) $\\displaystyle\\int_0^4\\frac{dx}{1+\\sqrt x}$;  (b) $\\displaystyle\\int_1^9\\frac{dx}{x+\\sqrt x}$.</p>",
"steps": [
"<p>(a) $dx=2t\\,dt$, $t$ da $0$ a $2$: $\\int_0^2\\frac{2t}{1+t}\\,dt=2\\int_0^2\\Bigl(1-\\frac1{1+t}\\Bigr)dt=2\\bigl[t-\\log(1+t)\\bigr]_0^2=4-2\\log3\\approx1{,}80$.</p>",
"<p>(b) $t$ da $1$ a $3$: $\\int_1^3\\frac{2t}{t^2+t}\\,dt=2\\int_1^3\\frac{dt}{t+1}=2\\log\\frac42=2\\log2$.</p>"
],
"sec": 2,
"id": "9-11",
"q": [
{
"t": "num",
"r": "4-2log(3)",
"p": "(a)"
},
{
"t": "num",
"r": "2log(2)",
"p": "(b)"
}
],
"mode": "scritta"
},
{
"n": 12,
"level": 2,
"text": "<p>Per parti:<br>(a) $\\displaystyle\\int x\\cos x\\,dx$;  (b) $\\displaystyle\\int x\\,e^{-x}dx$;  (c) $\\displaystyle\\int\\arctan x\\,dx$;  (d) $\\displaystyle\\int x^2\\sin x\\,dx$;  (e) $\\displaystyle\\int\\log^2x\\,dx$.</p>",
"steps": [
"<p>(a) $x\\sin x+\\cos x+c$.</p>",
"<p>(b) $-(x+1)e^{-x}+c$.</p>",
"<p>(c) Con $g'=1$: $x\\arctan x-\\int\\frac x{1+x^2}dx=x\\arctan x-\\frac12\\log(1+x^2)+c$.</p>",
"<p>(d) Due volte: $-x^2\\cos x+2x\\sin x+2\\cos x+c$.</p>",
"<p>(e) Con $g'=1$: $x\\log^2x-2\\int\\log x\\,dx=x\\log^2x-2x\\log x+2x+c$.</p>"
],
"sec": 2,
"id": "9-12",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$x\\sin x+\\cos x+c$",
"$x\\sin x-\\cos x+c$",
"$\\frac{x^2}2\\sin x+c$",
"$-x\\sin x+\\cos x+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$-(x+1)e^{-x}+c$",
"$(x+1)e^{-x}+c$",
"$(1-x)e^{-x}+c$",
"$-\\frac{x^2}2e^{-x}+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$x\\arctan x-\\frac12\\log(1+x^2)+c$",
"$x\\arctan x+\\frac12\\log(1+x^2)+c$",
"$\\frac1{1+x^2}+c$",
"$x\\arctan x-\\frac{x^2}{2(1+x^2)}+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$-x^2\\cos x+2x\\sin x+2\\cos x+c$",
"$-x^2\\cos x+2x\\sin x-2\\cos x+c$",
"$x^2\\cos x-2x\\sin x+c$",
"$-x^2\\cos x-2x\\sin x+2\\cos x+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$x\\log^2x-2x\\log x+2x+c$",
"$x\\log^2x-2x\\log x+c$",
"$\\frac{\\log^3x}3+c$",
"$x\\log^2x+2x\\log x-2x+c$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 13,
"level": 2,
"text": "<p>Calcolare:  (a) $\\displaystyle\\int_0^1x\\,e^{2x}dx$;  (b) $\\displaystyle\\int_1^ex\\log x\\,dx$.</p>",
"steps": [
"<p>(a) $\\bigl[\\frac x2e^{2x}\\bigr]_0^1-\\frac12\\int_0^1e^{2x}dx=\\frac{e^2}2-\\frac{e^2-1}4=\\frac{e^2+1}4$.</p>",
"<p>(b) $\\bigl[\\frac{x^2}2\\log x\\bigr]_1^e-\\int_1^e\\frac x2\\,dx=\\frac{e^2}2-\\frac{e^2-1}4=\\frac{e^2+1}4$. (Lo stesso numero!)</p>"
],
"sec": 2,
"id": "9-13",
"q": [
{
"t": "num",
"r": "(e^2+1)/4",
"p": "(a)"
},
{
"t": "num",
"r": "(e^2+1)/4",
"p": "(b)"
}
],
"mode": "scritta"
},
{
"n": 14,
"level": 3,
"text": "<p>(a) Calcolare $\\displaystyle\\int e^x\\cos x\\,dx$ integrando due volte per parti.  (b) Calcolare allo stesso modo $\\displaystyle\\int_0^\\pi e^x\\sin x\\,dx$.</p>",
"steps": [
"<p>(a) Detto $I$ l'integrale: $I=e^x\\cos x+\\int e^x\\sin x\\,dx=e^x\\cos x+e^x\\sin x-I$, quindi $I=\\frac{e^x(\\sin x+\\cos x)}2+c$.</p>",
"<p>(b) Allo stesso modo $\\int e^x\\sin x\\,dx=\\frac{e^x(\\sin x-\\cos x)}2+c$, e fra $0$ e $\\pi$: $\\frac{e^\\pi+1}2$.</p>"
],
"sec": 2,
"id": "9-14",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{e^x(\\sin x+\\cos x)}2+c$",
"$\\frac{e^x(\\sin x-\\cos x)}2+c$",
"$e^x\\sin x+c$",
"$e^x(\\sin x+\\cos x)+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{e^\\pi+1}2$",
"$\\frac{e^\\pi-1}2$",
"$e^\\pi+1$",
"$0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 15,
"level": 3,
"text": "<p>Scegliere il metodo e calcolare:  (a) $\\displaystyle\\int\\frac x{1+x^4}\\,dx$;  (b) $\\displaystyle\\int\\frac{\\sin(\\log x)}x\\,dx$;  (c) $\\displaystyle\\int x\\sqrt{x+1}\\,dx$.</p>",
"steps": [
"<p>(a) $t=x^2$: $\\frac12\\int\\frac{dt}{1+t^2}=\\frac12\\arctan x^2+c$.</p>",
"<p>(b) $t=\\log x$: $-\\cos(\\log x)+c$.</p>",
"<p>(c) $t=\\sqrt{x+1}$, $x=t^2-1$, $dx=2t\\,dt$: $\\int(t^2-1)t\\cdot2t\\,dt=\\frac25t^5-\\frac23t^3+c=\\frac25(x+1)^{5/2}-\\frac23(x+1)^{3/2}+c$.</p>"
],
"sec": 2,
"id": "9-15",
"q": [
{
"t": "expr",
"r": "atan(x^2)/2",
"p": "(a)",
"cost": true
},
{
"t": "expr",
"r": "-cos(log(x))",
"p": "(b)",
"cost": true
},
{
"t": "expr",
"r": "2/5 (x+1)^(5/2) - 2/3 (x+1)^(3/2)",
"p": "(c)",
"cost": true
}
],
"mode": "scritta"
},
{
"n": 16,
"level": 1,
"text": "<p>Calcolare:  (a) $\\displaystyle\\int\\frac{2x+3}{x^2+3x+5}\\,dx$;  (b) $\\displaystyle\\int\\frac{dx}{(x-2)^2}$;  (c) $\\displaystyle\\int\\frac{x^2}{x^2+1}\\,dx$.</p>",
"steps": [
"<p>(a) Il numeratore è la derivata del denominatore: $\\log(x^2+3x+5)+c$ (il denominatore è sempre positivo).</p>",
"<p>(b) $-\\frac1{x-2}+c$.</p>",
"<p>(c) $\\frac{x^2}{x^2+1}=1-\\frac1{x^2+1}$: $x-\\arctan x+c$.</p>"
],
"sec": 3,
"id": "9-16",
"q": [
{
"t": "expr",
"r": "log(x^2+3x+5)",
"p": "(a)",
"cost": true
},
{
"t": "expr",
"r": "-1/(x-2)",
"p": "(b)",
"cost": true
},
{
"t": "expr",
"r": "x-atan(x)",
"p": "(c)",
"cost": true
}
],
"mode": "scritta"
},
{
"n": 17,
"level": 2,
"text": "<p>Denominatore con $\\Delta&gt;0$:  (a) $\\displaystyle\\int\\frac{x+5}{x^2+x-2}\\,dx$;  (b) $\\displaystyle\\int_2^3\\frac{x+5}{x^2+x-2}\\,dx$.</p>",
"steps": [
"<p>(a) $x^2+x-2=(x-1)(x+2)$ e $\\frac{x+5}{(x-1)(x+2)}=\\frac2{x-1}-\\frac1{x+2}$: $2\\log|x-1|-\\log|x+2|+c$.</p>",
"<p>(b) $\\bigl[2\\log(x-1)-\\log(x+2)\\bigr]_2^3=2\\log2-\\log5+\\log4=\\log\\frac{16}5\\approx1{,}16$.</p>"
],
"sec": 3,
"id": "9-17",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$2\\log|x-1|-\\log|x+2|+c$",
"$\\log|x-1|-2\\log|x+2|+c$",
"$2\\log|x-1|+\\log|x+2|+c$",
"$\\log|x^2+x-2|+c$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\log\\frac{16}5$",
"$\\log\\frac5{16}$",
"$2\\log2$",
"$\\log\\frac45$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 18,
"level": 2,
"text": "<p>Denominatore con $\\Delta=0$ e con $\\Delta&lt;0$:  (a) $\\displaystyle\\int\\frac x{x^2-4x+4}\\,dx$;  (b) $\\displaystyle\\int\\frac{dx}{x^2+2x+5}$;  (c) $\\displaystyle\\int\\frac{x+1}{x^2+4}\\,dx$.</p>",
"steps": [
"<p>(a) $\\frac x{(x-2)^2}=\\frac1{x-2}+\\frac2{(x-2)^2}$: $\\log|x-2|-\\frac2{x-2}+c$.</p>",
"<p>(b) $x^2+2x+5=(x+1)^2+4$: $\\frac12\\arctan\\frac{x+1}2+c$.</p>",
"<p>(c) $\\frac12\\log(x^2+4)+\\frac12\\arctan\\frac x2+c$.</p>"
],
"sec": 3,
"id": "9-18",
"q": [
{
"t": "expr",
"r": "log(|x-2|) - 2/(x-2)",
"p": "(a)",
"cost": true
},
{
"t": "expr",
"r": "atan((x+1)/2)/2",
"p": "(b)",
"cost": true
},
{
"t": "expr",
"r": "log(x^2+4)/2 + atan(x/2)/2",
"p": "(c)",
"cost": true
}
],
"mode": "scritta"
},
{
"n": 19,
"level": 2,
"text": "<p>Numeratore di grado maggiore: calcolare $\\displaystyle\\int\\frac{x^3+1}{x-2}\\,dx$.</p>",
"steps": [
"<p>Dividendo: $x^3+1=(x-2)(x^2+2x+4)+9$, quindi l'integrale è $\\frac{x^3}3+x^2+4x+9\\log|x-2|+c$.</p>"
],
"sec": 3,
"id": "9-19",
"q": [
{
"t": "mc",
"o": [
"$\\frac{x^3}3+x^2+4x+9\\log|x-2|+c$",
"$\\frac{x^3}3+x^2+4x-9\\log|x-2|+c$",
"$\\frac{x^3}3+x^2+4x+\\log|x-2|+c$",
"$\\frac{x^3}3-x^2+4x+9\\log|x-2|+c$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 20,
"level": 3,
"text": "<p>Integrali riconducibili, con $t=e^x$:  (a) $\\displaystyle\\int\\frac{e^x}{e^{2x}-1}\\,dx$;  (b) $\\displaystyle\\int_0^{\\log2}\\frac{dx}{1+e^x}$.</p>",
"steps": [
"<p>(a) $dt=e^x\\,dx$: $\\int\\frac{dt}{t^2-1}=\\frac12\\log\\Bigl|\\frac{t-1}{t+1}\\Bigr|+c=\\frac12\\log\\Bigl|\\frac{e^x-1}{e^x+1}\\Bigr|+c$.</p>",
"<p>(b) $dx=\\frac{dt}t$, $t$ da $1$ a $2$: $\\int_1^2\\frac{dt}{t(1+t)}=\\Bigl[\\log\\frac t{1+t}\\Bigr]_1^2=\\log\\frac23-\\log\\frac12=\\log\\frac43\\approx0{,}29$.</p>"
],
"sec": 3,
"id": "9-20",
"q": [
{
"t": "expr",
"r": "log(|(e^x-1)/(e^x+1)|)/2",
"p": "(a)",
"cost": true
},
{
"t": "num",
"r": "log(4/3)",
"p": "(b)"
}
],
"mode": "scritta"
},
{
"n": 21,
"level": 1,
"text": "<p>Calcolare l'area della regione:  (a) fra il grafico di $y=x^2$ e l'asse $x$, per $0\\le x\\le2$;  (b) compresa fra la parabola $y=x^2$ e la retta $y=x+2$.</p>",
"steps": [
"<p>(a) $\\int_0^2x^2dx=\\frac83$.</p>",
"<p>(b) Intersezioni: $x^2=x+2$ per $x=-1$ e $x=2$; nel mezzo la retta sta sopra: $\\int_{-1}^2(x+2-x^2)\\,dx=\\frac92$.</p>"
],
"sec": 3,
"id": "9-21",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac83$",
"$4$",
"$2$",
"$\\frac{16}3$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac92$",
"$\\frac32$",
"$9$",
"$\\frac76$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 22,
"level": 2,
"text": "<p>Calcolare l'area della regione:  (a) compresa fra i grafici di $\\sin x$ e $\\cos x$ per $0\\le x\\le\\frac\\pi2$;  (b) compresa fra i grafici di $e^x$ ed $e^{-x}$ e la retta $x=1$;  (c) compresa fra il grafico di $\\log x$, l'asse $x$ e la retta $x=e$.</p>",
"steps": [
"<p>(a) Le curve si incontrano in $\\frac\\pi4$: $\\int_0^{\\pi/4}(\\cos x-\\sin x)\\,dx+\\int_{\\pi/4}^{\\pi/2}(\\sin x-\\cos x)\\,dx=2(\\sqrt2-1)\\approx0{,}83$.</p>",
"<p>(b) Si incontrano in $0$; per $x&gt;0$ sta sopra $e^x$: $\\int_0^1(e^x-e^{-x})\\,dx=e+\\frac1e-2\\approx1{,}09$.</p>",
"<p>(c) $\\int_1^e\\log x\\,dx=[x\\log x-x]_1^e=1$.</p>"
],
"sec": 3,
"id": "9-22",
"q": [
{
"t": "num",
"r": "2(sqrt(2)-1)",
"p": "(a)"
},
{
"t": "num",
"r": "e+1/e-2",
"p": "(b)"
},
{
"t": "num",
"r": "1",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 23,
"level": 3,
"text": "<p>Calcolare l'area della regione limitata dal grafico di $f(x)=x^3-x$ e dall'asse $x$. Perché non basta calcolare $\\int_{-1}^1f(x)\\,dx$?</p>",
"steps": [
"<p>Gli zeri sono $-1$, $0$, $1$; $f\\ge0$ su $[-1,0]$ e $f\\le0$ su $[0,1]$. Area $=\\int_{-1}^0f-\\int_0^1f=\\frac14+\\frac14=\\frac12$. L'integrale su $[-1,1]$ vale $0$ (funzione dispari): le due parti si compensano, mentre le aree si sommano.</p>"
],
"sec": 3,
"id": "9-23",
"q": [
{
"t": "mc",
"p": "l'area:",
"o": [
"$\\frac12$",
"$0$",
"$\\frac14$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "perché non basta $\\int_{-1}^1f(x)\\,dx$?",
"o": [
"perché vale $0$: le parti sopra e sotto l'asse si compensano",
"perché $f$ non è integrabile su $[-1,1]$",
"perché l'integrale dà il doppio dell'area",
"basta: l'area è proprio $\\int_{-1}^1f(x)\\,dx$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 24,
"level": 2,
"text": "<p>Una popolazione di insetti cresce con velocità $r(t)=200\\,e^{t/10}$ individui all'anno ($t$ in anni). Di quanto aumenta la popolazione nei primi $5$ anni?</p>",
"steps": [
"<p>L'aumento è l'integrale della velocità: $\\int_0^5200\\,e^{t/10}dt=2000\\,(e^{1/2}-1)\\approx1297$ individui.</p>"
],
"sec": 3,
"id": "9-24",
"q": [
{
"t": "num",
"r": "2000(e^(1/2)-1)",
"p": "aumento (numero di individui; va bene anche il valore arrotondato all'unità):",
"tol": 1
}
],
"mode": "scritta"
}
]);
