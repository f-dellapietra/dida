// Generato da strumenti/genera_eserciziario.py: non modificare a mano.
capitolo("10", [
{
"n": 1,
"level": 1,
"text": "<p>Siano $u=(1,-2,2)$ e $v=(3,0,-4)$. Calcolare $u+v$, $2u-v$, $|u|$, $|v|$, $u\\cdot v$ e l'angolo fra $u$ e $v$.</p>",
"steps": [
"<p>$u+v=(4,-2,-2)$; $2u-v=(-1,-4,8)$; $|u|=3$, $|v|=5$; $u\\cdot v=3-8=-5$; $\\cos\\theta=-\\frac5{15}=-\\frac13$, $\\theta\\approx109{,}5^\\circ$ (angolo ottuso).</p>"
],
"sec": 1,
"id": "10-1"
},
{
"n": 2,
"level": 1,
"text": "<p>Dati $A=(1,2,-1)$ e $B=(3,-2,3)$, trovare $\\overrightarrow{AB}$, la distanza $d(A,B)$, il punto medio di $AB$ e il versore di $\\overrightarrow{AB}$.</p>",
"steps": [
"<p>$\\overrightarrow{AB}=(2,-4,4)$; $d=\\sqrt{4+16+16}=6$; punto medio $(2,0,1)$; versore $\\frac16(2,-4,4)=\\bigl(\\frac13,-\\frac23,\\frac23\\bigr)$.</p>"
],
"sec": 1,
"id": "10-2"
},
{
"n": 3,
"level": 1,
"text": "<p>(a) Per quale $k$ i vettori $(k,1,2)$ e $(3,k,-1)$ sono ortogonali?  (b) Per quali $k$ e $h$ i vettori $(2,k,4)$ e $(1,3,h)$ sono paralleli?</p>",
"steps": [
"<p>(a) $3k+k-2=0$: $k=\\frac12$.</p>",
"<p>(b) Il primo deve essere il doppio del secondo: $k=6$, $h=2$.</p>"
],
"sec": 1,
"id": "10-3"
},
{
"n": 4,
"level": 2,
"text": "<p>Scrivere $v=(2,3,1)$ come somma di un vettore parallelo a $u=(1,1,0)$ e di uno perpendicolare a $u$.</p>",
"steps": [
"<p>La proiezione è $\\frac{u\\cdot v}{|u|^2}u=\\frac52(1,1,0)=\\bigl(\\frac52,\\frac52,0\\bigr)$; il resto $v-\\bigl(\\frac52,\\frac52,0\\bigr)=\\bigl(-\\frac12,\\frac12,1\\bigr)$ è perpendicolare a $u$ (prodotto scalare $-\\frac12+\\frac12+0=0$).</p>"
],
"sec": 1,
"id": "10-4"
},
{
"n": 5,
"level": 2,
"text": "<p>Una forza $F=(3,-1,2)$ N sposta un corpo dal punto $A=(1,0,0)$ al punto $B=(3,2,1)$ (in metri). Calcolare il lavoro e l'angolo fra la forza e lo spostamento.</p>",
"steps": [
"<p>$s=B-A=(2,2,1)$; $W=F\\cdot s=6-2+2=6$ J; $\\cos\\theta=\\frac6{\\sqrt{14}\\cdot3}\\approx0{,}53$, $\\theta\\approx57{,}7^\\circ$.</p>"
],
"sec": 1,
"id": "10-5"
},
{
"n": 6,
"level": 1,
"text": "<p>Calcolare $(1,0,2)\\times(2,-1,1)$ e verificare che il risultato è perpendicolare ai due fattori. Quanto vale $(3,1,-2)\\times(-6,-2,4)$, e perché?</p>",
"steps": [
"<p>$(0\\cdot1-2\\cdot(-1),\\ 2\\cdot2-1\\cdot1,\\ 1\\cdot(-1)-0\\cdot2)=(2,3,-1)$; $(2,3,-1)\\cdot(1,0,2)=0$ e $(2,3,-1)\\cdot(2,-1,1)=0$. Il secondo è il vettore nullo: $(-6,-2,4)=-2(3,1,-2)$, i vettori sono paralleli.</p>"
],
"sec": 1,
"id": "10-6"
},
{
"n": 7,
"level": 2,
"text": "<p>Calcolare l'area del triangolo di vertici $A=(1,1,0)$, $B=(2,3,1)$, $C=(0,2,2)$.</p>",
"steps": [
"<p>$B-A=(1,2,1)$, $C-A=(-1,1,2)$, $(B-A)\\times(C-A)=(3,-3,3)$, di modulo $3\\sqrt3$; l'area è $\\frac{3\\sqrt3}2\\approx2{,}60$.</p>"
],
"sec": 1,
"id": "10-7"
},
{
"n": 8,
"level": 2,
"text": "<p>(a) Scrivere le equazioni parametriche e cartesiane della retta per $A=(1,-1,2)$ e $B=(3,1,1)$, e dire se $P=(5,3,0)$ le appartiene.  (b) Scrivere le equazioni cartesiane della retta per $Q=(2,0,1)$ con vettore direttore $(0,1,3)$.</p>",
"steps": [
"<p>(a) $v=(2,2,-1)$: $x=1+2t$, $y=-1+2t$, $z=2-t$; $\\frac{x-1}2=\\frac{y+1}2=\\frac{z-2}{-1}$. Per $P$ le tre frazioni valgono $2$: appartiene ($t=2$).</p>",
"<p>(b) La prima componente è nulla: $x=2$, $y=\\frac{z-1}3$.</p>"
],
"sec": 1,
"id": "10-8"
},
{
"n": 9,
"level": 1,
"text": "<p>Scrivere l'equazione del piano per $P=(1,2,-1)$ perpendicolare al vettore $(2,-1,3)$.</p>",
"steps": [
"<p>$2(x-1)-(y-2)+3(z+1)=0$, cioè $2x-y+3z=-3$.</p>"
],
"sec": 2,
"id": "10-9"
},
{
"n": 10,
"level": 2,
"text": "<p>Scrivere l'equazione del piano per $A=(1,0,1)$, $B=(2,1,0)$, $C=(0,2,3)$, e controllare che contenga i tre punti.</p>",
"steps": [
"<p>$B-A=(1,1,-1)$, $C-A=(-1,2,2)$, normale $(B-A)\\times(C-A)=(4,-1,3)$: $4x-y+3z=7$. Controllo: $4+3=7$, $8-1=7$, $-2+9=7$.</p>"
],
"sec": 2,
"id": "10-10"
},
{
"n": 11,
"level": 2,
"text": "<p>Trovare la retta intersezione dei piani $x+y+z=3$ e $2x-y+z=0$, in forma parametrica.</p>",
"steps": [
"<p>Direzione: $(1,1,1)\\times(2,-1,1)=(2,1,-3)$. Un punto: con $z=0$ si ha $x+y=3$, $2x-y=0$, cioè $(1,2,0)$. Retta: $x=1+2t$, $y=2+t$, $z=-3t$.</p>"
],
"sec": 2,
"id": "10-11"
},
{
"n": 12,
"level": 2,
"text": "<p>(a) I piani $2x-y+z=1$ e $-4x+2y-2z=3$ sono paralleli? Hanno punti in comune?  (b) I piani $x+y-z=0$ e $2x-y+z=4$ sono perpendicolari?</p>",
"steps": [
"<p>(a) Sì, le normali sono parallele ($(-4,2,-2)=-2(2,-1,1)$), e sono distinti: moltiplicando la prima equazione per $-2$ si ottiene $-4x+2y-2z=-2\\ne3$. Nessun punto comune.</p>",
"<p>(b) Sì: $(1,1,-1)\\cdot(2,-1,1)=2-1-1=0$.</p>"
],
"sec": 2,
"id": "10-12"
},
{
"n": 13,
"level": 1,
"text": "<p>Siano $A=\\begin{pmatrix}1&amp;2&amp;0\\\\-1&amp;3&amp;1\\end{pmatrix}$, $B=\\begin{pmatrix}2&amp;-1&amp;1\\\\0&amp;1&amp;4\\end{pmatrix}$, $C=\\begin{pmatrix}1&amp;0\\\\2&amp;-1\\\\0&amp;3\\end{pmatrix}$. Calcolare $A+B$, $3A-B$, $A^T$, $AC$ e $CA$. Si può calcolare $AB$?</p>",
"steps": [
"<p>$A+B=\\begin{pmatrix}3&amp;1&amp;1\\\\-1&amp;4&amp;5\\end{pmatrix}$; $3A-B=\\begin{pmatrix}1&amp;7&amp;-1\\\\-3&amp;8&amp;-1\\end{pmatrix}$; $A^T=\\begin{pmatrix}1&amp;-1\\\\2&amp;3\\\\0&amp;1\\end{pmatrix}$; $AC=\\begin{pmatrix}5&amp;-2\\\\5&amp;0\\end{pmatrix}$ ($2\\times2$); $CA=\\begin{pmatrix}1&amp;2&amp;0\\\\3&amp;1&amp;-1\\\\-3&amp;9&amp;3\\end{pmatrix}$ ($3\\times3$). $AB$ no: $A$ ha $3$ colonne e $B$ ha $2$ righe.</p>"
],
"sec": 2,
"id": "10-13"
},
{
"n": 14,
"level": 2,
"text": "<p>Con $A=\\begin{pmatrix}1&amp;1\\\\0&amp;1\\end{pmatrix}$ e $B=\\begin{pmatrix}1&amp;0\\\\1&amp;1\\end{pmatrix}$, calcolare $AB$ e $BA$. Sono uguali?</p>",
"steps": [
"<p>$AB=\\begin{pmatrix}2&amp;1\\\\1&amp;1\\end{pmatrix}$, $BA=\\begin{pmatrix}1&amp;1\\\\1&amp;2\\end{pmatrix}$: diverse, il prodotto non è commutativo.</p>"
],
"sec": 2,
"id": "10-14"
},
{
"n": 15,
"level": 2,
"text": "<p>(a) Trovare la matrice della trasformazione del piano che porta $e_1$ in $(2,1)$ ed $e_2$ in $(-1,1)$, e l'immagine del punto $(1,2)$.  (b) Scrivere la matrice della simmetria rispetto all'asse $y$ e quella della rotazione di $\\frac\\pi2$; dove va il punto $(3,1)$ con ciascuna delle due?</p>",
"steps": [
"<p>(a) Le immagini sono le colonne: $\\begin{pmatrix}2&amp;-1\\\\1&amp;1\\end{pmatrix}$, e $(1,2)\\mapsto(2-2,\\ 1+2)=(0,3)$.</p>",
"<p>(b) Simmetria: $\\begin{pmatrix}-1&amp;0\\\\0&amp;1\\end{pmatrix}$, $(3,1)\\mapsto(-3,1)$; rotazione: $\\begin{pmatrix}0&amp;-1\\\\1&amp;0\\end{pmatrix}$, $(3,1)\\mapsto(-1,3)$.</p>"
],
"sec": 2,
"id": "10-15"
},
{
"n": 16,
"level": 3,
"text": "<p>La rotazione di un angolo $\\theta$ ha matrice $R_\\theta=\\begin{pmatrix}\\cos\\theta&amp;-\\sin\\theta\\\\ \\sin\\theta&amp;\\cos\\theta\\end{pmatrix}$. (a) Ruotare il punto $(2,0)$ di $\\frac\\pi6$ e controllare che la distanza dall'origine non cambi. (b) Verificare con il prodotto che $R_{\\pi/3}R_{\\pi/6}=R_{\\pi/2}$.</p>",
"steps": [
"<p>(a) $R_{\\pi/6}(2,0)=(2\\cos\\frac\\pi6,\\ 2\\sin\\frac\\pi6)=(\\sqrt3,1)$, di modulo $\\sqrt{3+1}=2$.<br></p>",
"<p>(b) $\\begin{pmatrix}\\frac12&amp;-\\frac{\\sqrt3}2\\\\[2pt]\\frac{\\sqrt3}2&amp;\\frac12\\end{pmatrix}\\begin{pmatrix}\\frac{\\sqrt3}2&amp;-\\frac12\\\\[2pt]\\frac12&amp;\\frac{\\sqrt3}2\\end{pmatrix}=\\begin{pmatrix}0&amp;-1\\\\1&amp;0\\end{pmatrix}=R_{\\pi/2}$.</p>"
],
"sec": 2,
"id": "10-16"
},
{
"n": 17,
"level": 1,
"text": "<p>Calcolare i determinanti: $\\begin{pmatrix}3&amp;-2\\\\4&amp;1\\end{pmatrix}$,  $\\begin{pmatrix}2&amp;0&amp;1\\\\1&amp;3&amp;-1\\\\0&amp;1&amp;2\\end{pmatrix}$,  $\\begin{pmatrix}1&amp;2&amp;3\\\\4&amp;5&amp;6\\\\7&amp;8&amp;9\\end{pmatrix}$.</p>",
"steps": [
"<p>$3+8=11$. Sviluppando secondo la prima riga: $2(6+1)-0+1(1-0)=15$. Il terzo vale $0$ (la terza riga meno la seconda è uguale alla seconda meno la prima).</p>"
],
"sec": 3,
"id": "10-17"
},
{
"n": 18,
"level": 2,
"text": "<p>Per quali $k$ la matrice è invertibile?  (a) $\\begin{pmatrix}k&amp;1\\\\4&amp;k\\end{pmatrix}$;  (b) $\\begin{pmatrix}1&amp;k&amp;0\\\\0&amp;1&amp;k\\\\k&amp;0&amp;1\\end{pmatrix}$.</p>",
"steps": [
"<p>(a) $\\det=k^2-4$: invertibile per $k\\ne\\pm2$.</p>",
"<p>(b) Sviluppando secondo la prima colonna: $1\\cdot(1-0)+k\\cdot(k^2-0)=1+k^3$: invertibile per $k\\ne-1$.</p>"
],
"sec": 3,
"id": "10-18"
},
{
"n": 19,
"level": 1,
"text": "<p>Calcolare l'inversa, se esiste, e verificarla con il prodotto:  (a) $\\begin{pmatrix}2&amp;1\\\\5&amp;3\\end{pmatrix}$;  (b) $\\begin{pmatrix}4&amp;2\\\\2&amp;1\\end{pmatrix}$;  (c) $\\begin{pmatrix}1&amp;-2\\\\3&amp;4\\end{pmatrix}$.</p>",
"steps": [
"<p>(a) $\\det=1$: $\\begin{pmatrix}3&amp;-1\\\\-5&amp;2\\end{pmatrix}$.</p>",
"<p>(b) $\\det=0$: non è invertibile.</p>",
"<p>(c) $\\det=10$: $\\frac1{10}\\begin{pmatrix}4&amp;2\\\\-3&amp;1\\end{pmatrix}$.</p>"
],
"sec": 3,
"id": "10-19"
},
{
"n": 20,
"level": 2,
"text": "<p>Risolvere con le formule di Cramer:  (a) $2x+3y=7$, $x-y=1$;  (b) $x+y+z=2$, $2x-y+z=5$, $x+2y-z=-3$.</p>",
"steps": [
"<p>(a) $\\det A=-2-3=-5$; $x=\\frac{-7-3}{-5}=2$, $y=\\frac{2-7}{-5}=1$.</p>",
"<p>(b) $\\det A=7$; $\\det A_1=7$, $\\det A_2=-7$, $\\det A_3=14$: $x=1$, $y=-1$, $z=2$.</p>"
],
"sec": 3,
"id": "10-20"
},
{
"n": 21,
"level": 2,
"text": "<p>Dire se si può applicare il teorema di Cramer e, se non si può, risolvere il sistema in un altro modo:  (a) $x+y-z=1$, $2x+2y-2z=3$, $x-y=0$;  (b) $x+y-z=1$, $2x+2y-2z=2$, $x-y=0$.</p>",
"steps": [
"<p>In entrambi i casi $\\det A=0$ (la seconda riga è il doppio della prima): Cramer non si applica. (a) Il doppio della prima equazione dà $2x+2y-2z=2\\ne3$: sistema impossibile.</p>",
"<p>(b) La seconda equazione è il doppio della prima e si cancella; restano $x+y-z=1$ e $x=y$: con $z$ libero, $x=y=\\frac{1+z}2$. Infinite soluzioni.</p>"
],
"sec": 3,
"id": "10-21"
},
{
"n": 22,
"level": 3,
"text": "<p>Risolvere con la riduzione a scala:  $x+y+2z=4$,  $2x+3y+3z=9$,  $x+2y+z=5$. Si poteva usare Cramer?</p>",
"steps": [
"<p>Sottraendo il doppio della prima alla seconda e la prima alla terza: $y-z=1$ e $y-z=1$; la terza riga diventa nulla. Restano due equazioni in tre incognite: $z$ libero, $y=1+z$, $x=4-y-2z=3-3z$. Infinite soluzioni (una retta). Cramer no: $\\det A=0$.</p>"
],
"sec": 3,
"id": "10-22"
},
{
"n": 23,
"level": 1,
"text": "<p>Calcolare il rango con il teorema degli orlati: $\\begin{pmatrix}1&amp;-1&amp;2&amp;0\\\\2&amp;-2&amp;4&amp;1\\\\1&amp;-1&amp;2&amp;1\\end{pmatrix}$.</p>",
"steps": [
"<p>Il minore $(1)$ è non nullo. Fra i suoi orlati con le righe $1$, $2$: colonne $1,2$: $-2+2=0$; colonne $1,3$: $4-4=0$; colonne $1,4$: $\\begin{vmatrix}1&amp;0\\\\2&amp;1\\end{vmatrix}=1\\ne0$. Gli orlati di questo minore (riga $3$ e colonna $2$ o $3$) sono $\\begin{vmatrix}1&amp;-1&amp;0\\\\2&amp;-2&amp;1\\\\1&amp;-1&amp;1\\end{vmatrix}=0$ e $\\begin{vmatrix}1&amp;2&amp;0\\\\2&amp;4&amp;1\\\\1&amp;2&amp;1\\end{vmatrix}=0$ (due colonne proporzionali): il rango è $2$. (La terza riga è la seconda meno la prima.)</p>"
],
"sec": 4,
"id": "10-23"
},
{
"n": 24,
"level": 2,
"text": "<p>Calcolare il rango di $\\begin{pmatrix}1&amp;k&amp;1\\\\k&amp;1&amp;1\\\\1&amp;1&amp;k\\end{pmatrix}$ al variare di $k$.</p>",
"steps": [
"<p>$\\det=-(k-1)^2(k+2)$. Per $k\\ne1,-2$ il rango è $3$. Per $k=1$ tutti gli elementi valgono $1$: rango $1$. Per $k=-2$ il minore $\\begin{vmatrix}1&amp;-2\\\\-2&amp;1\\end{vmatrix}=-3\\ne0$: rango $2$.</p>"
],
"sec": 4,
"id": "10-24"
},
{
"n": 25,
"level": 2,
"text": "<p>Dire con Rouché–Capelli se il sistema $x+y+z=1$, $2x+2y+2z=2$, $x-y+z=3$ ha soluzioni e quanti parametri ci sono; poi risolverlo tenendo le equazioni delle righe di un minore non nullo. Quali equazioni si tengono?</p>",
"steps": [
"<p>Le prime due righe di $A$ sono proporzionali, e anche in $(A|b)$ ($2=2\\cdot1$). Un minore non nullo di ordine $2$ è $\\begin{vmatrix}1&amp;1\\\\1&amp;-1\\end{vmatrix}=-2$, con le righe $1$ e $3$ e le colonne di $x$, $y$; gli orlati ($\\det A$ e quello con i termini noti) sono nulli perché contengono due righe proporzionali. Quindi $\\operatorname{rk}A=\\operatorname{rk}(A|b)=2$, un parametro. Si tengono la prima e la <em>terza</em> equazione e si cancella la seconda; $z$ è il parametro: $x+y=1-z$, $x-y=3-z$, cioè $x=2-z$, $y=-1$.</p>"
],
"sec": 4,
"id": "10-25"
},
{
"n": 26,
"level": 2,
"text": "<p>Per quali $k$ il sistema di tre equazioni in due incognite $x+y=2$, $x-y=0$, $2x+y=k$ ha soluzioni? Si può usare Cramer?</p>",
"steps": [
"<p>Cramer no: il sistema non è quadrato. $\\operatorname{rk}A=2$ (il minore delle prime due righe vale $-2$). L'unico orlato in $(A|b)$ è $\\begin{vmatrix}1&amp;1&amp;2\\\\1&amp;-1&amp;0\\\\2&amp;1&amp;k\\end{vmatrix}=6-2k$: per $k\\ne3$ il rango di $(A|b)$ è $3$ e il sistema è impossibile; per $k=3$ i ranghi sono $2=m$, una sola soluzione: si tengono le prime due equazioni, $x=y=1$.</p>"
],
"sec": 4,
"id": "10-26"
},
{
"n": 27,
"level": 3,
"text": "<p>Discutere con Rouché–Capelli, al variare di $k$, il sistema $x+ky+z=1$, $kx+y+z=1$, $x+y+kz=1$, e risolverlo quando ha infinite soluzioni.</p>",
"steps": [
"<p>$\\det A=-(k-1)^2(k+2)$. Per $k\\ne1,-2$: una sola soluzione (Cramer), per simmetria $x=y=z=\\frac1{k+2}$. Per $k=1$: le tre equazioni coincidono, $\\operatorname{rk}A=\\operatorname{rk}(A|b)=1$, due parametri: $x=1-y-z$. Per $k=-2$: $\\operatorname{rk}A=2$; sommando le tre equazioni si ottiene $0=3$, quindi $\\operatorname{rk}(A|b)=3$ e il sistema è impossibile.</p>"
],
"sec": 4,
"id": "10-27"
}
]);
