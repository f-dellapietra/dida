// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("3", [
{
"n": 1,
"level": 2,
"text": "<p>Una popolazione cresce del $10\\,\\%$ all'anno per tre anni consecutivi. Qual è l'aumento percentuale complessivo?</p>",
"steps": [
"<p>$1{,}1^{3}-1=33{,}1\\,\\%$ (non $30\\,\\%$).</p>"
],
"sec": 1,
"id": "3-1",
"q": [
{
"t": "num",
"r": "33.1",
"p": "aumento complessivo (in %):"
}
],
"mode": "scritta"
},
{
"n": 2,
"level": 2,
"text": "<p>Un suolo contiene $0{,}2$ ppm (in massa) di mercurio. Quanti grammi di mercurio sono contenuti in $5$ t di suolo?</p>",
"steps": [
"<p>$0{,}2\\cdot10^{-6}\\cdot5\\cdot10^{6}$ g $=1$ g.</p>"
],
"sec": 1,
"id": "3-2",
"q": [
{
"t": "mc",
"p": "Grammi di mercurio in $5$ t di suolo:",
"o": [
"$1$ g",
"$0{,}2$ g",
"$10$ g",
"$1$ kg"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 3,
"level": 2,
"text": "<p>Si vogliono preparare $400$ g di soluzione al $5\\,\\%$ m/m di cloruro di sodio. Quanti grammi di sale e quanti di acqua servono? Qual è la concentrazione se si aggiungono $100$ g di acqua?</p>",
"steps": [
"<p>$20$ g di sale e $380$ g di acqua; $\\frac{20}{500}=4\\,\\%$.</p>"
],
"sec": 1,
"id": "3-3",
"q": [
{
"t": "num",
"r": "20",
"p": "grammi di sale:"
},
{
"t": "num",
"r": "380",
"p": "grammi di acqua:"
},
{
"t": "num",
"r": "4",
"p": "concentrazione dopo l'aggiunta (in %):"
}
],
"mode": "scritta"
},
{
"n": 4,
"level": 3,
"text": "<p>Una specie aumenta del $50\\,\\%$ in un anno e diminuisce del $50\\,\\%$ l'anno successivo; un'altra diminuisce prima del $50\\,\\%$ e poi aumenta del $50\\,\\%$. Quale delle due si trova in una situazione migliore? Provare che un aumento del $p\\,\\%$ seguito da una diminuzione del $p\\,\\%$ produce sempre una diminuzione, e calcolarla.</p>",
"steps": [
"<p>La stessa: in entrambi i casi il fattore è $1{,}5\\cdot0{,}5=0{,}75$. In generale $(1+r)(1-r)-1=-r^{2}&lt;0$ per $r\\ne0$: si ha una diminuzione del $\\frac{p^{2}}{100}\\,\\%$ (per $p=50$: del $25\\,\\%$).</p>"
],
"sec": 1,
"id": "3-4",
"q": [
{
"t": "mc",
"p": "Quale delle due specie sta meglio?",
"o": [
"nessuna: il fattore complessivo è $0{,}75$ in entrambi i casi",
"la prima",
"la seconda",
"nessuna: entrambe tornano al valore iniziale"
],
"k": 0
},
{
"t": "mc",
"p": "Un aumento del $p\\,\\%$ seguito da una diminuzione del $p\\,\\%$ dà una diminuzione del:",
"o": [
"$\\frac{p^2}{100}\\,\\%$",
"$0\\,\\%$",
"$\\frac{p}{100}\\,\\%$",
"$2p\\,\\%$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 5,
"level": 1,
"text": "<p>Calcolare:  $\\log_2 16$;  $\\log_3 27$;  $\\log_{10}1000$;  $\\log_{10}0{,}01$;  $\\log_5 1$;  $\\log_7 7$.</p>",
"steps": [
"<p>$4$;  $3$;  $3$;  $-2$;  $0$;  $1$.</p>"
],
"sec": 2,
"id": "3-5",
"q": [
{
"t": "num",
"r": "4",
"p": "$\\log_2 16$:"
},
{
"t": "num",
"r": "3",
"p": "$\\log_3 27$:"
},
{
"t": "num",
"r": "3",
"p": "$\\log_{10}1000$:"
},
{
"t": "num",
"r": "-2",
"p": "$\\log_{10}0{,}01$:"
},
{
"t": "num",
"r": "0",
"p": "$\\log_5 1$:"
},
{
"t": "num",
"r": "1",
"p": "$\\log_7 7$:"
}
],
"mode": "scritta"
},
{
"n": 6,
"level": 1,
"text": "<p>Calcolare:  $\\log_2\\frac18$;  $\\log_9 3$;  $\\log_{1/3}9$;  $2^{\\log_2 5}$;  $\\log_{10}4+\\log_{10}25$;  $\\log_3 18-\\log_3 2$.</p>",
"steps": [
"<p>$-3$;  $\\frac12$;  $-2$;  $5$;  $\\log_{10}100=2$;  $\\log_3 9=2$.</p>"
],
"sec": 2,
"id": "3-6",
"q": [
{
"t": "mc",
"p": "$\\log_2\\frac18$:",
"o": [
"$-3$",
"$3$",
"$- \\frac{1}{3}$",
"$\\frac{1}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_9 3$:",
"o": [
"$\\frac{1}{2}$",
"$2$",
"$3$",
"$- \\frac{1}{2}$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_{1/3}9$:",
"o": [
"$-2$",
"$2$",
"$- \\frac{1}{2}$",
"$3$"
],
"k": 0
},
{
"t": "mc",
"p": "$2^{\\log_2 5}$:",
"o": [
"$5$",
"$2$",
"$10$",
"$32$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_{10}4+\\log_{10}25$:",
"o": [
"$2$",
"$100$",
"$\\log_{10}29$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_3 18-\\log_3 2$:",
"o": [
"$2$",
"$\\log_3 16$",
"$9$",
"$3$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 7,
"level": 1,
"text": "<p>Risolvere:  $2^x=32$;  $3^x=\\frac19$;  $10^x=0{,}001$;  $5^x=7$;  $\\log_2x=5$;  $\\log_{10}x=-2$.</p>",
"steps": [
"<p>$5$;  $-2$;  $-3$;  $x=\\log_57$;  $x=32$;  $x=0{,}01$.</p>"
],
"sec": 2,
"id": "3-7",
"q": [
{
"t": "num",
"r": "5",
"p": "$2^x=32$:"
},
{
"t": "num",
"r": "-2",
"p": "$3^x=\\frac19$:"
},
{
"t": "num",
"r": "-3",
"p": "$10^x=0{,}001$:"
},
{
"t": "num",
"r": "log(7)/log(5)",
"p": "$5^x=7$:"
},
{
"t": "num",
"r": "32",
"p": "$\\log_2x=5$:"
},
{
"t": "num",
"r": "0.01",
"p": "$\\log_{10}x=-2$:"
}
],
"mode": "scritta"
},
{
"n": 8,
"level": 2,
"text": "<p>Risolvere:  $2\\cdot3^x+1=19$;  $4^{x-1}=8$;  $7^{2x}=5$;  $\\log_3(2x-1)=2$;  $\\log_2x+\\log_2(x-2)=3$.</p>",
"steps": [
"<p>$3^x=9$, $x=2$;  $2^{2x-2}=2^3$, $x=\\frac52$;  $x=\\frac12\\log_75$;  $2x-1=9$, $x=5$;  con $x&gt;2$: $x(x-2)=8$, $x=4$ ($x=-2$ non rispetta la condizione).</p>"
],
"sec": 2,
"id": "3-8",
"q": [
{
"t": "mc",
"p": "$2\\cdot3^x+1=19$:",
"o": [
"$2$",
"$3$",
"$9$",
"$\\frac{1}{2}$"
],
"k": 0
},
{
"t": "mc",
"p": "$4^{x-1}=8$:",
"o": [
"$\\frac{5}{2}$",
"$3$",
"$2$",
"$\\frac{3}{2}$"
],
"k": 0
},
{
"t": "mc",
"p": "$7^{2x}=5$:",
"o": [
"$\\frac12\\log_75$",
"$2\\log_75$",
"$\\log_7\\frac52$",
"$\\frac5{14}$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_3(2x-1)=2$:",
"o": [
"$5$",
"$\\frac{7}{2}$",
"$\\frac{3}{2}$",
"$4$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_2x+\\log_2(x-2)=3$:",
"o": [
"$x=4$",
"$x=4$ oppure $x=-2$",
"$x=-2$",
"$x=5$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 9,
"level": 2,
"text": "<p>Quante cifre ha $2^{64}$, il numero (meno uno) dei chicchi della scacchiera? E $7^{20}$? ($\\log_{10}2\\approx0{,}3010$, $\\log_{10}7\\approx0{,}8451$.)</p>",
"steps": [
"<p>$64\\cdot0{,}3010\\approx19{,}26$: $20$ cifre. $20\\cdot0{,}8451\\approx16{,}90$: $17$ cifre.</p>"
],
"sec": 2,
"id": "3-9",
"q": [
{
"t": "num",
"r": "20",
"p": "cifre di $2^{64}$:"
},
{
"t": "num",
"r": "17",
"p": "cifre di $7^{20}$:"
}
],
"mode": "scritta"
},
{
"n": 10,
"level": 3,
"text": "<p>Una coltura batterica raddoppia ogni $3$ ore. Dopo quanto tempo è diventata $1000$ volte più numerosa? E se invece cresce del $25\\%$ ogni ora?</p>",
"steps": [
"<p>$2^{t/3}=1000$: $t=3\\log_21000=\\frac{9}{\\log_{10}2}\\approx29{,}9$ ore. Con $1{,}25^t=1000$: $t=\\frac{3}{\\log_{10}1{,}25}\\approx31{,}0$ ore.</p>"
],
"sec": 2,
"id": "3-10",
"q": [
{
"t": "mc",
"p": "Con il raddoppio ogni $3$ ore:",
"o": [
"$\\approx29{,}9$ ore",
"$\\approx10$ ore",
"$\\approx333$ ore",
"$1500$ ore"
],
"k": 0
},
{
"t": "mc",
"p": "Con la crescita del $25\\,\\%$ all'ora:",
"o": [
"$\\approx31{,}0$ ore",
"$4000$ ore",
"$\\approx27{,}6$ ore",
"$3$ ore"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 11,
"level": 1,
"text": "<p>Dati $A=(1,-2)$ e $B=(4,2)$, calcolare la distanza $AB$, il punto medio del segmento $AB$ e l'equazione della retta per $A$ e $B$, in forma esplicita e implicita.</p>",
"steps": [
"<p>$AB=\\sqrt{3^2+4^2}=5$; punto medio $(\\frac52,0)$; $m=\\frac43$, $y=\\frac43x-\\frac{10}3$, cioè $4x-3y-10=0$.</p>"
],
"sec": 3,
"id": "3-11",
"q": [
{
"t": "num",
"r": "5",
"p": "$AB$:"
},
{
"t": "tup",
"r": "(5/2, 0)",
"p": "punto medio:"
},
{
"t": "expr",
"r": "4/3 x - 10/3",
"p": "retta $AB$: $y=$"
}
],
"mode": "scritta"
},
{
"n": 12,
"level": 1,
"text": "<p>Scrivere l'equazione della retta per $P=(2,1)$ parallela alla retta $3x+y-4=0$, e quella della retta per $P$ perpendicolare a essa.</p>",
"steps": [
"<p>La retta data ha $m=-3$. Parallela: $y=-3x+7$. Perpendicolare: $m=\\frac13$, $y=\\frac13x+\\frac13$.</p>"
],
"sec": 3,
"id": "3-12",
"q": [
{
"t": "mc",
"p": "La parallela per $P$:",
"o": [
"$y=-3x+7$",
"$y=-3x+5$",
"$y=3x-5$",
"$y=\\frac13x+\\frac13$"
],
"k": 0
},
{
"t": "mc",
"p": "La perpendicolare per $P$:",
"o": [
"$y=\\frac13x+\\frac13$",
"$y=-\\frac13x+\\frac53$",
"$y=3x-5$",
"$y=-3x+7$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 13,
"level": 2,
"text": "<p>Riconoscere che $x^2+y^2-4x+6y-3=0$ è una circonferenza e trovarne centro e raggio. Il punto $(5,1)$ è interno o esterno?</p>",
"steps": [
"<p>Completando i quadrati, $(x-2)^2+(y+3)^2=16$: centro $(2,-3)$, raggio $4$. La distanza di $(5,1)$ dal centro è $\\sqrt{9+16}=5&gt;4$: il punto è esterno.</p>"
],
"sec": 3,
"id": "3-13",
"q": [
{
"t": "tup",
"r": "(2, -3)",
"p": "centro:"
},
{
"t": "num",
"r": "4",
"p": "raggio:"
},
{
"t": "num",
"r": "5",
"p": "distanza di $(5,1)$ dal centro:"
}
],
"mode": "scritta"
},
{
"n": 14,
"level": 2,
"text": "<p>Disegnare la regione del piano descritta dal sistema $y\\le2x+1$, $y\\ge0$, $x\\le2$, e calcolarne l'area.</p>",
"steps": [
"<p>È il triangolo di vertici $(-\\frac12,0)$, $(2,0)$, $(2,5)$; area $\\frac12\\cdot\\frac52\\cdot5=\\frac{25}4$.</p>"
],
"sec": 3,
"id": "3-14",
"q": [
{
"t": "mc",
"p": "L'area della regione è:",
"o": [
"$\\frac{25}4$",
"$\\frac{25}2$",
"$5$",
"$\\frac{15}2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 15,
"level": 2,
"text": "<p>L'acqua gela a $0\\,{}^\\circ$C, cioè $32\\,{}^\\circ$F, e bolle a $100\\,{}^\\circ$C, cioè $212\\,{}^\\circ$F. Sapendo che il legame fra le due scale è affine, scrivere $F$ in funzione di $C$, dire che cosa rappresenta il coefficiente angolare (con la sua unità di misura) e trovare la temperatura che ha lo stesso valore nelle due scale. Si tratta di una proporzionalità diretta?</p>",
"steps": [
"<p>$F=1{,}8\\,C+32$; il coefficiente angolare è $1{,}8\\ ^\\circ\\mathrm F$ per $^\\circ$C: un grado Celsius corrisponde a $1{,}8$ gradi Fahrenheit. $C=1{,}8C+32$ dà $C=-40$. Non è una proporzionalità diretta, perché $q=32\\ne0$: raddoppiare i gradi Celsius non raddoppia i Fahrenheit.</p>"
],
"sec": 3,
"id": "3-15",
"q": [
{
"t": "num",
"r": "1.8",
"p": "coefficiente angolare (°F per °C):"
},
{
"t": "num",
"r": "32",
"p": "termine noto:"
},
{
"t": "num",
"r": "-40",
"p": "temperatura con lo stesso valore:"
}
],
"mode": "scritta"
},
{
"n": 16,
"level": 3,
"text": "<p>Per quali valori di $k$ la retta $y=kx$ interseca la circonferenza di centro $(4,0)$ e raggio $2$?</p>",
"steps": [
"<p>Sostituendo in $(x-4)^2+y^2=4$: $(1+k^2)x^2-8x+12=0$, che ha soluzioni reali se e solo se $\\frac\\Delta4=16-12(1+k^2)\\ge0$, cioè $k^2\\le\\frac13$: $-\\frac{1}{\\sqrt3}\\le k\\le\\frac1{\\sqrt3}$. Per $k=\\pm\\frac1{\\sqrt3}$ la retta è tangente.</p>"
],
"sec": 3,
"id": "3-16",
"q": [
{
"t": "mc",
"p": "La retta $y=kx$ interseca la circonferenza per:",
"o": [
"$-\\frac1{\\sqrt3}\\le k\\le\\frac1{\\sqrt3}$",
"$-\\frac1{\\sqrt3}&lt;k&lt;\\frac1{\\sqrt3}$",
"$-\\sqrt3\\le k\\le\\sqrt3$",
"$k\\le-\\frac1{\\sqrt3}$ oppure $k\\ge\\frac1{\\sqrt3}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 17,
"level": 1,
"text": "<p>Determinare il dominio di <span class=\"dm\">$$f(x)=\\frac{\\sqrt{x-2}}{x-5},\\qquad g(x)=\\frac1{x^2-4x+3},\\qquad h(x)=\\sqrt{4-x^2},\\qquad k(x)=\\sqrt{x^2-x-6}.$$</span></p>",
"steps": [
"<p>$f$: $[2,5[\\,\\cup\\,]5,+\\infty[$;  $g$: $\\R\\setminus\\{1,3\\}$;  $h$: $[-2,2]$;  $k$: $]-\\infty,-2]\\cup[3,+\\infty[$.</p>"
],
"sec": 4,
"id": "3-17",
"q": [
{
"t": "set",
"r": "[2, 5[ U ]5, +inf[",
"p": "$f$:"
},
{
"t": "set",
"r": "]-inf, 1[ U ]1, 3[ U ]3, +inf[",
"p": "$g$:"
},
{
"t": "set",
"r": "[-2, 2]",
"p": "$h$:"
},
{
"t": "set",
"r": "]-inf, -2] U [3, +inf[",
"p": "$k$:"
}
],
"mode": "scritta"
},
{
"n": 18,
"level": 1,
"text": "<p>Quante sono le funzioni da $A=\\{a,b,c\\}$ in $B=\\{1,2\\}$? Quante sono suriettive? Quante iniettive? E da $B$ in $A$?</p>",
"steps": [
"<p>Da $A$ in $B$: $2^3=8$ funzioni, di cui $8-2=6$ suriettive (si tolgono le due costanti) e nessuna iniettiva. Da $B$ in $A$: $3^2=9$ funzioni, di cui $3\\cdot2=6$ iniettive e nessuna suriettiva.</p>"
],
"sec": 4,
"id": "3-18",
"q": [
{
"t": "mc",
"p": "Le funzioni da $A$ in $B$ sono:",
"o": [
"$8$",
"$6$",
"$9$",
"$5$"
],
"k": 0
},
{
"t": "mc",
"p": "Di queste, le suriettive sono:",
"o": [
"$6$",
"$8$",
"$2$",
"$4$"
],
"k": 0
},
{
"t": "mc",
"p": "Le iniettive da $A$ in $B$ sono:",
"o": [
"$0$",
"$6$",
"$8$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "Le funzioni da $B$ in $A$ sono:",
"o": [
"$9$",
"$8$",
"$6$",
"$5$"
],
"k": 0
},
{
"t": "mc",
"p": "Di queste, le iniettive sono:",
"o": [
"$6$",
"$9$",
"$3$",
"$0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 19,
"level": 2,
"text": "<p>Sia $f(x)=x^2-2x$, $x\\in\\R$. (a) Determinare l'immagine di $f$. (b) Determinare le controimmagini $f^{-1}(\\{3\\})$ e $f^{-1}([0,3])$. (c) $f$ è iniettiva? (d) Su quale semiretta $f$ è strettamente crescente? Scrivere l'inversa della restrizione di $f$ a quella semiretta.</p>",
"steps": [
"<p>(a) $f(x)=(x-1)^2-1$: immagine $[-1,+\\infty[$.</p>",
"<p>(b) $x^2-2x=3$: $\\{-1,3\\}$; $0\\le x^2-2x\\le3$: $[-1,0]\\cup[2,3]$.</p>",
"<p>(c) No: $f(-1)=f(3)$.</p>",
"<p>(d) Su $[1,+\\infty[$; da $y=(x-1)^2-1$ con $x\\ge1$ si ricava $x=1+\\sqrt{y+1}$, quindi l'inversa è $y\\mapsto1+\\sqrt{1+y}$, definita su $[-1,+\\infty[$.</p>"
],
"sec": 4,
"id": "3-19",
"q": [
{
"t": "set",
"r": "[-1, +inf[",
"p": "(a) immagine:"
},
{
"t": "fin",
"r": "{-1, 3}",
"p": "(b) $f^{-1}(\\{3\\})$:"
},
{
"t": "set",
"r": "[-1, 0] U [2, 3]",
"p": "(b) $f^{-1}([0,3])$:"
},
{
"t": "expr",
"r": "1+sqrt(1+y)",
"p": "(d) l'inversa della restrizione a $[1,+\\infty[$: $y\\mapsto$",
"var": "y"
}
],
"mode": "scritta"
},
{
"n": 20,
"level": 2,
"text": "<p>Dire quali delle seguenti funzioni sono pari, quali dispari, quali né pari né dispari: <span class=\"dm\">$$x^3-x,\\qquad x^2+|x|,\\qquad x^2+x,\\qquad \\frac{x^2+1}{x},\\qquad |x-1| .$$</span></p>",
"steps": [
"<p>Dispari; pari; né l'una né l'altra ($f(1)=2$, $f(-1)=0$); dispari; né l'una né l'altra ($f(1)=0$, $f(-1)=2$).</p>"
],
"sec": 4,
"id": "3-20",
"q": [
{
"t": "mc",
"p": "$x^3-x$:",
"o": [
"dispari",
"pari",
"né pari né dispari"
],
"k": 0
},
{
"t": "mc",
"p": "$x^2+|x|$:",
"o": [
"pari",
"dispari",
"né pari né dispari"
],
"k": 0
},
{
"t": "mc",
"p": "$x^2+x$:",
"o": [
"né pari né dispari",
"pari",
"dispari"
],
"k": 0
},
{
"t": "mc",
"p": "$\\frac{x^2+1}x$:",
"o": [
"dispari",
"pari",
"né pari né dispari"
],
"k": 0
},
{
"t": "mc",
"p": "$|x-1|$:",
"o": [
"né pari né dispari",
"pari",
"dispari"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 21,
"level": 2,
"text": "<p>Siano $f(x)=x^2$ e $g(x)=\\sqrt{x-1}$. Scrivere $g\\circ f$ e $f\\circ g$, con i rispettivi domini.</p>",
"steps": [
"<p>$(g\\circ f)(x)=\\sqrt{x^2-1}$, definita per $x\\le-1$ oppure $x\\ge1$. $(f\\circ g)(x)=(\\sqrt{x-1})^2=x-1$, ma definita solo per $x\\ge1$: non è la funzione $x-1$ su tutto $\\R$.</p>"
],
"sec": 4,
"id": "3-21",
"q": [
{
"t": "expr",
"r": "sqrt(x^2-1)",
"p": "$(g\\circ f)(x)=$"
},
{
"t": "set",
"r": "]-inf, -1] U [1, +inf[",
"p": "dominio di $g\\circ f$:"
},
{
"t": "expr",
"r": "x-1",
"p": "$(f\\circ g)(x)=$"
},
{
"t": "set",
"r": "[1, +inf[",
"p": "dominio di $f\\circ g$:"
}
],
"mode": "scritta"
},
{
"n": 22,
"level": 3,
"text": "<p>Sia $f(x)=\\dfrac{x}{1+|x|}$, $x\\in\\R$. (a) Dimostrare che $f$ è dispari. (b) Scrivendo $f(x)=1-\\frac1{1+x}$ per $x\\ge0$, dimostrare che $f$ è strettamente crescente su $[0,+\\infty[$, e dedurre che lo è su tutto $\\R$. (c) Determinare l'immagine, il suo estremo superiore e inferiore; sono massimo e minimo? (d) Scrivere l'inversa.</p>",
"steps": [
"<p>(a) $f(-x)=\\frac{-x}{1+|x|}=-f(x)$.</p>",
"<p>(b) Se $0\\le x_1&lt;x_2$, allora $1+x_1&lt;1+x_2$, $\\frac1{1+x_1}&gt;\\frac1{1+x_2}$ e $f(x_1)&lt;f(x_2)$; per la disparità $f$ è strettamente crescente anche su $]-\\infty,0]$, e i valori sono negativi a sinistra di $0$ e positivi a destra, quindi lo è su $\\R$.</p>",
"<p>(c) Su $[0,+\\infty[$ l'immagine è $[0,1[$ (per $y\\in[0,1[$ si risolve $1-\\frac1{1+x}=y$ con $x=\\frac{y}{1-y}$); per disparità l'immagine è $]-1,1[$, con $\\sup=1$ e $\\inf=-1$, che non sono massimo né minimo.</p>",
"<p>(d) $f^{-1}(y)=\\dfrac{y}{1-|y|}$, per $y\\in\\,]-1,1[$.</p>"
],
"sec": 4,
"id": "3-22",
"q": [
{
"t": "mc",
"p": "(c) L'immagine di $f$ è:",
"o": [
"$]-1,1[$",
"$[-1,1]$",
"$\\mathbb R$",
"$[0,1[$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) Estremo superiore e inferiore:",
"o": [
"$\\sup=1$, $\\inf=-1$, e non sono massimo né minimo",
"$\\max=1$, $\\min=-1$",
"$\\sup=1$, $\\inf=0$",
"$\\sup=+\\infty$, $\\inf=-\\infty$"
],
"k": 0
},
{
"t": "mc",
"p": "(d) L'inversa è $f^{-1}(y)=$",
"o": [
"$\\dfrac{y}{1-|y|}$",
"$\\dfrac{y}{1+|y|}$",
"$\\dfrac{1-|y|}{y}$",
"$\\dfrac{1+|y|}{y}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 23,
"level": 1,
"text": "<p>Ordinare, senza calcolatrice, i numeri $x^{-1}$, $x^{1/3}$, $x^{3/2}$, $x^2$ per $x=\\frac12$ e per $x=2$.</p>",
"steps": [
"<p>Per $x=\\frac12$: $x^2&lt;x^{3/2}&lt;x^{1/3}&lt;x^{-1}$ (cioè $0{,}25&lt;0{,}35&lt;0{,}79&lt;2$). Per $x=2$: $x^{-1}&lt;x^{1/3}&lt;x^{3/2}&lt;x^2$ (cioè $0{,}5&lt;1{,}26&lt;2{,}83&lt;4$). Per $x&lt;1$ vince l'esponente minore, per $x&gt;1$ il maggiore.</p>"
],
"sec": 5,
"id": "3-23",
"q": [
{
"t": "mc",
"p": "Per $x=\\frac12$:",
"o": [
"$x^2&lt;x^{3/2}&lt;x^{1/3}&lt;x^{-1}$",
"$x^{-1}&lt;x^{1/3}&lt;x^{3/2}&lt;x^2$",
"$x^{3/2}&lt;x^2&lt;x^{1/3}&lt;x^{-1}$",
"$x^2&lt;x^{1/3}&lt;x^{3/2}&lt;x^{-1}$"
],
"k": 0
},
{
"t": "mc",
"p": "Per $x=2$:",
"o": [
"$x^{-1}&lt;x^{1/3}&lt;x^{3/2}&lt;x^2$",
"$x^2&lt;x^{3/2}&lt;x^{1/3}&lt;x^{-1}$",
"$x^{-1}&lt;x^{3/2}&lt;x^{1/3}&lt;x^2$",
"$x^{1/3}&lt;x^{-1}&lt;x^{3/2}&lt;x^2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 24,
"level": 2,
"text": "<p>Risolvere, ricordando il dominio di ciascuna potenza:  $x^{3/2}\\le8$;  $x^{-2}&gt;4$;  $x^{1/3}&gt;2$ (con $x&gt;0$);  $x^{-1/2}\\ge3$.</p>",
"steps": [
"<p>$[0,4]$;  $x^2&lt;\\frac14$ con $x\\ne0$: $]-\\frac12,0[\\,\\cup\\,]0,\\frac12[$;  $x&gt;8$;  $x&gt;0$ e $\\sqrt x\\le\\frac13$: $]0,\\frac19]$.</p>"
],
"sec": 5,
"id": "3-24",
"q": [
{
"t": "set",
"r": "[0, 4]",
"p": "$x^{3/2}\\le8$:"
},
{
"t": "set",
"r": "]-1/2, 0[ U ]0, 1/2[",
"p": "$x^{-2}&gt;4$:"
},
{
"t": "set",
"r": "]8, +inf[",
"p": "$x^{1/3}&gt;2$ (con $x&gt;0$):"
},
{
"t": "set",
"r": "]0, 1/9]",
"p": "$x^{-1/2}\\ge3$:"
}
],
"mode": "scritta"
},
{
"n": 25,
"level": 1,
"text": "<p>Risolvere:  $\\sqrt{x-1}=3$;  $\\sqrt{2x+3}=x$;  $\\sqrt{x+5}=x-1$.</p>",
"steps": [
"<p>$x=10$;  con $x\\ge0$: $x^2-2x-3=0$, $x=3$ ($x=-1$ va scartata);  con $x\\ge1$: $x^2-3x-4=0$, $x=4$ ($x=-1$ va scartata).</p>"
],
"sec": 6,
"id": "3-25",
"q": [
{
"t": "fin",
"r": "{10}",
"p": "$\\sqrt{x-1}=3$:"
},
{
"t": "fin",
"r": "{3}",
"p": "$\\sqrt{2x+3}=x$:"
},
{
"t": "fin",
"r": "{4}",
"p": "$\\sqrt{x+5}=x-1$:"
}
],
"mode": "scritta"
},
{
"n": 26,
"level": 1,
"text": "<p>Risolvere:  $\\sqrt{x+2}&lt;3$;  $\\sqrt{3-x}\\ge2$;  $\\sqrt{x^2-1}&gt;0$;  $\\sqrt{x-4}\\ge-1$.</p>",
"steps": [
"<p>$0\\le x+2&lt;9$: $[-2,7[$;  $3-x\\ge4$: $x\\le-1$;  $x^2-1&gt;0$: $x&lt;-1$ oppure $x&gt;1$;  il secondo membro è negativo, quindi basta la condizione di esistenza: $x\\ge4$.</p>"
],
"sec": 6,
"id": "3-26",
"q": [
{
"t": "mc",
"p": "$\\sqrt{x+2}&lt;3$:",
"o": [
"$[-2,7[$",
"$x&lt;7$",
"$]-2,7[$",
"$[-2,1[$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{3-x}\\ge2$:",
"o": [
"$x\\le-1$",
"$-1\\le x\\le3$",
"$x\\le3$",
"$x\\ge-1$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{x^2-1}&gt;0$:",
"o": [
"$x&lt;-1$ oppure $x&gt;1$",
"$x\\le-1$ oppure $x\\ge1$",
"$\\mathbb R$",
"$x&gt;1$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{x-4}\\ge-1$:",
"o": [
"$x\\ge4$",
"nessuna soluzione",
"$x\\ge5$",
"$4\\le x\\le5$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 27,
"level": 2,
"text": "<p>Risolvere:  $\\sqrt{x+3}\\le x+1$;  $\\sqrt{x^2-3x}&lt;x-1$.</p>",
"steps": [
"<p>Prima: $x\\ge-3$, $x\\ge-1$ e $x+3\\le x^2+2x+1$, cioè $x^2+x-2\\ge0$ ($x\\le-2$ o $x\\ge1$): $[1,+\\infty[$.  Seconda: $x\\le0$ o $x\\ge3$; $x&gt;1$; $x^2-3x&lt;x^2-2x+1$, cioè $x&gt;-1$: $[3,+\\infty[$.</p>"
],
"sec": 6,
"id": "3-27",
"q": [
{
"t": "set",
"r": "[1, +inf[",
"p": "$\\sqrt{x+3}\\le x+1$:"
},
{
"t": "set",
"r": "[3, +inf[",
"p": "$\\sqrt{x^2-3x}&lt;x-1$:"
}
],
"mode": "scritta"
},
{
"n": 28,
"level": 2,
"text": "<p>Risolvere:  $\\sqrt{x^2-4}\\ge x-1$;  $\\sqrt{5-x}&gt;x+1$.</p>",
"steps": [
"<p>Prima. Sistema con $x-1&lt;0$: $x&lt;1$ e $x^2\\ge4$, cioè $x\\le-2$. Sistema con $x-1\\ge0$: $x^2-4\\ge x^2-2x+1$, cioè $x\\ge\\frac52$. Soluzione: $]-\\infty,-2]\\cup[\\frac52,+\\infty[$.  Seconda. Sistema con $x+1&lt;0$: $x&lt;-1$ (e $x\\le5$). Sistema con $x+1\\ge0$: $5-x&gt;x^2+2x+1$, cioè $x^2+3x-4&lt;0$, $-4&lt;x&lt;1$, quindi $-1\\le x&lt;1$. Soluzione: $]-\\infty,1[$.</p>"
],
"sec": 6,
"id": "3-28",
"q": [
{
"t": "mc",
"p": "$\\sqrt{x^2-4}\\ge x-1$:",
"o": [
"$]-\\infty,-2]\\cup\\bigl[\\frac52,+\\infty\\bigr[$",
"$\\bigl[\\frac52,+\\infty\\bigr[$",
"$]-\\infty,-2]\\cup[2,+\\infty[$",
"$]-\\infty,1[$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{5-x}&gt;x+1$:",
"o": [
"$]-\\infty,1[$",
"$[-1,1[$",
"$]-4,1[$",
"$]-\\infty,5]$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 29,
"level": 2,
"text": "<p>In acque basse la velocità di propagazione di un'onda è $v=\\sqrt{gh}$, dove $h$ è la profondità e $g\\approx9{,}8$ m/s$^2$. Per quali profondità la velocità è almeno $5$ m/s? Verificare che la formula è dimensionalmente corretta.</p>",
"steps": [
"<p>$gh\\ge25$: $h\\ge\\frac{25}{9{,}8}\\approx2{,}6$ m. $gh$ ha dimensioni $LT^{-2}\\cdot L=L^2T^{-2}$, e la sua radice $LT^{-1}$ è una velocità.</p>"
],
"sec": 6,
"id": "3-29",
"q": [
{
"t": "num",
"r": "25/9.8",
"p": "profondità minima (m, una cifra decimale):",
"tol": 0.05
}
],
"mode": "scritta"
},
{
"n": 30,
"level": 3,
"text": "<p>Risolvere $\\sqrt{2x-x^2}\\ge x-1$, e interpretare il risultato graficamente, riconoscendo nel grafico di $\\sqrt{2x-x^2}$ una semicirconferenza.</p>",
"steps": [
"<p>Condizione: $0\\le x\\le2$. Sistema con $x&lt;1$: $0\\le x&lt;1$. Sistema con $x\\ge1$: $2x-x^2\\ge x^2-2x+1$, cioè $2x^2-4x+1\\le0$, $1-\\frac{\\sqrt2}2\\le x\\le1+\\frac{\\sqrt2}2$, quindi $1\\le x\\le1+\\frac{\\sqrt2}2$. Soluzione: $[0,1+\\frac{\\sqrt2}2]$. Graficamente: $y=\\sqrt{2x-x^2}$ è la semicirconferenza superiore di $(x-1)^2+y^2=1$, e la retta $y=x-1$ la incontra nel punto di ascissa $1+\\frac{\\sqrt2}2$ (a $45^\\circ$ dal centro); a sinistra di quel punto la semicirconferenza sta sopra la retta.</p>"
],
"sec": 6,
"id": "3-30",
"q": [
{
"t": "mc",
"p": "$\\sqrt{2x-x^2}\\ge x-1$:",
"o": [
"$\\bigl[0,1+\\frac{\\sqrt2}2\\bigr]$",
"$[0,2]$",
"$\\bigl[1-\\frac{\\sqrt2}2,1+\\frac{\\sqrt2}2\\bigr]$",
"$[0,1[$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 31,
"level": 2,
"text": "<p>Risolvere, scrivendo le condizioni necessarie: <span class=\"dm\">$$\\sqrt{x+3}=x-3,\\qquad \\sqrt{2x+1}\\le3,\\qquad \\sqrt{x^2-x-2}&gt;x-3 .$$</span></p>",
"steps": [
"<p>Prima: $x\\ge3$ e $x+3=(x-3)^2$, cioè $x^2-7x+6=0$: $x=6$ (la soluzione $x=1$ va scartata). Seconda: $0\\le2x+1\\le9$: $[-\\frac12,4]$. Terza: primo sistema $x^2-x-2\\ge0$ e $x&lt;3$, cioè $x\\le-1$ oppure $2\\le x&lt;3$; secondo sistema $x\\ge3$ e $x^2-x-2&gt;(x-3)^2$, cioè $x&gt;\\frac{11}5$, quindi $x\\ge3$. Unendo: $]-\\infty,-1]\\cup[2,+\\infty[$.</p>"
],
"sec": 6,
"id": "3-31",
"q": [
{
"t": "fin",
"r": "{6}",
"p": "$\\sqrt{x+3}=x-3$:"
},
{
"t": "set",
"r": "[-1/2, 4]",
"p": "$\\sqrt{2x+1}\\le3$:"
},
{
"t": "set",
"r": "]-inf, -1] U [2, +inf[",
"p": "$\\sqrt{x^2-x-2}&gt;x-3$:"
}
],
"mode": "scritta"
},
{
"n": 32,
"level": 3,
"text": "<p>Risolvere $\\sqrt{x}+\\sqrt{x-3}&gt;3$ e $\\dfrac{|x-1|-3}{\\sqrt x-1}&gt;0$.</p>",
"steps": [
"<p>Prima: condizione $x\\ge3$; si scrive $\\sqrt{x-3}&gt;3-\\sqrt x$: se $3-\\sqrt x&lt;0$ (cioè $x&gt;9$) è vera; altrimenti si eleva: $x-3&gt;9-6\\sqrt x+x$, cioè $\\sqrt x&gt;2$, $x&gt;4$. Soluzione: $x&gt;4$. Seconda: condizioni $x\\ge0$, $x\\ne1$. Numeratore positivo per $x&gt;4$ (con $x\\ge0$), denominatore positivo per $x&gt;1$. Caso $(+/+)$: $x&gt;4$; caso $(-/-)$: $0\\le x&lt;1$. Soluzione: $[0,1[\\,\\cup\\,]4,+\\infty[$.</p>"
],
"sec": 6,
"id": "3-32",
"q": [
{
"t": "mc",
"p": "$\\sqrt{x}+\\sqrt{x-3}&gt;3$:",
"o": [
"$x&gt;4$",
"$x&gt;9$",
"$x\\ge3$",
"$3\\le x&lt;4$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\dfrac{|x-1|-3}{\\sqrt x-1}&gt;0$:",
"o": [
"$[0,1[\\,\\cup\\,]4,+\\infty[$",
"$]4,+\\infty[$",
"$]1,4[$",
"$]-\\infty,-2[\\,\\cup\\,]4,+\\infty[$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 33,
"level": 1,
"text": "<p>Disegnare i grafici di $2^x$, $(\\frac13)^x$, $\\log_3x$, $\\log_{1/2}x$, indicando dominio, immagine, monotonia e i punti di coordinate intere più evidenti.</p>",
"steps": [
"<p>$2^x$: $\\R$, $]0,+\\infty[$, crescente, per $(0,1)$ e $(1,2)$. $(\\frac13)^x$: $\\R$, $]0,+\\infty[$, decrescente, per $(0,1)$ e $(-1,3)$. $\\log_3x$: $]0,+\\infty[$, $\\R$, crescente, per $(1,0)$ e $(3,1)$. $\\log_{1/2}x$: $]0,+\\infty[$, $\\R$, decrescente, per $(1,0)$ e $(2,-1)$.</p>"
],
"sec": 7,
"id": "3-33",
"q": [
{
"t": "mc",
"p": "$\\bigl(\\frac13\\bigr)^x$:",
"o": [
"decrescente, immagine $]0,+\\infty[$, passa per $(-1,3)$",
"crescente, immagine $]0,+\\infty[$, passa per $(1,3)$",
"decrescente, immagine $\\mathbb R$, passa per $(-1,3)$",
"decrescente, immagine $]0,+\\infty[$, passa per $(3,-1)$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_{1/2}x$:",
"o": [
"dominio $]0,+\\infty[$, decrescente, passa per $(2,-1)$",
"dominio $]0,+\\infty[$, crescente, passa per $(2,-1)$",
"dominio $\\mathbb R$, decrescente, passa per $(2,-1)$",
"dominio $]0,+\\infty[$, decrescente, passa per $(-1,2)$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 34,
"level": 1,
"text": "<p>Determinare il dominio di:  $\\log_2(x-3)$;  $\\log(x^2-1)$;  $\\log_{10}\\dfrac{x-1}{x+2}$;  $\\sqrt{2^x-4}$;  $\\dfrac1{\\log x}$.</p>",
"steps": [
"<p>$x&gt;3$;  $x&lt;-1$ oppure $x&gt;1$;  $x&lt;-2$ oppure $x&gt;1$;  $2^x\\ge4$, cioè $x\\ge2$;  $x&gt;0$ e $x\\ne1$.</p>"
],
"sec": 7,
"id": "3-34",
"q": [
{
"t": "set",
"r": "]3, +inf[",
"p": "$\\log_2(x-3)$:"
},
{
"t": "set",
"r": "]-inf, -1[ U ]1, +inf[",
"p": "$\\log(x^2-1)$:"
},
{
"t": "set",
"r": "]-inf, -2[ U ]1, +inf[",
"p": "$\\log_{10}\\frac{x-1}{x+2}$:"
},
{
"t": "set",
"r": "[2, +inf[",
"p": "$\\sqrt{2^x-4}$:"
},
{
"t": "set",
"r": "]0, 1[ U ]1, +inf[",
"p": "$\\frac1{\\log x}$:"
}
],
"mode": "scritta"
},
{
"n": 35,
"level": 2,
"text": "<p>Senza calcolatrice: (a) stabilire il segno di $\\log_20{,}7$, $\\log_{0{,}3}0{,}2$, $\\log_{1/2}5$, $\\log_75$; (b) stabilire quale è maggiore fra $2^{\\sqrt3}$ e $2^{1{,}7}$, e fra $0{,}4^{-1}$ e $0{,}4^{-2}$.</p>",
"steps": [
"<p>(a) Negativo, positivo, negativo, positivo: con base maggiore di $1$ il logaritmo è positivo se e solo se l'argomento è maggiore di $1$; con base minore di $1$ il contrario.</p>",
"<p>(b) $\\sqrt3&gt;1{,}7$ (perché $3&gt;2{,}89$) e la base è maggiore di $1$: $2^{\\sqrt3}&gt;2^{1{,}7}$. La base $0{,}4$ è minore di $1$ e $-2&lt;-1$: $0{,}4^{-2}&gt;0{,}4^{-1}$ (infatti $6{,}25&gt;2{,}5$).</p>"
],
"sec": 7,
"id": "3-35",
"q": [
{
"t": "mc",
"p": "(a) I segni di $\\log_20{,}7$, $\\log_{0{,}3}0{,}2$, $\\log_{1/2}5$, $\\log_75$:",
"o": [
"$-$, $+$, $-$, $+$",
"$-$, $-$, $-$, $+$",
"$+$, $+$, $-$, $+$",
"$-$, $-$, $+$, $+$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) Fra $2^{\\sqrt3}$ e $2^{1{,}7}$:",
"o": [
"$2^{\\sqrt3}&gt;2^{1{,}7}$",
"$2^{\\sqrt3}&lt;2^{1{,}7}$",
"sono uguali"
],
"k": 0
},
{
"t": "mc",
"p": "(b) Fra $0{,}4^{-1}$ e $0{,}4^{-2}$:",
"o": [
"$0{,}4^{-2}&gt;0{,}4^{-1}$",
"$0{,}4^{-2}&lt;0{,}4^{-1}$",
"sono uguali"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 36,
"level": 2,
"text": "<p>Sia $f(x)=\\log(x^2+1)$. Determinare dominio, segno e simmetrie. Su quali intervalli è crescente? Qual è il minimo? (Suggerimento: $f$ è composta di $x^2+1$ e di $\\log$.)</p>",
"steps": [
"<p>Dominio $\\R$; $f(x)\\ge0$, con $f(x)=0$ solo per $x=0$; pari. Su $[0,+\\infty[$ la funzione $x^2+1$ è strettamente crescente e $\\log$ anche, quindi la composta è strettamente crescente; per parità è strettamente decrescente su $]-\\infty,0]$. Il minimo è $0$, in $x=0$; l'immagine è $[0,+\\infty[$.</p>"
],
"sec": 7,
"id": "3-36",
"q": [
{
"t": "set",
"r": "[0, +inf[",
"p": "immagine di $f$:"
},
{
"t": "num",
"r": "0",
"p": "valore minimo:"
},
{
"t": "set",
"r": "[0, +inf[",
"p": "$f$ è crescente su:"
}
],
"mode": "scritta"
},
{
"n": 37,
"level": 1,
"text": "<p>A partire dal grafico di $x^2$ disegnare i grafici di <span class=\"dm\">$$(x-3)^2,\\qquad x^2-4,\\qquad (x+1)^2+2,\\qquad 1-x^2,\\qquad 2x^2 ,$$</span> indicando per ciascuno il vertice e l'immagine.</p>",
"steps": [
"<p>Traslato a destra di $3$: vertice $(3,0)$, immagine $[0,+\\infty[$.  Traslato in basso di $4$: $(0,-4)$, $[-4,+\\infty[$.  A sinistra di $1$ e in alto di $2$: $(-1,2)$, $[2,+\\infty[$.  Simmetrico rispetto all'asse $x$ e traslato in alto di $1$: $(0,1)$, $]-\\infty,1]$.  Dilatato in verticale di un fattore $2$: $(0,0)$, $[0,+\\infty[$.</p>"
],
"sec": 8,
"id": "3-37",
"q": [
{
"t": "tup",
"r": "(3, 0)",
"p": "$(x-3)^2$: vertice"
},
{
"t": "set",
"r": "[0, +inf[",
"p": "immagine"
},
{
"t": "tup",
"r": "(0, -4)",
"p": "$x^2-4$: vertice"
},
{
"t": "set",
"r": "[-4, +inf[",
"p": "immagine"
},
{
"t": "tup",
"r": "(-1, 2)",
"p": "$(x+1)^2+2$: vertice"
},
{
"t": "set",
"r": "[2, +inf[",
"p": "immagine"
},
{
"t": "tup",
"r": "(0, 1)",
"p": "$1-x^2$: vertice"
},
{
"t": "set",
"r": "]-inf, 1]",
"p": "immagine"
},
{
"t": "tup",
"r": "(0, 0)",
"p": "$2x^2$: vertice"
},
{
"t": "set",
"r": "[0, +inf[",
"p": "immagine"
}
],
"mode": "scritta"
},
{
"n": 38,
"level": 1,
"text": "<p>A partire dal grafico di $\\sqrt x$ disegnare i grafici di $\\sqrt{x+4}$, $\\sqrt x-2$, $-\\sqrt x$, $\\sqrt{-x}$, $\\sqrt{3-x}$, indicando dominio e immagine.</p>",
"steps": [
"<p>$\\sqrt{x+4}$: $[-4,+\\infty[$, $[0,+\\infty[$.  $\\sqrt x-2$: $[0,+\\infty[$, $[-2,+\\infty[$.  $-\\sqrt x$: $[0,+\\infty[$, $]-\\infty,0]$.  $\\sqrt{-x}$: $]-\\infty,0]$, $[0,+\\infty[$.  $\\sqrt{3-x}=\\sqrt{-(x-3)}$: il grafico di $\\sqrt{-x}$ traslato a destra di $3$; dominio $]-\\infty,3]$, immagine $[0,+\\infty[$.</p>"
],
"sec": 8,
"id": "3-38",
"q": [
{
"t": "mc",
"p": "$\\sqrt{x+4}$:",
"o": [
"dominio $[-4,+\\infty[$, immagine $[0,+\\infty[$",
"dominio $[4,+\\infty[$, immagine $[0,+\\infty[$",
"dominio $[0,+\\infty[$, immagine $[4,+\\infty[$",
"dominio $[-4,+\\infty[$, immagine $[-4,+\\infty[$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt x-2$:",
"o": [
"dominio $[0,+\\infty[$, immagine $[-2,+\\infty[$",
"dominio $[2,+\\infty[$, immagine $[0,+\\infty[$",
"dominio $[0,+\\infty[$, immagine $[2,+\\infty[$",
"dominio $[-2,+\\infty[$, immagine $[0,+\\infty[$"
],
"k": 0
},
{
"t": "mc",
"p": "$-\\sqrt x$:",
"o": [
"dominio $[0,+\\infty[$, immagine $]-\\infty,0]$",
"dominio $]-\\infty,0]$, immagine $[0,+\\infty[$",
"dominio $]-\\infty,0]$, immagine $]-\\infty,0]$",
"dominio $\\mathbb R$, immagine $]-\\infty,0]$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{-x}$:",
"o": [
"dominio $]-\\infty,0]$, immagine $[0,+\\infty[$",
"dominio $[0,+\\infty[$, immagine $]-\\infty,0]$",
"dominio $]-\\infty,0]$, immagine $]-\\infty,0]$",
"non è definita per nessun $x$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sqrt{3-x}$:",
"o": [
"dominio $]-\\infty,3]$, immagine $[0,+\\infty[$",
"dominio $[3,+\\infty[$, immagine $[0,+\\infty[$",
"dominio $]-\\infty,-3]$, immagine $[0,+\\infty[$",
"dominio $]-\\infty,3]$, immagine $]-\\infty,0]$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 39,
"level": 2,
"text": "<p>Disegnare i grafici di $|x^2-4|$,  $x^2-4|x|$,  $\\bigl||x|-2\\bigr|$, e dire per ciascuno se è pari.</p>",
"steps": [
"<p>$|x^2-4|$: la parabola $x^2-4$ con l'arco fra $-2$ e $2$ ribaltato sopra l'asse; pari.  $x^2-4|x|$ è $f(|x|)$ con $f(x)=x^2-4x=(x-2)^2-4$: si disegna la parte con $x\\ge0$ (vertice $(2,-4)$) e la si ripete simmetricamente; pari.  $|x|-2$ è una “V” con vertice $(0,-2)$; il valore assoluto ribalta la parte fra $-2$ e $2$: una “W” con zeri in $\\pm2$ e massimo relativo $2$ in $0$; pari.</p>"
],
"sec": 8,
"id": "3-39",
"q": [
{
"t": "fin",
"r": "{-2, 2}",
"p": "$|x^2-4|$: zeri"
},
{
"t": "num",
"r": "-4",
"p": "$x^2-4|x|$: valore minimo"
},
{
"t": "tup",
"r": "(-2, 2)",
"p": "$x^2-4|x|$: ascisse dei punti di minimo"
},
{
"t": "num",
"r": "2",
"p": "$\\bigl||x|-2\\bigr|$: valore in $0$"
},
{
"t": "mc",
"p": "Quali sono pari?",
"o": [
"tutte e tre",
"solo $|x^2-4|$ e $\\bigl||x|-2\\bigr|$",
"solo $|x^2-4|$",
"nessuna"
],
"k": 0
}
],
"mode": "scritta"
},
{
"n": 40,
"level": 2,
"text": "<p>A partire dai grafici di $2^x$ e $\\log x$ disegnare i grafici di <span class=\"dm\">$$2^{|x|},\\qquad |2^x-2|,\\qquad \\log(-x),\\qquad \\log(x+1)-1,\\qquad |\\log x| ,$$</span> indicando dominio, immagine ed eventuali asintoti.</p>",
"steps": [
"<p>$2^{|x|}$: $\\R$, $[1,+\\infty[$, pari, minimo in $0$.  $|2^x-2|$: $\\R$, $[0,+\\infty[$, zero in $x=1$, asintoto orizzontale $y=2$ a sinistra.  $\\log(-x)$: $]-\\infty,0[$, $\\R$, simmetrico di $\\log x$ rispetto all'asse $y$.  $\\log(x+1)-1$: $]-1,+\\infty[$, $\\R$, asintoto verticale $x=-1$, zero in $x=e-1$.  $|\\log x|$: $]0,+\\infty[$, $[0,+\\infty[$, zero in $x=1$.</p>"
],
"sec": 8,
"id": "3-40",
"q": [
{
"t": "mc",
"p": "$2^{|x|}$:",
"o": [
"immagine $[1,+\\infty[$, pari, minimo in $0$",
"immagine $]0,+\\infty[$, pari, minimo in $0$",
"immagine $[1,+\\infty[$, dispari",
"immagine $]0,1]$, pari, massimo in $0$"
],
"k": 0
},
{
"t": "mc",
"p": "$|2^x-2|$:",
"o": [
"zero in $x=1$, asintoto orizzontale $y=2$ a sinistra",
"zero in $x=1$, asintoto orizzontale $y=0$ a sinistra",
"zero in $x=2$, asintoto orizzontale $y=2$ a sinistra",
"nessuno zero, asintoto orizzontale $y=2$ a destra"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log(-x)$:",
"o": [
"dominio $]-\\infty,0[$, simmetrico di $\\log x$ rispetto all'asse $y$",
"dominio $]0,+\\infty[$, simmetrico di $\\log x$ rispetto all'asse $x$",
"dominio $]-\\infty,0[$, simmetrico di $\\log x$ rispetto all'asse $x$",
"non è definita per nessun $x$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log(x+1)-1$:",
"o": [
"dominio $]-1,+\\infty[$, asintoto verticale $x=-1$, zero in $x=e-1$",
"dominio $]1,+\\infty[$, asintoto verticale $x=1$, zero in $x=e+1$",
"dominio $]-1,+\\infty[$, asintoto verticale $x=-1$, zero in $x=0$",
"dominio $]-1,+\\infty[$, asintoto orizzontale $y=-1$, zero in $x=e-1$"
],
"k": 0
},
{
"t": "mc",
"p": "$|\\log x|$:",
"o": [
"dominio $]0,+\\infty[$, immagine $[0,+\\infty[$, zero in $x=1$",
"dominio $\\mathbb R\\setminus\\{0\\}$, immagine $[0,+\\infty[$, zero in $x=1$",
"dominio $]0,+\\infty[$, immagine $\\mathbb R$, zero in $x=1$",
"dominio $]0,+\\infty[$, immagine $[0,+\\infty[$, zero in $x=0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 41,
"level": 3,
"text": "<p>(a) Scrivere $x^2-6x+5$ nella forma $(x-h)^2+k$ e disegnare il grafico di $|x^2-6x+5|$. (b) Quante soluzioni ha l'equazione $|x^2-6x+5|=3$? Leggerlo dal grafico e poi verificarlo risolvendo l'equazione.</p>",
"steps": [
"<p>(a) $(x-3)^2-4$: parabola di vertice $(3,-4)$ e zeri $1$ e $5$; l'arco fra $1$ e $5$ si ribalta, con massimo relativo $4$ in $x=3$.</p>",
"<p>(b) La retta $y=3$ sta sotto il massimo relativo $4$, quindi taglia il grafico in $4$ punti. Infatti $(x-3)^2-4=3$ dà $x=3\\pm\\sqrt7$, e $(x-3)^2-4=-3$ dà $x=2$ e $x=4$.</p>"
],
"sec": 8,
"id": "3-41",
"q": [
{
"t": "tup",
"r": "(3, -4)",
"p": "(a) $(h,k)$:"
},
{
"t": "num",
"r": "4",
"p": "(b) numero di soluzioni di $|x^2-6x+5|=3$:"
},
{
"t": "fin",
"r": "{3-sqrt(7), 2, 4, 3+sqrt(7)}",
"p": "(b) le soluzioni:"
}
],
"mode": "scritta"
},
{
"n": 42,
"level": 3,
"text": "<p>Al variare di $k\\in\\R$, quante soluzioni ha l'equazione $|x^2-4|=k$? (Ragionare sul grafico del primo membro e sulla retta orizzontale $y=k$.)</p>",
"steps": [
"<p>Nessuna per $k&lt;0$; due ($x=\\pm2$) per $k=0$; quattro per $0&lt;k&lt;4$; tre per $k=4$ ($x=0$ e $x=\\pm2\\sqrt2$); due per $k&gt;4$.</p>"
],
"sec": 8,
"id": "3-42",
"q": [
{
"t": "mc",
"p": "Per $0&lt;k&lt;4$ le soluzioni sono:",
"o": [
"quattro",
"due",
"tre",
"nessuna"
],
"k": 0
},
{
"t": "mc",
"p": "Per $k=4$ le soluzioni sono:",
"o": [
"tre",
"due",
"quattro",
"una"
],
"k": 0
},
{
"t": "mc",
"p": "Per $k&gt;4$ le soluzioni sono:",
"o": [
"due",
"quattro",
"tre",
"nessuna"
],
"k": 0
},
{
"t": "mc",
"p": "Per $k=0$ le soluzioni sono:",
"o": [
"due",
"nessuna",
"una",
"quattro"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 43,
"level": 1,
"text": "<p>Risolvere:  $2^x&gt;16$;  $3^{x-1}\\le\\frac19$;  $(\\frac12)^x&lt;8$;  $10^x\\ge0{,}01$;  $e^x&gt;0$;  $5^x&lt;0$.</p>",
"steps": [
"<p>$x&gt;4$;  $x-1\\le-2$: $x\\le-1$;  $(\\frac12)^x&lt;(\\frac12)^{-3}$, base minore di $1$: $x&gt;-3$;  $x\\ge-2$;  ogni $x\\in\\R$;  nessuna soluzione.</p>"
],
"sec": 9,
"id": "3-43",
"q": [
{
"t": "set",
"r": "]4, +inf[",
"p": "$2^x&gt;16$:"
},
{
"t": "set",
"r": "]-inf, -1]",
"p": "$3^{x-1}\\le\\frac19$:"
},
{
"t": "set",
"r": "]-3, +inf[",
"p": "$(\\frac12)^x&lt;8$:"
},
{
"t": "set",
"r": "[-2, +inf[",
"p": "$10^x\\ge0{,}01$:"
},
{
"t": "set",
"r": "R",
"p": "$e^x&gt;0$:"
},
{
"t": "set",
"r": "vuoto",
"p": "$5^x&lt;0$:"
}
],
"mode": "scritta"
},
{
"n": 44,
"level": 1,
"text": "<p>Risolvere:  $\\log_2x&gt;3$;  $\\log_3x\\le-1$;  $\\log_{1/2}x\\ge2$;  $\\log x&lt;0$.</p>",
"steps": [
"<p>$x&gt;8$;  $0&lt;x\\le\\frac13$;  base minore di $1$: $0&lt;x\\le\\frac14$;  $0&lt;x&lt;1$.</p>"
],
"sec": 9,
"id": "3-44",
"q": [
{
"t": "mc",
"p": "$\\log_2x&gt;3$:",
"o": [
"$x&gt;8$",
"$x&gt;9$",
"$x&gt;\\frac32$",
"$0&lt;x&lt;8$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_3x\\le-1$:",
"o": [
"$0&lt;x\\le\\frac13$",
"$x\\le\\frac13$",
"$x\\le-3$",
"$x\\ge\\frac13$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_{1/2}x\\ge2$:",
"o": [
"$0&lt;x\\le\\frac14$",
"$x\\ge\\frac14$",
"$x\\ge4$",
"$0&lt;x\\le4$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log x&lt;0$:",
"o": [
"$0&lt;x&lt;1$",
"$x&lt;1$",
"$x&lt;0$",
"$x&gt;1$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 45,
"level": 2,
"text": "<p>Risolvere:  $2^{x^2-3x}&lt;\\frac14$;  $0{,}5^{2x+1}&gt;0{,}5^{x-2}$;  $4^x-2^{x+1}-8\\ge0$.</p>",
"steps": [
"<p>$x^2-3x&lt;-2$: $1&lt;x&lt;2$;  base minore di $1$: $2x+1&lt;x-2$, $x&lt;-3$;  con $t=2^x&gt;0$: $t^2-2t-8\\ge0$, cioè $t\\ge4$ (la soluzione $t\\le-2$ è incompatibile con $t&gt;0$): $x\\ge2$.</p>"
],
"sec": 9,
"id": "3-45",
"q": [
{
"t": "set",
"r": "]1, 2[",
"p": "$2^{x^2-3x}&lt;\\frac14$:"
},
{
"t": "set",
"r": "]-inf, -3[",
"p": "$0{,}5^{2x+1}&gt;0{,}5^{x-2}$:"
},
{
"t": "set",
"r": "[2, +inf[",
"p": "$4^x-2^{x+1}-8\\ge0$:"
}
],
"mode": "scritta"
},
{
"n": 46,
"level": 2,
"text": "<p>Risolvere, scrivendo prima le condizioni di esistenza: <span class=\"dm\">$$\\begin{gather*}\n\\log_2(3x-1)\\le3,\\qquad \\log_{1/3}(x-1)&gt;-2,\\\\\n\\log(x^2-3)&gt;0,\\qquad \\log_{10}(x+1)+\\log_{10}(x-1)&lt;\\log_{10}3 .\n\\end{gather*}$$</span></p>",
"steps": [
"<p>$x&gt;\\frac13$ e $3x-1\\le8$: $]\\frac13,3]$;  $x&gt;1$ e, con base minore di $1$, $x-1&lt;9$: $]1,10[$;  $x^2-3&gt;1$, cioè $x&lt;-2$ oppure $x&gt;2$ (la condizione $x^2&gt;3$ è compresa);  $x&gt;1$ e $x^2-1&lt;3$: $]1,2[$.</p>"
],
"sec": 9,
"id": "3-46",
"q": [
{
"t": "mc",
"p": "$\\log_2(3x-1)\\le3$:",
"o": [
"$\\bigl]\\frac13,3\\bigr]$",
"$x\\le3$",
"$\\bigl[\\frac13,3\\bigr]$",
"$\\bigl]\\frac13,\\frac73\\bigr]$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_{1/3}(x-1)&gt;-2$:",
"o": [
"$]1,10[$",
"$x&gt;10$",
"$x&lt;10$",
"$\\bigl]1,\\frac{10}9\\bigr[$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log(x^2-3)&gt;0$:",
"o": [
"$x&lt;-2$ oppure $x&gt;2$",
"$x&lt;-\\sqrt3$ oppure $x&gt;\\sqrt3$",
"$-2&lt;x&lt;2$",
"$x&gt;2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\log_{10}(x+1)+\\log_{10}(x-1)&lt;\\log_{10}3$:",
"o": [
"$]1,2[$",
"$]-2,2[$",
"$]-1,2[$",
"$x&gt;1$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 47,
"level": 3,
"text": "<p>Risolvere:  $(\\log x)^2-\\log x-2&lt;0$;  $2^x&gt;3^{x-1}$.</p>",
"steps": [
"<p>Con $t=\\log x$ ($x&gt;0$): $t^2-t-2&lt;0$, cioè $-1&lt;t&lt;2$: $e^{-1}&lt;x&lt;e^2$.  Prendendo $\\log$ (base maggiore di $1$, verso conservato): $x\\log2&gt;(x-1)\\log3$, cioè $x(\\log3-\\log2)&lt;\\log3$: $x&lt;\\dfrac{\\log3}{\\log\\frac32}\\approx2{,}71$. (Verifica: per $x=2$, $4&gt;3$; per $x=3$, $8&lt;9$.)</p>"
],
"sec": 9,
"id": "3-47",
"q": [
{
"t": "set",
"r": "]1/e, e^2[",
"p": "$(\\log x)^2-\\log x-2&lt;0$:"
},
{
"t": "set",
"r": "]-inf, log(3)/log(3/2)[",
"p": "$2^x&gt;3^{x-1}$:"
}
],
"mode": "scritta"
},
{
"n": 48,
"level": 1,
"text": "<p>Convertire: $3{,}2$ km in m; $450$ mL in L; $2{,}5$ h in s; $72$ km/h in m/s; $1{,}5$ m$^{2}$ in cm$^{2}$; $0{,}8$ m$^{3}$ in L.</p>",
"steps": [
"<p>$3200$ m; $0{,}45$ L; $9000$ s; $20$ m/s; $15\\,000$ cm$^{2}$; $800$ L.</p>"
],
"sec": 10,
"id": "3-48",
"q": [
{
"t": "num",
"r": "3200",
"p": "$3{,}2$ km in m:"
},
{
"t": "num",
"r": "0.45",
"p": "$450$ mL in L:"
},
{
"t": "num",
"r": "9000",
"p": "$2{,}5$ h in s:"
},
{
"t": "num",
"r": "20",
"p": "$72$ km/h in m/s:"
},
{
"t": "num",
"r": "15000",
"p": "$1{,}5$ m$^2$ in cm$^2$:"
},
{
"t": "num",
"r": "800",
"p": "$0{,}8$ m$^3$ in L:"
}
],
"mode": "scritta"
},
{
"n": 49,
"level": 1,
"text": "<p>La densità dell'acqua di mare è circa $1{,}03$ g/cm$^{3}$. Esprimerla in kg/m$^{3}$.</p>",
"steps": [
"<p>$1030$ kg/m$^{3}$.</p>"
],
"sec": 10,
"id": "3-49",
"q": [
{
"t": "mc",
"p": "$1{,}03$ g/cm$^3$ in kg/m$^3$:",
"o": [
"$1030$",
"$1{,}03$",
"$103$",
"$10\\,300$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 50,
"level": 2,
"text": "<p>Su un bacino di $25$ km$^{2}$ cadono $12$ mm di pioggia. Quanti metri cubi d'acqua sono caduti sul bacino?</p>",
"steps": [
"<p>$0{,}012\\ \\text{m}\\cdot25\\cdot10^{6}\\ \\text{m}^{2}=3\\cdot10^{5}$ m$^{3}$.</p>"
],
"sec": 10,
"id": "3-50",
"q": [
{
"t": "num",
"r": "300000",
"p": "metri cubi d'acqua:"
}
],
"mode": "scritta"
},
{
"n": 51,
"level": 2,
"text": "<p>Un fiume ha una portata di $3{,}6$ m$^{3}$/s. Quanti litri d'acqua passano in un'ora?</p>",
"steps": [
"<p>$3{,}6\\cdot3600=12\\,960$ m$^{3}\\approx1{,}30\\cdot10^{7}$ L.</p>"
],
"sec": 10,
"id": "3-51",
"q": [
{
"t": "mc",
"p": "Litri d'acqua in un'ora:",
"o": [
"$\\approx1{,}30\\cdot10^7$ L",
"$12\\,960$ L",
"$\\approx1{,}30\\cdot10^{10}$ L",
"$216$ L"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 52,
"level": 2,
"text": "<p>La resa di un campo di frumento è di $5{,}2$ t/ha. Esprimerla in kg/m$^{2}$ ($1$ ha $=10^{4}$ m$^{2}$).</p>",
"steps": [
"<p>$0{,}52$ kg/m$^{2}$.</p>"
],
"sec": 10,
"id": "3-52",
"q": [
{
"t": "num",
"r": "0.52",
"p": "resa in kg/m$^2$:"
}
],
"mode": "scritta"
},
{
"n": 53,
"level": 2,
"text": "<p>Siano $v$ una velocità, $a$ un'accelerazione, $t$ un tempo, $m$ una massa, $s$ e $h$ lunghezze, $A$ un'area, $g$ l'accelerazione di gravità, $Q$ una portata volumetrica. Quali delle seguenti formule sono dimensionalmente corrette? <span class=\"dm\">$$\\begin{gather*}\nv=at,\\qquad s=vt^{2},\\qquad Q=Av,\\\\\nh=\\frac{v^{2}}{2g},\\qquad s=\\frac{m\\,v}{t}.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>Sono corrette la prima, la terza e la quarta.</p>"
],
"sec": 10,
"id": "3-53",
"q": [
{
"t": "mc",
"p": "Sono dimensionalmente corrette:",
"o": [
"la prima, la terza e la quarta",
"la prima e la terza",
"la prima, la seconda e la terza",
"tutte"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 54,
"level": 2,
"text": "<p>Nella formula $x=x_{0}+v\\,t+k\\,t^{2}$, dove $x$, $x_{0}$ sono lunghezze, $v$ una velocità e $t$ un tempo, quali dimensioni deve avere $k$?</p>",
"steps": [
"<p>$LT^{-2}$.</p>"
],
"sec": 10,
"id": "3-54",
"q": [
{
"t": "num",
"r": "1",
"p": "esponente di $L$ nelle dimensioni di $k$:"
},
{
"t": "num",
"r": "-2",
"p": "esponente di $T$ nelle dimensioni di $k$:"
}
],
"mode": "scritta"
},
{
"n": 55,
"level": 2,
"text": "<p>In un lago la concentrazione di ossigeno disciolto è $8$ mg/L. Esprimerla in mol/L, sapendo che la massa molare di O$_{2}$ è $32$ g/mol.</p>",
"steps": [
"<p>$\\frac{8\\cdot10^{-3}}{32}=2{,}5\\cdot10^{-4}$ mol/L.</p>"
],
"sec": 10,
"id": "3-55",
"q": [
{
"t": "mc",
"p": "Concentrazione in mol/L:",
"o": [
"$2{,}5\\cdot10^{-4}$",
"$0{,}25$",
"$4$",
"$2{,}5\\cdot10^{-7}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 56,
"level": 2,
"text": "<p>Il corpo umano contiene circa $3{,}7\\cdot10^{13}$ cellule. Assumendo una massa media di $1$ ng per cellula, stimare la massa complessiva delle cellule. Il risultato è plausibile?</p>",
"steps": [
"<p>$3{,}7\\cdot10^{13}\\cdot10^{-9}$ g $=3{,}7\\cdot10^{4}$ g $=37$ kg: lo stesso ordine di grandezza della massa di una persona.</p>"
],
"sec": 10,
"id": "3-56",
"q": [
{
"t": "num",
"r": "37",
"p": "massa complessiva (kg):"
}
],
"mode": "scritta"
},
{
"n": 57,
"level": 3,
"text": "<p>Una città ha $10^{6}$ abitanti, ciascuno dei quali consuma in media $200$ litri d'acqua al giorno. Stimare il consumo annuo della città in litri e in metri cubi, e confrontarlo con il volume di un lago di $5$ km$^{2}$ di superficie e $20$ m di profondità media.</p>",
"steps": [
"<p>$2\\cdot10^{2}\\cdot10^{6}\\cdot365\\approx7{,}3\\cdot10^{10}$ L $=7{,}3\\cdot10^{7}$ m$^{3}$; il lago contiene $5\\cdot10^{6}\\cdot20=10^{8}$ m$^{3}$: il consumo annuo è circa il $73\\,\\%$ del volume del lago.</p>"
],
"sec": 10,
"id": "3-57",
"q": [
{
"t": "mc",
"p": "Consumo annuo in m$^3$:",
"o": [
"$\\approx7{,}3\\cdot10^7$",
"$\\approx7{,}3\\cdot10^{10}$",
"$2\\cdot10^5$",
"$\\approx7{,}3\\cdot10^4$"
],
"k": 0
},
{
"t": "mc",
"p": "Rispetto al volume del lago è circa:",
"o": [
"il $73\\,\\%$",
"il $7{,}3\\,\\%$",
"il $730\\,\\%$",
"lo $0{,}73\\,\\%$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 58,
"level": 2,
"text": "<p>Un lago ha un volume di $2{,}4\\cdot10^{7}$ m$^{3}$ e un inquinante vi è presente con concentrazione media di $0{,}05$ mg/L. Quanti chilogrammi di inquinante contiene il lago? Se la concentrazione diminuisce del $20\\,\\%$ all'anno, quale sarà la concentrazione dopo tre anni, e di quanto sarà diminuita in percentuale?</p>",
"steps": [
"<p>$0{,}05\\ \\text{mg/L}\\cdot2{,}4\\cdot10^{10}$ L $=1{,}2\\cdot10^{9}$ mg $=1{,}2\\cdot10^{3}$ kg. Dopo tre anni: $0{,}05\\cdot0{,}8^{3}=0{,}0256$ mg/L, con una diminuzione del $48{,}8\\,\\%$.</p>"
],
"sec": 11,
"id": "3-58",
"q": [
{
"t": "num",
"r": "1200",
"p": "inquinante nel lago (kg):"
},
{
"t": "num",
"r": "0.0256",
"p": "concentrazione dopo tre anni (mg/L):"
},
{
"t": "num",
"r": "48.8",
"p": "diminuzione (in %):"
}
],
"mode": "scritta"
},
{
"n": 59,
"level": 2,
"text": "<p>Ogni anno si degrada il $30\\,\\%$ della quantità di un pesticida presente nel suolo. Dopo quanti anni ne resta meno del $10\\,\\%$ della quantità iniziale?</p>",
"steps": [
"<p>$0{,}7^n&lt;0{,}1$: $n&gt;\\dfrac{\\log0{,}1}{\\log0{,}7}\\approx6{,}46$, cioè dopo $7$ anni.</p>"
],
"sec": 11,
"id": "3-59",
"q": [
{
"t": "mc",
"p": "Ne resta meno del $10\\,\\%$ dopo (anni):",
"o": [
"$7$",
"$6$",
"$3$",
"$10$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 60,
"level": 2,
"text": "<p>Una coltura batterica segue il modello $N(t)=500\\cdot2^{t/4}$, con $t$ in ore. Qual è il tempo di raddoppio? Dopo quanto tempo la coltura supera i $10^5$ individui?</p>",
"steps": [
"<p>$4$ ore. $2^{t/4}&gt;200$: $t&gt;4\\log_2200\\approx30{,}6$ ore.</p>"
],
"sec": 11,
"id": "3-60",
"q": [
{
"t": "num",
"r": "4",
"p": "tempo di raddoppio (ore):"
},
{
"t": "num",
"r": "4*log(200)/log(2)",
"p": "supera $10^5$ dopo (ore, una cifra decimale):",
"tol": 0.1
}
],
"mode": "scritta"
},
{
"n": 61,
"level": 3,
"text": "<p>Due modelli per la stessa popolazione, con $t$ in anni: $A(t)=1000+150\\,t$ e $B(t)=1000\\cdot1{,}1^t$. Che tipo di crescita descrive ciascuno? Quale prevede la popolazione maggiore dopo $5$ anni? Dopo quanti anni interi il modello $B$ supera il modello $A$? (L'equazione $A(t)=B(t)$ non si risolve con i metodi del corso: procedere per tentativi, aiutandosi con un grafico.)</p>",
"steps": [
"<p>$A$ è affine (aumento assoluto costante di $150$ individui all'anno), $B$ esponenziale (aumento relativo costante del $10\\,\\%$). Dopo $5$ anni $A=1750$, $B\\approx1611$. Si ha $B(8)\\approx2144&lt;A(8)=2200$ e $B(9)\\approx2358&gt;A(9)=2350$: dal nono anno $B$ supera $A$, e da lì in poi la differenza cresce sempre.</p>"
],
"sec": 11,
"id": "3-61",
"q": [
{
"t": "mc",
"p": "Il tipo di crescita:",
"o": [
"$A$ affine, $B$ esponenziale",
"$A$ esponenziale, $B$ affine",
"entrambi affini",
"entrambi esponenziali"
],
"k": 0
},
{
"t": "mc",
"p": "Dopo $5$ anni è maggiore:",
"o": [
"$A$ ($1750$ contro $\\approx1611$)",
"$B$ ($\\approx1611$ contro $1750$)",
"sono uguali"
],
"k": 0
},
{
"t": "mc",
"p": "$B$ supera $A$ a partire dall'anno:",
"o": [
"$9$",
"$8$",
"$5$",
"$10$"
],
"k": 0
}
],
"mode": "mc"
}
]);
