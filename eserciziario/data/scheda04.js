// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("4", [
{
"n": 1,
"level": 1,
"text": "<p>Lo iodio-131, usato in medicina nucleare, ha un tempo di dimezzamento di circa $8$ giorni. Partendo da $100$ mg, quanto ne resta dopo $24$ giorni? E dopo $30$ giorni? Dopo quanto tempo ne resta $1$ mg?</p>",
"steps": [
"<p>$N(t)=100\\cdot2^{-t/8}$. Dopo $24$ giorni (tre dimezzamenti) $12{,}5$ mg; dopo $30$ giorni $100\\cdot2^{-3{,}75}\\approx7{,}4$ mg. $2^{-t/8}=0{,}01$ dà $t=8\\log_2100\\approx53$ giorni.</p>"
],
"sec": 1,
"id": "4-1"
},
{
"n": 2,
"level": 2,
"text": "<p>Una popolazione cresce del $3\\,\\%$ all'anno. Calcolare il tempo di raddoppio esatto e quello dato dalla regola del $70$. Scrivere il modello nella forma $N_0e^{kt}$: quanto vale il tasso istantaneo $k$?</p>",
"steps": [
"<p>$T=\\dfrac{\\log2}{\\log1{,}03}\\approx23{,}4$ anni; regola del $70$: $\\frac{70}3\\approx23{,}3$ anni. $k=\\log1{,}03\\approx0{,}0296$, cioè circa $2{,}96\\,\\%$, un po' meno del $3\\,\\%$.</p>"
],
"sec": 1,
"id": "4-2"
},
{
"n": 3,
"level": 2,
"text": "<p>Il carbonio-14 ha tempo di dimezzamento di $5730$ anni. Un reperto contiene il $40\\,\\%$ del carbonio-14 che conteneva in origine. Quanti anni ha?</p>",
"steps": [
"<p>$2^{-t/5730}=0{,}4$: $t=5730\\log_2\\frac1{0{,}4}=5730\\,\\dfrac{\\log2{,}5}{\\log2}\\approx7{,}6\\cdot10^3$ anni.</p>"
],
"sec": 1,
"id": "4-3"
},
{
"n": 4,
"level": 2,
"text": "<p>Scrivere $N(t)=200\\cdot0{,}85^{t}$ nella forma $N_0e^{kt}$. Si tratta di crescita o di decadimento? Qual è il tempo di dimezzamento?</p>",
"steps": [
"<p>$k=\\log0{,}85\\approx-0{,}163$: decadimento, $N(t)=200\\,e^{-0{,}163\\,t}$. Il tempo di dimezzamento è $\\dfrac{\\log2}{-\\log0{,}85}\\approx4{,}27$.</p>"
],
"sec": 1,
"id": "4-4"
},
{
"n": 5,
"level": 2,
"text": "<p>Il pH di una soluzione è $-\\log_{10}[\\mathrm H^+]$, con la concentrazione in mol/L. Calcolare il pH di una soluzione con $[\\mathrm H^+]=3{,}2\\cdot10^{-5}$ mol/L. Quante volte è più grande la concentrazione di ioni idrogeno in una soluzione a pH $4$ rispetto a una a pH $6$?</p>",
"steps": [
"<p>$\\mathrm{pH}=5-\\log_{10}3{,}2\\approx4{,}49$. A pH $4$ la concentrazione è $10^{-4}$, a pH $6$ è $10^{-6}$: è $100$ volte più grande.</p>"
],
"sec": 1,
"id": "4-5"
},
{
"n": 6,
"level": 3,
"text": "<p>Due colture batteriche, con $t$ in ore: $A(t)=1000\\cdot2^{t/3}$ e $B(t)=8000\\cdot2^{t/5}$. Quale raddoppia più in fretta? Da quale istante in poi $A$ supera $B$?</p>",
"steps": [
"<p>$A$ raddoppia in $3$ ore, $B$ in $5$. $A(t)&gt;B(t)$ equivale a $2^{t/3-t/5}&gt;8=2^3$, cioè $\\frac{2t}{15}&gt;3$: $t&gt;22{,}5$ ore.</p>"
],
"sec": 1,
"id": "4-6"
},
{
"n": 7,
"level": 1,
"text": "<p>Esprimere in radianti $30^\\circ$, $135^\\circ$, $270^\\circ$, $-60^\\circ$, e in gradi $\\frac{5\\pi}6$, $\\frac{7\\pi}4$, $2$ rad.</p>",
"steps": [
"<p>$\\frac\\pi6$, $\\frac{3\\pi}4$, $\\frac{3\\pi}2$, $-\\frac\\pi3$;  $150^\\circ$, $315^\\circ$, $\\frac{360^\\circ}{\\pi}\\approx114{,}6^\\circ$.</p>"
],
"sec": 2,
"id": "4-7"
},
{
"n": 8,
"level": 1,
"text": "<p>Calcolare:  $\\sin\\frac{5\\pi}6$;  $\\cos\\frac{4\\pi}3$;  $\\tan\\frac{3\\pi}4$;  $\\sin\\bigl(-\\frac\\pi4\\bigr)$;  $\\cos\\frac{11\\pi}6$;  $\\tan\\frac{7\\pi}6$;  $\\sin\\frac{13\\pi}3$.</p>",
"steps": [
"<p>$\\frac12$;  $-\\frac12$;  $-1$;  $-\\frac{\\sqrt2}2$;  $\\frac{\\sqrt3}2$;  $\\frac{\\sqrt3}3$;  $\\frac{13\\pi}3=4\\pi+\\frac\\pi3$, quindi $\\frac{\\sqrt3}2$.</p>"
],
"sec": 2,
"id": "4-8"
},
{
"n": 9,
"level": 2,
"text": "<p>Sapendo che $\\sin x=\\frac35$ e $\\frac\\pi2&lt;x&lt;\\pi$, calcolare $\\cos x$, $\\tan x$, $\\sin(\\pi-x)$, $\\cos(x+\\pi)$.</p>",
"steps": [
"<p>Nel secondo quadrante il coseno è negativo: $\\cos x=-\\sqrt{1-\\frac9{25}}=-\\frac45$; $\\tan x=-\\frac34$; $\\sin(\\pi-x)=\\sin x=\\frac35$; $\\cos(x+\\pi)=-\\cos x=\\frac45$.</p>"
],
"sec": 2,
"id": "4-9"
},
{
"n": 10,
"level": 2,
"text": "<p>Il raggio della Terra è circa $6370$ km. Quanto è lungo un arco di meridiano di $1^\\circ$? Napoli si trova a una latitudine di circa $40{,}85^\\circ$ nord: quanto dista dall'equatore, misurando lungo il meridiano?</p>",
"steps": [
"<p>L'arco è lungo $r\\theta$ con $\\theta$ in radianti: $6370\\cdot\\frac\\pi{180}\\approx111$ km; $6370\\cdot40{,}85\\cdot\\frac\\pi{180}\\approx4540$ km.</p>"
],
"sec": 2,
"id": "4-10"
},
{
"n": 11,
"level": 1,
"text": "<p>Determinare periodo, ampiezza e immagine di:  $3\\sin(2x)$;  $1+\\cos\\frac x2$;  $1-2\\sin(\\pi x)$.</p>",
"steps": [
"<p>Periodo $\\pi$, ampiezza $3$, immagine $[-3,3]$;  periodo $4\\pi$, ampiezza $1$, immagine $[0,2]$;  periodo $2$, ampiezza $2$, immagine $[-1,3]$.</p>"
],
"sec": 3,
"id": "4-11"
},
{
"n": 12,
"level": 2,
"text": "<p>A partire dal grafico di $\\sin x$ disegnare i grafici di $\\sin\\bigl(x-\\frac\\pi4\\bigr)$, $2\\cos x-1$, $|\\sin x|$, $\\sin|x|$. Quali sono periodici, e con quale periodo?</p>",
"steps": [
"<p>$\\sin(x-\\frac\\pi4)$: traslato a destra di $\\frac\\pi4$, periodo $2\\pi$. $2\\cos x-1$: dilatato verticalmente di $2$ e abbassato di $1$, periodo $2\\pi$, immagine $[-3,1]$. $|\\sin x|$: le parti negative ribaltate, periodo $\\pi$. $\\sin|x|$: per $x\\ge0$ coincide con $\\sin x$, ed è pari; non è periodica.</p>"
],
"sec": 3,
"id": "4-12"
},
{
"n": 13,
"level": 2,
"text": "<p>In un porto l'altezza della marea, in metri, è descritta da $h(t)=1{,}2+0{,}8\\sin\\dfrac{2\\pi t}{12{,}4}$, con $t$ in ore. Determinare altezza massima e minima e il periodo. In quale intervallo di tempo, fra $t=0$ e $t=12{,}4$, l'altezza supera $1{,}6$ m? Per quante ore?</p>",
"steps": [
"<p>Massimo $2$ m, minimo $0{,}4$ m, periodo $12{,}4$ ore. $h&gt;1{,}6$ equivale a $\\sin\\frac{2\\pi t}{12{,}4}&gt;\\frac12$, cioè $\\frac\\pi6&lt;\\frac{2\\pi t}{12{,}4}&lt;\\frac{5\\pi}6$: $\\frac{12{,}4}{12}&lt;t&lt;\\frac{5\\cdot12{,}4}{12}$, cioè $1{,}03&lt;t&lt;5{,}17$, per circa $4{,}1$ ore.</p>"
],
"sec": 3,
"id": "4-13"
},
{
"n": 14,
"level": 3,
"text": "<p>In una località la temperatura media giornaliera ha un massimo di $26\\,{}^\\circ$C il giorno $200$ dell'anno e un minimo di $6\\,{}^\\circ$C. Scrivere un modello $T(t)=m+A\\sin\\bigl(\\frac{2\\pi}{365}(t-t_0)\\bigr)$ e dire in quale giorno si ha il minimo.</p>",
"steps": [
"<p>$m=\\frac{26+6}2=16$, $A=\\frac{26-6}2=10$. Il seno vale $1$ quando l'argomento è $\\frac\\pi2$, cioè $t-t_0=\\frac{365}4$: $t_0=200-91{,}25=108{,}75$. $T(t)=16+10\\sin\\bigl(\\frac{2\\pi}{365}(t-108{,}75)\\bigr)$. Il minimo è mezzo periodo dopo il massimo: $200+182{,}5-365=17{,}5$, cioè verso il 17–18 gennaio.</p>"
],
"sec": 3,
"id": "4-14"
},
{
"n": 15,
"level": 1,
"text": "<p>Risolvere in $\\R$:  $\\sin x=\\frac{\\sqrt3}2$;  $\\cos x=-\\frac12$;  $\\tan x=1$;  $\\sin x=2$;  $\\cos x=0$.</p>",
"steps": [
"<p>$x=\\frac\\pi3+2k\\pi$ oppure $x=\\frac{2\\pi}3+2k\\pi$;  $x=\\pm\\frac{2\\pi}3+2k\\pi$;  $x=\\frac\\pi4+k\\pi$;  nessuna soluzione;  $x=\\frac\\pi2+k\\pi$ ($k\\in\\Z$).</p>"
],
"sec": 4,
"id": "4-15"
},
{
"n": 16,
"level": 2,
"text": "<p>Risolvere in $[0,2\\pi]$:  $\\sin2x=\\frac12$;  $\\cos\\bigl(x-\\frac\\pi3\\bigr)=1$;  $2\\sin^2x-\\sin x-1=0$.</p>",
"steps": [
"<p>$2x=\\frac\\pi6+2k\\pi$ oppure $2x=\\frac{5\\pi}6+2k\\pi$: $x=\\frac\\pi{12},\\frac{5\\pi}{12},\\frac{13\\pi}{12},\\frac{17\\pi}{12}$.  $x-\\frac\\pi3=2k\\pi$: $x=\\frac\\pi3$.  Con $t=\\sin x$: $2t^2-t-1=0$, $t=1$ o $t=-\\frac12$: $x=\\frac\\pi2,\\frac{7\\pi}6,\\frac{11\\pi}6$.</p>"
],
"sec": 4,
"id": "4-16"
},
{
"n": 17,
"level": 2,
"text": "<p>Risolvere in $\\R$:  $\\sin x=\\cos x$;  $2\\cos^2x+3\\sin x-3=0$.</p>",
"steps": [
"<p>Se $\\cos x=0$ allora $\\sin x=\\pm1\\ne0$, quindi si può dividere: $\\tan x=1$, $x=\\frac\\pi4+k\\pi$.  Con $\\cos^2x=1-\\sin^2x$: $2\\sin^2x-3\\sin x+1=0$, $\\sin x=1$ o $\\sin x=\\frac12$: $x=\\frac\\pi2+2k\\pi$, $x=\\frac\\pi6+2k\\pi$, $x=\\frac{5\\pi}6+2k\\pi$.</p>"
],
"sec": 4,
"id": "4-17"
},
{
"n": 18,
"level": 2,
"text": "<p>Risolvere $\\sin x=0{,}3$ in $[0,2\\pi]$, usando la funzione $\\arcsin$, e dare i valori approssimati.</p>",
"steps": [
"<p>$x=\\arcsin0{,}3\\approx0{,}305$ e $x=\\pi-\\arcsin0{,}3\\approx2{,}837$.</p>"
],
"sec": 4,
"id": "4-18"
},
{
"n": 19,
"level": 1,
"text": "<p>Risolvere in $[0,2\\pi]$:  $\\sin x\\ge\\frac12$;  $\\cos x&lt;\\frac{\\sqrt2}2$;  $\\tan x&gt;1$.</p>",
"steps": [
"<p>$[\\frac\\pi6,\\frac{5\\pi}6]$;  $]\\frac\\pi4,\\frac{7\\pi}4[$;  $]\\frac\\pi4,\\frac\\pi2[\\,\\cup\\,]\\frac{5\\pi}4,\\frac{3\\pi}2[$.</p>"
],
"sec": 5,
"id": "4-19"
},
{
"n": 20,
"level": 2,
"text": "<p>Risolvere in $[0,2\\pi]$:  $2\\cos x+1\\le0$;  $\\sin^2x&lt;\\frac14$.</p>",
"steps": [
"<p>$\\cos x\\le-\\frac12$: $[\\frac{2\\pi}3,\\frac{4\\pi}3]$.  $|\\sin x|&lt;\\frac12$: $[0,\\frac\\pi6[\\,\\cup\\,]\\frac{5\\pi}6,\\frac{7\\pi}6[\\,\\cup\\,]\\frac{11\\pi}6,2\\pi]$.</p>"
],
"sec": 5,
"id": "4-20"
},
{
"n": 21,
"level": 2,
"text": "<p>Risolvere in $[0,2\\pi]$ la disequazione $\\sin2x&gt;0$, ponendo $t=2x$ (attenzione all'intervallo in cui varia $t$).</p>",
"steps": [
"<p>$t\\in[0,4\\pi]$ e $\\sin t&gt;0$ per $t\\in\\,]0,\\pi[\\,\\cup\\,]2\\pi,3\\pi[$: $x\\in\\,]0,\\frac\\pi2[\\,\\cup\\,]\\pi,\\frac{3\\pi}2[$.</p>"
],
"sec": 5,
"id": "4-21"
},
{
"n": 22,
"level": 3,
"text": "<p>Risolvere in $[0,2\\pi]$:  $2\\sin^2x-3\\sin x+1&gt;0$.</p>",
"steps": [
"<p>Con $t=\\sin x$: $(2t-1)(t-1)&gt;0$, cioè $t&lt;\\frac12$ oppure $t&gt;1$; la seconda è impossibile. Quindi $\\sin x&lt;\\frac12$: $[0,\\frac\\pi6[\\,\\cup\\,]\\frac{5\\pi}6,2\\pi]$.</p>"
],
"sec": 5,
"id": "4-22"
},
{
"n": 23,
"level": 1,
"text": "<p>Calcolare:  $\\arcsin\\frac12$;  $\\arccos\\bigl(-\\frac{\\sqrt3}2\\bigr)$;  $\\arctan(-1)$;  $\\arcsin(-1)$;  $\\arccos0$;  $\\arctan\\sqrt3$.</p>",
"steps": [
"<p>$\\frac\\pi6$;  $\\frac{5\\pi}6$;  $-\\frac\\pi4$;  $-\\frac\\pi2$;  $\\frac\\pi2$;  $\\frac\\pi3$.</p>"
],
"sec": 6,
"id": "4-23"
},
{
"n": 24,
"level": 2,
"text": "<p>Calcolare: <span class=\"dm\">$$\\arcsin\\Bigl(\\sin\\frac{3\\pi}4\\Bigr),\\quad \\arccos\\Bigl(\\cos\\Bigl(-\\frac\\pi6\\Bigr)\\Bigr),\\quad \\arctan\\Bigl(\\tan\\frac{5\\pi}4\\Bigr),\\quad \\sin\\Bigl(\\arccos\\frac13\\Bigr),\\quad \\tan\\Bigl(\\arcsin\\frac35\\Bigr).$$</span></p>",
"steps": [
"<p>$\\frac\\pi4$ (non $\\frac{3\\pi}4$, che non sta in $[-\\frac\\pi2,\\frac\\pi2]$);  $\\frac\\pi6$;  $\\frac\\pi4$;  $\\sqrt{1-\\frac19}=\\frac{2\\sqrt2}3$ (positivo, perché $\\arccos\\frac13\\in[0,\\pi]$);  con $\\sin y=\\frac35$ e $y\\in[-\\frac\\pi2,\\frac\\pi2]$ si ha $\\cos y=\\frac45$, quindi $\\frac34$.</p>"
],
"sec": 6,
"id": "4-24"
},
{
"n": 25,
"level": 2,
"text": "<p>Determinare il dominio di:  $\\arcsin(2x-1)$;  $\\arccos\\frac1x$;  $\\arcsin(x^2-1)$.</p>",
"steps": [
"<p>$-1\\le2x-1\\le1$: $[0,1]$;  $\\bigl|\\frac1x\\bigr|\\le1$: $|x|\\ge1$;  $0\\le x^2\\le2$: $[-\\sqrt2,\\sqrt2]$.</p>"
],
"sec": 6,
"id": "4-25"
},
{
"n": 26,
"level": 2,
"text": "<p>Risolvere:  $\\arctan x&gt;\\frac\\pi3$;  $\\arcsin x\\le\\frac\\pi6$;  $\\arccos x&lt;\\frac\\pi4$.</p>",
"steps": [
"<p>$\\arctan$ è crescente: $x&gt;\\sqrt3$.  $\\arcsin$ è crescente su $[-1,1]$: $[-1,\\frac12]$.  $\\arccos$ è decrescente: $x&gt;\\frac{\\sqrt2}2$, con $x\\le1$: $]\\frac{\\sqrt2}2,1]$.</p>"
],
"sec": 6,
"id": "4-26"
},
{
"n": 27,
"level": 1,
"text": "<p>Determinare il dominio di:  $\\sqrt{x^2-5x+6}$;  $\\log(4-x^2)$;  $\\dfrac1{e^x-1}$;  $\\sqrt{\\log x}$;  $\\dfrac{x+1}{\\sqrt{9-x^2}}$.</p>",
"steps": [
"<p>$x\\le2$ oppure $x\\ge3$;  $]-2,2[$;  $x\\ne0$;  $\\log x\\ge0$: $x\\ge1$;  $9-x^2&gt;0$: $]-3,3[$.</p>"
],
"sec": 7,
"id": "4-27"
},
{
"n": 28,
"level": 2,
"text": "<p>Determinare il dominio di:  $\\sqrt{\\dfrac{x-1}{x+3}}$;  $\\log(|x|-2)$;  $\\sqrt{1-\\log_2x}$;  $\\log_{1/3}(x^2-x)$;  $\\dfrac{\\sqrt{2^x-8}}{x-5}$.</p>",
"steps": [
"<p>$x&lt;-3$ oppure $x\\ge1$;  $|x|&gt;2$: $x&lt;-2$ oppure $x&gt;2$;  $x&gt;0$ e $\\log_2x\\le1$: $]0,2]$;  $x^2-x&gt;0$: $x&lt;0$ oppure $x&gt;1$;  $2^x\\ge8$ e $x\\ne5$: $[3,5[\\,\\cup\\,]5,+\\infty[$.</p>"
],
"sec": 7,
"id": "4-28"
},
{
"n": 29,
"level": 2,
"text": "<p>Determinare il dominio di: <span class=\"dm\">$$\\sqrt{\\log(x-2)},\\qquad \\log(\\log x),\\qquad \\sqrt{\\log_{1/2}(x+1)},\\qquad \\frac1{\\sqrt{x+4}-2},\\qquad \\sqrt{4^x-3\\cdot2^x+2}.$$</span></p>",
"steps": [
"<p>$x&gt;2$ e $\\log(x-2)\\ge0$, cioè $x-2\\ge1$: $[3,+\\infty[$;  $x&gt;0$ e $\\log x&gt;0$: $x&gt;1$;  $x&gt;-1$ e, con base minore di $1$, $x+1\\le1$: $]-1,0]$;  $x\\ge-4$ e $\\sqrt{x+4}\\ne2$, cioè $x\\ne0$: $[-4,0[\\,\\cup\\,]0,+\\infty[$;  con $t=2^x&gt;0$: $t^2-3t+2\\ge0$, cioè $t\\le1$ o $t\\ge2$: $x\\le0$ oppure $x\\ge1$.</p>"
],
"sec": 7,
"id": "4-29"
},
{
"n": 30,
"level": 2,
"text": "<p>Determinare il dominio di:  $\\sqrt{\\sin x}$;  $\\log(\\cos x)$;  $\\dfrac1{2\\sin x-1}$;  $\\sqrt{1-2\\cos x}$ (in $[0,2\\pi]$);  $\\arcsin(\\log x)$.</p>",
"steps": [
"<p>$\\sin x\\ge0$: $[2k\\pi,\\pi+2k\\pi]$;  $\\cos x&gt;0$: $]-\\frac\\pi2+2k\\pi,\\frac\\pi2+2k\\pi[$;  $\\sin x\\ne\\frac12$: $x\\ne\\frac\\pi6+2k\\pi$ e $x\\ne\\frac{5\\pi}6+2k\\pi$;  $\\cos x\\le\\frac12$: $[\\frac\\pi3,\\frac{5\\pi}3]$;  $x&gt;0$ e $-1\\le\\log x\\le1$: $[\\frac1e,e]$ ($k\\in\\Z$).</p>"
],
"sec": 7,
"id": "4-30"
},
{
"n": 31,
"level": 3,
"text": "<p>Determinare il dominio di:  $\\sqrt{(2-x)\\log x}$;  $\\sqrt{\\sqrt{x+3}-x-1}$;  $\\log\\dfrac{x^2-4}{x-1}$;  $\\sqrt{\\arctan x-\\frac\\pi4}$.</p>",
"steps": [
"<p>Prima: $x&gt;0$ e $(2-x)\\log x\\ge0$; i due fattori hanno lo stesso segno (o uno è nullo) solo per $1\\le x\\le2$: $[1,2]$.  Seconda: $x\\ge-3$ e $\\sqrt{x+3}\\ge x+1$; se $x&lt;-1$ è vera; se $x\\ge-1$ si eleva al quadrato: $x^2+x-2\\le0$, $-2\\le x\\le1$. Soluzione $[-3,1]$.  Terza: $\\frac{(x-2)(x+2)}{x-1}&gt;0$: $]-2,1[\\,\\cup\\,]2,+\\infty[$.  Quarta: $\\arctan x\\ge\\frac\\pi4$: $x\\ge1$.</p>"
],
"sec": 7,
"id": "4-31"
},
{
"n": 32,
"level": 3,
"text": "<p>Determinare il dominio di $f(x)=\\sqrt{\\log_{1/2}(x^2-3x+3)}$.</p>",
"steps": [
"<p>$x^2-3x+3&gt;0$ per ogni $x$ (discriminante negativo). Con base minore di $1$, $\\log_{1/2}(x^2-3x+3)\\ge0$ equivale a $x^2-3x+3\\le1$, cioè $x^2-3x+2\\le0$: $[1,2]$.</p>"
],
"sec": 7,
"id": "4-32"
},
{
"n": 33,
"level": 1,
"text": "<p>Scrivere i primi cinque termini e disegnare il grafico di:  $a_n=\\dfrac{n-1}n$ ($n\\ge1$);  $b_n=(-1)^n\\,n$ ($n\\ge1$);  $c_n=1+\\dfrac{(-1)^n}n$ ($n\\ge1$);  $d_0=1$, $d_{n+1}=3d_n-1$.</p>",
"steps": [
"<p>$0,\\frac12,\\frac23,\\frac34,\\frac45$;  $-1,2,-3,4,-5$;  $0,\\frac32,\\frac23,\\frac54,\\frac45$;  $1,2,5,14,41$. I grafici sono insiemi di punti isolati, da non unire.</p>"
],
"sec": 8,
"id": "4-33"
},
{
"n": 34,
"level": 1,
"text": "<p>Trovare una formula esplicita per una successione che inizia con:  $5,8,11,14,\\dots$;  $3,-6,12,-24,\\dots$;  $\\frac12,\\frac23,\\frac34,\\frac45,\\dots$;  $1,8,27,64,\\dots$</p>",
"steps": [
"<p>$5+3n$ ($n\\ge0$);  $3(-2)^n$ ($n\\ge0$);  $\\frac n{n+1}$ ($n\\ge1$);  $n^3$ ($n\\ge1$). Non sono le uniche possibili: un numero finito di termini non determina la successione.</p>"
],
"sec": 8,
"id": "4-34"
},
{
"n": 35,
"level": 2,
"text": "<p>Scrivere i numeri di Fibonacci fino a $F_{15}$ e calcolare i rapporti $F_{n+1}/F_n$ per $n=10,\\dots,14$, confrontandoli con $\\varphi=\\frac{1+\\sqrt5}2$. Verificare che $F_{n+1}F_{n-1}-F_n^2=(-1)^n$ per $n=2,\\dots,6$.</p>",
"steps": [
"<p>$1,1,2,3,5,8,13,21,34,55,89,144,233,377,610$. Rapporti: $1{,}618182$; $1{,}617978$; $1{,}618056$; $1{,}618026$; $1{,}618037$, alternativamente sopra e sotto $\\varphi\\approx1{,}618034$. Per esempio $F_3F_1-F_2^2=2-1=1$, $F_4F_2-F_3^2=3-4=-1$, $F_5F_3-F_4^2=10-9=1$.</p>"
],
"sec": 8,
"id": "4-35"
},
{
"n": 36,
"level": 2,
"text": "<p>Un segmento di $10$ cm è diviso in sezione aurea: quanto sono lunghe le due parti? Un rettangolo aureo ha il lato minore di $5$ cm: quanto è lungo il lato maggiore? Verificare con la calcolatrice che $\\varphi^2=\\varphi+1$ e $\\frac1\\varphi=\\varphi-1$.</p>",
"steps": [
"<p>La parte maggiore è $\\frac{10}\\varphi\\approx6{,}18$ cm, la minore $\\frac{10}{\\varphi^2}\\approx3{,}82$ cm. Il lato maggiore è $5\\varphi\\approx8{,}09$ cm. $\\varphi^2\\approx2{,}618=\\varphi+1$; $\\frac1\\varphi\\approx0{,}618=\\varphi-1$.</p>"
],
"sec": 8,
"id": "4-36"
},
{
"n": 37,
"level": 2,
"text": "<p>Ordinare le successioni $n^3$, $2^n$, $\\log n$, $n!$, $\\sqrt n$, $3^n$, $n^n$ calcolandone i valori per $n=10$. L'ordine trovato è quello “per $n$ grande”? Confrontare $n^3$ e $2^n$ per $n=9$ e $n=10$.</p>",
"steps": [
"<p>Per $n=10$: $\\log n\\approx2{,}3&lt;\\sqrt n\\approx3{,}2&lt;n^3=1000&lt;2^n=1024&lt;3^n=59\\,049&lt;n!\\approx3{,}6\\cdot10^6&lt;n^n=10^{10}$. È l'ordine per $n$ grande, ma per $n=9$ si ha ancora $n^3=729&gt;2^n=512$: il sorpasso di $2^n$ su $n^3$ avviene proprio a $n=10$.</p>"
],
"sec": 8,
"id": "4-37"
},
{
"n": 38,
"level": 3,
"text": "<p>Sia $a_1=a_2=1$ e $a_{n+1}=a_n+2a_{n-1}$. (a) Scrivere i primi dieci termini e i rapporti $r_n=a_{n+1}/a_n$. (b) Mostrare che $r_n=1+\\dfrac2{r_{n-1}}$, e trovare il candidato per il numero a cui si avvicinano i rapporti, come per Fibonacci.</p>",
"steps": [
"<p>(a) $1,1,3,5,11,21,43,85,171,341$; rapporti $1$; $3$; $1{,}667$; $2{,}2$; $1{,}909$; $2{,}048$; $1{,}977$; $2{,}012$; $1{,}994$.</p>",
"<p>(b) Dividendo per $a_n$: $r_n=1+2\\frac{a_{n-1}}{a_n}=1+\\frac2{r_{n-1}}$. Il candidato soddisfa $x=1+\\frac2x$, cioè $x^2-x-2=0$, e la radice positiva è $x=2$.</p>"
],
"sec": 8,
"id": "4-38"
},
{
"n": 39,
"level": 3,
"text": "<p>Il perimetro del poligono regolare di $n$ lati inscritto in una circonferenza di diametro $1$ è $p_n=n\\sin\\frac\\pi n$. Calcolare esattamente $p_4$, $p_6$ e, con la formula di sottrazione $\\sin(\\alpha-\\beta)=\\sin\\alpha\\cos\\beta-\\cos\\alpha\\sin\\beta$ applicata a $\\frac\\pi{12}=\\frac\\pi3-\\frac\\pi4$, anche $p_{12}$. Confrontare con $\\pi$.</p>",
"steps": [
"<p>$p_4=4\\cdot\\frac{\\sqrt2}2=2\\sqrt2\\approx2{,}83$; $p_6=6\\cdot\\frac12=3$; $\\sin\\frac\\pi{12}=\\frac{\\sqrt3}2\\cdot\\frac{\\sqrt2}2-\\frac12\\cdot\\frac{\\sqrt2}2=\\frac{\\sqrt6-\\sqrt2}4$, quindi $p_{12}=3(\\sqrt6-\\sqrt2)\\approx3{,}106$. Tutti minori di $\\pi\\approx3{,}1416$, e sempre più vicini.</p>"
],
"sec": 8,
"id": "4-39"
}
]);
