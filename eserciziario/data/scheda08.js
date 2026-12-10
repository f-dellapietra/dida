// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("8", [
{
"n": 1,
"level": 1,
"text": "<p>Verificare le ipotesi del teorema di Lagrange e trovare i punti $c$ della tesi:<br>(a) $x^2+2x$ su $[0,2]$;  (b) $x^3-x$ su $[-1,2]$;  (c) $e^x$ su $[0,1]$;  (d) $\\dfrac1x$ su $[1,3]$.</p>",
"steps": [
"<p>(a) $\\frac{8-0}2=4=2c+2$: $c=1$.</p>",
"<p>(b) $\\frac{6-0}3=2=3c^2-1$: $c=\\pm1$, e solo $c=1$ sta in $]-1,2[$.</p>",
"<p>(c) $e^c=e-1$: $c=\\log(e-1)\\approx0{,}54$.</p>",
"<p>(d) $\\frac{\\frac13-1}2=-\\frac13=-\\frac1{c^2}$: $c=\\sqrt3$.</p>"
],
"sec": 1,
"id": "8-1",
"q": [
{
"t": "num",
"r": "1",
"p": "(a) $c=$"
},
{
"t": "num",
"r": "1",
"p": "(b) $c=$"
},
{
"t": "num",
"r": "log(e-1)",
"p": "(c) $c=$"
},
{
"t": "num",
"r": "sqrt(3)",
"p": "(d) $c=$"
}
],
"mode": "scritta"
},
{
"n": 2,
"level": 1,
"text": "<p>Dire se si può applicare il teorema di Rolle e, in caso affermativo, trovare i punti $c$:<br>(a) $\\sin x$ su $[0,\\pi]$;  (b) $x^2-6x+5$ su $[1,5]$;  (c) $\\sqrt[3]{x^2}$ su $[-1,1]$.</p>",
"steps": [
"<p>(a) Sì: $\\cos c=0$, $c=\\frac\\pi2$.</p>",
"<p>(b) Sì ($f(1)=f(5)=0$): $2c-6=0$, $c=3$.</p>",
"<p>(c) No: $f$ è continua e $f(-1)=f(1)=1$, ma non è derivabile in $0$ (cuspide); infatti $f'(x)=\\frac2{3\\sqrt[3]x}$ non si annulla mai, e la tesi è falsa.</p>"
],
"sec": 1,
"id": "8-2",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"sì, $c=\\frac\\pi2$",
"sì, $c=\\frac\\pi4$",
"sì, $c=0$",
"no"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"sì, $c=3$",
"sì, $c=1$ e $c=5$",
"sì, $c=\\frac52$",
"no"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"no: non è derivabile in $0$, e infatti $f'$ non si annulla mai",
"sì, $c=0$",
"no: $f(-1)\\ne f(1)$",
"no: non è continua in $0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 3,
"level": 1,
"text": "<p>Alle $8$ la temperatura di un lago è di $12^\\circ$C, alle $11$ di $21^\\circ$C. Dimostrare che in qualche istante la temperatura è cresciuta con una velocità di esattamente $3^\\circ$C all'ora. Quali ipotesi servono sulla funzione $T(t)$?</p>",
"steps": [
"<p>Per Lagrange esiste $c\\in\\,]8,11[$ con $T'(c)=\\frac{21-12}{11-8}=3$. Serve che $T$ sia continua su $[8,11]$ e derivabile in $]8,11[$: è ragionevole per una temperatura.</p>"
],
"sec": 1,
"id": "8-3",
"q": [
{
"t": "mc",
"p": "Quale velocità di crescita è sicuramente raggiunta, e per quale teorema?",
"o": [
"$3^\\circ$C all'ora, per il teorema di Lagrange",
"$9^\\circ$C all'ora, per il teorema di Lagrange",
"$3^\\circ$C all'ora, per il teorema di Rolle",
"nessuna velocità è garantita"
],
"k": 0
},
{
"t": "mc",
"p": "Quali ipotesi servono su $T$?",
"o": [
"$T$ continua su $[8,11]$ e derivabile in $]8,11[$",
"$T$ crescente su $[8,11]$",
"$T(8)=T(11)$",
"$T$ derivabile due volte"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 4,
"level": 2,
"text": "<p>Trovare gli intervalli di monotonia e gli estremi locali; dire quali sono assoluti:<br>(a) $x^3-6x^2+9x+1$;  (b) $x\\,e^{-x}$;  (c) $(x^2-3)\\,e^x$;  (d) $x^2\\log x$;  (e) $\\dfrac x{\\log x}$;  (f) $x+2\\cos x$ su $[0,2\\pi]$.</p>",
"steps": [
"<p>(a) $f'=3(x-1)(x-3)$: cresce fino a $1$, decresce in $[1,3]$, poi cresce; massimo locale $5$ in $1$, minimo locale $1$ in $3$, non assoluti ($f\\to\\pm\\infty$).</p>",
"<p>(b) $f'=(1-x)e^{-x}$: massimo assoluto $\\frac1e$ in $1$; nessun minimo ($f\\to-\\infty$ per $x\\to-\\infty$).</p>",
"<p>(c) $f'=(x+3)(x-1)e^x$: massimo locale $6e^{-3}$ in $-3$ (non assoluto, $f\\to+\\infty$), minimo assoluto $-2e$ in $1$.</p>",
"<p>(d) $x&gt;0$; $f'=x(2\\log x+1)$: decresce fino a $e^{-1/2}$, poi cresce; minimo assoluto $-\\frac1{2e}$ in $\\frac1{\\sqrt e}$.</p>",
"<p>(e) $x&gt;0$, $x\\ne1$; $f'=\\frac{\\log x-1}{\\log^2x}$: decresce in $]0,1[$ e in $]1,e]$, cresce in $[e,+\\infty[$; minimo locale $e$ in $e$, non assoluto (a sinistra di $1$ la funzione è negativa).</p>",
"<p>(f) $f'=1-2\\sin x$, nulla in $\\frac\\pi6$ e $\\frac{5\\pi}6$: massimo locale $\\frac\\pi6+\\sqrt3\\approx2{,}26$, minimo locale $\\frac{5\\pi}6-\\sqrt3\\approx0{,}89$, che è il minimo assoluto; il massimo assoluto è $2\\pi+2$, in $2\\pi$ (estremo dell'intervallo).</p>"
],
"sec": 1,
"id": "8-4",
"q": [
{
"t": "tup",
"r": "(1,3)",
"p": "(a) i punti di massimo e di minimo locale: (massimo, minimo) $=$"
},
{
"t": "num",
"r": "1/e",
"p": "(b) il massimo assoluto:"
},
{
"t": "num",
"r": "-2e",
"p": "(c) il minimo assoluto:"
},
{
"t": "num",
"r": "-1/(2e)",
"p": "(d) il minimo assoluto:"
},
{
"t": "num",
"r": "e",
"p": "(e) il valore del minimo locale:"
},
{
"t": "num",
"r": "2pi+2",
"p": "(f) il massimo assoluto su $[0,2\\pi]$:"
}
],
"mode": "scritta"
},
{
"n": 5,
"level": 2,
"text": "<p>Dimostrare con la monotonia:  (a) $e^x\\ge1+x+\\dfrac{x^2}2$ per $x\\ge0$;  (b) $\\arctan x\\ge x-\\dfrac{x^3}3$ per $x\\ge0$;<br>(c) $2\\sqrt x&gt;3-\\dfrac1x$ per $x&gt;1$.</p>",
"steps": [
"<p>Si studia la differenza $g$, che vale $0$ nel primo estremo, e si mostra che $g'\\ge0$. (a) $g'=e^x-1-x\\ge0$ (è la disuguaglianza $e^x\\ge1+x$ di L22).</p>",
"<p>(b) $g'=\\frac1{1+x^2}-1+x^2=\\frac{x^4}{1+x^2}\\ge0$.</p>",
"<p>(c) $g=2\\sqrt x+\\frac1x-3$, $g(1)=0$, $g'=\\frac1{\\sqrt x}-\\frac1{x^2}=\\frac{x^{3/2}-1}{x^2}&gt;0$ per $x&gt;1$.</p>"
],
"sec": 1,
"id": "8-5",
"q": [
{
"t": "mc",
"p": "(b) Con $g(x)=\\arctan x-x+\\frac{x^3}3$:",
"o": [
"$g'(x)=\\frac{x^4}{1+x^2}\\ge0$",
"$g'(x)=\\frac1{1+x^2}-1\\le0$",
"$g'(x)=\\frac{x^2}{1+x^2}$",
"$g'(x)=\\frac{-x^4}{1+x^2}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) La funzione da studiare:",
"o": [
"$g(x)=2\\sqrt x+\\frac1x-3$, con $g(1)=0$ e $g'(x)=\\frac{x^{3/2}-1}{x^2}&gt;0$ per $x&gt;1$",
"$g(x)=2\\sqrt x+\\frac1x-3$, con $g(1)=0$ e $g'(x)=\\frac1{\\sqrt x}+\\frac1{x^2}$",
"$g(x)=2\\sqrt x-\\frac1x-3$, con $g(1)=0$",
"$g(x)=2\\sqrt x+\\frac1x-3$, con $g(0)=0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 6,
"level": 2,
"text": "<p>(a) Mostrare che l'equazione $x^5+2x+1=0$ ha una sola soluzione reale, e che sta in $]-1,0[$.<br>(b) Quante soluzioni ha l'equazione $e^x=3x$?<br>(c) Determinare il numero di soluzioni dell'equazione $x^3-3x=k$ al variare di $k\\in\\R$.</p>",
"steps": [
"<p>(a) $f'=5x^4+2&gt;0$: $f$ è strettamente crescente, quindi ha al più uno zero; $f(-1)=-2&lt;0&lt;1=f(0)$, e per il teorema degli zeri lo zero c'è, in $]-1,0[$.</p>",
"<p>(b) $g=e^x-3x$: $g'=e^x-3$, minimo in $\\log3$ con $g(\\log3)=3-3\\log3&lt;0$; $g\\to+\\infty$ per $x\\to\\pm\\infty$: due soluzioni.</p>",
"<p>(c) $f=x^3-3x$ ha massimo locale $2$ in $-1$ e minimo locale $-2$ in $1$: una soluzione per $|k|&gt;2$, due per $k=\\pm2$, tre per $|k|&lt;2$.</p>"
],
"sec": 1,
"id": "8-6",
"q": [
{
"t": "num",
"r": "1",
"p": "(a) numero di soluzioni reali:"
},
{
"t": "num",
"r": "2",
"p": "(b) numero di soluzioni:"
},
{
"t": "num",
"r": "3",
"p": "(c) numero di soluzioni per $k=1$:"
},
{
"t": "num",
"r": "2",
"p": "(c) per $k=2$:"
},
{
"t": "num",
"r": "1",
"p": "(c) per $k=5$:"
}
],
"mode": "scritta"
},
{
"n": 7,
"level": 3,
"text": "<p>Dimostrare che $\\arctan x+\\arctan\\dfrac1x=\\dfrac\\pi2$ per ogni $x&gt;0$. Quanto vale la somma per $x&lt;0$?</p>",
"steps": [
"<p>La derivata di $f(x)=\\arctan x+\\arctan\\frac1x$ è $\\frac1{1+x^2}+\\frac1{1+\\frac1{x^2}}\\cdot\\bigl(-\\frac1{x^2}\\bigr)=\\frac1{1+x^2}-\\frac1{x^2+1}=0$. Sull'<em>intervallo</em> $]0,+\\infty[$ la funzione è costante, e vale $f(1)=\\frac\\pi4+\\frac\\pi4=\\frac\\pi2$. Su $]-\\infty,0[$ è costante anche lì, ma vale $f(-1)=-\\frac\\pi2$: il dominio non è un intervallo, e le due costanti sono diverse.</p>"
],
"sec": 1,
"id": "8-7",
"q": [
{
"t": "mc",
"p": "Per $x&lt;0$ la somma vale",
"o": [
"$-\\frac\\pi2$",
"$\\frac\\pi2$",
"$0$",
"dipende da $x$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 8,
"level": 1,
"text": "<p>Calcolare con il teorema di de l'Hôpital, dopo aver controllato che la forma è indeterminata: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }\\lim_{x\\to0}\\frac{e^{3x}-1}{\\sin x};\\qquad \\text{(b) }\\lim_{x\\to1}\\frac{x^3-1}{\\log x};\\qquad \\text{(c) }\\lim_{x\\to+\\infty}\\frac{\\log x}{\\sqrt x};\\\\\n\\text{(d) }\\lim_{x\\to+\\infty}\\frac{x^3}{e^{2x}};\\qquad \\text{(e) }\\lim_{x\\to0}\\frac{1-\\cos x}{x\\sin x};\\qquad \\text{(f) }\\lim_{x\\to0^+}x^2\\log x.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) $\\frac{3e^{3x}}{\\cos x}\\to3$.</p>",
"<p>(b) $\\frac{3x^2}{1/x}=3x^3\\to3$.</p>",
"<p>(c) $\\frac{1/x}{1/(2\\sqrt x)}=\\frac2{\\sqrt x}\\to0$.</p>",
"<p>(d) Tre volte: $\\frac{3x^2}{2e^{2x}}$, $\\frac{6x}{4e^{2x}}$, $\\frac6{8e^{2x}}\\to0$.</p>",
"<p>(e) $\\frac{\\sin x}{\\sin x+x\\cos x}$, ancora $\\frac00$; di nuovo: $\\frac{\\cos x}{2\\cos x-x\\sin x}\\to\\frac12$ (più rapido con i limiti notevoli).</p>",
"<p>(f) Forma $0\\cdot\\infty$: $\\frac{\\log x}{1/x^2}$, e $\\frac{1/x}{-2/x^3}=-\\frac{x^2}2\\to0$.</p>"
],
"sec": 2,
"id": "8-8",
"q": [
{
"t": "num",
"r": "3",
"p": "(a)"
},
{
"t": "num",
"r": "3",
"p": "(b)"
},
{
"t": "num",
"r": "0",
"p": "(c)"
},
{
"t": "num",
"r": "0",
"p": "(d)"
},
{
"t": "num",
"r": "1/2",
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
"n": 9,
"level": 2,
"text": "<p>Calcolare: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }\\lim_{x\\to0}\\frac{x-\\arctan x}{x^3};\\qquad \\text{(b) }\\lim_{x\\to0}\\frac{e^x-e^{-x}-2x}{x^3};\\qquad \\text{(c) }\\lim_{x\\to0^+}x^x;\\\\\n\\text{(d) }\\lim_{x\\to+\\infty}x\\Bigl(\\frac\\pi2-\\arctan x\\Bigr);\\qquad \\text{(e) }\\lim_{x\\to0}\\Bigl(\\frac1{\\sin x}-\\frac1x\\Bigr).\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) $\\frac{1-\\frac1{1+x^2}}{3x^2}=\\frac1{3(1+x^2)}\\to\\frac13$.</p>",
"<p>(b) Tre volte: $\\frac{e^x+e^{-x}-2}{3x^2}$, $\\frac{e^x-e^{-x}}{6x}$, $\\frac{e^x+e^{-x}}6\\to\\frac13$.</p>",
"<p>(c) $x^x=e^{x\\log x}$ e $x\\log x\\to0$ (de l'Hôpital, come nell'esercizio precedente): il limite è $e^0=1$.</p>",
"<p>(d) Forma $\\infty\\cdot0$: $\\frac{\\frac\\pi2-\\arctan x}{1/x}$, e $\\frac{-\\frac1{1+x^2}}{-\\frac1{x^2}}=\\frac{x^2}{1+x^2}\\to1$.</p>",
"<p>(e) $\\frac{x-\\sin x}{x\\sin x}$, forma $\\frac00$: $\\frac{1-\\cos x}{\\sin x+x\\cos x}$, ancora $\\frac00$; poi $\\frac{\\sin x}{2\\cos x-x\\sin x}\\to0$.</p>"
],
"sec": 2,
"id": "8-9",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac13$",
"$0$",
"$1$",
"$-\\frac13$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac13$",
"$\\frac16$",
"$0$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$1$",
"$0$",
"$e$",
"non esiste"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$1$",
"$0$",
"$\\frac\\pi2$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$0$",
"$1$",
"$\\frac12$",
"$+\\infty$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 10,
"level": 2,
"text": "<p>(a) Calcolare $\\displaystyle\\lim_{x\\to+\\infty}\\frac{3x-\\cos x}{x+\\sin x}$, e spiegare perché il teorema di de l'Hôpital non aiuta.<br>(b) Uno studente scrive $\\displaystyle\\lim_{x\\to0}\\frac{\\sin x}{x+1}=\\lim_{x\\to0}\\frac{\\cos x}1=1$. Dov'è l'errore? Quanto vale il limite?</p>",
"steps": [
"<p>(a) Raccogliendo $x$: $\\frac{3-\\frac{\\cos x}x}{1+\\frac{\\sin x}x}\\to3$. Il rapporto delle derivate $\\frac{3+\\sin x}{1+\\cos x}$ non ha limite (non è nemmeno definito dove $\\cos x=-1$): il teorema non dice nulla.</p>",
"<p>(b) La forma non è indeterminata ($\\frac01$): il teorema non si applica, e il limite è $0$.</p>"
],
"sec": 2,
"id": "8-10",
"q": [
{
"t": "num",
"r": "3",
"p": "(a) il limite:"
},
{
"t": "mc",
"p": "(a) perché de l'Hôpital non aiuta:",
"o": [
"il rapporto delle derivate $\\frac{3+\\sin x}{1+\\cos x}$ non ha limite",
"la forma non è indeterminata",
"le funzioni non sono derivabili",
"il rapporto delle derivate tende a $3$ ma più lentamente"
],
"k": 0
},
{
"t": "num",
"r": "0",
"p": "(b) il limite giusto:"
}
],
"mode": "scritta"
},
{
"n": 11,
"level": 1,
"text": "<p>Trovare gli intervalli di convessità e concavità e i punti di flesso:<br>(a) $x^3-6x^2+1$;  (b) $x^4-4x^3$;  (c) $x\\,e^{-x}$;  (d) $\\arctan x$;  (e) $\\dfrac1{1+x^2}$.</p>",
"steps": [
"<p>(a) $f''=6(x-2)$: concava per $x&lt;2$, convessa per $x&gt;2$, flesso in $2$.</p>",
"<p>(b) $f''=12x(x-2)$: convessa per $x&lt;0$ e per $x&gt;2$, concava in $]0,2[$; flessi in $0$ e $2$.</p>",
"<p>(c) $f''=(x-2)e^{-x}$: concava per $x&lt;2$, convessa per $x&gt;2$, flesso in $2$.</p>",
"<p>(d) $f''=-\\frac{2x}{(1+x^2)^2}$: convessa per $x&lt;0$, concava per $x&gt;0$, flesso in $0$.</p>",
"<p>(e) $f''=\\frac{2(3x^2-1)}{(1+x^2)^3}$: convessa per $|x|&gt;\\frac1{\\sqrt3}$, concava per $|x|&lt;\\frac1{\\sqrt3}$; flessi in $\\pm\\frac1{\\sqrt3}$.</p>"
],
"sec": 3,
"id": "8-11",
"q": [
{
"t": "fin",
"r": "{2}",
"p": "(a) i punti di flesso:"
},
{
"t": "fin",
"r": "{0, 2}",
"p": "(b)"
},
{
"t": "fin",
"r": "{2}",
"p": "(c)"
},
{
"t": "fin",
"r": "{0}",
"p": "(d)"
},
{
"t": "fin",
"r": "{-1/sqrt(3), 1/sqrt(3)}",
"p": "(e)"
}
],
"mode": "scritta"
},
{
"n": 12,
"level": 2,
"text": "<p>Vero o falso? Giustificare.<br>(a) Se $f''(x_0)=0$, in $x_0$ c'è un flesso.  (b) $x^5$ ha un flesso in $0$.  (c) $|x|$ è convessa su $\\R$.<br>(d) Se $f$ è derivabile due volte su $\\R$, con $f''\\ge0$ e $f'(0)=0$, allora $0$ è un punto di minimo assoluto.</p>",
"steps": [
"<p>(a) Falso: $x^4$ ha $f''(0)=0$ ed è convessa su tutto $\\R$.</p>",
"<p>(b) Vero: $f''=20x^3$ cambia segno in $0$.</p>",
"<p>(c) Vero, dalla definizione: il grafico non sta mai sopra le corde (il criterio con $f''$ non si può usare, perché $|x|$ non è derivabile in $0$).</p>",
"<p>(d) Vero: $f''\\ge0$ vuol dire che $f'$ è crescente, quindi $f'\\le0$ per $x&lt;0$ e $f'\\ge0$ per $x&gt;0$: $f$ decresce fino a $0$ e poi cresce.</p>"
],
"sec": 3,
"id": "8-12",
"q": [
{
"t": "mc",
"p": "(a) Se $f''(x_0)=0$, in $x_0$ c'è un flesso.",
"o": [
"Falso: $x^4$ ha $f''(0)=0$ ed è convessa",
"Vero: è la definizione di flesso",
"Vero, se $f$ è un polinomio",
"Falso: in un flesso $f''$ non è definita"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $x^5$ ha un flesso in $0$.",
"o": [
"Vero: $f''=20x^3$ cambia segno in $0$",
"Falso: $f''(0)=0$ ma $f'''(0)=0$",
"Falso: $0$ è un punto di minimo",
"Vero: $f'(0)=0$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) $|x|$ è convessa su $\\mathbb R$.",
"o": [
"Vero: il grafico non sta mai sopra le corde",
"Falso: non è derivabile in $0$",
"Vero: $f''(x)\\ge0$ per ogni $x$",
"Falso: è concava per $x&lt;0$"
],
"k": 0
},
{
"t": "mc",
"p": "(d) Se $f''\\ge0$ su $\\mathbb R$ e $f'(0)=0$, allora $0$ è un punto di minimo assoluto.",
"o": [
"Vero: $f'$ è crescente, quindi $f'\\le0$ prima di $0$ e $f'\\ge0$ dopo",
"Falso: potrebbe essere un flesso",
"Falso: è solo un minimo locale",
"Vero, ma solo se $f''(0)&gt;0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 13,
"level": 2,
"text": "<p>Per quali valori di $a\\in\\R$ la funzione $f(x)=x^4+ax^2$ è convessa su tutto $\\R$? Per gli altri valori, dove sono i flessi?</p>",
"steps": [
"<p>$f''=12x^2+2a$. Se $a\\ge0$, $f''\\ge0$ ovunque: convessa. Se $a&lt;0$, $f''&lt;0$ per $|x|&lt;\\sqrt{-a/6}$: flessi in $\\pm\\sqrt{-a/6}$.</p>"
],
"sec": 3,
"id": "8-13",
"q": [
{
"t": "set",
"r": "[0, +inf[",
"p": "i valori di $a$ per cui $f$ è convessa su $\\mathbb R$:"
},
{
"t": "fin",
"r": "{-1, 1}",
"p": "per $a=-6$, i punti di flesso:"
}
],
"mode": "scritta"
},
{
"n": 14,
"level": 2,
"text": "<p>Studiare le funzioni e disegnarne il grafico:<br>(a) $x^3-3x^2+4$;  (b) $\\dfrac x{(x-1)^2}$;  (c) $\\dfrac{e^x}x$;  (d) $x-2\\arctan x$.</p>",
"steps": [
"<p>(a) $f=(x+1)(x-2)^2$: zeri $-1$ e $2$; $f\\to\\pm\\infty$ per $x\\to\\pm\\infty$; $f'=3x(x-2)$: massimo locale $4$ in $0$, minimo locale $0$ in $2$; $f''=6(x-1)$: flesso in $(1,2)$.</p>",
"<p>(b) $x\\ne1$; segno di $x$; asintoto verticale $x=1$ ($f\\to+\\infty$ da entrambi i lati), orizzontale $y=0$; $f'=-\\frac{x+1}{(x-1)^3}$: decresce fino a $-1$, cresce in $[-1,1[$, decresce per $x&gt;1$; minimo assoluto $-\\frac14$ in $-1$; $f''=\\frac{2(x+2)}{(x-1)^4}$: concava per $x&lt;-2$, convessa per $x&gt;-2$ ($x\\ne1$), flesso in $\\bigl(-2,-\\frac29\\bigr)$.</p>",
"<p>(c) $x\\ne0$; segno di $x$; per $x\\to0^\\pm$, $f\\to\\pm\\infty$ (asintoto $x=0$); per $x\\to-\\infty$, $f\\to0$ (asintoto $y=0$ a sinistra); per $x\\to+\\infty$, $f\\to+\\infty$ senza asintoto obliquo ($\\frac{f(x)}x=\\frac{e^x}{x^2}\\to+\\infty$); $f'=\\frac{(x-1)e^x}{x^2}$: minimo locale $e$ in $1$; $f''=\\frac{(x^2-2x+2)e^x}{x^3}$: concava per $x&lt;0$, convessa per $x&gt;0$, nessun flesso.</p>",
"<p>(d) dispari; $f'=\\frac{x^2-1}{x^2+1}$: massimo locale $\\frac\\pi2-1$ in $-1$, minimo locale $1-\\frac\\pi2$ in $1$; $f''=\\frac{4x}{(1+x^2)^2}$: flesso in $0$; asintoti obliqui $y=x-\\pi$ per $x\\to+\\infty$ e $y=x+\\pi$ per $x\\to-\\infty$; zeri $0$ e $\\pm x_0$, con $x_0\\in\\,]2,3[$ (teorema degli zeri).</p>"
],
"sec": 4,
"id": "8-14",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"massimo locale $4$ in $0$, minimo locale $0$ in $2$, flesso in $(1,2)$",
"massimo locale $4$ in $0$, minimo locale $0$ in $2$, nessun flesso",
"minimo locale $4$ in $0$, massimo locale $0$ in $2$",
"massimo assoluto $4$ in $0$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"minimo assoluto $-\\frac14$ in $-1$; asintoti $x=1$ e $y=0$",
"minimo assoluto $-\\frac14$ in $-1$; asintoti $x=1$ e $y=1$",
"massimo assoluto $-\\frac14$ in $-1$; asintoto $x=1$",
"nessun estremo; asintoti $x=1$ e $y=0$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"minimo locale $e$ in $1$; asintoti $x=0$ e, a sinistra, $y=0$",
"minimo assoluto $e$ in $1$; asintoto $y=0$ da entrambi i lati",
"massimo locale $e$ in $1$; asintoto $x=0$",
"minimo locale $e$ in $1$; asintoto obliquo $y=x$"
],
"k": 0
},
{
"t": "mc",
"p": "(d) gli asintoti obliqui:",
"o": [
"$y=x-\\pi$ per $x\\to+\\infty$ e $y=x+\\pi$ per $x\\to-\\infty$",
"$y=x+\\pi$ per $x\\to+\\infty$ e $y=x-\\pi$ per $x\\to-\\infty$",
"$y=x-\\frac\\pi2$ da entrambi i lati",
"non ha asintoti obliqui"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 15,
"level": 3,
"text": "<p>Studiare $f(x)=x\\,e^{1/x}$ (di cui nell'Esercizio 6.10 della Scheda 6 si sono cercati gli asintoti) e disegnarne il grafico.</p>",
"steps": [
"<p>$x\\ne0$; segno di $x$. Per $x\\to0^+$, $f\\to+\\infty$ (asintoto verticale da destra); per $x\\to0^-$, $\\frac1x\\to-\\infty$ e $f\\to0$. Asintoto obliquo $y=x+1$ a $\\pm\\infty$ (con $t=\\frac1x$: $x\\bigl(e^{1/x}-1\\bigr)=\\frac{e^t-1}t\\to1$). $f'=e^{1/x}\\bigl(1-\\frac1x\\bigr)=\\frac{(x-1)e^{1/x}}x$: cresce per $x&lt;0$, decresce in $]0,1]$, cresce per $x\\ge1$; minimo locale $e$ in $1$. $f''=\\frac{e^{1/x}}{x^3}$: concava per $x&lt;0$, convessa per $x&gt;0$, nessun flesso.</p>"
],
"sec": 4,
"id": "8-15",
"q": [
{
"t": "num",
"r": "1",
"p": "il punto di minimo locale:"
},
{
"t": "num",
"r": "e",
"p": "il minimo locale:"
},
{
"t": "expr",
"r": "x+1",
"p": "l'asintoto obliquo: $y=$"
}
],
"mode": "scritta"
},
{
"n": 16,
"level": 3,
"text": "<p>Quante soluzioni ha l'equazione $\\log x=x-2$? Localizzarle fra due numeri.</p>",
"steps": [
"<p>$g=\\log x-x+2$, $x&gt;0$: $g'=\\frac1x-1$, massimo in $1$ con $g(1)=1&gt;0$; $g\\to-\\infty$ per $x\\to0^+$ e per $x\\to+\\infty$. Due soluzioni: una in $]e^{-2},1[$ ($g(e^{-2})=-e^{-2}&lt;0$) e una in $]1,e^2[$ ($g(e^2)=4-e^2&lt;0$).</p>"
],
"sec": 4,
"id": "8-16",
"q": [
{
"t": "mc",
"p": "Quante soluzioni ha l'equazione?",
"o": [
"due",
"una",
"nessuna",
"tre"
],
"k": 0
},
{
"t": "mc",
"p": "Dove sono?",
"o": [
"una in $]e^{-2},1[$ e una in $]1,e^2[$",
"una in $]0,e^{-2}[$ e una in $]1,e^2[$",
"una in $]1,e[$ e una in $]e,e^2[$",
"una sola, in $]1,e^2[$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 17,
"level": 1,
"text": "<p>Trovare l'ordine di infinitesimo per $x\\to0$ e un infinitesimo equivalente della forma $c\\,x^\\alpha$:<br>(a) $2x^3-x^4$;  (b) $\\sin(x^2)$;  (c) $\\tan x-\\sin x$;  (d) $e^{x^2}-\\cos x$;  (e) $\\log(1+3x)-3x$;  (f) $\\sqrt{1+2x}-1-x$.</p>",
"steps": [
"<p>(a) $2x^3$, ordine $3$.</p>",
"<p>(b) $x^2$, ordine $2$.</p>",
"<p>(c) $\\tan x-\\sin x=\\tan x\\,(1-\\cos x)\\sim x\\cdot\\frac{x^2}2$: $\\frac{x^3}2$, ordine $3$.</p>",
"<p>(d) $\\bigl(1+x^2\\bigr)-\\bigl(1-\\frac{x^2}2\\bigr)+o(x^2)$: $\\frac32x^2$, ordine $2$.</p>",
"<p>(e) $-\\frac{(3x)^2}2=-\\frac92x^2$, ordine $2$.</p>",
"<p>(f) $(1+2x)^{1/2}=1+x-\\frac{(2x)^2}8+o(x^2)$: $-\\frac{x^2}2$, ordine $2$.</p>"
],
"sec": 5,
"id": "8-17",
"q": [
{
"t": "expr",
"r": "2x^3",
"p": "(a) l'infinitesimo equivalente:"
},
{
"t": "expr",
"r": "x^2",
"p": "(b)"
},
{
"t": "expr",
"r": "x^3/2",
"p": "(c)"
},
{
"t": "expr",
"r": "3x^2/2",
"p": "(d)"
},
{
"t": "expr",
"r": "-9x^2/2",
"p": "(e)"
},
{
"t": "expr",
"r": "-x^2/2",
"p": "(f)"
}
],
"mode": "scritta"
},
{
"n": 18,
"level": 1,
"text": "<p>Calcolare con i principi di sostituzione e di cancellazione: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }\\lim_{x\\to0}\\frac{\\sin2x+x^3}{\\tan3x-x^2};\\qquad \\text{(b) }\\lim_{x\\to0}\\frac{1-\\cos x}{x^2+x^3};\\qquad \\text{(c) }\\lim_{x\\to0}\\frac{e^x-1+4x^2}{\\log(1+5x)};\\\\\n\\text{(d) }\\lim_{x\\to+\\infty}\\frac{x^3+2^x}{3^x+x^5};\\qquad \\text{(e) }\\lim_{x\\to+\\infty}\\frac{\\sqrt x+x}{x+\\log x}.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) $\\frac{2x+o(x)}{3x+o(x)}\\to\\frac23$.</p>",
"<p>(b) $\\frac{\\frac{x^2}2+o(x^2)}{x^2+o(x^2)}\\to\\frac12$.</p>",
"<p>(c) $\\frac{x+o(x)}{5x+o(x)}\\to\\frac15$.</p>",
"<p>(d) Per gli infiniti si cancellano quelli di ordine inferiore: $\\frac{2^x}{3^x}=\\bigl(\\frac23\\bigr)^x\\to0$.</p>",
"<p>(e) $\\frac xx\\to1$.</p>"
],
"sec": 5,
"id": "8-18",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac23$",
"$\\frac32$",
"$0$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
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
"p": "(c)",
"o": [
"$\\frac15$",
"$5$",
"$\\frac45$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$0$",
"$1$",
"$\\frac23$",
"$+\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$1$",
"$0$",
"$2$",
"$+\\infty$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 19,
"level": 2,
"text": "<p>Vero o falso, per $x\\to0$? Giustificare.<br>(a) $o(x^3)\\cdot o(x^2)=o(x^5)$;  (b) $x^2+o(x)=o(x)$;  (c) $\\bigl(x+o(x)\\bigr)^2=x^2+o(x^2)$;<br>(d) se $f\\sim x$ e $g\\sim x$, allora $f-g=o(x)$;  (e) se $f\\sim x$ e $g\\sim x$, allora $f-g\\sim0$.</p>",
"steps": [
"<p>(a) Vero.</p>",
"<p>(b) Vero: $x^2=o(x)$, e $o(x)+o(x)=o(x)$.</p>",
"<p>(c) Vero: $x^2+2x\\,o(x)+o(x)^2=x^2+o(x^2)$.</p>",
"<p>(d) Vero: $f=x+o(x)$, $g=x+o(x)$, e la differenza è $o(x)$.</p>",
"<p>(e) Falso, anzi non ha senso: “$\\sim0$” non è definito. Da (d) si sa solo che $f-g$ è trascurabile rispetto a $x$, non il suo ordine: per saperlo servono altri termini dello sviluppo (è il motivo per cui la sostituzione nelle differenze è pericolosa).</p>"
],
"sec": 5,
"id": "8-19",
"q": [
{
"t": "mc",
"p": "(a) $o(x^3)\\cdot o(x^2)=o(x^5)$",
"o": [
"Vero",
"Falso: è $o(x^6)$",
"Falso: è $o(x^3)$",
"Falso: è $o(x^2)$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $x^2+o(x)=o(x)$",
"o": [
"Vero: $x^2=o(x)$",
"Falso: è $o(x^2)$",
"Falso: è $x^2+o(x)$ e non si semplifica",
"Falso: è $\\sim x^2$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) $\\bigl(x+o(x)\\bigr)^2=x^2+o(x^2)$",
"o": [
"Vero",
"Falso: è $x^2+o(x)$",
"Falso: è $x^2+2x\\,o(x)$ e non si semplifica",
"Falso: è $o(x^2)$"
],
"k": 0
},
{
"t": "mc",
"p": "(e) se $f\\sim x$ e $g\\sim x$, allora $f-g\\sim0$",
"o": [
"Falso: \"$\\sim0$\" non ha senso; si sa solo che $f-g=o(x)$",
"Vero: si sottraggono gli equivalenti",
"Vero, perché $x-x=0$",
"Falso: $f-g\\sim2x$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 20,
"level": 1,
"text": "<p>Scrivere il polinomio di Mac Laurin dell'ordine indicato:<br>(a) $e^{-x}$, ordine $4$;  (b) $\\sin2x$, ordine $5$;  (c) $\\log(1-x)$, ordine $3$;  (d) $\\dfrac1{1-x}$, ordine $4$;<br>(e) $\\cos(x^2)$, ordine $8$;  (f) $x\\,e^x$, ordine $3$.</p>",
"steps": [
"<p>(a) $1-x+\\frac{x^2}2-\\frac{x^3}6+\\frac{x^4}{24}$.</p>",
"<p>(b) $2x-\\frac{(2x)^3}6+\\frac{(2x)^5}{120}=2x-\\frac43x^3+\\frac4{15}x^5$.</p>",
"<p>(c) $-x-\\frac{x^2}2-\\frac{x^3}3$.</p>",
"<p>(d) $1+x+x^2+x^3+x^4$ (la somma geometrica di L2).</p>",
"<p>(e) $1-\\frac{x^4}2+\\frac{x^8}{24}$.</p>",
"<p>(f) $x\\bigl(1+x+\\frac{x^2}2\\bigr)=x+x^2+\\frac{x^3}2$.</p>"
],
"sec": 6,
"id": "8-20",
"q": [
{
"t": "expr",
"r": "1-x+x^2/2-x^3/6+x^4/24",
"p": "(a)"
},
{
"t": "expr",
"r": "2x-4x^3/3+4x^5/15",
"p": "(b)"
},
{
"t": "expr",
"r": "-x-x^2/2-x^3/3",
"p": "(c)",
"punti": [
-0.9,
-0.5,
-0.2,
0.1,
0.3,
0.6
]
},
{
"t": "expr",
"r": "1+x+x^2+x^3+x^4",
"p": "(d)"
},
{
"t": "expr",
"r": "1-x^4/2+x^8/24",
"p": "(e)"
},
{
"t": "expr",
"r": "x+x^2+x^3/2",
"p": "(f)"
}
],
"mode": "scritta"
},
{
"n": 21,
"level": 2,
"text": "<p>Scrivere il polinomio di Taylor con il centro e l'ordine indicati:<br>(a) $e^x$, centro $1$, ordine $2$;  (b) $\\dfrac1x$, centro $2$, ordine $3$;  (c) $\\sin x$, centro $\\frac\\pi2$, ordine $4$;<br>(d) $x^3$, centro $1$, ordine $3$. Che cosa si osserva in (d)?</p>",
"steps": [
"<p>(a) $e+e(x-1)+\\frac e2(x-1)^2$.</p>",
"<p>(b) $\\frac12-\\frac{x-2}4+\\frac{(x-2)^2}8-\\frac{(x-2)^3}{16}$.</p>",
"<p>(c) $1-\\frac12\\bigl(x-\\frac\\pi2\\bigr)^2+\\frac1{24}\\bigl(x-\\frac\\pi2\\bigr)^4$.</p>",
"<p>(d) $1+3(x-1)+3(x-1)^2+(x-1)^3$: sviluppando si ritrova esattamente $x^3$. Il polinomio di Taylor di ordine $n$ di un polinomio di grado $n$ è il polinomio stesso, scritto in potenze di $x-x_0$.</p>"
],
"sec": 6,
"id": "8-21",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$e+e(x-1)+\\frac e2(x-1)^2$",
"$1+x+\\frac{x^2}2$",
"$e+e(x-1)+e(x-1)^2$",
"$e+(x-1)+\\frac12(x-1)^2$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac12-\\frac{x-2}4+\\frac{(x-2)^2}8-\\frac{(x-2)^3}{16}$",
"$\\frac12+\\frac{x-2}4+\\frac{(x-2)^2}8+\\frac{(x-2)^3}{16}$",
"$\\frac12-\\frac{x-2}2+\\frac{(x-2)^2}2-\\frac{(x-2)^3}2$",
"$\\frac12-\\frac{x-2}4+\\frac{(x-2)^2}4-\\frac{(x-2)^3}{8}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$1-\\frac12\\bigl(x-\\frac\\pi2\\bigr)^2+\\frac1{24}\\bigl(x-\\frac\\pi2\\bigr)^4$",
"$x-\\frac{x^3}6$",
"$\\bigl(x-\\frac\\pi2\\bigr)-\\frac16\\bigl(x-\\frac\\pi2\\bigr)^3$",
"$1+\\frac12\\bigl(x-\\frac\\pi2\\bigr)^2+\\frac1{24}\\bigl(x-\\frac\\pi2\\bigr)^4$"
],
"k": 0
},
{
"t": "mc",
"p": "(d) Che cosa si ottiene?",
"o": [
"il polinomio stesso, $x^3$, scritto in potenze di $x-1$",
"$1+3(x-1)$: i termini successivi sono nulli",
"$x^3-1$",
"un polinomio diverso da $x^3$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 22,
"level": 2,
"text": "<p>Ricavare dagli sviluppi fondamentali (prodotti e sostituzioni) il polinomio di Mac Laurin:<br>(a) $e^x\\sin x$, ordine $3$;  (b) $e^{\\sin x}$, ordine $3$;  (c) $\\sqrt{1+x^2}$, ordine $4$;  (d) $\\log(\\cos x)$, ordine $4$.</p>",
"steps": [
"<p>(a) $\\bigl(1+x+\\frac{x^2}2\\bigr)\\bigl(x-\\frac{x^3}6\\bigr)$ fino a $x^3$: $x+x^2+\\frac{x^3}3$.</p>",
"<p>(b) Con $t=\\sin x=x-\\frac{x^3}6+o(x^3)$: $1+t+\\frac{t^2}2+\\frac{t^3}6=1+x+\\frac{x^2}2+0\\cdot x^3+o(x^3)$.</p>",
"<p>(c) $(1+t)^{1/2}$ con $t=x^2$: $1+\\frac{x^2}2-\\frac{x^4}8$.</p>",
"<p>(d) $\\log(1+t)$ con $t=\\cos x-1=-\\frac{x^2}2+\\frac{x^4}{24}+o(x^5)$: $t-\\frac{t^2}2=-\\frac{x^2}2+\\frac{x^4}{24}-\\frac{x^4}8=-\\frac{x^2}2-\\frac{x^4}{12}$.</p>"
],
"sec": 6,
"id": "8-22",
"q": [
{
"t": "expr",
"r": "x+x^2+x^3/3",
"p": "(a)"
},
{
"t": "expr",
"r": "1+x+x^2/2",
"p": "(b)"
},
{
"t": "expr",
"r": "1+x^2/2-x^4/8",
"p": "(c)"
},
{
"t": "expr",
"r": "-x^2/2-x^4/12",
"p": "(d)",
"punti": [
-1.3,
-0.9,
-0.4,
0.2,
0.7,
1.1
]
}
],
"mode": "scritta"
},
{
"n": 23,
"level": 2,
"text": "<p>Calcolare con gli sviluppi di Taylor: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }\\lim_{x\\to0}\\frac{e^x-1-x-\\frac{x^2}2}{x^3};\\qquad \\text{(b) }\\lim_{x\\to0}\\frac{\\sin x-x+\\frac{x^3}6}{x^5};\\qquad \\text{(c) }\\lim_{x\\to0}\\frac{x-\\sin x}{x-\\tan x};\\\\\n\\text{(d) }\\lim_{x\\to0}\\frac{\\log(1+x)-\\sin x}{x^2};\\qquad \\text{(e) }\\lim_{x\\to0}\\frac{\\cos x-1+\\frac{x^2}2}{x^2\\sin^2x};\\qquad \\text{(f) }\\lim_{x\\to0}\\frac{e^{x^2}-1-x^2}{(1-\\cos x)^2}.\n\\end{gather*}$$</span> Per (c) serve $\\tan x=x+\\frac{x^3}3+o(x^4)$.</p>",
"steps": [
"<p>(a) $\\frac{\\frac{x^3}6+o(x^3)}{x^3}\\to\\frac16$.</p>",
"<p>(b) $\\frac{\\frac{x^5}{120}+o(x^6)}{x^5}\\to\\frac1{120}$.</p>",
"<p>(c) $\\frac{\\frac{x^3}6+o(x^4)}{-\\frac{x^3}3+o(x^4)}\\to-\\frac12$.</p>",
"<p>(d) $\\frac{\\bigl(x-\\frac{x^2}2\\bigr)-x+o(x^2)}{x^2}\\to-\\frac12$.</p>",
"<p>(e) Numeratore $\\frac{x^4}{24}+o(x^5)$, denominatore $\\sim x^4$: $\\frac1{24}$.</p>",
"<p>(f) Numeratore $\\frac{x^4}2+o(x^4)$, denominatore $\\sim\\bigl(\\frac{x^2}2\\bigr)^2=\\frac{x^4}4$: il limite è $2$.</p>"
],
"sec": 6,
"id": "8-23",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac16$",
"$\\frac12$",
"$0$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac1{120}$",
"$\\frac16$",
"$0$",
"$-\\frac1{120}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$-\\frac12$",
"$\\frac12$",
"$1$",
"$-2$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$-\\frac12$",
"$0$",
"$\\frac12$",
"$-1$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$\\frac1{24}$",
"$0$",
"$\\frac12$",
"$-\\frac1{24}$"
],
"k": 0
},
{
"t": "mc",
"p": "(f)",
"o": [
"$2$",
"$\\frac12$",
"$1$",
"$4$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 24,
"level": 3,
"text": "<p>Calcolare, con la sostituzione $t=\\frac1x$:  (a) $\\displaystyle\\lim_{x\\to+\\infty}x^2\\Bigl(1-\\cos\\frac1x\\Bigr)$;  (b) $\\displaystyle\\lim_{x\\to+\\infty}\\Bigl(x-x^2\\log\\Bigl(1+\\frac1x\\Bigr)\\Bigr)$.</p>",
"steps": [
"<p>(a) $\\frac{1-\\cos t}{t^2}\\to\\frac12$.</p>",
"<p>(b) $\\frac1t-\\frac{\\log(1+t)}{t^2}=\\frac{t-\\log(1+t)}{t^2}=\\frac{\\frac{t^2}2+o(t^2)}{t^2}\\to\\frac12$.</p>"
],
"sec": 6,
"id": "8-24",
"q": [
{
"t": "mc",
"p": "(a)",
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
"p": "(b)",
"o": [
"$\\frac12$",
"$0$",
"$1$",
"$-\\frac12$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 25,
"level": 3,
"text": "<p>Determinare $a,b\\in\\R$ in modo che $\\displaystyle\\lim_{x\\to0}\\frac{\\log(1+x)-ax-bx^2}{x^3}$ sia finito, e calcolarlo.</p>",
"steps": [
"<p>Il numeratore è $(1-a)x-\\bigl(\\frac12+b\\bigr)x^2+\\frac{x^3}3+o(x^3)$: il limite è finito se e solo se $a=1$ e $b=-\\frac12$, e vale $\\frac13$.</p>"
],
"sec": 6,
"id": "8-25",
"q": [
{
"t": "tup",
"r": "(1, -1/2)",
"p": "$(a,b)=$"
},
{
"t": "num",
"r": "1/3",
"p": "il limite:"
}
],
"mode": "scritta"
},
{
"n": 26,
"level": 2,
"text": "<p>Stimare con il polinomio di Mac Laurin dell'ordine indicato, e confrontare con la calcolatrice:<br>(a) $e^{-0{,}1}$, con il polinomio di ordine $2$ di $e^x$;  (b) $\\log1{,}2$, con il polinomio di ordine $3$ di $\\log(1+x)$;<br>(c) $\\cos0{,}3$, con il polinomio di ordine $2$ e poi con quello di ordine $4$ di $\\cos x$.</p>",
"steps": [
"<p>(a) $1-0{,}1+0{,}005=0{,}905$, contro $0{,}904837\\ldots$</p>",
"<p>(b) $0{,}2-0{,}02+0{,}002\\overline6=0{,}182\\overline6$, contro $0{,}182322\\ldots$</p>",
"<p>(c) Ordine $2$: $1-0{,}045=0{,}955$; ordine $4$: $0{,}955+\\frac{0{,}0081}{24}=0{,}9553375$, contro $0{,}9553365\\ldots$: con due termini in più l'errore passa da $3\\cdot10^{-4}$ a $10^{-6}$.</p>"
],
"sec": 6,
"id": "8-26",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$0{,}905$",
"$0{,}9$",
"$0{,}9048$",
"$1{,}105$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$0{,}182\\overline6$",
"$0{,}18$",
"$0{,}1823$",
"$0{,}2$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) con l'ordine $2$ e con l'ordine $4$:",
"o": [
"$0{,}955$ e $0{,}9553375$",
"$0{,}955$ e $0{,}955$",
"$0{,}91$ e $0{,}9553375$",
"$1{,}045$ e $1{,}0453375$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 27,
"level": 1,
"text": "<p>Trovare i punti critici e classificarli con il segno di $f''$:<br>(a) $x^3-3x$;  (b) $x^2\\log x$;  (c) $x+\\dfrac1x$;  (d) $\\sin x+\\cos x$ su $]0,2\\pi[$.</p>",
"steps": [
"<p>(a) $f''(\\pm1)=\\pm6$: minimo locale $-2$ in $1$, massimo locale $2$ in $-1$.</p>",
"<p>(b) $x=e^{-1/2}$, $f''=2\\log x+3$ vale $2&gt;0$: minimo, $-\\frac1{2e}$.</p>",
"<p>(c) $x=\\pm1$, $f''=\\frac2{x^3}$: minimo locale $2$ in $1$, massimo locale $-2$ in $-1$ (il massimo locale è minore del minimo locale!).</p>",
"<p>(d) $x=\\frac\\pi4$, $f''=-\\sqrt2&lt;0$: massimo $\\sqrt2$; $x=\\frac{5\\pi}4$, $f''=\\sqrt2&gt;0$: minimo $-\\sqrt2$.</p>"
],
"sec": 7,
"id": "8-27",
"q": [
{
"t": "num",
"r": "1",
"p": "(a) il punto di minimo locale:"
},
{
"t": "num",
"r": "-1/(2e)",
"p": "(b) il valore del minimo:"
},
{
"t": "num",
"r": "-2",
"p": "(c) il valore del massimo locale:"
},
{
"t": "num",
"r": "sqrt(2)",
"p": "(d) il valore del massimo:"
}
],
"mode": "scritta"
},
{
"n": 28,
"level": 3,
"text": "<p>In $x_0=0$ la derivata prima delle funzioni seguenti si annulla. Usando lo sviluppo di Taylor, dire se in $0$ c'è un massimo, un minimo o nessuno dei due:<br>(a) $x\\sin x$;  (b) $e^x+e^{-x}-x^2$;  (c) $\\sin x-x$.</p>",
"steps": [
"<p>(a) $x\\sin x=x^2+o(x^2)$: vicino a $0$ è positiva, minimo (anche $f''(0)=2&gt;0$).</p>",
"<p>(b) $\\bigl(2+x^2+\\frac{x^4}{12}\\bigr)-x^2+o(x^4)=2+\\frac{x^4}{12}+o(x^4)$: minimo, anche se $f''(0)=0$.</p>",
"<p>(c) $\\sin x-x=-\\frac{x^3}6+o(x^3)$ cambia segno in $0$: né massimo né minimo (flesso a tangente orizzontale).</p>"
],
"sec": 7,
"id": "8-28",
"q": [
{
"t": "mc",
"p": "(a) $x\\sin x$",
"o": [
"minimo",
"massimo",
"né massimo né minimo"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $e^x+e^{-x}-x^2$",
"o": [
"minimo",
"massimo",
"né massimo né minimo"
],
"k": 0
},
{
"t": "mc",
"p": "(c) $\\sin x-x$",
"o": [
"né massimo né minimo",
"minimo",
"massimo"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 29,
"level": 2,
"text": "<p>Calcolare $\\displaystyle\\lim_{x\\to0}\\frac{2^x-3^x}x$ in due modi: con il teorema di de l'Hôpital e con gli sviluppi al primo ordine.</p>",
"steps": [
"<p>De l'Hôpital: $\\frac{2^x\\log2-3^x\\log3}1\\to\\log2-\\log3=\\log\\frac23$. Sviluppi: $a^x=e^{x\\log a}=1+x\\log a+o(x)$, quindi il numeratore è $x(\\log2-\\log3)+o(x)$, e il limite è $\\log\\frac23$.</p>"
],
"sec": 8,
"id": "8-29",
"q": [
{
"t": "num",
"r": "log(2/3)",
"p": "il limite:"
}
],
"mode": "scritta"
},
{
"n": 30,
"level": 3,
"text": "<p>Sia $g(x)=\\log(1+x)-x+\\dfrac{x^2}2$. (a) Dimostrare che $g(x)&gt;0$ per $x&gt;0$. (b) Trovare l'ordine di infinitesimo di $g$ per $x\\to0$ e il suo infinitesimo equivalente. (c) Dedurre che $\\log(1+x)&gt;x-\\dfrac{x^2}2$ per $x&gt;0$.</p>",
"steps": [
"<p>(a) $g(0)=0$ e $g'=\\frac1{1+x}-1+x=\\frac{x^2}{1+x}&gt;0$ per $x&gt;0$: $g$ è strettamente crescente su $[0,+\\infty[$.</p>",
"<p>(b) Dallo sviluppo di $\\log(1+x)$: $g=\\frac{x^3}3+o(x^3)$, ordine $3$.</p>",
"<p>(c) È la (a) riscritta.</p>"
],
"sec": 8,
"id": "8-30",
"q": [
{
"t": "mc",
"p": "(b) infinitesimo equivalente e ordine:",
"o": [
"$\\frac{x^3}3$, ordine $3$",
"$\\frac{x^2}2$, ordine $2$",
"$-\\frac{x^3}3$, ordine $3$",
"$\\frac{x^3}6$, ordine $3$"
],
"k": 0
}
],
"mode": "mc"
}
]);
