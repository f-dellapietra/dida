// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("5", [
{
"n": 1,
"level": 1,
"text": "<p>Determinare il dominio di:  $\\sqrt{x^2-4x}$;  $\\log(x^2-x-6)$;  $\\dfrac1{2^x-4}$;  $\\sqrt{3-|x|}$;  $\\log_3(5-x)+\\sqrt x$.</p>",
"steps": [
"<p>$x\\le0$ oppure $x\\ge4$;  $x&lt;-2$ oppure $x&gt;3$;  $x\\ne2$;  $[-3,3]$;  $x\\ge0$ e $x&lt;5$: $[0,5[$.</p>"
],
"sec": 1,
"id": "5-1",
"q": [
{
"t": "set",
"r": "]-inf, 0] U [4, +inf[",
"p": "$\\sqrt{x^2-4x}$:"
},
{
"t": "set",
"r": "]-inf, -2[ U ]3, +inf[",
"p": "$\\log(x^2-x-6)$:"
},
{
"t": "set",
"r": "]-inf, 2[ U ]2, +inf[",
"p": "$\\frac1{2^x-4}$:"
},
{
"t": "set",
"r": "[-3, 3]",
"p": "$\\sqrt{3-|x|}$:"
},
{
"t": "set",
"r": "[0, 5[",
"p": "$\\log_3(5-x)+\\sqrt x$:"
}
],
"mode": "scritta"
},
{
"n": 2,
"level": 2,
"text": "<p>Determinare il dominio di: <span class=\"dm\">$$\\sqrt{\\frac{x+2}{1-x}},\\qquad \\log\\frac{x-1}{x^2-4},\\qquad \\sqrt{\\log(2-x)},\\qquad \\frac1{\\log(x+3)},\\qquad \\sqrt{e^{2x}-3e^x+2}.$$</span></p>",
"steps": [
"<p>$[-2,1[$;  $\\frac{x-1}{(x-2)(x+2)}&gt;0$: $]-2,1[\\,\\cup\\,]2,+\\infty[$;  $\\log(2-x)\\ge0$, cioè $2-x\\ge1$: $x\\le1$;  $x&gt;-3$ e $\\log(x+3)\\ne0$, cioè $x\\ne-2$;  con $t=e^x&gt;0$: $t^2-3t+2\\ge0$, cioè $t\\le1$ o $t\\ge2$: $x\\le0$ oppure $x\\ge\\log2$.</p>"
],
"sec": 1,
"id": "5-2",
"q": [
{
"t": "mc",
"p": "$\\sqrt{\\frac{x+2}{1-x}}$:",
"o": [
"$[-2,1[$",
"$[-2,1]$",
"$]-\\infty,-2]\\cup\\,]1,+\\infty[$",
"$]-2,1[$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log\\frac{x-1}{x^2-4}$:",
"o": [
"$]-2,1[\\,\\cup\\,]2,+\\infty[$",
"$]1,+\\infty[$",
"$]-\\infty,-2[\\,\\cup\\,]1,2[$",
"$]2,+\\infty[$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{\\log(2-x)}$:",
"o": [
"$x\\le1$",
"$x&lt;2$",
"$x\\ge1$",
"$1\\le x&lt;2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac1{\\log(x+3)}$:",
"o": [
"$x&gt;-3$, $x\\ne-2$",
"$x&gt;-3$",
"$x&gt;-2$",
"$x\\ne-3$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{e^{2x}-3e^x+2}$:",
"o": [
"$x\\le0$ oppure $x\\ge\\log2$",
"$0\\le x\\le\\log2$",
"$x\\le1$ oppure $x\\ge2$",
"$\\mathbb R$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 3,
"level": 2,
"text": "<p>Determinare il dominio di:  $\\sqrt{2\\cos x-1}$ (in $[0,2\\pi]$);  $\\log(\\sin x)$;  $\\arcsin\\dfrac{x-1}2$;  $\\arccos(\\log x)$;  $\\dfrac1{\\tan x-1}$;  $\\sqrt{\\arcsin x}$.</p>",
"steps": [
"<p>$\\cos x\\ge\\frac12$: $[0,\\frac\\pi3]\\cup[\\frac{5\\pi}3,2\\pi]$;  $\\sin x&gt;0$: $]2k\\pi,\\pi+2k\\pi[$;  $-1\\le\\frac{x-1}2\\le1$: $[-1,3]$;  $-1\\le\\log x\\le1$: $[\\frac1e,e]$;  $x\\ne\\frac\\pi2+k\\pi$ (dove la tangente non esiste) e $x\\ne\\frac\\pi4+k\\pi$;  $\\arcsin x\\ge0$: $[0,1]$ ($k\\in\\Z$).</p>"
],
"sec": 1,
"id": "5-3",
"q": [
{
"t": "set",
"r": "[0, pi/3] U [5pi/3, 2pi]",
"p": "$\\sqrt{2\\cos x-1}$ in $[0,2\\pi]$:"
},
{
"t": "set",
"r": "[-1, 3]",
"p": "$\\arcsin\\frac{x-1}2$:"
},
{
"t": "set",
"r": "[1/e, e]",
"p": "$\\arccos(\\log x)$:"
},
{
"t": "set",
"r": "[0, 1]",
"p": "$\\sqrt{\\arcsin x}$:"
}
],
"mode": "scritta"
},
{
"n": 4,
"level": 3,
"text": "<p>Determinare il dominio di: <span class=\"dm\">$$\\sqrt{\\log_{1/2}(x^2-2x)},\\qquad \\log\\bigl(\\sqrt{x+1}-x+1\\bigr),\\qquad \\sqrt{\\frac{\\log x-1}{x-3}},$$</span> <span class=\"dm\">$$\\arcsin(2^x-1),\\qquad \\frac{\\sqrt{|x-1|-2}}{\\log x}.$$</span></p>",
"steps": [
"<p>Primo: $x^2-2x&gt;0$ e, con base minore di $1$, $x^2-2x\\le1$; cioè ($x&lt;0$ o $x&gt;2$) e $1-\\sqrt2\\le x\\le1+\\sqrt2$: $[1-\\sqrt2,0[\\,\\cup\\,]2,1+\\sqrt2]$.  Secondo: $x\\ge-1$ e $\\sqrt{x+1}&gt;x-1$; vera se $x&lt;1$; per $x\\ge1$ si eleva: $x^2-3x&lt;0$, $0&lt;x&lt;3$. Dominio $[-1,3[$.  Terzo: $x&gt;0$, $x\\ne3$, quoziente $\\ge0$: il numeratore è $\\le0$ per $x\\le e$ e il denominatore è negativo per $x&lt;3$; dominio $]0,e]\\cup\\,]3,+\\infty[$.  Quarto: $0\\le2^x\\le2$, cioè $x\\le1$.  Quinto: $|x-1|\\ge2$ ($x\\le-1$ o $x\\ge3$), $x&gt;0$, $x\\ne1$: $[3,+\\infty[$.</p>"
],
"sec": 1,
"id": "5-4",
"q": [
{
"t": "mc",
"p": "$\\sqrt{\\log_{1/2}(x^2-2x)}$:",
"o": [
"$[1-\\sqrt2,0[\\,\\cup\\,]2,1+\\sqrt2]$",
"$]-\\infty,0[\\,\\cup\\,]2,+\\infty[$",
"$[1-\\sqrt2,1+\\sqrt2]$",
"$]-\\infty,1-\\sqrt2]\\cup[1+\\sqrt2,+\\infty[$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log\\bigl(\\sqrt{x+1}-x+1\\bigr)$:",
"o": [
"$[-1,3[$",
"$]0,3[$",
"$[-1,+\\infty[$",
"$[1,3[$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{\\frac{\\log x-1}{x-3}}$:",
"o": [
"$]0,e]\\cup\\,]3,+\\infty[$",
"$[e,3[$",
"$]0,+\\infty[$, $x\\ne3$",
"$]3,+\\infty[$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\arcsin(2^x-1)$:",
"o": [
"$x\\le1$",
"$0\\le x\\le1$",
"$-1\\le x\\le1$",
"$x\\ge0$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac{\\sqrt{|x-1|-2}}{\\log x}$:",
"o": [
"$[3,+\\infty[$",
"$]-\\infty,-1]\\cup[3,+\\infty[$",
"$]0,+\\infty[$, $x\\ne1$",
"$]3,+\\infty[$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 5,
"level": 3,
"text": "<p>Determinare il dominio di $f(x)=\\log\\bigl(1-\\sqrt{1-x^2}\\bigr)$.</p>",
"steps": [
"<p>Serve $1-x^2\\ge0$, cioè $|x|\\le1$, e $1-\\sqrt{1-x^2}&gt;0$, cioè $\\sqrt{1-x^2}&lt;1$, cioè $x\\ne0$: $[-1,0[\\,\\cup\\,]0,1]$.</p>"
],
"sec": 1,
"id": "5-5",
"q": [
{
"t": "set",
"r": "[-1, 0[ U ]0, 1]",
"p": "il dominio:"
}
],
"mode": "scritta"
},
{
"n": 6,
"level": 2,
"text": "<p>Determinare dominio e segno di $f(x)=\\dfrac{e^x-2}{\\log(x+1)}$.</p>",
"steps": [
"<p>Dominio: $x&gt;-1$ e $x\\ne0$. Il numeratore è positivo per $x&gt;\\log2$, il denominatore per $x&gt;0$. Quindi $f&gt;0$ in $]-1,0[$ e in $]\\log2,+\\infty[$, $f&lt;0$ in $]0,\\log2[$, $f=0$ in $x=\\log2$.</p>"
],
"sec": 1,
"id": "5-6",
"q": [
{
"t": "mc",
"p": "il dominio:",
"o": [
"$x&gt;-1$, $x\\ne0$",
"$x&gt;-1$",
"$x&gt;0$",
"$x\\ne0$"
],
"k": 0
},
{
"t": "mc",
"p": "il segno:",
"o": [
"$f&gt;0$ in $]-1,0[$ e in $]\\log2,+\\infty[$; $f&lt;0$ in $]0,\\log2[$",
"$f&gt;0$ in $]\\log2,+\\infty[$; $f&lt;0$ in $]-1,0[$ e in $]0,\\log2[$",
"$f&gt;0$ in $]0,\\log2[$; $f&lt;0$ altrove",
"$f&gt;0$ per ogni $x&gt;0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 7,
"level": 1,
"text": "<p>Verificare con la definizione, trovando l'indice $N$: (a) $\\dfrac{3n+2}{n+1}\\to3$, con $\\varepsilon=10^{-2}$;  (b) $\\dfrac2{\\sqrt n}\\to0$;  (c) $n^2+1\\to+\\infty$.</p>",
"steps": [
"<p>(a) $\\bigl|\\frac{3n+2}{n+1}-3\\bigr|=\\frac1{n+1}&lt;\\varepsilon$ per $n&gt;\\frac1\\varepsilon-1$: con $\\varepsilon=10^{-2}$, $N=100$.</p>",
"<p>(b) $\\frac2{\\sqrt n}&lt;\\varepsilon$ per $n&gt;\\frac4{\\varepsilon^2}$.</p>",
"<p>(c) $n^2+1&gt;M$ per $n&gt;\\sqrt M$ (se $M&gt;1$).</p>"
],
"sec": 2,
"id": "5-7",
"q": [
{
"t": "num",
"r": "100",
"p": "(a) il primo $n$ da cui $\\bigl|\\frac{3n+2}{n+1}-3\\bigr|&lt;10^{-2}$:"
},
{
"t": "mc",
"p": "(b) $\\frac2{\\sqrt n}&lt;\\varepsilon$ per",
"o": [
"$n&gt;\\frac4{\\varepsilon^2}$",
"$n&gt;\\frac2\\varepsilon$",
"$n&gt;\\frac4\\varepsilon$",
"$n&gt;\\frac1{\\varepsilon^2}$"
],
"k": 0
}
],
"mode": "scritta"
},
{
"n": 8,
"level": 2,
"text": "<p>Dire se sono convergenti, divergenti o irregolari:  $(-1)^n\\dfrac n{n+1}$;  $\\cos\\dfrac{n\\pi}2$;  $\\dfrac{(-1)^n}{n^2}$;  $n+(-1)^n$;  $(-1)^nn^2$.</p>",
"steps": [
"<p>Irregolare (i termini pari si avvicinano a $1$, i dispari a $-1$);  irregolare (vale $0,-1,0,1,\\dots$);  converge a $0$ (confronto con $\\pm\\frac1{n^2}$);  diverge a $+\\infty$ ($n+(-1)^n\\ge n-1$);  irregolare (non limitata, di segno alterno).</p>"
],
"sec": 2,
"id": "5-8",
"q": [
{
"t": "mc",
"p": "$(-1)^n\\frac n{n+1}$",
"o": [
"irregolare",
"converge a $1$",
"converge a $0$",
"diverge"
],
"k": 0
},
{
"t": "mc",
"p": "$\\cos\\frac{n\\pi}2$",
"o": [
"irregolare",
"converge a $0$",
"converge a $1$",
"diverge"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac{(-1)^n}{n^2}$",
"o": [
"converge a $0$",
"irregolare",
"converge a $1$",
"diverge"
],
"k": 0
},
{
"t": "mc",
"p": "$n+(-1)^n$",
"o": [
"diverge a $+\\infty$",
"irregolare",
"converge",
"diverge a $-\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "$(-1)^nn^2$",
"o": [
"irregolare",
"diverge a $+\\infty$",
"converge a $0$",
"diverge a $-\\infty$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 9,
"level": 1,
"text": "<p>Calcolare usando il teorema del confronto:  $\\dfrac{\\sin n}{n}$;  $\\dfrac{n+\\cos n}{n}$;  $\\dfrac{(-1)^n+3}{\\sqrt n}$;  $\\dfrac{\\lfloor\\sqrt n\\rfloor}{\\sqrt n}$.</p>",
"steps": [
"<p>$0$ ($|\\sin n|\\le1$);  $1$ ($\\frac{n-1}n\\le\\cdot\\le\\frac{n+1}n$);  $0$ (fra $\\frac2{\\sqrt n}$ e $\\frac4{\\sqrt n}$);  $1$ ($\\sqrt n-1&lt;\\lfloor\\sqrt n\\rfloor\\le\\sqrt n$, quindi $1-\\frac1{\\sqrt n}&lt;\\cdot\\le1$).</p>"
],
"sec": 3,
"id": "5-9",
"q": [
{
"t": "num",
"r": "0",
"p": "$\\frac{\\sin n}n$:"
},
{
"t": "num",
"r": "1",
"p": "$\\frac{n+\\cos n}n$:"
},
{
"t": "num",
"r": "0",
"p": "$\\frac{(-1)^n+3}{\\sqrt n}$:"
},
{
"t": "num",
"r": "1",
"p": "$\\frac{\\lfloor\\sqrt n\\rfloor}{\\sqrt n}$:"
}
],
"mode": "scritta"
},
{
"n": 10,
"level": 1,
"text": "<p>Calcolare, riconoscendo la successione $a_n\\to0$:  $n\\sin\\dfrac2n$;  $n^2\\sin\\dfrac1{n^2}$;  $\\dfrac{\\sin(1/n)}{\\sin(2/n)}$;  $n\\tan\\dfrac3n$;  $\\dfrac{\\sin(3/n)}{\\tan(5/n)}$.</p>",
"steps": [
"<p>$2$ ($a_n=\\frac2n$);  $1$ ($a_n=\\frac1{n^2}$);  $\\frac{\\sin(1/n)}{1/n}\\cdot\\frac{2/n}{\\sin(2/n)}\\cdot\\frac12\\to\\frac12$;  $3$;  $\\frac{\\sin(3/n)}{3/n}\\cdot\\frac{5/n}{\\tan(5/n)}\\cdot\\frac35\\to\\frac35$.</p>"
],
"sec": 3,
"id": "5-10",
"q": [
{
"t": "mc",
"p": "$n\\sin\\frac2n$:",
"o": [
"$2$",
"$0$",
"$1$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "$n^2\\sin\\frac1{n^2}$:",
"o": [
"$1$",
"$0$",
"$+\\infty$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac{\\sin(1/n)}{\\sin(2/n)}$:",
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
"p": "$n\\tan\\frac3n$:",
"o": [
"$3$",
"$0$",
"$1$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac{\\sin(3/n)}{\\tan(5/n)}$:",
"o": [
"$\\frac35$",
"$0$",
"$1$",
"$+\\infty$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 11,
"level": 2,
"text": "<p> (Il limite di $1-\\cos a_n$, rivisto.) Sia $a_n\\to0$ con $a_n\\ne0$. (a) Moltiplicando numeratore e denominatore per $1+\\cos a_n$, mostrare che <span class=\"dm\">$$\\frac{1-\\cos a_n}{a_n^2}=\\Bigl(\\frac{\\sin a_n}{a_n}\\Bigr)^2\\cdot\\frac1{1+\\cos a_n},$$</span> e dedurre che $\\dfrac{1-\\cos a_n}{a_n^2}\\to\\dfrac12$. (b) Calcolare $n^2\\Bigl(1-\\cos\\dfrac1n\\Bigr)$,  $n\\Bigl(1-\\cos\\dfrac1n\\Bigr)$,  $n^2\\Bigl(1-\\cos\\dfrac3n\\Bigr)$.</p>",
"steps": [
"<p>(a) $(1-\\cos a_n)(1+\\cos a_n)=1-\\cos^2a_n=\\sin^2a_n$; poiché $\\cos a_n\\to1$, il secondo fattore tende a $\\frac12$ e il primo a $1$. \\</p>",
"<p>(b) $\\frac12$ ($a_n=\\frac1n$);  $\\frac{1-\\cos(1/n)}{(1/n)^2}\\cdot\\frac1n\\to\\frac12\\cdot0=0$;  $9\\cdot\\frac{1-\\cos(3/n)}{(3/n)^2}\\to\\frac92$.</p>"
],
"sec": 3,
"id": "5-11",
"q": [
{
"t": "num",
"r": "1/2",
"p": "(b) $n^2\\bigl(1-\\cos\\frac1n\\bigr)$:"
},
{
"t": "num",
"r": "0",
"p": "(b) $n\\bigl(1-\\cos\\frac1n\\bigr)$:"
},
{
"t": "num",
"r": "9/2",
"p": "(b) $n^2\\bigl(1-\\cos\\frac3n\\bigr)$:"
}
],
"mode": "scritta"
},
{
"n": 12,
"level": 2,
"text": "<p>Calcolare:  $n\\sin\\dfrac1{n^2}$;  $\\dfrac{1-\\cos(2/n)}{\\sin^2(1/n)}$;  $\\sqrt n\\,\\sin\\dfrac1n$;  $\\dfrac{\\tan(1/n)-\\sin(1/n)}{\\sin(1/n)}$.</p>",
"steps": [
"<p>$\\frac{\\sin(1/n^2)}{1/n^2}\\cdot\\frac1n\\to0$;  $\\frac{1-\\cos(2/n)}{(2/n)^2}\\cdot4\\cdot\\bigl(\\frac{1/n}{\\sin(1/n)}\\bigr)^2\\to\\frac12\\cdot4=2$;  $\\frac{\\sin(1/n)}{1/n}\\cdot\\frac1{\\sqrt n}\\to0$;  $\\frac1{\\cos(1/n)}-1\\to0$.</p>"
],
"sec": 3,
"id": "5-12",
"q": [
{
"t": "mc",
"p": "$n\\sin\\frac1{n^2}$:",
"o": [
"$0$",
"$1$",
"$+\\infty$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac{1-\\cos(2/n)}{\\sin^2(1/n)}$:",
"o": [
"$2$",
"$0$",
"$1$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt n\\,\\sin\\frac1n$:",
"o": [
"$0$",
"$1$",
"$+\\infty$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac{\\tan(1/n)-\\sin(1/n)}{\\sin(1/n)}$:",
"o": [
"$0$",
"$1$",
"$+\\infty$",
"$2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 13,
"level": 2,
"text": "<p>(Il perimetro dei poligoni, L12.) Il perimetro del poligono regolare di $n$ lati inscritto in una circonferenza di diametro $1$ è $p_n=n\\sin\\frac\\pi n$. Dimostrare che $p_n\\to\\pi$.</p>",
"steps": [
"<p>$p_n=\\pi\\cdot\\dfrac{\\sin(\\pi/n)}{\\pi/n}$, con $a_n=\\frac\\pi n\\to0$: $p_n\\to\\pi\\cdot1=\\pi$. La lunghezza della circonferenza di diametro $1$ è davvero il limite dei perimetri dei poligoni inscritti.</p>"
],
"sec": 3,
"id": "5-13",
"q": [
{
"t": "num",
"r": "pi",
"p": "$\\lim p_n=$"
}
],
"mode": "scritta"
},
{
"n": 14,
"level": 3,
"text": "<p>Calcolare $\\lim n^3\\Bigl(\\sin\\dfrac1n-\\tan\\dfrac1n\\Bigr)$. (Suggerimento: $\\sin a-\\tan a=\\sin a\\cdot\\dfrac{\\cos a-1}{\\cos a}$.)</p>",
"steps": [
"<p>Con $a_n=\\frac1n$: $n^3(\\sin a_n-\\tan a_n)=\\frac{\\sin a_n}{a_n}\\cdot\\frac{\\cos a_n-1}{a_n^2}\\cdot\\frac1{\\cos a_n}\\to1\\cdot\\bigl(-\\frac12\\bigr)\\cdot1=-\\frac12$.</p>"
],
"sec": 3,
"id": "5-14",
"q": [
{
"t": "mc",
"p": "il limite:",
"o": [
"$-\\frac12$",
"$0$",
"$\\frac12$",
"$-\\infty$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 15,
"level": 1,
"text": "<p>Calcolare (non ci sono forme indeterminate):  $\\Bigl(2+\\dfrac1n\\Bigr)\\Bigl(3-\\dfrac2{n^2}\\Bigr)$;  $n+\\dfrac1n$;  $\\dfrac{1-n}{2+\\frac1n}$;  $\\dfrac1{n^2+\\sin n}$;  $\\dfrac{3+\\frac{(-1)^n}n}{1+\\frac1{\\sqrt n}}$;  $n^2\\Bigl(2+\\dfrac1n\\Bigr)$.</p>",
"steps": [
"<p>$6$;  $+\\infty$;  $-\\infty$ ($\\frac{-\\infty}2$);  $0$ ($\\frac1{+\\infty}$);  $3$;  $+\\infty$.</p>"
],
"sec": 4,
"id": "5-15",
"q": [
{
"t": "mc",
"p": "$\\bigl(2+\\frac1n\\bigr)\\bigl(3-\\frac2{n^2}\\bigr)$:",
"o": [
"$6$",
"$2$",
"$3$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac{1-n}{2+\\frac1n}$:",
"o": [
"$-\\infty$",
"$0$",
"$1$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac1{n^2+\\sin n}$:",
"o": [
"$0$",
"$1$",
"$+\\infty$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac{3+\\frac{(-1)^n}n}{1+\\frac1{\\sqrt n}}$:",
"o": [
"$3$",
"$0$",
"$1$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "$n^2\\bigl(2+\\frac1n\\bigr)$:",
"o": [
"$+\\infty$",
"$0$",
"$1$",
"$2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 16,
"level": 1,
"text": "<p>Calcolare:  $\\dfrac{2n^3-n+4}{5n^3+n^2}$;  $\\dfrac{n^2+1}{n^3-2}$;  $\\dfrac{1-4n^4}{n^3+2n}$;  $\\dfrac{\\sqrt n+2n}{3n-\\sqrt n}$;  $\\dfrac{(n+1)^3-n^3}{n^2}$.</p>",
"steps": [
"<p>$\\frac25$;  $0$;  $-\\infty$;  $\\frac23$ (si raccoglie $n$);  $\\frac{3n^2+3n+1}{n^2}\\to3$.</p>"
],
"sec": 4,
"id": "5-16",
"q": [
{
"t": "num",
"r": "2/5",
"p": "(a)"
},
{
"t": "num",
"r": "0",
"p": "(b)"
},
{
"t": "num",
"r": "-inf",
"p": "(c)"
},
{
"t": "num",
"r": "2/3",
"p": "(d)"
},
{
"t": "num",
"r": "3",
"p": "(e)"
}
],
"mode": "scritta"
},
{
"n": 17,
"level": 2,
"text": "<p>Calcolare, razionalizzando:  $\\sqrt{n^2+4n}-n$;  $\\sqrt{n+1}-\\sqrt{n-1}$;  $n\\bigl(\\sqrt{n^2+1}-n\\bigr)$;  $\\sqrt{n^2+n}-\\sqrt{n^2-n}$.</p>",
"steps": [
"<p>$\\frac{4n}{\\sqrt{n^2+4n}+n}\\to2$;  $\\frac2{\\sqrt{n+1}+\\sqrt{n-1}}\\to0$;  $\\frac{n}{\\sqrt{n^2+1}+n}\\to\\frac12$;  $\\frac{2n}{\\sqrt{n^2+n}+\\sqrt{n^2-n}}\\to1$.</p>"
],
"sec": 4,
"id": "5-17",
"q": [
{
"t": "mc",
"p": "$\\sqrt{n^2+4n}-n$:",
"o": [
"$2$",
"$0$",
"$1$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{n+1}-\\sqrt{n-1}$:",
"o": [
"$0$",
"$1$",
"$+\\infty$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$n\\bigl(\\sqrt{n^2+1}-n\\bigr)$:",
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
"p": "$\\sqrt{n^2+n}-\\sqrt{n^2-n}$:",
"o": [
"$1$",
"$0$",
"$+\\infty$",
"$2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 18,
"level": 3,
"text": "<p>Calcolare $\\lim\\bigl(\\sqrt[3]{n^3+n^2}-n\\bigr)$. (Suggerimento: $a-b=\\dfrac{a^3-b^3}{a^2+ab+b^2}$.)</p>",
"steps": [
"<p>Con $a=\\sqrt[3]{n^3+n^2}$ e $b=n$: $a^3-b^3=n^2$ e $a^2+ab+b^2=n^2\\bigl(\\sqrt[3]{(1+\\frac1n)^2}+\\sqrt[3]{1+\\frac1n}+1\\bigr)$, quindi il limite è $\\frac13$.</p>"
],
"sec": 4,
"id": "5-18",
"q": [
{
"t": "num",
"r": "1/3",
"p": "il limite:"
}
],
"mode": "scritta"
},
{
"n": 19,
"level": 2,
"text": "<p>Calcolare:  $n^2\\Bigl(\\dfrac1n-\\dfrac1{n+1}\\Bigr)$;  $n-\\log n$;  $2^n-n^{10}$;  $\\log(n+1)-\\log n$;  $\\log(2n^2+1)-2\\log n$.</p>",
"steps": [
"<p>$\\frac{n^2}{n(n+1)}\\to1$;  $n\\bigl(1-\\frac{\\log n}n\\bigr)\\to+\\infty$;  $2^n\\bigl(1-\\frac{n^{10}}{2^n}\\bigr)\\to+\\infty$;  $\\log\\bigl(1+\\frac1n\\bigr)\\to\\log1=0$;  $\\log\\frac{2n^2+1}{n^2}\\to\\log2$.</p>"
],
"sec": 4,
"id": "5-19",
"q": [
{
"t": "mc",
"p": "$n^2\\bigl(\\frac1n-\\frac1{n+1}\\bigr)$:",
"o": [
"$1$",
"$0$",
"$+\\infty$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$n-\\log n$:",
"o": [
"$+\\infty$",
"$0$",
"$1$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$2^n-n^{10}$:",
"o": [
"$+\\infty$",
"$0$",
"$1$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log(n+1)-\\log n$:",
"o": [
"$0$",
"$1$",
"$+\\infty$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log(2n^2+1)-2\\log n$:",
"o": [
"$\\log2$",
"$0$",
"$1$",
"$+\\infty$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 20,
"level": 1,
"text": "<p>Calcolare:  $\\dfrac{n^5+3^n}{2^n+4^n}$;  $\\dfrac{n!+2^n}{n!-n^3}$;  $\\dfrac{(\\log n)^2}{\\sqrt n}$;  $\\dfrac{n^n}{n!}$;  $\\dfrac{5^n+n!}{n^n}$;  $\\dfrac{n^2\\,2^n}{3^n}$.</p>",
"steps": [
"<p>Si divide per $4^n$: $\\frac{n^5/4^n+(3/4)^n}{(1/2)^n+1}\\to0$;  $1$;  $\\bigl(\\frac{\\log n}{n^{1/4}}\\bigr)^2\\to0$;  $+\\infty$ (reciproco di $\\frac{n!}{n^n}\\to0^+$);  $\\frac{5^n}{n!}\\cdot\\frac{n!}{n^n}+\\frac{n!}{n^n}\\to0$;  $\\frac{n^2}{(3/2)^n}\\to0$.</p>"
],
"sec": 5,
"id": "5-20",
"q": [
{
"t": "num",
"r": "0",
"p": "(a)"
},
{
"t": "num",
"r": "1",
"p": "(b)"
},
{
"t": "num",
"r": "0",
"p": "(c)"
},
{
"t": "num",
"r": "+inf",
"p": "(d)"
},
{
"t": "num",
"r": "0",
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
"n": 21,
"level": 2,
"text": "<p>Ordinare dalla più lenta alla più veloce, per $n$ grande:  $n\\log n$,  $1{,}1^n$,  $\\sqrt n$,  $n!$,  $3\\log n$,  $n^n$,  $n^2$. Giustificare ogni confronto con un limite.</p>",
"steps": [
"<p>$3\\log n\\ll\\sqrt n\\ll n\\log n\\ll n^2\\ll1{,}1^n\\ll n!\\ll n^n$. Per esempio $\\frac{n\\log n}{n^2}=\\frac{\\log n}n\\to0$ e $\\frac{\\sqrt n}{n\\log n}=\\frac1{\\sqrt n\\log n}\\to0$; gli altri sono casi della gerarchia.</p>"
],
"sec": 5,
"id": "5-21",
"q": [
{
"t": "mc",
"o": [
"$3\\log n\\ll\\sqrt n\\ll n\\log n\\ll n^2\\ll1{,}1^n\\ll n!\\ll n^n$",
"$3\\log n\\ll\\sqrt n\\ll n\\log n\\ll1{,}1^n\\ll n^2\\ll n!\\ll n^n$",
"$\\sqrt n\\ll3\\log n\\ll n\\log n\\ll n^2\\ll1{,}1^n\\ll n!\\ll n^n$",
"$3\\log n\\ll\\sqrt n\\ll n\\log n\\ll n^2\\ll1{,}1^n\\ll n^n\\ll n!$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 22,
"level": 2,
"text": "<p>Sia $a_1=1$ e $a_{n+1}=\\sqrt{6+a_n}$. (a) Dimostrare per induzione che $1\\le a_n&lt;3$ e che $(a_n)$ è strettamente crescente. (b) Dedurre che converge. (c) Mostrare che $3-a_{n+1}=\\dfrac{3-a_n}{3+a_{n+1}}\\le\\dfrac{3-a_n}3$ e calcolare il limite.</p>",
"steps": [
"<p>(a) Se $1\\le a_n&lt;3$, allora $\\sqrt7\\le a_{n+1}&lt;\\sqrt9=3$. Inoltre $a_{n+1}&gt;a_n$ equivale a $6+a_n&gt;a_n^2$, cioè $(a_n-3)(a_n+2)&lt;0$, vero per $0\\le a_n&lt;3$.</p>",
"<p>(b) Crescente e limitata: converge.</p>",
"<p>(c) $3-\\sqrt{6+a_n}=\\frac{9-(6+a_n)}{3+a_{n+1}}$; quindi $0&lt;3-a_n\\le\\frac2{3^{n-1}}\\to0$ e il limite è $3$ (i termini: $2{,}646$; $2{,}940$; $2{,}990$; $2{,}998$; …).</p>"
],
"sec": 6,
"id": "5-22",
"q": [
{
"t": "num",
"r": "sqrt(7)",
"p": "$a_2=$"
},
{
"t": "num",
"r": "3",
"p": "il limite:"
}
],
"mode": "scritta"
},
{
"n": 23,
"level": 2,
"text": "<p>Sia $b_n=\\dfrac{2^n}{n!}$. (a) Mostrare che $b_{n+1}=\\dfrac2{n+1}\\,b_n$ e dedurre che $(b_n)$ è decrescente. (b) Dedurre che converge. (c) Passando al limite nella relazione del punto (a), trovare il limite.</p>",
"steps": [
"<p>(a) $\\frac2{n+1}\\le1$ per $n\\ge1$: decrescente ($b_1=b_2=2$, poi strettamente).</p>",
"<p>(b) Decrescente e limitata inferiormente da $0$: converge a un $\\ell\\ge0$.</p>",
"<p>(c) $b_{n+1}\\to\\ell$ e $\\frac2{n+1}b_n\\to0\\cdot\\ell=0$: per l'unicità del limite $\\ell=0$.</p>"
],
"sec": 6,
"id": "5-23",
"q": [
{
"t": "mc",
"p": "(a) è decrescente perché",
"o": [
"$\\frac2{n+1}\\le1$ per $n\\ge1$",
"$\\frac2{n+1}&gt;1$ per $n\\ge1$",
"$2^n&lt;n!$ per ogni $n$",
"$b_n&gt;0$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) il limite:",
"o": [
"$0$",
"$1$",
"$+\\infty$",
"$2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 24,
"level": 3,
"text": "<p>Sia $c_n=\\bigl(1+\\frac1n\\bigr)^{n+1}$. (a) Mostrare che $\\dfrac{c_{n-1}}{c_n}=\\Bigl(1+\\dfrac1{n^2-1}\\Bigr)^n\\cdot\\dfrac n{n+1}$ per $n\\ge2$. (b) Usando la disuguaglianza di Bernoulli, dedurre che $c_{n-1}&gt;c_n$: la successione è decrescente. (c) Dedurre che $c_n\\to e$ e che $\\bigl(1+\\frac1n\\bigr)^n&lt;e&lt;\\bigl(1+\\frac1n\\bigr)^{n+1}$ per ogni $n$. Che cosa si ottiene per $n=10$?</p>",
"steps": [
"<p>(a) $c_{n-1}=\\bigl(\\frac n{n-1}\\bigr)^n$, $c_n=\\bigl(\\frac{n+1}n\\bigr)^{n+1}$, e $\\frac n{n-1}\\cdot\\frac n{n+1}=\\frac{n^2}{n^2-1}$.</p>",
"<p>(b) Per Bernoulli $\\bigl(1+\\frac1{n^2-1}\\bigr)^n\\ge1+\\frac n{n^2-1}&gt;1+\\frac1n$, quindi $\\frac{c_{n-1}}{c_n}&gt;\\frac{n+1}n\\cdot\\frac n{n+1}=1$.</p>",
"<p>(c) $c_n=e_n\\bigl(1+\\frac1n\\bigr)\\to e\\cdot1=e$; $e_n$ cresce verso $e$ e $c_n$ decresce verso $e$, quindi $e_n&lt;e&lt;c_n$. Per $n=10$: $2{,}5937&lt;e&lt;2{,}8531$.</p>"
],
"sec": 6,
"id": "5-24",
"q": [
{
"t": "num",
"r": "1.1^10",
"p": "(c) per $n=10$, la stima dal basso $\\bigl(1+\\frac1{10}\\bigr)^{10}$ (quattro decimali):",
"tol": 0.0001
},
{
"t": "num",
"r": "1.1^11",
"p": "(c) la stima dall'alto $\\bigl(1+\\frac1{10}\\bigr)^{11}$ (quattro decimali):",
"tol": 0.0001
}
],
"mode": "scritta"
},
{
"n": 25,
"level": 1,
"text": "<p>Calcolare, riconducendosi a $\\bigl(1+\\frac1{a_n}\\bigr)^{a_n}\\to e$:  $\\Bigl(1+\\dfrac2n\\Bigr)^n$;  $\\Bigl(1-\\dfrac1n\\Bigr)^n$;  $\\Bigl(1+\\dfrac1{n^2}\\Bigr)^{n^2}$;  $\\Bigl(1+\\dfrac1{3n}\\Bigr)^n$;  $\\Bigl(\\dfrac{n+3}n\\Bigr)^{2n}$;  $\\Bigl(1+\\dfrac1n\\Bigr)^{n/2}$.</p>",
"steps": [
"<p>$\\bigl[(1+\\frac1{n/2})^{n/2}\\bigr]^2\\to e^2$;  $a_n=-n$: $\\bigl[(1+\\frac1{-n})^{-n}\\bigr]^{-1}\\to e^{-1}$;  $e$ ($a_n=n^2$);  $e^{1/3}$;  $\\bigl[(1+\\frac1{n/3})^{n/3}\\bigr]^6\\to e^6$;  $\\sqrt e$.</p>"
],
"sec": 7,
"id": "5-25",
"q": [
{
"t": "mc",
"p": "$\\bigl(1+\\frac2n\\bigr)^n$:",
"o": [
"$e^2$",
"$e$",
"$1$",
"$2e$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\bigl(1-\\frac1n\\bigr)^n$:",
"o": [
"$e^{-1}$",
"$e$",
"$1$",
"$0$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\bigl(1+\\frac1{n^2}\\bigr)^{n^2}$:",
"o": [
"$e$",
"$e^2$",
"$1$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\bigl(1+\\frac1{3n}\\bigr)^n$:",
"o": [
"$e^{1/3}$",
"$e^3$",
"$e$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\bigl(\\frac{n+3}n\\bigr)^{2n}$:",
"o": [
"$e^6$",
"$e^3$",
"$e^{3/2}$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\bigl(1+\\frac1n\\bigr)^{n/2}$:",
"o": [
"$\\sqrt e$",
"$e^2$",
"$e$",
"$1$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 26,
"level": 2,
"text": "<p>Calcolare:  $\\Bigl(\\dfrac{n+1}{n-1}\\Bigr)^n$;  $\\Bigl(\\dfrac{n^2+1}{n^2}\\Bigr)^n$;  $\\Bigl(1+\\sin\\dfrac1n\\Bigr)^n$;  $\\Bigl(1+\\dfrac1n\\Bigr)^{\\sqrt n}$;  $\\Bigl(1+\\dfrac1{\\sqrt n}\\Bigr)^n$.</p>",
"steps": [
"<p>$\\frac{n+1}{n-1}=1+\\frac1{a_n}$ con $a_n=\\frac{n-1}2$, ed $n=a_n\\cdot\\frac{2n}{n-1}$: il limite è $e^2$;  $\\bigl[(1+\\frac1{n^2})^{n^2}\\bigr]^{1/n}\\to e^0=1$;  con $a_n=\\frac1{\\sin(1/n)}\\to+\\infty$: $(1+\\frac1{a_n})^{a_n\\cdot n\\sin(1/n)}\\to e^1=e$;  $\\bigl[(1+\\frac1n)^n\\bigr]^{1/\\sqrt n}\\to e^0=1$;  $\\bigl[(1+\\frac1{\\sqrt n})^{\\sqrt n}\\bigr]^{\\sqrt n}$: la base tende a $e&gt;1$ e l'esponente a $+\\infty$, quindi $+\\infty$.</p>"
],
"sec": 7,
"id": "5-26",
"q": [
{
"t": "num",
"r": "e^2",
"p": "(a)"
},
{
"t": "num",
"r": "1",
"p": "(b)"
},
{
"t": "num",
"r": "e",
"p": "(c)"
},
{
"t": "num",
"r": "1",
"p": "(d)"
},
{
"t": "num",
"r": "+inf",
"p": "(e)"
}
],
"mode": "scritta"
},
{
"n": 27,
"level": 3,
"text": "<p>Calcolare $\\lim\\Bigl(\\cos\\dfrac1n\\Bigr)^{n^2}$. (Suggerimento: $\\cos\\frac1n=1+\\frac1{a_n}$ con $a_n=\\frac1{\\cos(1/n)-1}\\to-\\infty$.)</p>",
"steps": [
"<p>$\\bigl(\\cos\\frac1n\\bigr)^{n^2}=\\bigl(1+\\frac1{a_n}\\bigr)^{a_n\\cdot b_n}$ con $b_n=n^2\\bigl(\\cos\\frac1n-1\\bigr)\\to-\\frac12$: il limite è $e^{-1/2}\\approx0{,}607$.</p>"
],
"sec": 7,
"id": "5-27",
"q": [
{
"t": "mc",
"p": "il limite:",
"o": [
"$e^{-1/2}$",
"$1$",
"$e^{1/2}$",
"$0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 28,
"level": 2,
"text": "<p>Calcolare (forme $0^0$ e $\\infty^0$), scrivendo $a_n^{b_n}=e^{b_n\\log a_n}$:  $\\sqrt[n]n$;  $\\sqrt[n]{n^2+3^n}$;  $\\Bigl(\\dfrac1n\\Bigr)^{1/\\log n}$;  $(\\log n)^{1/n}$;  $\\sqrt[n]{2^n+5^n}$;  $\\bigl(n^n\\bigr)^{1/n^2}$.</p>",
"steps": [
"<p>$e^{\\frac{\\log n}n}\\to e^0=1$;  $3\\sqrt[n]{1+\\frac{n^2}{3^n}}\\to3$ (o con il confronto: $3^n\\le n^2+3^n\\le2\\cdot3^n$);  $e^{-\\frac{\\log n}{\\log n}}=e^{-1}$: una forma $0^0$ che vale $\\frac1e$;  $e^{\\frac{\\log\\log n}n}\\to1$;  $5$;  $n^{1/n}\\to1$.</p>"
],
"sec": 7,
"id": "5-28",
"q": [
{
"t": "num",
"r": "1",
"p": "$\\sqrt[n]n$:"
},
{
"t": "num",
"r": "3",
"p": "$\\sqrt[n]{n^2+3^n}$:"
},
{
"t": "num",
"r": "1/e",
"p": "$\\bigl(\\frac1n\\bigr)^{1/\\log n}$:"
},
{
"t": "num",
"r": "1",
"p": "$(\\log n)^{1/n}$:"
},
{
"t": "num",
"r": "5",
"p": "$\\sqrt[n]{2^n+5^n}$:"
},
{
"t": "num",
"r": "1",
"p": "$\\bigl(n^n\\bigr)^{1/n^2}$:"
}
],
"mode": "scritta"
},
{
"n": 29,
"level": 1,
"text": "<p>Calcolare (forme determinate):  $\\Bigl(\\dfrac12+\\dfrac1n\\Bigr)^n$;  $\\Bigl(2-\\dfrac1n\\Bigr)^n$;  $\\Bigl(\\dfrac1n\\Bigr)^n$;  $\\Bigl(3+\\dfrac1n\\Bigr)^{-n}$;  $\\Bigl(\\dfrac{n+1}n\\Bigr)^{-n}$. Quale delle cinque è invece una forma indeterminata?</p>",
"steps": [
"<p>$0$ (base verso $\\frac12&lt;1$, esponente verso $+\\infty$);  $+\\infty$;  $0$ ($0^{+\\infty}$);  $0$;  l'ultima è una forma $1^\\infty$: $\\bigl[(1+\\frac1n)^n\\bigr]^{-1}\\to\\frac1e$.</p>"
],
"sec": 7,
"id": "5-29",
"q": [
{
"t": "mc",
"p": "$\\bigl(\\frac12+\\frac1n\\bigr)^n$:",
"o": [
"$0$",
"$1$",
"$+\\infty$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\bigl(2-\\frac1n\\bigr)^n$:",
"o": [
"$+\\infty$",
"$0$",
"$1$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\bigl(3+\\frac1n\\bigr)^{-n}$:",
"o": [
"$0$",
"$1$",
"$+\\infty$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "quale è una forma indeterminata?",
"o": [
"$\\bigl(\\frac{n+1}n\\bigr)^{-n}$, che tende a $\\frac1e$",
"$\\bigl(\\frac1n\\bigr)^n$, che tende a $1$",
"$\\bigl(2-\\frac1n\\bigr)^n$, che tende a $e^{-1/2}$",
"nessuna"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 30,
"level": 2,
"text": "<p>Calcolare: <span class=\"dm\">$$\\frac{n^2\\sin(1/n)+\\log n}{n+1};\\qquad \\frac{3^{n+1}+2^n}{3^n+n^3};\\qquad n\\bigl(\\log(n+1)-\\log n\\bigr);\\qquad \\sqrt n\\bigl(\\sqrt{n+1}-\\sqrt n\\bigr).$$</span></p>",
"steps": [
"<p>$n^2\\sin\\frac1n=n\\cdot\\frac{\\sin(1/n)}{1/n}$, quindi il quoziente è $\\frac{n\\cdot\\frac{\\sin(1/n)}{1/n}+\\log n}{n+1}\\to1$;  $\\frac{3+(2/3)^n}{1+n^3/3^n}\\to3$;  $\\log\\bigl(1+\\frac1n\\bigr)^n\\to\\log e=1$;  $\\frac{\\sqrt n}{\\sqrt{n+1}+\\sqrt n}\\to\\frac12$.</p>"
],
"sec": 8,
"id": "5-30",
"q": [
{
"t": "num",
"r": "1",
"p": "(a)"
},
{
"t": "num",
"r": "3",
"p": "(b)"
},
{
"t": "num",
"r": "1",
"p": "(c)"
},
{
"t": "num",
"r": "1/2",
"p": "(d)"
}
],
"mode": "scritta"
},
{
"n": 31,
"level": 3,
"text": "<p>Al variare del parametro $a&gt;0$, calcolare $\\lim\\dfrac{a^n+n^2}{2^n+n}$.</p>",
"steps": [
"<p>Se $a&gt;2$: $+\\infty$ (si divide per $2^n$: $(\\frac a2)^n\\to+\\infty$). Se $a=2$: $1$. Se $0&lt;a&lt;2$: $0$ (anche per $a\\le1$, dove $a^n$ resta limitato e $\\frac{n^2}{2^n}\\to0$).</p>"
],
"sec": 8,
"id": "5-31",
"q": [
{
"t": "mc",
"o": [
"$+\\infty$ se $a&gt;2$; $1$ se $a=2$; $0$ se $0&lt;a&lt;2$",
"$+\\infty$ se $a&gt;1$; $0$ se $0&lt;a\\le1$",
"$+\\infty$ se $a&gt;2$; $0$ se $0&lt;a\\le2$",
"$\\frac a2$ per ogni $a$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 32,
"level": 3,
"text": "<p>Vero o falso? Motivare. (a) Se $a_n\\to1$ e $b_n\\to+\\infty$, allora $a_n^{b_n}\\to1$. (b) Se $a_n\\to\\frac12$ e $b_n\\to+\\infty$, allora $a_n^{b_n}\\to0$. (c) Se $\\frac{a_n}{b_n}\\to1$ e $b_n\\to+\\infty$, allora $a_n-b_n\\to0$. (d) Se $a_n\\to0$, allora $\\frac{\\sin a_n}{a_n}\\to1$.</p>",
"steps": [
"<p>(a) Falso: $(1+\\frac1n)^n\\to e$.</p>",
"<p>(b) Vero: è una forma determinata ($b_n\\log a_n\\to-\\infty$).</p>",
"<p>(c) Falso: $a_n=n+1$, $b_n=n$, la differenza è $1$; con $a_n=n+\\sqrt n$ diverge.</p>",
"<p>(d) Falso così come è scritto: serve $a_n\\ne0$ (altrimenti il quoziente non è definito), ma con $a_n\\ne0$ è vero.</p>"
],
"sec": 8,
"id": "5-32",
"q": [
{
"t": "mc",
"p": "(a) Se $a_n\\to1$ e $b_n\\to+\\infty$, allora $a_n^{b_n}\\to1$.",
"o": [
"Falso: $\\bigl(1+\\frac1n\\bigr)^n\\to e$",
"Vero: $1$ elevato a qualunque numero fa $1$",
"Vero, se $a_n&gt;1$",
"Falso: il limite è sempre $+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) Se $a_n\\to\\frac12$ e $b_n\\to+\\infty$, allora $a_n^{b_n}\\to0$.",
"o": [
"Vero: è una forma determinata",
"Falso: è una forma indeterminata",
"Falso: il limite è $\\frac12$",
"Vero solo se $a_n=\\frac12$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) Se $\\frac{a_n}{b_n}\\to1$ e $b_n\\to+\\infty$, allora $a_n-b_n\\to0$.",
"o": [
"Falso: con $a_n=n+1$ e $b_n=n$ la differenza è $1$",
"Vero: $a_n$ e $b_n$ sono equivalenti",
"Vero, perché $1-1=0$",
"Falso: la differenza tende sempre a $+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(d) Se $a_n\\to0$, allora $\\frac{\\sin a_n}{a_n}\\to1$.",
"o": [
"Falso così: serve $a_n\\ne0$; con $a_n\\ne0$ è vero",
"Vero, sempre",
"Falso: il limite è $0$",
"Vero solo se $a_n&gt;0$"
],
"k": 0
}
],
"mode": "mc"
}
]);
