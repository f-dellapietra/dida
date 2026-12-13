// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("12", [
{
"n": 1,
"level": 1,
"text": "<p>Calcolare la probabilità che, lanciando un dado, esca il numero $3$ o il numero $5$.</p>",
"steps": [
"<p>I due eventi sono incompatibili e hanno probabilità $\\frac16$ ciascuno: $\\frac16+\\frac16=\\frac13$.</p>"
],
"sec": 1,
"id": "12-1",
"q": [
{
"t": "num",
"r": "1/3"
}
],
"mode": "scritta"
},
{
"n": 2,
"level": 1,
"text": "<p>Calcolare la probabilità che, lanciando un dado, si presenti: (a) una faccia dispari; (b) il numero $1$; (c) un numero maggiore di $6$; (d) un numero maggiore o uguale a $6$.</p>",
"steps": [
"<p>(a) $\\frac12$;</p>",
"<p>(b) $\\frac16$;</p>",
"<p>(c) $0$;</p>",
"<p>(d) $\\frac16$.</p>"
],
"sec": 1,
"id": "12-2",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{1}{2}$",
"$\\frac{1}{3}$",
"$\\frac{1}{6}$",
"$\\frac{2}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{1}{6}$",
"$\\frac{1}{2}$",
"$\\frac{1}{3}$",
"$\\frac{5}{6}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$0$",
"$\\frac{1}{6}$",
"$\\frac{1}{2}$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$\\frac{1}{6}$",
"$0$",
"$\\frac{1}{3}$",
"$\\frac{5}{6}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 3,
"level": 1,
"text": "<p>Calcolare la probabilità che, lanciando un dado, si presenti: (a) il numero $1$ o un numero maggiore di $4$; (b) un numero maggiore di $6$ o dispari; (c) un numero maggiore o uguale a $5$ o pari.</p>",
"steps": [
"<p>(a) $\\{1,5,6\\}$: $\\frac12$.</p>",
"<p>(b) $\\{1,3,5\\}$: $\\frac12$.</p>",
"<p>(c) $\\{2,4,5,6\\}$: $\\frac23$.</p>"
],
"sec": 1,
"id": "12-3",
"q": [
{
"t": "num",
"r": "1/2",
"p": "(a)"
},
{
"t": "num",
"r": "1/2",
"p": "(b)"
},
{
"t": "num",
"r": "2/3",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 4,
"level": 2,
"text": "<p>Data la variabile aleatoria <span class=\"dm\">$$\\begin{array}{c|ccccc}\nX &amp; 1{,}2 &amp; 2{,}4 &amp; 4{,}8 &amp; 5{,}6 &amp; 11{,}2\\\\ \\hline\np &amp; 0{,}05 &amp; 0{,}1 &amp; 0{,}5 &amp; 0{,}15 &amp; 0{,}2\n\\end{array}$$</span> calcolarne il valore atteso, la varianza e la deviazione standard.</p>",
"steps": [
"<p>$\\langle X\\rangle=5{,}78$; $\\langle X^2\\rangle=41{,}96$, $\\sigma^2=41{,}96-5{,}78^2\\simeq8{,}55$; $\\sigma\\simeq2{,}92$.</p>"
],
"sec": 1,
"id": "12-4",
"q": [
{
"t": "mc",
"p": "$\\langle X\\rangle=$",
"o": [
"$5{,}78$",
"$5{,}04$",
"$6{,}2$",
"$4{,}8$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sigma^2\\simeq$",
"o": [
"$8{,}55$",
"$41{,}96$",
"$33{,}41$",
"$2{,}92$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sigma\\simeq$",
"o": [
"$2{,}92$",
"$8{,}55$",
"$1{,}71$",
"$5{,}78$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 5,
"level": 2,
"text": "<p>Data la variabile aleatoria <span class=\"dm\">$$\\begin{array}{c|cccc}\nX &amp; 3{,}5 &amp; 6{,}2 &amp; 8{,}0 &amp; 12{,}2\\\\ \\hline\np &amp; 0{,}1 &amp; 0{,}3 &amp; 0{,}4 &amp; 0{,}2\n\\end{array}$$</span> calcolare (a) $\\langle X+a\\rangle$; (b) $\\langle a\\,X\\rangle$; (c) $\\langle X-a\\rangle$; (d) $\\langle a\\,X+b\\rangle$, per $a=2$ e $b=1$.</p>",
"steps": [
"<p>$\\langle X\\rangle=7{,}85$. (a) $9{,}85$;</p>",
"<p>(b) $15{,}7$;</p>",
"<p>(c) $5{,}85$;</p>",
"<p>(d) $16{,}7$.</p>"
],
"sec": 1,
"id": "12-5",
"q": [
{
"t": "num",
"r": "9.85",
"p": "(a)"
},
{
"t": "num",
"r": "15.7",
"p": "(b)"
},
{
"t": "num",
"r": "5.85",
"p": "(c)"
},
{
"t": "num",
"r": "16.7",
"p": "(d)"
}
],
"mode": "scritta"
},
{
"n": 6,
"level": 2,
"text": "<p>Calcolare la varianza e la deviazione standard delle quattro variabili aleatorie dell'esercizio precedente.</p>",
"steps": [
"<p>$\\sigma^2(X)=\\langle X^2\\rangle-\\langle X\\rangle^2=68{,}125-61{,}6225=6{,}5025$. Aggiungere o togliere $a$ non cambia la varianza: $\\sigma^2(X+a)=\\sigma^2(X-a)=6{,}5025$, $\\sigma=2{,}55$; moltiplicare per $a=2$ la moltiplica per $4$: $\\sigma^2(aX)=\\sigma^2(aX+b)=26{,}01$, $\\sigma=5{,}1$.</p>"
],
"sec": 1,
"id": "12-6",
"q": [
{
"t": "mc",
"p": "$\\sigma^2(X+a)=\\sigma^2(X-a)=$",
"o": [
"$6{,}5025$",
"$10{,}5025$",
"$8{,}5025$",
"$26{,}01$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sigma^2(aX)=\\sigma^2(aX+b)=$",
"o": [
"$26{,}01$",
"$13{,}005$",
"$6{,}5025$",
"$27{,}01$"
],
"k": 0
},
{
"t": "mc",
"p": "deviazione standard di $aX$:",
"o": [
"$5{,}1$",
"$2{,}55$",
"$26{,}01$",
"$10{,}2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 7,
"level": 2,
"text": "<p>Data la variabile aleatoria <span class=\"dm\">$$\\begin{array}{c|ccc}\nX &amp; 1 &amp; 2 &amp; 4\\\\ \\hline\np &amp; \\frac12 &amp; \\frac14 &amp; \\frac14\n\\end{array}$$</span> (a) calcolare il valore atteso e la varianza di $X$; (b) calcolare $\\langle\\log_2X\\rangle$. (c) Sia $Y$ la variabile aleatoria <span class=\"dm\">$$\\begin{array}{c|ccc}\nY &amp; 1 &amp; 3 &amp; 9\\\\ \\hline\np &amp; \\frac13 &amp; \\frac16 &amp; \\frac12\n\\end{array}$$</span> e siano $E_1$ ed $E_2$ gli eventi “$X=2$” e “$Y=1$”. Supponendo che $E_1$ ed $E_2$ siano indipendenti, calcolare $P(E_1\\cap E_2)$ e $P(E_1\\cup E_2)$.</p>",
"steps": [
"<p>(a) $\\langle X\\rangle=\\frac12+\\frac24+\\frac44=2$; $\\sigma^2=\\langle X^2\\rangle-\\langle X\\rangle^2=\\frac12+1+4-4=\\frac32$.</p>",
"<p>(b) $0\\cdot\\frac12+1\\cdot\\frac14+2\\cdot\\frac14=\\frac34$.</p>",
"<p>(c) $P(E_1\\cap E_2)=\\frac14\\cdot\\frac13=\\frac1{12}$; gli eventi non sono incompatibili, quindi $P(E_1\\cup E_2)=\\frac14+\\frac13-\\frac1{12}=\\frac12$.</p>"
],
"sec": 1,
"id": "12-7",
"q": [
{
"t": "num",
"r": "2",
"p": "(a) $\\langle X\\rangle=$"
},
{
"t": "num",
"r": "3/2",
"p": "$\\sigma^2=$"
},
{
"t": "num",
"r": "3/4",
"p": "(b) $\\langle\\log_2X\\rangle=$"
},
{
"t": "num",
"r": "1/12",
"p": "(c) $P(E_1\\cap E_2)=$"
},
{
"t": "num",
"r": "1/2",
"p": "$P(E_1\\cup E_2)=$"
}
],
"mode": "scritta"
},
{
"n": 8,
"level": 1,
"text": "<p>Da un mazzo di carte francesi ($52$ carte, metà rosse, con $4$ assi di cui $2$ rossi) si estrae una carta. Calcolare la probabilità che sia un asso o una carta rossa.</p>",
"steps": [
"<p>I due eventi sono compatibili: $\\frac4{52}+\\frac{26}{52}-\\frac2{52}=\\frac{28}{52}=\\frac7{13}$.</p>"
],
"sec": 1,
"id": "12-8",
"q": [
{
"t": "mc",
"p": "$P=$",
"o": [
"$\\frac{7}{13}$",
"$\\frac{15}{26}$",
"$\\frac{1}{26}$",
"$\\frac{1}{2}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 9,
"level": 2,
"text": "<p>Lanciando due dadi, si osserva che uno dei due presenta il numero $2$. Calcolare la probabilità che, in tal caso, la somma dei due punteggi sia $6$.</p>",
"steps": [
"<p>Le coppie ordinate con almeno un $2$ sono $11$: $(2,1),\\dots,(2,6)$ e $(1,2),(3,2),(4,2),(5,2),(6,2)$. Quelle con somma $6$ sono $(2,4)$ e $(4,2)$: $\\frac2{11}$.</p>"
],
"sec": 1,
"id": "12-9",
"q": [
{
"t": "num",
"r": "2/11"
}
],
"mode": "scritta"
},
{
"n": 10,
"level": 1,
"text": "<p>Si lancia due volte una moneta. Calcolare la probabilità di ottenere: (a) due teste; (b) la prima volta testa e la seconda croce; (c) una testa e una croce; (d) almeno una testa.</p>",
"steps": [
"<p>(a) $\\frac14$;</p>",
"<p>(b) $\\frac14$;</p>",
"<p>(c) $TC$ o $CT$: $\\frac12$;</p>",
"<p>(d) l'opposto di $CC$: $\\frac34$.</p>"
],
"sec": 1,
"id": "12-10",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{1}{4}$",
"$\\frac{1}{2}$",
"$\\frac{1}{3}$",
"$\\frac{3}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{1}{4}$",
"$\\frac{1}{2}$",
"$\\frac{1}{3}$",
"$\\frac{3}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac{1}{2}$",
"$\\frac{1}{4}$",
"$\\frac{1}{3}$",
"$\\frac{3}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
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
"n": 11,
"level": 1,
"text": "<p>Da un'urna con palline rosse, verdi e bianche si è estratta $40\\,000$ volte una pallina, rimettendola ogni volta nell'urna: per $15\\,000$ volte è uscita una pallina bianca e per $20\\,000$ volte una verde. Calcolare le frequenze relative degli eventi “esce una pallina bianca”, “esce una pallina rossa”, “esce una pallina verde”.</p>",
"steps": [
"<p>Bianca $\\frac{15\\,000}{40\\,000}=\\frac38$; rossa $\\frac{5\\,000}{40\\,000}=\\frac18$; verde $\\frac{20\\,000}{40\\,000}=\\frac12$.</p>"
],
"sec": 1,
"id": "12-11",
"q": [
{
"t": "num",
"r": "3/8",
"p": "bianca:"
},
{
"t": "num",
"r": "1/8",
"p": "rossa:"
},
{
"t": "num",
"r": "1/2",
"p": "verde:"
}
],
"mode": "scritta"
},
{
"n": 12,
"level": 2,
"text": "<p>Un'urna contiene $40$ palline: $12$ bianche, $11$ rosse e $17$ verdi. Se ne estraggono contemporaneamente $2$. Calcolare la probabilità che: (a) siano entrambe bianche; (b) siano entrambe rosse; (c) siano una rossa e una verde.</p>",
"steps": [
"<p>Le coppie (non ordinate) sono $\\binom{40}2=780$, equiprobabili. (a) $\\frac{\\binom{12}2}{780}=\\frac{66}{780}=\\frac{11}{130}$.</p>",
"<p>(b) $\\frac{\\binom{11}2}{780}=\\frac{55}{780}=\\frac{11}{156}$.</p>",
"<p>(c) $\\frac{11\\cdot17}{780}=\\frac{187}{780}$.</p>"
],
"sec": 2,
"id": "12-12",
"q": [
{
"t": "num",
"r": "11/130",
"p": "(a)"
},
{
"t": "num",
"r": "11/156",
"p": "(b)"
},
{
"t": "num",
"r": "187/780",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 13,
"level": 2,
"text": "<p>Un'urna contiene $40$ palline rosse, $10$ bianche e $30$ verdi. Se ne estraggono $6$, una alla volta, <em>con</em> reinserimento. Calcolare la probabilità di estrarre: (a) $3$ palline rosse, $2$ bianche e $1$ verde nell'ordine $(R,R,R,B,B,V)$; (b) $3$ palline rosse, $2$ bianche e $1$ verde, non necessariamente in questo ordine.</p>",
"steps": [
"<p>Le estrazioni sono indipendenti, con $P(R)=\\frac12$, $P(B)=\\frac18$, $P(V)=\\frac38$. (a) $\\bigl(\\frac12\\bigr)^3\\bigl(\\frac18\\bigr)^2\\frac38=\\frac3{1024}$.</p>",
"<p>(b) Le sequenze con $3R$, $2B$, $1V$ sono $\\binom63\\binom32=60$, tutte con la stessa probabilità: $60\\cdot\\frac3{1024}=\\frac{45}{256}\\simeq0{,}18$.</p>"
],
"sec": 2,
"id": "12-13",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{3}{4096}$",
"$\\frac{45}{256}$",
"$\\frac{1}{64}$",
"$\\frac{3}{64}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{45}{1024}$",
"$\\frac{3}{1024}$",
"$\\frac{9}{512}$",
"$\\frac{15}{1024}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 14,
"level": 2,
"text": "<p>Un'urna contiene $100$ palline: $10$ rosse, $30$ bianche e $60$ verdi. Se ne estraggono $10$, una alla volta, <em>con</em> reinserimento. Calcolare la probabilità: (a) di estrarre almeno una pallina rossa; (b) di estrarre la sequenza $(R,R,R,B,B,R,R,V,V,B)$; (c) di estrarre $5$ palline rosse, $3$ bianche e $2$ verdi, non necessariamente in questo ordine.</p>",
"steps": [
"<p>$P(R)=\\frac1{10}$, $P(B)=\\frac3{10}$, $P(V)=\\frac35$. (a) Con l'evento opposto: $1-\\bigl(\\frac9{10}\\bigr)^{10}\\simeq0{,}651$.</p>",
"<p>(b) $P(R)^5P(B)^3P(V)^2=0{,}1^5\\cdot0{,}3^3\\cdot0{,}6^2\\simeq9{,}7\\cdot10^{-8}$.</p>",
"<p>(c) Le sequenze sono $\\binom{10}5\\binom53=2520$: $2520\\cdot0{,}1^5\\cdot0{,}3^3\\cdot0{,}6^2\\simeq2{,}4\\cdot10^{-4}$.</p>"
],
"sec": 2,
"id": "12-14",
"q": [
{
"t": "num",
"r": "1-0.9^10",
"p": "(a)",
"tol": 0.001
},
{
"t": "num",
"r": "0.1^5*0.3^3*0.6^2",
"p": "(b)"
},
{
"t": "num",
"r": "2520*0.1^5*0.3^3*0.6^2",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 15,
"level": 3,
"text": "<p>Un'urna contiene $40$ palline rosse, $10$ bianche e $30$ verdi. Se ne estraggono $6$, una alla volta, <em>senza</em> reinserimento. Calcolare la probabilità di estrarre: (a) $3$ palline rosse, $2$ bianche e $1$ verde nell'ordine $(R,R,R,B,B,V)$; (b) $3$ rosse, $2$ bianche e $1$ verde, non necessariamente in questo ordine; (c) $3$ palline rosse e $3$ di un colore diverso dal rosso, non necessariamente in questo ordine.</p>",
"steps": [
"<p>Le estrazioni non sono indipendenti; si contano i casi. (a) $\\dfrac{40\\cdot39\\cdot38\\cdot10\\cdot9\\cdot30}{80\\cdot79\\cdot78\\cdot77\\cdot76\\cdot75}\\simeq0{,}00074$.</p>",
"<p>(b) Si moltiplica per le $\\binom63\\binom32=60$ sequenze: $\\dfrac{\\binom{40}3\\binom{10}2\\binom{30}1}{\\binom{80}6}\\simeq0{,}044$.</p>",
"<p>(c) Le non rosse sono $40$: $\\dfrac{\\binom{40}3\\binom{40}3}{\\binom{80}6}\\simeq0{,}32$.</p>"
],
"sec": 2,
"id": "12-15",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\dfrac{40\\cdot39\\cdot38\\cdot10\\cdot9\\cdot30}{80\\cdot79\\cdot78\\cdot77\\cdot76\\cdot75}$",
"$\\bigl(\\frac12\\bigr)^3\\bigl(\\frac18\\bigr)^2\\frac38$",
"$\\dfrac{\\binom{40}3\\binom{10}2\\binom{30}1}{\\binom{80}6}$",
"$\\dfrac{40\\cdot39\\cdot38\\cdot10\\cdot9\\cdot30}{80^6}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\dfrac{\\binom{40}3\\binom{10}2\\binom{30}1}{\\binom{80}6}$",
"$\\dfrac{40\\cdot39\\cdot38\\cdot10\\cdot9\\cdot30}{80\\cdot79\\cdot78\\cdot77\\cdot76\\cdot75}$",
"$60\\bigl(\\frac12\\bigr)^3\\bigl(\\frac18\\bigr)^2\\frac38$",
"$\\dfrac{\\binom{40}3+\\binom{10}2+\\binom{30}1}{\\binom{80}6}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\dfrac{\\binom{40}3\\binom{40}3}{\\binom{80}6}$",
"$\\dfrac{\\binom{40}3}{\\binom{80}6}$",
"$\\binom63\\bigl(\\frac12\\bigr)^6$",
"$\\dfrac{\\binom{40}3\\binom{10}2\\binom{30}1}{\\binom{80}6}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 16,
"level": 2,
"text": "<p>Al gioco del lotto si estraggono $5$ numeri fra $1$ e $90$. Calcolare la probabilità di fare: (a) un ambo secco (giocando $2$ numeri, escono entrambi); (b) un terno secco (giocando $3$ numeri); (c) una quaterna secca (giocando $4$ numeri); (d) una cinquina secca (giocando $5$ numeri).</p>",
"steps": [
"<p>Le cinquine possibili sono $\\binom{90}5=43\\,949\\,268$. Quelle che contengono i numeri giocati: (a) $\\binom{88}3$, $P=\\frac2{801}\\simeq0{,}0025$;</p>",
"<p>(b) $\\binom{87}2$, $P=\\frac1{11\\,748}$;</p>",
"<p>(c) $86$, $P=\\frac1{511\\,038}$;</p>",
"<p>(d) $1$, $P=\\frac1{43\\,949\\,268}$.</p>"
],
"sec": 2,
"id": "12-16",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{2}{801}$",
"$\\frac{1}{4005}$",
"$\\frac{1}{400}$",
"$\\frac{1}{11748}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{1}{11748}$",
"$\\frac{1}{117480}$",
"$\\frac{1}{1174}$",
"$\\frac{2}{801}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac{1}{511038}$",
"$\\frac{1}{10987317}$",
"$\\frac{1}{11748}$",
"$\\frac{1}{43949268}$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$\\frac{1}{43949268}$",
"$\\frac{1}{511038}$",
"$\\frac{1}{5904900000}$",
"$\\frac{5}{43949268}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 17,
"level": 2,
"text": "<p>Al gioco del lotto si giocano $5$ numeri. Calcolare la probabilità di fare: (a) ambo, cioè indovinare due numeri (e non più di due); (b) terno (tre e non più di tre); (c) quaterna (quattro e non più di quattro); (d) almeno ambo.</p>",
"steps": [
"<p>Su $\\binom{90}5=43\\,949\\,268$ cinquine: (a) $\\binom52\\binom{85}3=987\\,700$, $P\\simeq0{,}0225$;</p>",
"<p>(b) $\\binom53\\binom{85}2=35\\,700$, $P\\simeq\\frac1{1231}$;</p>",
"<p>(c) $\\binom54\\cdot85=425$, $P=\\frac1{103\\,410}$;</p>",
"<p>(d) $987\\,700+35\\,700+425+1=1\\,023\\,826$, $P\\simeq0{,}0233$.</p>"
],
"sec": 2,
"id": "12-17",
"q": [
{
"t": "num",
"r": "0.0225",
"p": "(a) (quattro cifre decimali)",
"tol": 0.0001
},
{
"t": "num",
"r": "1/1231",
"p": "(b)",
"tol": 2e-06
},
{
"t": "num",
"r": "1/103410",
"p": "(c)"
},
{
"t": "num",
"r": "0.0233",
"p": "(d) (quattro cifre decimali)",
"tol": 0.0001
}
],
"mode": "scritta"
},
{
"n": 18,
"level": 3,
"text": "<p>Da un mazzo di $52$ carte francesi (tredici valori, quattro carte per valore) se ne estraggono contemporaneamente $5$. Calcolare la probabilità di ottenere: (a) un full di assi e due (tre assi e due due); (b) un full (tre carte di un valore e due di un altro).</p>",
"steps": [
"<p>Le cinquine sono $\\binom{52}5=2\\,598\\,960$. (a) $\\binom43\\binom42=24$: $P=\\frac1{108\\,290}$.</p>",
"<p>(b) Il valore del tris si sceglie in $13$ modi e quello della coppia in $12$: $P=\\frac{13\\cdot12\\cdot24}{2\\,598\\,960}=\\frac6{4165}\\simeq0{,}0014$.</p>"
],
"sec": 2,
"id": "12-18",
"q": [
{
"t": "num",
"r": "1/108290",
"p": "(a)"
},
{
"t": "num",
"r": "6/4165",
"p": "(b)"
}
],
"mode": "scritta"
},
{
"n": 19,
"level": 1,
"text": "<p>Quali variabili aleatorie sono descritte dalla distribuzione binomiale? Scrivere la formula della distribuzione binomiale e le formule del valore atteso e della varianza.</p>",
"steps": [
"<p>Il numero $X$ di successi in $n$ prove indipendenti, ciascuna con due soli esiti e probabilità di successo $p$ costante. $P(X=k)=\\binom nkp^k(1-p)^{n-k}$, $k=0,\\dots,n$; $\\langle X\\rangle=np$, $\\sigma^2=np(1-p)$.</p>"
],
"sec": 3,
"id": "12-19",
"q": [
{
"t": "mc",
"p": "(a) La binomiale descrive",
"o": [
"il numero di successi in $n$ prove indipendenti con la stessa probabilità di successo $p$",
"il numero di prove necessarie per ottenere il primo successo",
"il numero di successi in $n$ estrazioni senza reinserimento",
"il risultato di una sola prova con $n$ esiti equiprobabili"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $P(X=k)=$",
"o": [
"$\\binom nkp^k(1-p)^{n-k}$",
"$p^k(1-p)^{n-k}$",
"$\\binom nkp^{n-k}(1-p)^k$",
"$\\binom nk\\frac1{2^n}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) valore atteso e varianza:",
"o": [
"$\\langle X\\rangle=np$, $\\sigma^2=np(1-p)$",
"$\\langle X\\rangle=np$, $\\sigma^2=np$",
"$\\langle X\\rangle=p$, $\\sigma^2=p(1-p)$",
"$\\langle X\\rangle=np(1-p)$, $\\sigma^2=np$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 20,
"level": 1,
"text": "<p>Un farmaco funziona nell'$80\\%$ dei casi. (a) Calcolare la probabilità che, su $10$ pazienti a cui viene somministrato, ne guariscano esattamente $8$. (b) Su $10$ pazienti, quanti ne guariscono in media?</p>",
"steps": [
"<p>Binomiale con $n=10$, $p=0{,}8$. (a) $\\binom{10}8\\,0{,}8^8\\cdot0{,}2^2\\simeq0{,}30$.</p>",
"<p>(b) $\\langle X\\rangle=np=8$.</p>"
],
"sec": 3,
"id": "12-20",
"q": [
{
"t": "mc",
"p": "(a) $P(X=8)\\simeq$",
"o": [
"$0{,}30$",
"$0{,}17$",
"$0{,}80$",
"$0{,}08$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) in media guariscono",
"o": [
"$8$",
"$10$",
"$\\frac{8}{5}$",
"$5$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 21,
"level": 2,
"text": "<p>Calcolare la probabilità che, su $10$ lanci di una moneta, la testa si presenti: (a) solo le prime $4$ volte; (b) un numero di volte compreso fra $3$ e $5$, estremi inclusi; (c) $4$ volte.</p>",
"steps": [
"<p>(a) Una sola sequenza: $\\frac1{1024}$.</p>",
"<p>(b) $\\frac{\\binom{10}3+\\binom{10}4+\\binom{10}5}{1024}=\\frac{120+210+252}{1024}=\\frac{291}{512}$.</p>",
"<p>(c) $\\frac{210}{1024}=\\frac{105}{512}$.</p>"
],
"sec": 3,
"id": "12-21",
"q": [
{
"t": "num",
"r": "1/1024",
"p": "(a)"
},
{
"t": "num",
"r": "291/512",
"p": "(b)"
},
{
"t": "num",
"r": "105/512",
"p": "(c)"
}
],
"mode": "scritta"
},
{
"n": 22,
"level": 2,
"text": "<p>Si lancia $10$ volte una coppia di dadi. Calcolare la probabilità che la somma delle facce sia un numero pari: (a) solo le prime $3$ volte; (b) non più di $3$ volte; (c) nessuna volta; (d) tutte le volte; (e) $3$ volte.</p>",
"steps": [
"<p>La somma è pari con probabilità $\\frac{18}{36}=\\frac12$. (a) $\\frac1{1024}$.</p>",
"<p>(b) $\\frac{1+10+45+120}{1024}=\\frac{176}{1024}=\\frac{11}{64}$.</p>",
"<p>(c) $\\frac1{1024}$.</p>",
"<p>(d) $\\frac1{1024}$.</p>",
"<p>(e) $\\frac{120}{1024}=\\frac{15}{128}$.</p>"
],
"sec": 3,
"id": "12-22",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{1}{1024}$",
"$\\frac{15}{128}$",
"$\\frac{3}{10}$",
"$\\frac{1}{8}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{11}{64}$",
"$\\frac{15}{128}$",
"$\\frac{1}{2}$",
"$\\frac{7}{64}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac{1}{1024}$",
"$0$",
"$\\frac{1}{2}$",
"$\\frac{1}{10}$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$\\frac{1}{1024}$",
"$1$",
"$\\frac{1}{2}$",
"$\\frac{1}{10}$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$\\frac{15}{128}$",
"$\\frac{1}{1024}$",
"$\\frac{11}{64}$",
"$\\frac{3}{10}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 23,
"level": 2,
"text": "<p>Un'urna contiene $4$ palline rosse e $6$ verdi. Si estrae $8$ volte una pallina, rimettendola ogni volta nell'urna. Calcolare la probabilità che la pallina rossa si presenti: (a) solo le ultime $3$ volte; (b) tre volte; (c) nessuna volta; (d) tutte le volte. Calcolare poi il valore atteso, la varianza e la deviazione standard del numero di volte in cui esce la pallina rossa.</p>",
"steps": [
"<p>$p=\\frac25$. (a) $\\bigl(\\frac25\\bigr)^3\\bigl(\\frac35\\bigr)^5=\\frac{1944}{390\\,625}$.</p>",
"<p>(b) $\\binom83\\cdot\\frac{1944}{390\\,625}=\\frac{108\\,864}{390\\,625}\\simeq0{,}28$.</p>",
"<p>(c) $\\bigl(\\frac35\\bigr)^8=\\frac{6561}{390\\,625}$.</p>",
"<p>(d) $\\bigl(\\frac25\\bigr)^8=\\frac{256}{390\\,625}$. $\\langle X\\rangle=\\frac{16}5$, $\\sigma^2=\\frac{48}{25}$, $\\sigma\\simeq1{,}39$.</p>"
],
"sec": 3,
"id": "12-23",
"q": [
{
"t": "num",
"r": "1944/390625",
"p": "(a)"
},
{
"t": "num",
"r": "108864/390625",
"p": "(b)"
},
{
"t": "num",
"r": "6561/390625",
"p": "(c)"
},
{
"t": "num",
"r": "256/390625",
"p": "(d)"
},
{
"t": "num",
"r": "16/5",
"p": "$\\langle X\\rangle=$"
},
{
"t": "num",
"r": "48/25",
"p": "$\\sigma^2=$"
}
],
"mode": "scritta"
},
{
"n": 24,
"level": 2,
"text": "<p>Nella situazione dell'Esercizio 12.13 ($6$ estrazioni con reinserimento da un'urna con $40$ palline rosse, $10$ bianche e $30$ verdi), usare la distribuzione binomiale per calcolare: (a) la probabilità di estrarre $2$ palline bianche e $4$ di un colore diverso dal bianco, non necessariamente in questo ordine; (b) il valore atteso e (c) la varianza del numero di palline bianche estratte.</p>",
"steps": [
"<p>Successo: pallina bianca, $p=\\frac18$. (a) $\\binom62\\bigl(\\frac18\\bigr)^2\\bigl(\\frac78\\bigr)^4\\simeq0{,}137$.</p>",
"<p>(b) $6\\cdot\\frac18=\\frac34$.</p>",
"<p>(c) $6\\cdot\\frac18\\cdot\\frac78=\\frac{21}{32}$.</p>"
],
"sec": 3,
"id": "12-24",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{36015}{262144}$",
"$\\frac{1}{64}$",
"$\\frac{15}{64}$",
"$\\frac{2401}{4096}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{3}{4}$",
"$\\frac{1}{8}$",
"$\\frac{21}{32}$",
"$2$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac{21}{32}$",
"$\\frac{3}{4}$",
"$\\frac{7}{64}$",
"$\\frac{9}{16}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 25,
"level": 3,
"text": "<p>Un'urna contiene $10$ palline nere, $5$ bianche e $15$ verdi. Si estraggono $5$ palline con reinserimento. Calcolare la probabilità che: (a) nessuna sia bianca; (b) $3$ siano bianche; (c) almeno una sia bianca; (d) si ottengano $2$ palline nere e $3$ bianche, non necessariamente in questo ordine; (e) si ottengano $2$ nere, $2$ bianche e $1$ verde, non necessariamente in questo ordine. (f) Calcolare la probabilità dell'evento (d) se le $5$ palline vengono estratte contemporaneamente.</p>",
"steps": [
"<p>$P(B)=\\frac16$, $P(N)=\\frac13$, $P(V)=\\frac12$. (a) $\\bigl(\\frac56\\bigr)^5=\\frac{3125}{7776}\\simeq0{,}40$.</p>",
"<p>(b) $\\binom53\\bigl(\\frac16\\bigr)^3\\bigl(\\frac56\\bigr)^2=\\frac{250}{7776}\\simeq0{,}032$.</p>",
"<p>(c) $1-\\frac{3125}{7776}=\\frac{4651}{7776}\\simeq0{,}60$.</p>",
"<p>(d) $\\binom53\\bigl(\\frac13\\bigr)^2\\bigl(\\frac16\\bigr)^3=\\frac{10}{1944}\\simeq0{,}005$.</p>",
"<p>(e) $\\binom52\\binom32\\bigl(\\frac13\\bigr)^2\\bigl(\\frac16\\bigr)^2\\frac12=\\frac{30}{648}\\simeq0{,}046$.</p>",
"<p>(f) Senza reinserimento: $\\frac{\\binom{10}2\\binom53}{\\binom{30}5}=\\frac{25}{7917}\\simeq0{,}003$.</p>"
],
"sec": 3,
"id": "12-25",
"q": [
{
"t": "num",
"r": "3125/7776",
"p": "(a)"
},
{
"t": "num",
"r": "250/7776",
"p": "(b)"
},
{
"t": "num",
"r": "4651/7776",
"p": "(c)"
},
{
"t": "num",
"r": "10/1944",
"p": "(d)"
},
{
"t": "num",
"r": "30/648",
"p": "(e)"
},
{
"t": "num",
"r": "25/7917",
"p": "(f)"
}
],
"mode": "scritta"
},
{
"n": 26,
"level": 2,
"text": "<p>Con la stessa urna dell'esercizio precedente ($10$ palline nere, $5$ bianche e $15$ verdi) si estraggono $5$ palline con reinserimento. Calcolare la probabilità che: (a) nessuna sia nera; (b) $3$ siano nere; (c) si ottengano $3$ palline nere e $2$ verdi, non necessariamente in questo ordine; (d) si ottengano $2$ nere, $2$ verdi e $1$ bianca, non necessariamente in questo ordine.</p>",
"steps": [
"<p>(a) $\\bigl(\\frac23\\bigr)^5=\\frac{32}{243}\\simeq0{,}13$.</p>",
"<p>(b) $\\binom53\\bigl(\\frac13\\bigr)^3\\bigl(\\frac23\\bigr)^2=\\frac{40}{243}\\simeq0{,}16$.</p>",
"<p>(c) $\\binom53\\bigl(\\frac13\\bigr)^3\\bigl(\\frac12\\bigr)^2=\\frac{10}{108}=\\frac5{54}\\simeq0{,}09$.</p>",
"<p>(d) $\\binom52\\binom32\\bigl(\\frac13\\bigr)^2\\bigl(\\frac12\\bigr)^2\\frac16=\\frac{30}{216}=\\frac5{36}\\simeq0{,}14$.</p>"
],
"sec": 3,
"id": "12-26",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{32}{243}$",
"$\\frac{1}{243}$",
"$\\frac{211}{243}$",
"$\\frac{2}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{40}{243}$",
"$\\frac{1}{27}$",
"$\\frac{10}{243}$",
"$\\frac{1}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac{5}{54}$",
"$\\frac{1}{108}$",
"$\\frac{40}{243}$",
"$\\frac{1}{6}$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$\\frac{5}{36}$",
"$\\frac{1}{216}$",
"$\\frac{5}{108}$",
"$\\frac{1}{3}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 27,
"level": 2,
"text": "<p>Un'urna contiene $30$ palline: $8$ verdi, $12$ rosse e $10$ bianche. Se ne estraggono $3$, una dopo l'altra. Calcolare la probabilità che almeno una sia verde: (a) se ogni pallina estratta viene rimessa nell'urna prima dell'estrazione successiva; (b) se non viene rimessa.</p>",
"steps": [
"<p>Con l'evento opposto (nessuna verde). (a) $1-\\bigl(\\frac{22}{30}\\bigr)^3=1-\\frac{1331}{3375}\\simeq0{,}606$.</p>",
"<p>(b) $1-\\frac{22\\cdot21\\cdot20}{30\\cdot29\\cdot28}=1-\\frac{11}{29}=\\frac{18}{29}\\simeq0{,}621$.</p>"
],
"sec": 3,
"id": "12-27",
"q": [
{
"t": "num",
"r": "1-(22/30)^3",
"p": "(a)"
},
{
"t": "num",
"r": "18/29",
"p": "(b)"
}
],
"mode": "scritta"
},
{
"n": 28,
"level": 1,
"text": "<p>Un'urna contiene $30$ palline: $10$ rosse, $15$ verdi e $5$ bianche. Se ne estraggono due, rimettendo la prima nell'urna prima della seconda estrazione. Calcolare la probabilità che siano: (a) dello stesso colore; (b) tutte e due rosse; (c) tutte e due verdi; (d) di colore diverso; (e) una bianca e una nera.</p>",
"steps": [
"<p>(b) $\\bigl(\\frac13\\bigr)^2=\\frac19$. (c) $\\bigl(\\frac12\\bigr)^2=\\frac14$. (a) $\\frac19+\\frac14+\\frac1{36}=\\frac7{18}$. (d) $1-\\frac7{18}=\\frac{11}{18}$. (e) Non ci sono palline nere: $0$.</p>"
],
"sec": 3,
"id": "12-28",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac{7}{18}$",
"$\\frac{1}{3}$",
"$\\frac{11}{18}$",
"$\\frac{1}{2}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$\\frac{1}{9}$",
"$\\frac{1}{3}$",
"$\\frac{2}{3}$",
"$\\frac{1}{6}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$\\frac{1}{4}$",
"$\\frac{1}{2}$",
"$\\frac{1}{9}$",
"$\\frac{7}{18}$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$\\frac{11}{18}$",
"$\\frac{7}{18}$",
"$\\frac{1}{2}$",
"$\\frac{2}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "(e)",
"o": [
"$0$",
"$\\frac{1}{36}$",
"$\\frac{1}{6}$",
"$\\frac{1}{18}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 29,
"level": 1,
"text": "<p>Si lanciano contemporaneamente $3$ dadi. Calcolare la probabilità che: (a) le tre facce siano uguali; (b) almeno una faccia sia diversa dalle altre; (c) almeno una faccia sia pari; (d) le tre facce siano dispari; (e) le tre facce siano pari.</p>",
"steps": [
"<p>(a) $\\frac6{216}=\\frac1{36}$.</p>",
"<p>(b) L'opposto di (a): $\\frac{35}{36}$. (d) $\\bigl(\\frac12\\bigr)^3=\\frac18$.</p>",
"<p>(c) L'opposto di</p>",
"<p>(d): $\\frac78$.</p>",
"<p>(e) $\\frac18$.</p>"
],
"sec": 3,
"id": "12-29",
"q": [
{
"t": "num",
"r": "1/36",
"p": "(a)"
},
{
"t": "num",
"r": "35/36",
"p": "(b)"
},
{
"t": "num",
"r": "7/8",
"p": "(c)"
},
{
"t": "num",
"r": "1/8",
"p": "(d)"
},
{
"t": "num",
"r": "1/8",
"p": "(e)"
}
],
"mode": "scritta"
},
{
"n": 30,
"level": 2,
"text": "<p>Un'urna contiene i $90$ numeri del lotto. Si estrae una pallina, e il numero estratto è un multiplo di $4$. Calcolare la probabilità che sia anche un multiplo di $6$.</p>",
"steps": [
"<p>I multipli di $4$ fra $1$ e $90$ sono $22$; di questi sono multipli di $6$ i multipli di $12$, che sono $7$. $P(E_2\\mid E_1)=\\frac{7/90}{22/90}=\\frac7{22}$.</p>"
],
"sec": 4,
"id": "12-30",
"q": [
{
"t": "mc",
"p": "$P=$",
"o": [
"$\\frac{7}{22}$",
"$\\frac{7}{90}$",
"$\\frac{1}{6}$",
"$\\frac{11}{45}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 31,
"level": 2,
"text": "<p>Risolvere l'Esercizio 12.9 con la formula della probabilità condizionata: calcolare $P(E_1)$, $P(E_1\\cap E_2)$ e $P(E_2\\mid E_1)$, dove $E_1$ = “esce almeno un $2$” ed $E_2$ = “la somma è $6$”.</p>",
"steps": [
"<p>$|\\mathcal S|=36$. $P(E_1)=\\frac{11}{36}$; $P(E_1\\cap E_2)=\\frac2{36}$; $P(E_2\\mid E_1)=\\frac{2/36}{11/36}=\\frac2{11}$.</p>"
],
"sec": 4,
"id": "12-31",
"q": [
{
"t": "num",
"r": "11/36",
"p": "$P(E_1)=$"
},
{
"t": "num",
"r": "1/18",
"p": "$P(E_1\\cap E_2)=$"
},
{
"t": "num",
"r": "2/11",
"p": "$P(E_2\\mid E_1)=$"
}
],
"mode": "scritta"
},
{
"n": 32,
"level": 2,
"text": "<p>Un'urna contiene palline, ciascuna di colore rosso o nero e contrassegnata dal numero uno o dal numero due. La probabilità di estrarre una pallina rossa è $\\frac14$; quella di estrarre una pallina rossa con il numero uno è $\\frac1{10}$; quella di estrarre una pallina nera con il numero uno è $\\frac12$. (a) Calcolare la probabilità di estrarre: (i) una pallina nera; (ii) una pallina con il numero uno; (iii) una pallina nera, sapendo che ha il numero due. (b) Gli eventi “la pallina ha il numero due” e “la pallina è nera” sono indipendenti?</p>",
"steps": [
"<p>(i) $P(N)=1-\\frac14=\\frac34$. (ii) $P(\\mathbf1)=\\frac1{10}+\\frac12=\\frac35$. (iii) $P(N\\cap\\mathbf2)=\\frac34-\\frac12=\\frac14$, $P(\\mathbf2)=\\frac25$, $P(N\\mid\\mathbf2)=\\frac{1/4}{2/5}=\\frac58$. (b) No: $\\frac58\\ne\\frac34=P(N)$ (equivalentemente $\\frac14\\ne\\frac34\\cdot\\frac25$).</p>"
],
"sec": 4,
"id": "12-32",
"q": [
{
"t": "num",
"r": "3/4",
"p": "(i) $P(N)=$"
},
{
"t": "num",
"r": "3/5",
"p": "(ii)"
},
{
"t": "num",
"r": "5/8",
"p": "(iii) $P(N\\mid\\mathbf2)=$"
},
{
"t": "mc",
"p": "(b) gli eventi",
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
"n": 33,
"level": 3,
"text": "<p>(Approfondimento 33.1) Per curare un'infezione si usa l'antibiotico $A$. L'infezione è causata dal batterio $X$ con probabilità del $60\\%$. Se il batterio è $X$, l'antibiotico è efficace nell'$80\\%$ dei casi; altrimenti l'efficacia scende al $5\\%$. Calcolare la probabilità che l'infezione guarisca somministrando l'antibiotico $A$.</p>",
"steps": [
"<p>Probabilità totale: $P(E)=P(E\\mid X)\\,P(X)+P(E\\mid X^c)\\,P(X^c)=0{,}8\\cdot0{,}6+0{,}05\\cdot0{,}4=0{,}5$.</p>"
],
"sec": 4,
"id": "12-33",
"q": [
{
"t": "mc",
"p": "$P(\\text{guarigione})=$",
"o": [
"$0{,}5$",
"$0{,}48$",
"$0{,}85$",
"$0{,}425$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 34,
"level": 3,
"text": "<p>(Approfondimento 33.1) Una pallina può essere estratta da un'urna $A$, con probabilità $0{,}4$, o da un'urna $B$, con probabilità $0{,}6$. La probabilità che una pallina estratta dall'urna $A$ sia rossa è $0{,}8$; se è estratta dall'urna $B$ è $0{,}6$. Calcolare la probabilità che, se la pallina estratta è rossa, sia stata estratta dall'urna $A$.</p>",
"steps": [
"<p>$P(R)=0{,}8\\cdot0{,}4+0{,}6\\cdot0{,}6=0{,}68$; per Bayes $P(A\\mid R)=\\frac{0{,}32}{0{,}68}=\\frac8{17}\\simeq0{,}47$.</p>"
],
"sec": 4,
"id": "12-34",
"q": [
{
"t": "num",
"r": "8/17"
}
],
"mode": "scritta"
},
{
"n": 35,
"level": 3,
"text": "<p>(Approfondimento 33.1) Si hanno tre urne: la prima contiene $5$ palline nere e $10$ bianche; la seconda $15$ nere e $20$ bianche; la terza $6$ rosse e $6$ verdi. Si sceglie da quale delle prime due urne estrarre estraendo una pallina dalla terza: se esce rossa si estrae dalla prima, se esce verde dalla seconda. Qual è la probabilità che, se la pallina estratta è nera, provenga dalla prima urna?</p>",
"steps": [
"<p>$P(N)=\\frac12\\cdot\\frac13+\\frac12\\cdot\\frac37=\\frac8{21}$; $P(\\text{prima}\\mid N)=\\frac{1/6}{8/21}=\\frac7{16}$.</p>"
],
"sec": 4,
"id": "12-35",
"q": [
{
"t": "mc",
"p": "$P(\\text{prima}\\mid\\text{nera})=$",
"o": [
"$\\frac{7}{16}$",
"$\\frac{1}{3}$",
"$\\frac{8}{21}$",
"$\\frac{1}{2}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 36,
"level": 3,
"text": "<p>(Approfondimento 33.1) Con l'urna dell'Esercizio 12.25 ($10$ palline nere, $5$ bianche e $15$ verdi) si fa questo esperimento: si lancia un dado, e il risultato dice quante palline estrarre dall'urna con reinserimento. (a) Calcolare la probabilità che nessuna delle palline estratte sia bianca, sapendo che il dado ha dato $3$. (b) Calcolare la probabilità che nessuna delle palline estratte sia bianca.</p>",
"steps": [
"<p>Sia $D_n$ = “il dado dà $n$”. (a) $P(E\\mid D_3)=\\bigl(\\frac56\\bigr)^3=\\frac{125}{216}\\simeq0{,}58$.</p>",
"<p>(b) Gli eventi $D_1,\\dots,D_6$ sono incompatibili e la loro unione è l'evento certo: $P(E)=\\sum_{n=1}^6P(E\\mid D_n)P(D_n)=\\frac16\\sum_{n=1}^6\\bigl(\\frac56\\bigr)^n\\simeq0{,}55$.</p>"
],
"sec": 4,
"id": "12-36",
"q": [
{
"t": "num",
"r": "125/216",
"p": "(a)"
},
{
"t": "num",
"r": "0.554",
"p": "(b) (tre cifre decimali)",
"tol": 0.001
}
],
"mode": "scritta"
},
{
"n": 37,
"level": 3,
"text": "<p>(Approfondimento 33.1) In un esperimento l'evento $A$ ha probabilità $\\frac13$. (a) Calcolare il valore atteso $m$ e la varianza $\\sigma^2$ della variabile aleatoria $X$ = “numero di volte in cui $A$ si verifica in $12$ prove indipendenti”. (b) Si lanciano due dadi e si fanno $n$ prove indipendenti dell'esperimento, dove $n$ è la somma dei due dadi. Calcolare la probabilità che $A$ si verifichi $10$ volte.</p>",
"steps": [
"<p>(a) Binomiale: $m=12\\cdot\\frac13=4$, $\\sigma^2=12\\cdot\\frac13\\cdot\\frac23=\\frac83$.</p>",
"<p>(b) Servono $n\\ge10$, con $P(n=10)=\\frac3{36}$, $P(n=11)=\\frac2{36}$, $P(n=12)=\\frac1{36}$: $P=\\bigl(\\frac13\\bigr)^{10}\\frac3{36}+11\\bigl(\\frac13\\bigr)^{10}\\frac23\\cdot\\frac2{36}+66\\bigl(\\frac13\\bigr)^{10}\\bigl(\\frac23\\bigr)^2\\frac1{36}\\simeq2{,}2\\cdot10^{-5}$.</p>"
],
"sec": 4,
"id": "12-37",
"q": [
{
"t": "mc",
"p": "(a) $m=$",
"o": [
"$4$",
"$3$",
"$6$",
"$\\frac{8}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sigma^2=$",
"o": [
"$\\frac{8}{3}$",
"$4$",
"$\\frac{4}{3}$",
"$\\frac{2}{9}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $P=$",
"o": [
"$\\bigl(\\frac13\\bigr)^{10}\\frac3{36}+11\\bigl(\\frac13\\bigr)^{10}\\frac23\\cdot\\frac2{36}+66\\bigl(\\frac13\\bigr)^{10}\\bigl(\\frac23\\bigr)^2\\frac1{36}$",
"$\\bigl(\\frac13\\bigr)^{10}$",
"$\\binom{12}{10}\\bigl(\\frac13\\bigr)^{10}\\bigl(\\frac23\\bigr)^2$",
"$\\bigl(\\frac13\\bigr)^{10}\\frac3{36}+\\bigl(\\frac13\\bigr)^{10}\\frac2{36}+\\bigl(\\frac13\\bigr)^{10}\\frac1{36}$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 38,
"level": 1,
"text": "<p>Una variabile aleatoria continua $X$ è distribuita in modo uniforme sull'intervallo $[4,8]$. Trovare la densità di probabilità e calcolare il valore atteso, la varianza e la deviazione standard di $X$.</p>",
"steps": [
"<p>$\\rho(x)=\\frac14$ su $[4,8]$; $\\langle X\\rangle=\\int_4^8\\frac x4\\,dx=6$; $\\sigma^2=\\int_4^8\\frac{(x-6)^2}4\\,dx=\\frac43\\simeq1{,}33$; $\\sigma\\simeq1{,}15$.</p>"
],
"sec": 5,
"id": "12-38",
"q": [
{
"t": "num",
"r": "1/4",
"p": "$\\rho(x)=$ (su $[4,8]$)"
},
{
"t": "num",
"r": "6",
"p": "$\\langle X\\rangle=$"
},
{
"t": "num",
"r": "4/3",
"p": "$\\sigma^2=$"
},
{
"t": "num",
"r": "1.155",
"p": "$\\sigma\\simeq$",
"tol": 0.005
}
],
"mode": "scritta"
},
{
"n": 39,
"level": 2,
"text": "<p>Una variabile aleatoria continua $X$ è distribuita sull'intervallo $[0,1]$ con densità $\\rho(x)=C(x-1)^2$, dove $C$ è una costante. (a) Determinare $C$. (b) Calcolare il valore atteso $m$, la varianza $\\sigma^2$ e la deviazione standard di $X$. (c) Calcolare la probabilità che $|X-m|$ sia maggiore o uguale a $2\\sigma$.</p>",
"steps": [
"<p>(a) $\\int_0^1C(x-1)^2\\,dx=\\frac C3=1$: $C=3$.</p>",
"<p>(b) $m=\\int_0^13x(x-1)^2\\,dx=\\frac14$; $\\sigma^2=\\int_0^13\\bigl(x-\\frac14\\bigr)^2(x-1)^2\\,dx=\\frac3{80}$; $\\sigma\\simeq0{,}194$.</p>",
"<p>(c) $m-2\\sigma&lt;0$, quindi $P=P(X\\ge m+2\\sigma)=\\int_{m+2\\sigma}^13(x-1)^2\\,dx=(1-m-2\\sigma)^3\\simeq0{,}048$.</p>"
],
"sec": 5,
"id": "12-39",
"q": [
{
"t": "num",
"r": "3",
"p": "(a) $C=$"
},
{
"t": "num",
"r": "1/4",
"p": "(b) $m=$"
},
{
"t": "num",
"r": "3/80",
"p": "$\\sigma^2=$"
},
{
"t": "num",
"r": "0.048",
"p": "(c) (tre cifre decimali)",
"tol": 0.001
}
],
"mode": "scritta"
},
{
"n": 40,
"level": 3,
"text": "<p>Una variabile aleatoria continua $X$ assume valori in $[b,+\\infty)$ con densità $\\rho(x)=\\dfrac3{x^4}$. (a) Calcolare $b$. (b) Calcolare il valore atteso, la varianza e la deviazione standard. (c) Calcolare $P\\bigl(|X-\\langle X\\rangle|\\ge\\frac32\\sigma\\bigr)$. (d) Calcolare $P(X^2-4&lt;0)$.</p>",
"steps": [
"<p>(a) $\\int_b^{+\\infty}\\frac3{x^4}\\,dx=\\lim_{c\\to+\\infty}\\bigl(\\frac1{b^3}-\\frac1{c^3}\\bigr)=\\frac1{b^3}=1$: $b=1$.</p>",
"<p>(b) $\\langle X\\rangle=\\int_1^{+\\infty}\\frac3{x^3}\\,dx=\\frac32$; $\\langle X^2\\rangle=\\int_1^{+\\infty}\\frac3{x^2}\\,dx=3$, $\\sigma^2=3-\\frac94=\\frac34$, $\\sigma=\\frac{\\sqrt3}2\\simeq0{,}87$.</p>",
"<p>(c) $\\langle X\\rangle-\\frac32\\sigma\\simeq0{,}2&lt;1$, quindi $P=P\\bigl(X\\ge\\frac32+\\frac32\\sigma\\bigr)=\\frac1{(3/2+3\\sqrt3/4)^3}\\simeq0{,}046$.</p>",
"<p>(d) $P(1\\le X&lt;2)=\\int_1^2\\frac3{x^4}\\,dx=\\frac78$.</p>"
],
"sec": 5,
"id": "12-40",
"q": [
{
"t": "mc",
"p": "(a) $b=$",
"o": [
"$1$",
"$3$",
"$0$",
"$\\frac{1}{3}$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $\\langle X\\rangle=$",
"o": [
"$\\frac{3}{2}$",
"$3$",
"$1$",
"$\\frac{3}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sigma^2=$",
"o": [
"$\\frac{3}{4}$",
"$3$",
"$\\frac{3}{2}$",
"$\\frac{9}{4}$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$0{,}046$",
"$0{,}44$",
"$0{,}5$",
"$0{,}0027$"
],
"k": 0
},
{
"t": "mc",
"p": "(d)",
"o": [
"$\\frac{7}{8}$",
"$\\frac{1}{8}$",
"$\\frac{3}{8}$",
"$1$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 41,
"level": 2,
"text": "<p>Una variabile aleatoria continua $X$ assume valori in $[-1,1]$ con densità $\\rho(x)=\\frac34(1-x^2)$. (a) Calcolare il valore atteso, la varianza e la deviazione standard. (b) Calcolare $P\\bigl(|X-\\langle X\\rangle|\\ge2\\sigma\\bigr)$.</p>",
"steps": [
"<p>(a) $\\langle X\\rangle=0$ (integrale di una funzione dispari su un intervallo simmetrico); $\\sigma^2=\\frac34\\int_{-1}^1x^2(1-x^2)\\,dx=\\frac15$, $\\sigma=\\frac1{\\sqrt5}\\simeq0{,}447$.</p>",
"<p>(b) $2\\sigma\\simeq0{,}894$; per la simmetria $P=2\\cdot\\frac34\\int_{2\\sigma}^1(1-x^2)\\,dx\\simeq0{,}016$.</p>"
],
"sec": 5,
"id": "12-41",
"q": [
{
"t": "num",
"r": "0",
"p": "(a) $\\langle X\\rangle=$"
},
{
"t": "num",
"r": "1/5",
"p": "$\\sigma^2=$"
},
{
"t": "num",
"r": "0.016",
"p": "(b) (tre cifre decimali)",
"tol": 0.001
}
],
"mode": "scritta"
},
{
"n": 42,
"level": 3,
"text": "<p>Una variabile aleatoria continua $X$ assume valori in $[0,+\\infty)$ con densità $\\rho(x)=\\dfrac{\\log2}{2^x}$. (a) Calcolare la probabilità che $X\\in[0,1]$. (b) Calcolare il valore atteso di $X$.</p>",
"steps": [
"<p>$\\rho(x)=\\log2\\,e^{-x\\log2}$. (a) $\\int_0^1\\log2\\,e^{-x\\log2}\\,dx=1-e^{-\\log2}=\\frac12$.</p>",
"<p>(b) Per parti, $\\int_0^cx\\,\\rho(x)\\,dx=-c\\,e^{-c\\log2}+\\frac{1-e^{-c\\log2}}{\\log2}\\to\\frac1{\\log2}\\simeq1{,}44$ per $c\\to+\\infty$.</p>"
],
"sec": 5,
"id": "12-42",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$\\frac12$",
"$\\log2$",
"$\\frac14$",
"$1-\\log2$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $\\langle X\\rangle=$",
"o": [
"$\\frac1{\\log2}$",
"$\\log2$",
"$2$",
"$\\frac12$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 43,
"level": 2,
"text": "<p>Una variabile aleatoria continua $X$ a valori in $\\R$ ha densità $\\rho(x)$, media $m$ e deviazione standard $\\sigma$. Quanto valgono il valore atteso e la deviazione standard della variabile aleatoria $X+a$, dove $a$ è un numero reale assegnato?</p>",
"steps": [
"<p>$\\langle X+a\\rangle=\\int(x+a)\\rho(x)\\,dx=m+a\\int\\rho(x)\\,dx=m+a$; $\\sigma^2_{X+a}=\\bigl\\langle(X+a-m-a)^2\\bigr\\rangle=\\sigma^2$, quindi la deviazione standard resta $\\sigma$.</p>"
],
"sec": 5,
"id": "12-43",
"q": [
{
"t": "mc",
"p": "valore atteso di $X+a$:",
"o": [
"$m+a$",
"$m$",
"$a\\,m$",
"$m+a^2$"
],
"k": 0
},
{
"t": "mc",
"p": "deviazione standard di $X+a$:",
"o": [
"$\\sigma$",
"$\\sigma+a$",
"$a\\,\\sigma$",
"$\\sigma+a^2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 44,
"level": 1,
"text": "<p>Enunciare il teorema del limite centrale (per la media).</p>",
"steps": [
"<p>Se $X_1,\\dots,X_N$ sono risultati di prove indipendenti di una variabile $X$ con valore atteso $\\langle X\\rangle$ e deviazione standard $\\sigma$, per $N$ grande la media empirica $m_N=\\frac{X_1+\\dots+X_N}N$ è approssimativamente una variabile normale con media $\\langle X\\rangle$ e deviazione standard $\\frac\\sigma{\\sqrt N}$.</p>"
],
"sec": 6,
"id": "12-44",
"q": [
{
"t": "mc",
"p": "Per $N$ grande, la media empirica $m_N$ di $N$ prove indipendenti è approssimativamente",
"o": [
"normale, con media $\\langle X\\rangle$ e deviazione standard $\\frac\\sigma{\\sqrt N}$",
"normale, con media $\\langle X\\rangle$ e deviazione standard $\\sigma$",
"uguale a $\\langle X\\rangle$, senza dispersione",
"binomiale, con media $N\\langle X\\rangle$ e varianza $N\\sigma^2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 45,
"level": 1,
"text": "<p>Il peso delle uova di un allevamento è distribuito normalmente con $m=60$ g e $\\sigma=4$ g. Quale percentuale delle uova pesa: (a) fra $56$ e $64$ g; (b) fra $52$ e $68$ g; (c) più di $68$ g?</p>",
"steps": [
"<p>(a) $[m-\\sigma,m+\\sigma]$: $68{,}26\\%$.</p>",
"<p>(b) $[m-2\\sigma,m+2\\sigma]$: $95{,}44\\%$.</p>",
"<p>(c) Fuori da $[52,68]$ sta il $4{,}56\\%$, metà sopra: $2{,}28\\%$.</p>"
],
"sec": 6,
"id": "12-45",
"q": [
{
"t": "mc",
"p": "(a)",
"o": [
"$68{,}26\\%$",
"$95{,}44\\%$",
"$50\\%$",
"$34{,}13\\%$"
],
"k": 0
},
{
"t": "mc",
"p": "(b)",
"o": [
"$95{,}44\\%$",
"$68{,}26\\%$",
"$99{,}73\\%$",
"$47{,}72\\%$"
],
"k": 0
},
{
"t": "mc",
"p": "(c)",
"o": [
"$2{,}28\\%$",
"$4{,}56\\%$",
"$15{,}87\\%$",
"$0{,}27\\%$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 46,
"level": 1,
"text": "<p>La densità di una variabile normale è $\\rho(x)=\\frac1{\\sqrt{18\\pi}}\\,e^{-(x-5)^2/18}$. Quanto valgono $m$ e $\\sigma$? In quali punti il grafico di $\\rho$ ha i flessi?</p>",
"steps": [
"<p>$2\\sigma^2=18$, quindi $\\sigma=3$ (e $\\sqrt{2\\pi\\sigma^2}=\\sqrt{18\\pi}$); $m=5$. I flessi sono in $m\\pm\\sigma$: $x=2$ e $x=8$.</p>"
],
"sec": 6,
"id": "12-46",
"q": [
{
"t": "num",
"r": "5",
"p": "$m=$"
},
{
"t": "num",
"r": "3",
"p": "$\\sigma=$"
},
{
"t": "fin",
"r": "{2,8}",
"p": "ascisse dei flessi:"
}
],
"mode": "scritta"
},
{
"n": 47,
"level": 2,
"text": "<p>La temperatura minima di dicembre in una località è distribuita normalmente con $m=4\\,{}^\\circ$C e $\\sigma=2{,}5\\,{}^\\circ$C. Calcolare la probabilità che la minima di un giorno sia: (a) inferiore a $-1\\,{}^\\circ$C; (b) compresa fra $1{,}5$ e $9\\,{}^\\circ$C; (c) superiore a $6{,}5\\,{}^\\circ$C.</p>",
"steps": [
"<p>(a) $-1=m-2\\sigma$: $\\frac{1-0{,}9544}2=0{,}0228$.</p>",
"<p>(b) Da $m-\\sigma$ a $m+2\\sigma$: $\\frac{0{,}6826}2+\\frac{0{,}9544}2=0{,}8185$.</p>",
"<p>(c) $6{,}5=m+\\sigma$: $\\frac{1-0{,}6826}2=0{,}1587$.</p>"
],
"sec": 6,
"id": "12-47",
"q": [
{
"t": "num",
"r": "0.0228",
"p": "(a)",
"tol": 0.0002
},
{
"t": "num",
"r": "0.8185",
"p": "(b)",
"tol": 0.0002
},
{
"t": "num",
"r": "0.1587",
"p": "(c)",
"tol": 0.0002
}
],
"mode": "scritta"
},
{
"n": 48,
"level": 3,
"text": "<p>Si lancia $400$ volte una moneta; sia $X$ il numero di teste. (a) Calcolare il valore atteso e la deviazione standard di $X$. (b) Approssimando la binomiale con una normale con la stessa media e la stessa deviazione standard, stimare la probabilità che il numero di teste sia fra $180$ e $220$, e quella che sia maggiore di $230$.</p>",
"steps": [
"<p>(a) $\\langle X\\rangle=400\\cdot\\frac12=200$, $\\sigma=\\sqrt{400\\cdot\\frac12\\cdot\\frac12}=10$.</p>",
"<p>(b) $[180,220]=[m-2\\sigma,m+2\\sigma]$: circa $0{,}9544$. $230=m+3\\sigma$: circa $\\frac{1-0{,}9973}2\\simeq0{,}0014$.</p>"
],
"sec": 6,
"id": "12-48",
"q": [
{
"t": "mc",
"p": "(a) $\\langle X\\rangle=$",
"o": [
"$200$",
"$100$",
"$400$",
"$20$"
],
"k": 0
},
{
"t": "mc",
"p": "deviazione standard:",
"o": [
"$10$",
"$100$",
"$20$",
"$5$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) fra $180$ e $220$:",
"o": [
"$0{,}9544$",
"$0{,}6826$",
"$0{,}9973$",
"$0{,}4772$"
],
"k": 0
},
{
"t": "mc",
"p": "più di $230$:",
"o": [
"$0{,}0014$",
"$0{,}0027$",
"$0{,}0228$",
"$0{,}1587$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 49,
"level": 1,
"text": "<p>Dato un insieme di dati $X_1,\\dots,X_N$, definire la media, la varianza e la deviazione standard campionarie.</p>",
"steps": [
"<p>$m_X=\\frac1N\\sum_{k=1}^NX_k$; $s_X^2=\\frac1{N-1}\\sum_{k=1}^N(X_k-m_X)^2$; $s_X=\\sqrt{s_X^2}$.</p>"
],
"sec": 7,
"id": "12-49",
"q": [
{
"t": "mc",
"p": "(a) $m_X=$",
"o": [
"$\\frac1N\\sum_{k=1}^NX_k$",
"$\\frac1{N-1}\\sum_{k=1}^NX_k$",
"$\\sum_{k=1}^NX_k$",
"$\\frac{X_1+X_N}2$"
],
"k": 0
},
{
"t": "mc",
"p": "(b) $s_X^2=$",
"o": [
"$\\frac1{N-1}\\sum_{k=1}^N(X_k-m_X)^2$",
"$\\frac1N\\sum_{k=1}^N(X_k-m_X)^2$",
"$\\frac1{N-1}\\sum_{k=1}^N(X_k-m_X)$",
"$\\frac1{N-1}\\sum_{k=1}^NX_k^2$"
],
"k": 0
},
{
"t": "mc",
"p": "(c) $s_X=$",
"o": [
"$\\sqrt{s_X^2}$",
"$\\frac{s_X^2}N$",
"$\\frac{s_X^2}{\\sqrt N}$",
"$(s_X^2)^2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 50,
"level": 1,
"text": "<p>Siano $y_1,\\dots,y_M$ i dati relativi a tutti gli elementi di una popolazione. Definire la media, la varianza e la deviazione standard di popolazione.</p>",
"steps": [
"<p>$\\mu=\\frac1M\\sum_{i=1}^My_i$; $\\sigma^2=\\frac1M\\sum_{i=1}^M(y_i-\\mu)^2$; $\\sigma=\\sqrt{\\sigma^2}$.</p>"
],
"sec": 7,
"id": "12-50",
"q": [
{
"t": "mc",
"p": "$\\mu=$",
"o": [
"$\\frac1M\\sum_{i=1}^My_i$",
"$\\frac1{M-1}\\sum_{i=1}^My_i$",
"$\\sum_{i=1}^My_i$",
"$\\frac{y_1+y_M}2$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sigma^2=$",
"o": [
"$\\frac1M\\sum_{i=1}^M(y_i-\\mu)^2$",
"$\\frac1{M-1}\\sum_{i=1}^M(y_i-\\mu)^2$",
"$\\frac1M\\sum_{i=1}^M(y_i-\\mu)$",
"$\\sqrt{\\frac1M\\sum_{i=1}^M(y_i-\\mu)^2}$"
],
"k": 0
},
{
"t": "mc",
"p": "$\\sigma=$",
"o": [
"$\\sqrt{\\sigma^2}$",
"$\\frac{\\sigma^2}M$",
"$\\frac{\\sigma^2}{\\sqrt M}$",
"$(\\sigma^2)^2$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 51,
"level": 2,
"text": "<p>Si sono pesate $30$ confezioni di riso da $1$ kg per verificarne il peso effettivo, ottenendo (in grammi): <span class=\"dm\">$$\\begin{array}{cccccccccc}\n1001 &amp; 999 &amp; 1001 &amp; 997 &amp; 1001 &amp; 996 &amp; 1001 &amp; 1004 &amp; 1004 &amp; 1004\\\\\n999 &amp; 1002 &amp; 997 &amp; 1004 &amp; 997 &amp; 1004 &amp; 1000 &amp; 996 &amp; 998 &amp; 999\\\\\n999 &amp; 1002 &amp; 997 &amp; 1002 &amp; 996 &amp; 1004 &amp; 999 &amp; 997 &amp; 996 &amp; 1000\n\\end{array}$$</span> (a) Disegnare l'istogramma delle osservazioni. (b) Determinare media, moda, mediana, varianza e deviazione standard del peso delle confezioni. (c) Determinare la percentuale delle confezioni con peso inferiore a $1$ kg.</p>",
"steps": [
"<p>(a) Frequenze: $996$: $4$; $997$: $5$; $998$: $1$; $999$: $5$; $1000$: $2$; $1001$: $4$; $1002$: $3$; $1003$: $0$; $1004$: $6$.</p>",
"<p>(b) $m=\\frac{29\\,996}{30}\\simeq999{,}9$; moda $1004$; mediana: la media del $15^\\circ$ e del $16^\\circ$ dato, $\\frac{999+1000}2=999{,}5$; $s^2\\simeq7{,}9$, $s\\simeq2{,}8$.</p>",
"<p>(c) $15$ confezioni su $30$: il $50\\%$.</p>"
],
"sec": 7,
"id": "12-51",
"q": [
{
"t": "num",
"r": "999.9",
"p": "(b) media (una cifra decimale)",
"tol": 0.05
},
{
"t": "num",
"r": "1004",
"p": "moda"
},
{
"t": "num",
"r": "999.5",
"p": "mediana"
},
{
"t": "num",
"r": "7.9",
"p": "varianza (una cifra decimale)",
"tol": 0.05
},
{
"t": "num",
"r": "2.8",
"p": "deviazione standard (una cifra decimale)",
"tol": 0.05
},
{
"t": "num",
"r": "50",
"p": "(c) percentuale"
}
],
"mode": "scritta"
},
{
"n": 52,
"level": 2,
"text": "<p>Si contano i chiodi in $20$ confezioni da $500$ chiodi, ottenendo <span class=\"dm\">$$\\begin{array}{cccccccccc}\n502 &amp; 500 &amp; 502 &amp; 503 &amp; 503 &amp; 497 &amp; 501 &amp; 500 &amp; 502 &amp; 498\\\\\n503 &amp; 500 &amp; 499 &amp; 501 &amp; 499 &amp; 500 &amp; 498 &amp; 503 &amp; 503 &amp; 497\n\\end{array}$$</span> (a) Disegnare l'istogramma delle osservazioni. (b) Determinare media, moda, mediana, varianza e deviazione standard del numero di chiodi per confezione. (c) Determinare la percentuale delle confezioni con meno di $500$ chiodi.</p>",
"steps": [
"<p>(a) Frequenze: $497$: $2$; $498$: $2$; $499$: $2$; $500$: $4$; $501$: $2$; $502$: $3$; $503$: $5$.</p>",
"<p>(b) $m=500{,}55$; moda $503$; mediana $\\frac{500+501}2=500{,}5$; $s^2\\simeq4{,}26$; $s\\simeq2{,}06$.</p>",
"<p>(c) $6$ su $20$: il $30\\%$.</p>"
],
"sec": 7,
"id": "12-52",
"q": [
{
"t": "num",
"r": "500.55",
"p": "(b) media"
},
{
"t": "num",
"r": "503",
"p": "moda"
},
{
"t": "num",
"r": "500.5",
"p": "mediana"
},
{
"t": "num",
"r": "4.26",
"p": "varianza (due cifre decimali)",
"tol": 0.005
},
{
"t": "num",
"r": "2.06",
"p": "deviazione standard (due cifre decimali)",
"tol": 0.005
},
{
"t": "num",
"r": "30",
"p": "(c) percentuale"
}
],
"mode": "scritta"
},
{
"n": 53,
"level": 2,
"text": "<p>Si effettuano $25$ misure di una grandezza e si ottengono i dati <span class=\"dm\">$$1,\\ 0,\\ 1,\\ 0,\\ 0,\\ -1,\\ 2,\\ -1,\\ 0,\\ 1,\\ 3,\\ -1,\\ -1,\\ 0,\\ 0,\\ -1,\\ 0,\\ 1,\\ -2,\\ -2,\\ 0,\\ -2,\\ -1,\\ -2,\\ 1 .$$</span> (a) Disegnare l'istogramma delle osservazioni. (b) Determinare media, moda, mediana, varianza e deviazione standard. (Poiché il numero dei dati è dispari, la mediana è il $13^\\circ$ dato, dopo averli ordinati.)</p>",
"steps": [
"<p>(a) Frequenze: $-2$: $4$; $-1$: $6$; $0$: $8$; $1$: $5$; $2$: $1$; $3$: $1$.</p>",
"<p>(b) $m=-\\frac4{25}=-0{,}16$; moda $0$; mediana $0$; $s^2=1{,}64$; $s\\simeq1{,}28$.</p>"
],
"sec": 7,
"id": "12-53",
"q": [
{
"t": "mc",
"p": "media:",
"o": [
"$-0{,}16$",
"$0$",
"$0{,}16$",
"$-4$"
],
"k": 0
},
{
"t": "mc",
"p": "moda:",
"o": [
"$0$",
"$-1$",
"$8$",
"$1$"
],
"k": 0
},
{
"t": "mc",
"p": "mediana:",
"o": [
"$0$",
"$-1$",
"$13$",
"$\\frac{1}{2}$"
],
"k": 0
},
{
"t": "mc",
"p": "varianza:",
"o": [
"$1{,}64$",
"$1{,}57$",
"$1{,}28$",
"$41$"
],
"k": 0
},
{
"t": "mc",
"p": "deviazione standard $\\simeq$",
"o": [
"$1{,}28$",
"$1{,}64$",
"$2{,}69$",
"$0{,}16$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 54,
"level": 2,
"text": "<p>Si effettuano delle misure di una grandezza e si ottengono i dati <span class=\"dm\">$$\\begin{array}{ccccccccccccccc}\n8 &amp; 4 &amp; 10 &amp; 16 &amp; 11 &amp; 13 &amp; 7 &amp; 13 &amp; 8 &amp; 9 &amp; 10 &amp; 6 &amp; 10 &amp; 9 &amp; 13\\\\\n8 &amp; 7 &amp; 9 &amp; 9 &amp; 9 &amp; 7 &amp; 9 &amp; 9 &amp; 10 &amp; 9 &amp; 9 &amp; 7 &amp; 9 &amp; 12 &amp; 11\n\\end{array}$$</span> (a) Disegnare l'istogramma delle osservazioni. (b) Determinare media, moda, mediana, varianza e deviazione standard.</p>",
"steps": [
"<p>(a) Frequenze: $4$: $1$; $6$: $1$; $7$: $5$; $8$: $3$; $9$: $11$; $10$: $4$; $11$: $2$; $12$: $1$; $13$: $3$; $16$: $1$.</p>",
"<p>(b) $m=\\frac{281}{30}\\simeq9{,}37$; moda $9$; mediana $9$; $s^2\\simeq5{,}76$; $s\\simeq2{,}40$.</p>"
],
"sec": 7,
"id": "12-54",
"q": [
{
"t": "num",
"r": "9.37",
"p": "(b) media (due cifre decimali)",
"tol": 0.005
},
{
"t": "num",
"r": "9",
"p": "moda"
},
{
"t": "num",
"r": "9",
"p": "mediana"
},
{
"t": "num",
"r": "5.76",
"p": "varianza (due cifre decimali)",
"tol": 0.01
},
{
"t": "num",
"r": "2.40",
"p": "deviazione standard (due cifre decimali)",
"tol": 0.005
}
],
"mode": "scritta"
},
{
"n": 55,
"level": 2,
"text": "<p>Una ditta produce una soluzione al $2\\%$ in volume ($2$ ml di soluto ogni $100$ ml di soluzione). Si considera un campione di $150$ bottiglie da $1$ litro e si misura il soluto contenuto in ogni bottiglia; arrotondando le misure a $17{,}5$; $18{,}5$; … ml si ottengono le frequenze <span class=\"dm\">$$\\begin{array}{c|cccccc}\n\\text{soluto (ml)} &amp; 17{,}5 &amp; 18{,}5 &amp; 19{,}5 &amp; 20{,}5 &amp; 21{,}5 &amp; 22{,}5\\\\ \\hline\n\\text{frequenza} &amp; 4 &amp; 26 &amp; 47 &amp; 46 &amp; 22 &amp; 5\n\\end{array}$$</span> (a) Disegnare l'istogramma delle osservazioni. (b) Determinare media, moda e deviazione standard del campione.</p>",
"steps": [
"<p>(b) $m=\\frac1{150}\\sum_iF_ix_i=\\frac{4\\cdot17{,}5+26\\cdot18{,}5+\\dots+5\\cdot22{,}5}{150}=\\frac{2996}{150}\\simeq20{,}0$ ml; moda $19{,}5$ ml; $s^2=\\frac1{149}\\sum F_i(x_i-m)^2\\simeq1{,}26$, $s\\simeq1{,}1$ ml.</p>"
],
"sec": 7,
"id": "12-55",
"q": [
{
"t": "mc",
"p": "media $\\simeq$",
"o": [
"$20{,}0$",
"$19{,}5$",
"$20{,}5$",
"$25{,}0$"
],
"k": 0
},
{
"t": "mc",
"p": "moda:",
"o": [
"$19{,}5$",
"$20{,}5$",
"$47$",
"$20{,}0$"
],
"k": 0
},
{
"t": "mc",
"p": "deviazione standard $\\simeq$",
"o": [
"$1{,}1$",
"$1{,}3$",
"$0{,}09$",
"$2{,}0$"
],
"k": 0
}
],
"mode": "mc"
},
{
"n": 56,
"level": 3,
"text": "<p>In una città ci sono $713$ bambini di età compresa fra i $21$ e i $27$ mesi. Se ne sceglie un campione di $60$ e se ne misura l'altezza; suddivise in classi, le altezze (in cm) hanno le frequenze <span class=\"dm\">$$\\begin{array}{c|cccccccc}\n\\text{classe} &amp; [70,74] &amp; [75,79] &amp; [80,84] &amp; [85,89] &amp; [90,94] &amp; [95,99] &amp; [100,104] &amp; [105,109]\\\\ \\hline\n\\text{frequenza} &amp; 1 &amp; 6 &amp; 5 &amp; 12 &amp; 18 &amp; 10 &amp; 7 &amp; 1\n\\end{array}$$</span> (a) Disegnare l'istogramma delle osservazioni. (b) Identificando ogni classe con il suo valore centrale, determinare media, moda, varianza e deviazione standard delle altezze del campione.</p>",
"steps": [
"<p>(b) I centri sono $72,77,\\dots,107$. $m=\\frac{72+77\\cdot6+82\\cdot5+87\\cdot12+92\\cdot18+97\\cdot10+102\\cdot7+107}{60}=\\frac{5435}{60}\\simeq90{,}6$ cm; moda $92$ cm (la classe $[90,94]$); $s^2=\\frac1{59}\\sum F_i(x_i-m)^2\\simeq61$, $s\\simeq7{,}8$ cm.</p>"
],
"sec": 7,
"id": "12-56",
"q": [
{
"t": "num",
"r": "90.6",
"p": "(b) media (una cifra decimale)",
"tol": 0.05
},
{
"t": "num",
"r": "92",
"p": "moda"
},
{
"t": "num",
"r": "61",
"p": "varianza (arrotondata all'unità)",
"tol": 0.5
},
{
"t": "num",
"r": "7.8",
"p": "deviazione standard (una cifra decimale)",
"tol": 0.05
}
],
"mode": "scritta"
}
]);
