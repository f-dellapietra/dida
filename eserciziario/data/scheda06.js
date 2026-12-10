// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("6", [
{
"n": 1,
"level": 1,
"text": "<p>Verificare con la definizione (con le successioni):  (a) $\\lim_{x\\to2}(x^2+1)=5$;  (b) $\\lim_{x\\to+\\infty}\\dfrac{3x-1}{x+2}=3$;  (c) $\\lim_{x\\to1}\\dfrac1{(x-1)^2}=+\\infty$.</p>",
"steps": [
"<p>(a) Se $x_n\\to2$, allora $x_n^2+1\\to5$ (algebra dei limiti).</p>",
"<p>(b) Se $x_n\\to+\\infty$, si raccoglie: $\\frac{3-1/x_n}{1+2/x_n}\\to3$.</p>",
"<p>(c) Se $x_n\\to1$ con $x_n\\ne1$, allora $(x_n-1)^2\\to0$ ed è positivo, quindi il reciproco tende a $+\\infty$.</p>"
],
"sec": 1,
"id": "6-1"
},
{
"n": 2,
"level": 1,
"text": "<p>Per $\\lim_{x\\to1}(4x-3)=1$, trovare un $\\delta$ che vada bene per $\\varepsilon=0{,}01$ nella definizione con $\\varepsilon$ e $\\delta$.</p>",
"steps": [
"<p>$|(4x-3)-1|=4|x-1|&lt;0{,}01$ se $|x-1|&lt;0{,}0025$: va bene $\\delta=0{,}0025$.</p>"
],
"sec": 1,
"id": "6-2"
},
{
"n": 3,
"level": 2,
"text": "<p>Dimostrare, trovando due successioni, che non esistono:  (a) $\\lim_{x\\to+\\infty}\\sin x$;  (b) $\\lim_{x\\to0}\\cos\\dfrac\\pi x$.</p>",
"steps": [
"<p>(a) Con $x_n=n\\pi$ si ha $\\sin x_n=0$; con $y_n=\\frac\\pi2+2n\\pi$ si ha $\\sin y_n=1$.</p>",
"<p>(b) Con $x_n=\\frac1{2n}$ si ha $\\cos(2n\\pi)=1$; con $y_n=\\frac1{2n+1}$ si ha $\\cos\\bigl((2n+1)\\pi\\bigr)=-1$.</p>"
],
"sec": 1,
"id": "6-3"
},
{
"n": 4,
"level": 1,
"text": "<p>Calcolare: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }\\lim_{x\\to+\\infty}\\frac{2x^3-x+1}{x^3+4x^2};\\qquad \\text{(b) }\\lim_{x\\to-\\infty}\\frac{x^2-3}{2x+1};\\qquad \\text{(c) }\\lim_{x\\to3}\\frac{x^2-9}{x^2-5x+6};\\\\\n\\text{(d) }\\lim_{x\\to-1}\\frac{x^3+1}{x+1};\\qquad \\text{(e) }\\lim_{x\\to0}\\frac{\\sqrt{4+x}-2}x;\\qquad \\text{(f) }\\lim_{x\\to+\\infty}\\bigl(\\sqrt{x^2+3x}-x\\bigr).\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) $2$;</p>",
"<p>(b) $-\\infty$ (domina $\\frac{x^2}{2x}=\\frac x2$);</p>",
"<p>(c) $\\frac{(x-3)(x+3)}{(x-3)(x-2)}=\\frac{x+3}{x-2}\\to6$;</p>",
"<p>(d) $x^3+1=(x+1)(x^2-x+1)$: il limite è $3$;</p>",
"<p>(e) razionalizzando, $\\frac1{\\sqrt{4+x}+2}\\to\\frac14$;</p>",
"<p>(f) $\\frac{3x}{\\sqrt{x^2+3x}+x}=\\frac3{\\sqrt{1+3/x}+1}\\to\\frac32$.</p>"
],
"sec": 2,
"id": "6-4"
},
{
"n": 5,
"level": 2,
"text": "<p>Calcolare con la gerarchia degli infiniti: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }\\lim_{x\\to+\\infty}\\frac{e^x+x^{100}}{e^x-\\log x};\\qquad \\text{(b) }\\lim_{x\\to+\\infty}\\frac{\\log(x^3+1)}{\\log x};\\qquad \\text{(c) }\\lim_{x\\to0^+}x^2\\log x;\\\\\n\\text{(d) }\\lim_{x\\to+\\infty}\\frac{(\\log x)^{10}}{x^{0{,}1}};\\qquad \\text{(e) }\\lim_{x\\to+\\infty}x^{1/\\log x}.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) Si divide per $e^x$: $\\frac{1+x^{100}/e^x}{1-\\log x/e^x}\\to1$;</p>",
"<p>(b) $\\log(x^3+1)=3\\log x+\\log\\bigl(1+\\frac1{x^3}\\bigr)$, quindi il quoziente tende a $3$;</p>",
"<p>(c) con $t=\\frac1x\\to+\\infty$: $-\\frac{\\log t}{t^2}\\to0$;</p>",
"<p>(d) $0$: ogni potenza di $x$, anche piccola, batte ogni potenza del logaritmo;</p>",
"<p>(e) $x^{1/\\log x}=e^{\\log x/\\log x}=e$ per ogni $x&gt;1$.</p>"
],
"sec": 2,
"id": "6-5"
},
{
"n": 6,
"level": 1,
"text": "<p>Calcolare con i limiti notevoli: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }\\lim_{x\\to0}\\frac{\\sin4x}{3x};\\qquad \\text{(b) }\\lim_{x\\to0}\\frac{1-\\cos2x}{x^2};\\qquad \\text{(c) }\\lim_{x\\to0}\\frac{\\tan5x}x;\\qquad \\text{(d) }\\lim_{x\\to0}\\frac{\\log(1+4x)}x;\\\\\n\\text{(e) }\\lim_{x\\to0}\\frac{e^{2x}-1}{3x};\\qquad \\text{(f) }\\lim_{x\\to0}\\frac{\\sqrt{1+x}-1}x;\\\\ \\text{(g) }\\lim_{x\\to0}(1-3x)^{1/x};\\qquad \\text{(h) }\\lim_{x\\to+\\infty}\\Bigl(1+\\frac1{2x}\\Bigr)^x.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) $\\frac43\\cdot\\frac{\\sin4x}{4x}\\to\\frac43$;</p>",
"<p>(b) $4\\cdot\\frac{1-\\cos2x}{(2x)^2}\\to2$;</p>",
"<p>(c) $5$;</p>",
"<p>(d) $4$;</p>",
"<p>(e) $\\frac23$;</p>",
"<p>(f) $\\frac12$ ($\\alpha=\\frac12$; oppure razionalizzando);</p>",
"<p>(g) $\\bigl[(1-3x)^{\\frac1{-3x}}\\bigr]^{-3}\\to e^{-3}$;</p>",
"<p>(h) $\\Bigl[\\bigl(1+\\frac1{2x}\\bigr)^{2x}\\Bigr]^{1/2}\\to\\sqrt e$.</p>"
],
"sec": 3,
"id": "6-6"
},
{
"n": 7,
"level": 2,
"text": "<p>Calcolare con un cambio di variabile, dicendo ogni volta dove va la nuova variabile: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }\\lim_{x\\to+\\infty}x\\tan\\frac1x;\\qquad \\text{(b) }\\lim_{x\\to\\pi}\\frac{1+\\cos x}{(x-\\pi)^2};\\qquad \\text{(c) }\\lim_{x\\to1}\\frac{x^3-1}{\\log x};\\\\\n\\text{(d) }\\lim_{x\\to0^+}x\\log^2x;\\qquad \\text{(e) }\\lim_{x\\to2}\\frac{2^x-4}{x-2};\\qquad \\text{(f) }\\lim_{x\\to+\\infty}x\\bigl(2^{1/x}-1\\bigr).\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) $t=\\frac1x\\to0^+$: $\\frac{\\tan t}t\\to1$;</p>",
"<p>(b) $t=x-\\pi\\to0$, $\\cos x=-\\cos t$: $\\frac{1-\\cos t}{t^2}\\to\\frac12$;</p>",
"<p>(c) $t=x-1\\to0$: $\\frac{(1+t)^3-1}t\\cdot\\frac t{\\log(1+t)}\\to3\\cdot1=3$;</p>",
"<p>(d) $t=\\frac1x\\to+\\infty$: $\\frac{(\\log t)^2}t\\to0$;</p>",
"<p>(e) $t=x-2\\to0$: $\\frac{4(2^t-1)}t=4\\log2\\cdot\\frac{e^{t\\log2}-1}{t\\log2}\\to4\\log2$;</p>",
"<p>(f) $t=\\frac1x\\to0^+$: $\\frac{2^t-1}t\\to\\log2$.</p>"
],
"sec": 3,
"id": "6-7"
},
{
"n": 8,
"level": 3,
"text": "<p>Calcolare: <span class=\"dm\">$$\\text{(a) }\\lim_{x\\to0}\\frac{e^{\\sin3x}-1}{\\log(1+x)};\\qquad \\text{(b) }\\lim_{x\\to0^+}(\\sin x)^x;\\qquad \\text{(c) }\\lim_{x\\to0}(\\cos x)^{1/x^2};\\qquad \\text{(d) }\\lim_{x\\to+\\infty}\\Bigl(\\cos\\frac1x\\Bigr)^{x^2}.$$</span></p>",
"steps": [
"<p>(a) $\\frac{e^{\\sin3x}-1}{\\sin3x}\\cdot\\frac{\\sin3x}{3x}\\cdot3\\cdot\\frac x{\\log(1+x)}\\to1\\cdot1\\cdot3\\cdot1=3$ (con $t=\\sin3x\\to0$ nel primo fattore).</p>",
"<p>(b) $(\\sin x)^x=e^{x\\log\\sin x}$, e $x\\log\\sin x=x\\log x+x\\log\\frac{\\sin x}x\\to0+0$: il limite è $1$.</p>",
"<p>(c) Con $a=\\cos x-1\\to0$: $(\\cos x)^{1/x^2}=\\bigl[(1+a)^{1/a}\\bigr]^{a/x^2}$, e $\\frac a{x^2}\\to-\\frac12$: il limite è $e^{-1/2}$.</p>",
"<p>(d) Con $t=\\frac1x\\to0^+$ diventa (c): $e^{-1/2}$.</p>"
],
"sec": 3,
"id": "6-8"
},
{
"n": 9,
"level": 1,
"text": "<p>Calcolare i limiti destro e sinistro e dire se il limite esiste:  (a) $\\dfrac1{x-2}$ per $x\\to2$;  (b) $e^{-1/x}$ per $x\\to0$;  (c) $\\dfrac{|x|}{x^2+x}$ per $x\\to0$;  (d) $\\arctan\\dfrac1x$ per $x\\to0$.</p>",
"steps": [
"<p>(a) $+\\infty$ e $-\\infty$: no;</p>",
"<p>(b) da destra $-\\frac1x\\to-\\infty$, quindi $0$; da sinistra $-\\frac1x\\to+\\infty$, quindi $+\\infty$: no;</p>",
"<p>(c) $\\frac{|x|}{x(x+1)}$: da destra $\\frac1{x+1}\\to1$, da sinistra $-\\frac1{x+1}\\to-1$: no;</p>",
"<p>(d) $\\frac\\pi2$ e $-\\frac\\pi2$: no.</p>"
],
"sec": 4,
"id": "6-9"
},
{
"n": 10,
"level": 2,
"text": "<p>Determinare tutti gli asintoti di: <span class=\"dm\">$$\\text{(a) }\\frac{x^2+x}{x-1};\\qquad \\text{(b) }\\frac{2x^2-1}{x^2+1};\\qquad \\text{(c) }\\sqrt{x^2+1};$$</span> <span class=\"dm\">$$\\text{(d) }x\\,e^{1/x};\\qquad \\text{(e) }\\log(x^2-4);\\qquad \\text{(f) }\\frac{x^3}{x^2-4}.$$</span></p>",
"steps": [
"<p>(a) Verticale $x=1$; obliquo $y=x+2$ da entrambe le parti ($m=1$, $q=\\lim\\frac{2x}{x-1}=2$).</p>",
"<p>(b) Orizzontale $y=2$; nessun verticale.</p>",
"<p>(c) Obliqui: $y=x$ per $x\\to+\\infty$ e $y=-x$ per $x\\to-\\infty$ (per esempio $\\sqrt{x^2+1}-x=\\frac1{\\sqrt{x^2+1}+x}\\to0$).</p>",
"<p>(d) Verticale $x=0$ da destra ($t=\\frac1x\\to+\\infty$: $\\frac{e^t}t\\to+\\infty$; da sinistra il limite è $0$); obliquo $y=x+1$ da entrambe le parti: $m=\\lim e^{1/x}=1$, $q=\\lim x\\bigl(e^{1/x}-1\\bigr)=1$ con $t=\\frac1x\\to0$.</p>",
"<p>(e) Dominio $|x|&gt;2$; verticali $x=\\pm2$ (il limite è $-\\infty$); nessun orizzontale né obliquo ($\\frac{\\log(x^2-4)}x\\to0$ ma $\\log(x^2-4)\\to+\\infty$).</p>",
"<p>(f) Verticali $x=\\pm2$; obliquo $y=x$ ($\\frac{x^3}{x^2-4}-x=\\frac{4x}{x^2-4}\\to0$).</p>"
],
"sec": 4,
"id": "6-10"
},
{
"n": 11,
"level": 1,
"text": "<p>Determinare il parametro in modo che la funzione sia continua nel suo insieme di definizione: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }f(x)=\\begin{cases}ax^2+1 &amp; x\\le1\\\\ 3x-a &amp; x&gt;1\\end{cases};\\qquad \\text{(b) }f(x)=\\begin{cases}\\dfrac{\\sin2x}x &amp; x\\ne0\\\\ b &amp; x=0\\end{cases};\\\\ \\text{(c) }f(x)=\\begin{cases}\\dfrac{e^x-1}x &amp; x&lt;0\\\\ x+c &amp; x\\ge0\\end{cases};\\qquad \\text{(d) }f(x)=\\begin{cases}(1+x)^{1/x} &amp; x&gt;0\\\\ k &amp; x=0\\end{cases}.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) In $1$: $a+1=3-a$, $a=1$.</p>",
"<p>(b) $b=\\lim_{x\\to0}\\frac{\\sin2x}x=2$.</p>",
"<p>(c) Il limite sinistro in $0$ è $1$, il valore è $c$: $c=1$.</p>",
"<p>(d) $k=e$.</p>"
],
"sec": 5,
"id": "6-11"
},
{
"n": 12,
"level": 2,
"text": "<p>Trovare e classificare i punti di discontinuità (eliminabile, di salto, di seconda specie): <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }\\frac{x^2-4}{x-2};\\qquad \\text{(b) }\\frac{\\sin x}{|x|};\\qquad \\text{(c) }e^{1/x};\\qquad \\text{(d) }\\frac{1-\\cos x}{x^2};\\\\\n\\text{(e) }\\frac x{x^2-1};\\qquad \\text{(f) }x\\sin\\frac1x;\\qquad \\text{(g) }\\log|x|;\\qquad \\text{(h) }\\lfloor x\\rfloor+\\lfloor-x\\rfloor.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) $2$, eliminabile (limite $4$).</p>",
"<p>(b) $0$, di salto (limiti destro e sinistro $1$ e $-1$).</p>",
"<p>(c) $0$, di seconda specie (limite destro $+\\infty$).</p>",
"<p>(d) $0$, eliminabile (limite $\\frac12$).</p>",
"<p>(e) $\\pm1$, di seconda specie.</p>",
"<p>(f) $0$, eliminabile: $|x\\sin\\frac1x|\\le|x|\\to0$.</p>",
"<p>(g) $0$, di seconda specie (limite $-\\infty$).</p>",
"<p>(h) La funzione vale $0$ negli interi e $-1$ altrove: ogni intero è una discontinuità eliminabile (il limite è $-1$, il valore è $0$).</p>"
],
"sec": 5,
"id": "6-12"
},
{
"n": 13,
"level": 1,
"text": "<p>Dimostrare che ogni equazione ha almeno una soluzione nell'intervallo indicato:  (a) $x^3+2x-5=0$ in $[1,2]$;  (b) $\\log x=2-x$ in $[1,2]$;  (c) $2^x=3x$ in $[0,1]$.</p>",
"steps": [
"<p>Si applica il teorema degli zeri a una funzione continua: (a) $f(1)=-2&lt;0$, $f(2)=7&gt;0$;</p>",
"<p>(b) $g(x)=\\log x+x-2$: $g(1)=-1$, $g(2)=\\log2&gt;0$;</p>",
"<p>(c) $h(x)=2^x-3x$: $h(0)=1$, $h(1)=-1$.</p>"
],
"sec": 6,
"id": "6-13"
},
{
"n": 14,
"level": 2,
"text": "<p>Per l'equazione (a) dell'esercizio precedente, eseguire quattro passi del metodo di bisezione. Quanto dista al più dallo zero il punto medio dell'ultimo intervallo? Quanti passi servono per un errore minore di $10^{-3}$?</p>",
"steps": [
"<p>Punti medi e segni di $f$: $1{,}5$ ($+$), $1{,}25$ ($-$), $1{,}375$ ($+$), $1{,}3125$ ($-$): lo zero sta in $[1{,}3125;\\,1{,}375]$, di lunghezza $\\frac1{16}$; il punto medio $1{,}34375$ dista al più $\\frac1{32}\\approx0{,}031$ dallo zero (che è $1{,}3283\\dots$). Dopo $n$ passi il punto medio dista al più $\\frac1{2^{n+1}}$: serve $2^{n+1}&gt;1000$, cioè $n\\ge9$.</p>"
],
"sec": 6,
"id": "6-14"
},
{
"n": 15,
"level": 2,
"text": "<p>(a) Dimostrare che $f(x)=x^5-3x+1$ assume il valore $10$ in qualche punto di $[1,2]$. (b) Quali delle seguenti funzioni hanno massimo e minimo? Il teorema di Weierstrass si applica?  $x^2-2x$ su $[0,3]$;  $\\frac1x$ su $[1,2]$;  $\\frac1x$ su $]0,1]$;  $e^{-x^2}$ su $\\R$;  $\\arctan x$ su $\\R$.</p>",
"steps": [
"<p>(a) $f(1)=-1$, $f(2)=27$, e $f$ è continua: per i valori intermedi assume ogni valore fra $-1$ e $27$, quindi anche $10$.</p>",
"<p>(b) $x^2-2x$ su $[0,3]$: minimo $-1$ in $1$, massimo $3$ in $3$ (Weierstrass si applica). $\\frac1x$ su $[1,2]$: massimo $1$, minimo $\\frac12$ (si applica). $\\frac1x$ su $]0,1]$: minimo $1$, nessun massimo (intervallo non chiuso). $e^{-x^2}$ su $\\R$: massimo $1$ in $0$, nessun minimo ($\\inf=0$; $\\R$ non è limitato). $\\arctan x$ su $\\R$: né massimo né minimo ($\\sup=\\frac\\pi2$, $\\inf=-\\frac\\pi2$).</p>"
],
"sec": 6,
"id": "6-15"
},
{
"n": 16,
"level": 1,
"text": "<p>Calcolare con la definizione:  (a) $f'(1)$ per $f(x)=2x^2-3x$;  (b) $f'(0)$ per $f(x)=\\dfrac1{x+2}$;  (c) $f'(9)$ per $f(x)=\\sqrt x$.</p>",
"steps": [
"<p>(a) $\\frac{2(1+h)^2-3(1+h)+1}h=\\frac{h+2h^2}h\\to1$;</p>",
"<p>(b) $\\frac{\\frac1{2+h}-\\frac12}h=-\\frac1{2(2+h)}\\to-\\frac14$;</p>",
"<p>(c) razionalizzando, $\\frac{\\sqrt{9+h}-3}h=\\frac1{\\sqrt{9+h}+3}\\to\\frac16$.</p>"
],
"sec": 7,
"id": "6-16"
},
{
"n": 17,
"level": 2,
"text": "<p>Dire se la funzione è derivabile nel punto indicato, calcolando derivata destra e sinistra: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }|x^2-1|\\text{ in }\\pm1;\\qquad \\text{(b) }\\begin{cases}x^2 &amp; x\\le0\\\\ x^3 &amp; x&gt;0\\end{cases}\\text{ in }0;\\\\ \\text{(c) }\\begin{cases}x+1 &amp; x&lt;0\\\\ e^x &amp; x\\ge0\\end{cases}\\text{ in }0;\\qquad \\text{(d) }\\begin{cases}x^2 &amp; x\\le1\\\\ 2x &amp; x&gt;1\\end{cases}\\text{ in }1.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) In $1$: derivata destra $2$ (lì $f=x^2-1$), sinistra $-2$ (lì $f=1-x^2$): punto angoloso; in $-1$ allo stesso modo (destra $2$, sinistra $-2$).</p>",
"<p>(b) Continua; derivate destra e sinistra $0$: derivabile, $f'(0)=0$.</p>",
"<p>(c) Continua ($f(0)=1$); derivate destra e sinistra $1$: derivabile, $f'(0)=1$.</p>",
"<p>(d) $f(1)=1$, ma il limite destro è $2$: non è continua, quindi non è derivabile.</p>"
],
"sec": 7,
"id": "6-17"
},
{
"n": 18,
"level": 1,
"text": "<p>Derivare con le regole: <span class=\"dm\">$$\\begin{gather*}\n\\text{(a) }5x^4-3x^2+2x;\\qquad \\text{(b) }x^3e^x;\\qquad \\text{(c) }x^2\\log x;\\qquad \\text{(d) }\\frac{x+1}{x^2+1};\\\\\n\\text{(e) }\\sin x\\cos x;\\qquad \\text{(f) }\\frac{e^x}{1+e^x};\\qquad \\text{(g) }\\sqrt x\\,\\log x;\\qquad \\text{(h) }x^{2/3};\\\\\n\\text{(i) }x\\cdot3^x;\\qquad \\text{(j) }\\tan x-x;\\qquad \\text{(k) }\\frac{\\log x}{x^2};\\qquad \\text{(l) }\\frac x{\\sin x}.\n\\end{gather*}$$</span></p>",
"steps": [
"<p>(a) $20x^3-6x+2$;</p>",
"<p>(b) $(x^3+3x^2)\\,e^x$;</p>",
"<p>(c) $2x\\log x+x$;</p>",
"<p>(d) $\\frac{1-2x-x^2}{(x^2+1)^2}$;</p>",
"<p>(e) $\\cos^2x-\\sin^2x$;</p>",
"<p>(f) $\\frac{e^x}{(1+e^x)^2}$;</p>",
"<p>(g) $\\frac{\\log x}{2\\sqrt x}+\\frac{\\sqrt x}x=\\frac{\\log x+2}{2\\sqrt x}$;</p>",
"<p>(h) $\\frac23x^{-1/3}$;</p>",
"<p>(i) $3^x(1+x\\log3)$;</p>",
"<p>(j) $\\frac1{\\cos^2x}-1=\\tan^2x$;</p>",
"<p>(k) $\\frac{1-2\\log x}{x^3}$;</p>",
"<p>(l) $\\frac{\\sin x-x\\cos x}{\\sin^2x}$.</p>"
],
"sec": 7,
"id": "6-18"
},
{
"n": 19,
"level": 2,
"text": "<p>(a) Scrivere l'equazione della retta tangente: a $y=x^3-2x$ in $x_0=1$; a $y=e^x$ in $x_0=1$; a $y=\\log x$ in $x_0=e$; a $y=\\sin x$ in $x_0=\\pi$. (b) Trovare i punti in cui la tangente è orizzontale: $x^3-3x$; $x\\,e^x$; $\\dfrac{\\log x}x$; $x^2e^x$.</p>",
"steps": [
"<p>(a) $y=x-2$;  $y=ex$;  $y=\\frac xe$;  $y=-(x-\\pi)$.</p>",
"<p>(b) $3x^2-3=0$: $x=\\pm1$;  $(1+x)e^x=0$: $x=-1$;  $\\frac{1-\\log x}{x^2}=0$: $x=e$;  $(x^2+2x)e^x=0$: $x=0$ e $x=-2$.</p>"
],
"sec": 7,
"id": "6-19"
},
{
"n": 20,
"level": 2,
"text": "<p>Un corpo si muove lungo una retta con legge oraria $s(t)=t^3-6t^2+9t$ (metri, secondi). Calcolare la velocità $v(t)=s'(t)$. In quali istanti il corpo è fermo? In quali intervalli di tempo torna indietro?</p>",
"steps": [
"<p>$v(t)=3t^2-12t+9=3(t-1)(t-3)$ m/s: è fermo in $t=1$ e $t=3$; torna indietro ($v&lt;0$) per $1&lt;t&lt;3$.</p>"
],
"sec": 7,
"id": "6-20"
},
{
"n": 21,
"level": 3,
"text": "<p>Mostrare che la retta tangente alla parabola $y=x^2$ nel punto $(a,a^2)$ incontra l'asse $y$ nel punto $(0,-a^2)$. Usare questo fatto per disegnare, con riga e squadra, la tangente alla parabola in un punto dato.</p>",
"steps": [
"<p>La tangente è $y=a^2+2a(x-a)=2ax-a^2$: per $x=0$ vale $-a^2$. Per disegnarla basta congiungere $(a,a^2)$ con il punto dell'asse $y$ simmetrico di $(0,a^2)$ rispetto all'origine.</p>"
],
"sec": 7,
"id": "6-21"
},
{
"n": 22,
"level": 2,
"text": "<p>Vero o falso? Motivare con una dimostrazione o con un controesempio.  (a) Se $f$ è continua in $x_0$, allora è derivabile in $x_0$.  (b) Se $f$ è derivabile in $x_0$, allora è continua in $x_0$.  (c) Se $f(a)f(b)&lt;0$, allora $f$ ha uno zero in $]a,b[$.  (d) $\\frac{\\sin x}x\\to1$ per $x\\to+\\infty$.  (e) Una funzione continua in $]0,1[$ ha massimo.  (f) La derivata di un prodotto è il prodotto delle derivate.</p>",
"steps": [
"<p>(a) Falso: $|x|$ in $0$.</p>",
"<p>(b) Vero (teorema di L18).</p>",
"<p>(c) Falso senza la continuità: $\\frac1x$ su $[-1,1]$.</p>",
"<p>(d) Falso: per il confronto il limite è $0$; $\\frac{\\sin x}x\\to1$ vale per $x\\to0$.</p>",
"<p>(e) Falso: $f(x)=x$ su $]0,1[$.</p>",
"<p>(f) Falso: $(x\\cdot x)'=2x$, mentre $1\\cdot1=1$.</p>"
],
"sec": 8,
"id": "6-22"
}
]);
