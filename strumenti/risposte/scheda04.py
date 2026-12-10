# Risposte della Scheda 4 (L10-L12). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.

n = Symbol("n", positive=True, integer=True)
I_ = Interval
Io = Interval.open
Ilo = Interval.Lopen
Iro = Interval.Ropen
P02 = Interval(0, 2 * pi)


def opzioni(p, ref, coppie, chk=None):
    return mc([c[0] for c in coppie], 0, v=ref, val=[c[1] for c in coppie], p=p, chk=chk)


def vf(p, giusta, sbagliate, chk):
    return mc([giusta] + sbagliate, 0, chk=chk, p=p)


def in02(cond):
    """Soluzioni in [0, 2pi]."""
    return solveset(cond, x, P02)


def campione(f_ok, dentro, fuori):
    """Condizioni: f_ok (stringa con x) vera nei punti 'dentro' e falsa nei punti 'fuori'."""
    return ["all(bool(%s) for x in %s)" % (f_ok, dentro), "all(not bool(%s) for x in %s)" % (f_ok, fuori)]


VALORI = {
    Rational(1, 2): "$\\frac12$", -Rational(1, 2): "$-\\frac12$", sqrt(3) / 2: "$\\frac{\\sqrt3}2$", -sqrt(3) / 2: "$-\\frac{\\sqrt3}2$",
    sqrt(2) / 2: "$\\frac{\\sqrt2}2$", -sqrt(2) / 2: "$-\\frac{\\sqrt2}2$", S(1): "$1$", S(-1): "$-1$",
    sqrt(3) / 3: "$\\frac{\\sqrt3}3$", -sqrt(3) / 3: "$-\\frac{\\sqrt3}3$", sqrt(3): "$\\sqrt3$", S(0): "$0$",
    -sqrt(3): "$-\\sqrt3$",
}


def valore(p, ref, altri):
    """Scelta fra il valore giusto (ref) e tre distrattori, scritti come in VALORI."""
    ref = nsimplify(ref)
    return opzioni(p, ref, [(VALORI[ref], ref)] + [(VALORI[S(w)], S(w)) for w in altri])


def fib(k):
    return fibonacci(k)


phi = (1 + sqrt(5)) / 2
a_rec = [1, 1]
for _ in range(8):
    a_rec.append(a_rec[-1] + 2 * a_rec[-2])

R = {
    # ---------------------------------------------------------------- crescita e decadimento
    1: [
        num("12.5", 100 * 2**Rational(-24, 8), p="dopo $24$ giorni (mg):"),
        num("100*2^(-30/8)", 100 * 2**Rational(-30, 8), tol=0.05, p="dopo $30$ giorni (mg, due cifre decimali):"),
        num("8*log(100)/log(2)", solve(100 * 2**(-t / 8) - 1, t)[0], tol=0.5, p="giorni per arrivare a $1$ mg:"),
    ],
    2: [
        opzioni("Il tempo di raddoppio esatto è:", solve(Rational(103, 100)**t - 2, t)[0],
                [("$\\dfrac{\\log2}{\\log1{,}03}\\approx23{,}4$ anni", log(2) / log(Rational(103, 100))),
                 ("$\\dfrac{70}3\\approx23{,}3$ anni", Rational(70, 3)),
                 ("$\\dfrac2{0{,}03}\\approx66{,}7$ anni", Rational(200, 3)),
                 ("$\\dfrac{\\log2}3\\approx0{,}23$ anni", log(2) / 3)]),
        opzioni("Nella forma $N_0e^{kt}$ il tasso istantaneo è:", log(Rational(103, 100)),
                [("$k=\\log1{,}03\\approx0{,}0296$", log(Rational(103, 100))), ("$k=0{,}03$", Rational(3, 100)),
                 ("$k=1{,}03$", Rational(103, 100)), ("$k=e^{0{,}03}\\approx1{,}03$", exp(Rational(3, 100)))],
                chk=["simplify(exp(log(Rational(103,100))*t) - Rational(103,100)**t) == 0"]),
    ],
    3: [
        num("5730*log(2.5)/log(2)", solve(2**(-t / 5730) - Rational(2, 5), t)[0], tol=50, p="età del reperto (anni):"),
    ],
    4: [
        opzioni("Il tasso $k$ e il tipo di modello:", log(Rational(85, 100)),
                [("$k=\\log0{,}85\\approx-0{,}163$: decadimento", log(Rational(85, 100))),
                 ("$k=0{,}85$: crescita", Rational(85, 100)),
                 ("$k=-0{,}15$: decadimento", -Rational(15, 100)),
                 ("$k=\\log1{,}15\\approx0{,}140$: crescita", log(Rational(115, 100)))],
                chk=["log(Rational(85,100)) < 0"]),
        opzioni("Il tempo di dimezzamento è:", solve(Rational(85, 100)**t - Rational(1, 2), t)[0],
                [("$\\dfrac{\\log2}{-\\log0{,}85}\\approx4{,}27$", -log(2) / log(Rational(85, 100))),
                 ("$\\dfrac{0{,}5}{0{,}15}\\approx3{,}33$", Rational(10, 3)),
                 ("$\\dfrac{\\log2}{\\log0{,}85}\\approx-4{,}27$", log(2) / log(Rational(85, 100))),
                 ("$\\dfrac{200}2=100$", 100)]),
    ],
    5: [
        num("5-log(3.2)/log(10)", -log(Rational(32, 10) * 10**-5, 10), tol=0.01, p="pH (due cifre decimali):"),
        num("100", 10**-4 / Rational(1, 10**6), p="rapporto fra le concentrazioni:"),
    ],
    6: [
        vf("Raddoppia più in fretta:", "la coltura $A$ (in $3$ ore)",
           ["la coltura $B$ (in $5$ ore)", "raddoppiano nello stesso tempo", "la coltura $B$, perché parte da $8000$"],
           chk=["solve(2**(t/3) - 2, t) == [3]", "solve(2**(t/5) - 2, t) == [5]"]),
        opzioni("$A(t)>B(t)$ per:", solve(1000 * 2**(t / 3) - 8000 * 2**(t / 5), t)[0],
                [("$t>22{,}5$ ore", Rational(45, 2)), ("$t>15$ ore", 15), ("$t>3$ ore", 3), ("$t>40$ ore", 40)],
                chk=["1000*2**Rational(25,3) > 8000*2**5", "1000*2**Rational(20,3) < 8000*2**4"]),
    ],
    # ---------------------------------------------------------------- radianti e valori
    7: [
        tup("(pi/6, 3pi/4, 3pi/2, -pi/3)", (30 * pi / 180, 135 * pi / 180, 270 * pi / 180, -60 * pi / 180),
            p="$30^\\circ$, $135^\\circ$, $270^\\circ$, $-60^\\circ$ in radianti:"),
        num("150", 5 * pi / 6 * 180 / pi, p="$\\frac{5\\pi}6$ in gradi:"),
        num("315", 7 * pi / 4 * 180 / pi, p="$\\frac{7\\pi}4$ in gradi:"),
        num("360/pi", 2 * 180 / pi, tol=0.1, p="$2$ rad in gradi (una cifra decimale):"),
    ],
    8: [
        valore("$\\sin\\frac{5\\pi}6$:", sin(5 * pi / 6), [-Rational(1, 2), sqrt(3) / 2, -sqrt(3) / 2]),
        valore("$\\cos\\frac{4\\pi}3$:", cos(4 * pi / 3), [Rational(1, 2), -sqrt(3) / 2, sqrt(3) / 2]),
        valore("$\\tan\\frac{3\\pi}4$:", tan(3 * pi / 4), [1, sqrt(3) / 3, -sqrt(3)]),
        valore("$\\sin\\bigl(-\\frac\\pi4\\bigr)$:", sin(-pi / 4), [sqrt(2) / 2, -Rational(1, 2), -1]),
        valore("$\\cos\\frac{11\\pi}6$:", cos(11 * pi / 6), [-sqrt(3) / 2, Rational(1, 2), -Rational(1, 2)]),
        valore("$\\tan\\frac{7\\pi}6$:", tan(7 * pi / 6), [-sqrt(3) / 3, sqrt(3), -sqrt(3)]),
        valore("$\\sin\\frac{13\\pi}3$:", sin(13 * pi / 3), [Rational(1, 2), -sqrt(3) / 2, -Rational(1, 2)]),
    ],
    9: [
        num("-4/5", cos(pi - asin(Rational(3, 5))), p="$\\cos x$:"),
        num("-3/4", tan(pi - asin(Rational(3, 5))), p="$\\tan x$:"),
        num("3/5", sin(asin(Rational(3, 5))), p="$\\sin(\\pi-x)$:"),
        num("4/5", cos(2 * pi - asin(Rational(3, 5))), p="$\\cos(x+\\pi)$:"),
    ],
    10: [
        opzioni("L'arco di meridiano di $1^\\circ$:", 6370 * pi / 180,
                [("$\\approx111$ km", 6370 * pi / 180), ("$\\approx17{,}7$ km", Rational(6370, 360)),
                 ("$6370$ km", 6370), ("$\\approx365\\,000$ km", 6370 * 180 / pi)]),
        opzioni("La distanza di Napoli dall'equatore:", 6370 * Rational(4085, 100) * pi / 180,
                [("$\\approx4540$ km", 6370 * Rational(4085, 100) * pi / 180), ("$\\approx723$ km", 6370 * Rational(4085, 100) / 360),
                 ("$\\approx260\\,000$ km", 6370 * Rational(4085, 100)), ("$\\approx2270$ km", 6370 * Rational(4085, 100) * pi / 360)]),
    ],
    # ---------------------------------------------------------------- grafici e modelli periodici
    11: [
        num("pi", 2 * pi / 2, p="$3\\sin(2x)$: periodo"),
        num("3", 3, p="ampiezza"),
        ins("[-3, 3]", I_(minimum(3 * sin(2 * x), x, P02), maximum(3 * sin(2 * x), x, P02)), p="immagine"),
        num("4pi", 2 * pi / Rational(1, 2), p="$1+\\cos\\frac x2$: periodo"),
        num("1", 1, p="ampiezza"),
        ins("[0, 2]", I_(minimum(1 + cos(x / 2), x, I_(0, 4 * pi)), maximum(1 + cos(x / 2), x, I_(0, 4 * pi))), p="immagine"),
        num("2", 2 * pi / pi, p="$1-2\\sin(\\pi x)$: periodo"),
        num("2", 2, p="ampiezza"),
        ins("[-1, 3]", I_(minimum(1 - 2 * sin(pi * x), x, I_(0, 2)), maximum(1 - 2 * sin(pi * x), x, I_(0, 2))), p="immagine"),
    ],
    12: [
        opzioni("$\\sin\\bigl(x-\\frac\\pi4\\bigr)$ è periodica di periodo:", 2 * pi,
                [("$2\\pi$", 2 * pi), ("$\\pi$", pi), ("$2\\pi-\\frac\\pi4$", 2 * pi - pi / 4), ("$\\frac\\pi4$", pi / 4)],
                chk=["sin(x + 2*pi - pi/4) == sin(x - pi/4)"]),
        opzioni("L'immagine di $2\\cos x-1$ è:", I_(minimum(2 * cos(x) - 1, x, P02), maximum(2 * cos(x) - 1, x, P02)),
                [("$[-3,1]$", I_(-3, 1)), ("$[-1,1]$", I_(-1, 1)), ("$[-2,2]$", I_(-2, 2)), ("$[-3,3]$", I_(-3, 3))]),
        opzioni("$|\\sin x|$ è periodica di periodo:", pi,
                [("$\\pi$", pi), ("$2\\pi$", 2 * pi), ("$\\frac\\pi2$", pi / 2), ("$4\\pi$", 4 * pi)],
                chk=["Abs(sin(x + pi)) == Abs(sin(x))", "Abs(sin(pi/4 + pi/2)) != Abs(sin(0 + pi/2))"]),
        vf("$\\sin|x|$:", "è pari e non è periodica",
           ["è periodica di periodo $2\\pi$", "è periodica di periodo $\\pi$", "è dispari e periodica di periodo $2\\pi$"],
           chk=["sin(Abs(-x)) == sin(Abs(x))", "sin(Abs(-pi/2)) != sin(Abs(-pi/2 + 2*pi))"]),
    ],
    13: [
        num("2", maximum(Rational(12, 10) + Rational(8, 10) * sin(2 * pi * t / Rational(124, 10)), t, I_(0, Rational(124, 10))), p="altezza massima (m):"),
        num("0.4", minimum(Rational(12, 10) + Rational(8, 10) * sin(2 * pi * t / Rational(124, 10)), t, I_(0, Rational(124, 10))), p="altezza minima (m):"),
        num("12.4", Rational(124, 10), p="periodo (ore):"),
        num("12.4/12", Rational(124, 120), tol=0.01, p="$h>1{,}6$ da $t=$"),
        num("5*12.4/12", Rational(620, 120), tol=0.01, p="fino a $t=$"),
        num("4*12.4/12", Rational(496, 120), tol=0.05, p="per quante ore:"),
    ],
    14: [
        opzioni("Il valore medio $m$ e l'ampiezza $A$:", Matrix([16, 10]),
                [("$m=16$, $A=10$", Matrix([16, 10])), ("$m=16$, $A=20$", Matrix([16, 20])),
                 ("$m=20$, $A=10$", Matrix([20, 10])), ("$m=10$, $A=16$", Matrix([10, 16]))]),
        opzioni("Lo sfasamento $t_0$:", solve(2 * pi / 365 * (200 - t) - pi / 2, t)[0],
                [("$t_0=108{,}75$", Rational(10875, 100)), ("$t_0=200$", 200), ("$t_0=291{,}25$", Rational(29125, 100)), ("$t_0=17{,}5$", Rational(35, 2))]),
        opzioni("Il minimo cade verso il giorno:", 200 + Rational(365, 2) - 365,
                [("$17{,}5$ (17--18 gennaio)", Rational(35, 2)), ("$108{,}75$", Rational(10875, 100)),
                 ("$291{,}25$", Rational(29125, 100)), ("$165$", 165)],
                chk=["sin(2*pi/365*(Rational(35,2) - Rational(10875,100))) == -1"]),
    ],
    # ---------------------------------------------------------------- equazioni trigonometriche
    15: [
        vf("$\\sin x=\\frac{\\sqrt3}2$:", "$x=\\frac\\pi3+2k\\pi$ oppure $x=\\frac{2\\pi}3+2k\\pi$",
           ["$x=\\pm\\frac\\pi3+2k\\pi$", "$x=\\frac\\pi6+2k\\pi$ oppure $x=\\frac{5\\pi}6+2k\\pi$", "$x=\\frac\\pi3+k\\pi$"],
           chk=["in02(Eq(sin(x), sqrt(3)/2)) == FiniteSet(pi/3, 2*pi/3)"]),
        vf("$\\cos x=-\\frac12$:", "$x=\\pm\\frac{2\\pi}3+2k\\pi$",
           ["$x=\\pm\\frac\\pi3+2k\\pi$", "$x=\\frac{2\\pi}3+k\\pi$", "$x=\\frac{2\\pi}3+2k\\pi$ oppure $x=\\frac\\pi3+2k\\pi$"],
           chk=["in02(Eq(cos(x), -S(1)/2)) == FiniteSet(2*pi/3, 4*pi/3)"]),
        vf("$\\tan x=1$:", "$x=\\frac\\pi4+k\\pi$",
           ["$x=\\frac\\pi4+2k\\pi$", "$x=\\pm\\frac\\pi4+k\\pi$", "$x=\\frac\\pi4+\\frac{k\\pi}2$"],
           chk=["in02(Eq(tan(x), 1)) == FiniteSet(pi/4, 5*pi/4)"]),
        vf("$\\sin x=2$:", "nessuna soluzione",
           ["$x=\\arcsin2+2k\\pi$", "$x=\\frac\\pi2+2k\\pi$", "$x=2+2k\\pi$"],
           chk=["sol(Eq(sin(x), 2)) == S.EmptySet"]),
        vf("$\\cos x=0$:", "$x=\\frac\\pi2+k\\pi$",
           ["$x=\\frac\\pi2+2k\\pi$", "$x=k\\pi$", "$x=2k\\pi$"],
           chk=["in02(Eq(cos(x), 0)) == FiniteSet(pi/2, 3*pi/2)"]),
    ],
    16: [
        fin("{pi/12, 5pi/12, 13pi/12, 17pi/12}", in02(Eq(sin(2 * x), Rational(1, 2))), p="$\\sin2x=\\frac12$:"),
        fin("{pi/3}", in02(Eq(cos(x - pi / 3), 1)), p="$\\cos\\bigl(x-\\frac\\pi3\\bigr)=1$:"),
        fin("{pi/2, 7pi/6, 11pi/6}", FiniteSet(pi / 2, 7 * pi / 6, 11 * pi / 6), p="$2\\sin^2x-\\sin x-1=0$:",
            chk=["solve(2*t**2 - t - 1, t) == [-S(1)/2, 1]", "in02(Eq(sin(x), 1)) == FiniteSet(pi/2)", "in02(Eq(sin(x), -S(1)/2)) == FiniteSet(7*pi/6, 11*pi/6)"]),
    ],
    17: [
        vf("$\\sin x=\\cos x$:", "$x=\\frac\\pi4+k\\pi$",
           ["$x=\\frac\\pi4+2k\\pi$", "$x=\\pm\\frac\\pi4+2k\\pi$", "nessuna soluzione"],
           chk=["in02(Eq(sin(x), cos(x))) == FiniteSet(pi/4, 5*pi/4)"]),
        vf("$2\\cos^2x+3\\sin x-3=0$:", "$x=\\frac\\pi2+2k\\pi$, $x=\\frac\\pi6+2k\\pi$, $x=\\frac{5\\pi}6+2k\\pi$",
           ["$x=\\frac\\pi2+2k\\pi$", "$x=\\frac\\pi6+2k\\pi$, $x=\\frac{5\\pi}6+2k\\pi$",
            "$x=\\frac\\pi2+2k\\pi$, $x=\\frac{7\\pi}6+2k\\pi$, $x=\\frac{11\\pi}6+2k\\pi$"],
           chk=["in02(Eq(2*cos(x)**2 + 3*sin(x) - 3, 0)) == FiniteSet(pi/6, pi/2, 5*pi/6)"]),
    ],
    18: [
        num("asin(0.3)", asin(Rational(3, 10)), tol=0.002, p="la prima soluzione (tre decimali):"),
        num("pi-asin(0.3)", pi - asin(Rational(3, 10)), tol=0.002, p="la seconda soluzione (tre decimali):",
            chk=["in02(Eq(sin(x), Rational(3,10))) == FiniteSet(asin(Rational(3,10)), pi - asin(Rational(3,10)))"]),
    ],
    # ---------------------------------------------------------------- disequazioni trigonometriche
    19: [
        ins("[pi/6, 5pi/6]", in02(sin(x) >= Rational(1, 2)), p="$\\sin x\\ge\\frac12$:"),
        ins("]pi/4, 7pi/4[", in02(cos(x) < sqrt(2) / 2), p="$\\cos x<\\frac{\\sqrt2}2$:"),
        ins("]pi/4, pi/2[ U ]5pi/4, 3pi/2[", Union(Io(pi / 4, pi / 2), Io(5 * pi / 4, 3 * pi / 2)), p="$\\tan x>1$:",
            chk=campione("tan(x) > 1", "[0.8, 1.5, 4, 4.7]", "[0, 0.7, pi/4, 2, 3, 3.9, 5, 6]")),
    ],
    20: [
        opzioni("$2\\cos x+1\\le0$:", in02(2 * cos(x) + 1 <= 0),
                [("$\\bigl[\\frac{2\\pi}3,\\frac{4\\pi}3\\bigr]$", I_(2 * pi / 3, 4 * pi / 3)),
                 ("$\\bigl[\\frac\\pi3,\\frac{5\\pi}3\\bigr]$", I_(pi / 3, 5 * pi / 3)),
                 ("$\\bigl[0,\\frac{2\\pi}3\\bigr]\\cup\\bigl[\\frac{4\\pi}3,2\\pi\\bigr]$", Union(I_(0, 2 * pi / 3), I_(4 * pi / 3, 2 * pi))),
                 ("$\\bigl[\\frac{2\\pi}3,\\frac{5\\pi}3\\bigr]$", I_(2 * pi / 3, 5 * pi / 3))]),
        opzioni("$\\sin^2x<\\frac14$:", Union(Iro(0, pi / 6), Io(5 * pi / 6, 7 * pi / 6), Ilo(11 * pi / 6, 2 * pi)),
                [("$\\bigl[0,\\frac\\pi6\\bigr[\\,\\cup\\,\\bigl]\\frac{5\\pi}6,\\frac{7\\pi}6\\bigr[\\,\\cup\\,\\bigl]\\frac{11\\pi}6,2\\pi\\bigr]$",
                  Union(Iro(0, pi / 6), Io(5 * pi / 6, 7 * pi / 6), Ilo(11 * pi / 6, 2 * pi))),
                 ("$\\bigl[0,\\frac\\pi6\\bigr[\\,\\cup\\,\\bigl]\\frac{5\\pi}6,2\\pi\\bigr]$", Union(Iro(0, pi / 6), Ilo(5 * pi / 6, 2 * pi))),
                 ("$\\bigl]\\frac\\pi6,\\frac{5\\pi}6\\bigr[\\,\\cup\\,\\bigl]\\frac{7\\pi}6,\\frac{11\\pi}6\\bigr[$", Union(Io(pi / 6, 5 * pi / 6), Io(7 * pi / 6, 11 * pi / 6))),
                 ("$\\bigl[0,\\frac\\pi3\\bigr[\\,\\cup\\,\\bigl]\\frac{2\\pi}3,\\frac{4\\pi}3\\bigr[\\,\\cup\\,\\bigl]\\frac{5\\pi}3,2\\pi\\bigr]$",
                  Union(Iro(0, pi / 3), Io(2 * pi / 3, 4 * pi / 3), Ilo(5 * pi / 3, 2 * pi)))],
                chk=campione("sin(x)**2 < S(1)/4", "[0, 0.5, 2.7, 3.5, 5.8, 2*pi]", "[pi/6, 1, 2, 5*pi/6, 7*pi/6, 4, 11*pi/6]")),
    ],
    21: [
        ins("]0, pi/2[ U ]pi, 3pi/2[", Union(Io(0, pi / 2), Io(pi, 3 * pi / 2)), p="$\\sin2x>0$ in $[0,2\\pi]$:",
            chk=campione("sin(2*x) > 0", "[0.1, 1, 1.5, 3.2, 4, 4.7]", "[0, pi/2, 2, 3, pi, 3*pi/2, 5, 6, 2*pi]")),
    ],
    22: [
        opzioni("$2\\sin^2x-3\\sin x+1>0$ in $[0,2\\pi]$:", Union(Iro(0, pi / 6), Ilo(5 * pi / 6, 2 * pi)),
                [("$\\bigl[0,\\frac\\pi6\\bigr[\\,\\cup\\,\\bigl]\\frac{5\\pi}6,2\\pi\\bigr]$", Union(Iro(0, pi / 6), Ilo(5 * pi / 6, 2 * pi))),
                 ("$\\bigl[0,\\frac\\pi6\\bigr[\\,\\cup\\,\\bigl]\\frac{5\\pi}6,2\\pi\\bigr]\\cup\\bigl\\{\\frac\\pi2\\bigr\\}$", Union(Iro(0, pi / 6), Ilo(5 * pi / 6, 2 * pi), FiniteSet(pi / 2))),
                 ("$\\bigl]\\frac\\pi6,\\frac{5\\pi}6\\bigr[$", Io(pi / 6, 5 * pi / 6)),
                 ("$\\bigl[0,\\frac\\pi6\\bigr]\\cup\\bigl[\\frac{5\\pi}6,2\\pi\\bigr]$", Union(I_(0, pi / 6), I_(5 * pi / 6, 2 * pi)))],
                chk=campione("2*sin(x)**2 - 3*sin(x) + 1 > 0", "[0, 0.5, 2.7, 4, 2*pi]", "[pi/6, 1, pi/2, 2, 5*pi/6]")),
    ],
    # ---------------------------------------------------------------- funzioni trigonometriche inverse
    23: [
        num("pi/6", asin(Rational(1, 2)), p="$\\arcsin\\frac12$:"),
        num("5pi/6", acos(-sqrt(3) / 2), p="$\\arccos\\bigl(-\\frac{\\sqrt3}2\\bigr)$:"),
        num("-pi/4", atan(-1), p="$\\arctan(-1)$:"),
        num("-pi/2", asin(-1), p="$\\arcsin(-1)$:"),
        num("pi/2", acos(0), p="$\\arccos0$:"),
        num("pi/3", atan(sqrt(3)), p="$\\arctan\\sqrt3$:"),
    ],
    24: [
        opzioni("$\\arcsin\\bigl(\\sin\\frac{3\\pi}4\\bigr)$:", asin(sin(3 * pi / 4)),
                [("$\\frac\\pi4$", pi / 4), ("$\\frac{3\\pi}4$", 3 * pi / 4), ("$-\\frac\\pi4$", -pi / 4), ("$\\frac{\\sqrt2}2$", sqrt(2) / 2)]),
        opzioni("$\\arccos\\bigl(\\cos\\bigl(-\\frac\\pi6\\bigr)\\bigr)$:", acos(cos(-pi / 6)),
                [("$\\frac\\pi6$", pi / 6), ("$-\\frac\\pi6$", -pi / 6), ("$\\frac{5\\pi}6$", 5 * pi / 6), ("$\\frac{11\\pi}6$", 11 * pi / 6)]),
        opzioni("$\\arctan\\bigl(\\tan\\frac{5\\pi}4\\bigr)$:", atan(tan(5 * pi / 4)),
                [("$\\frac\\pi4$", pi / 4), ("$\\frac{5\\pi}4$", 5 * pi / 4), ("$-\\frac\\pi4$", -pi / 4), ("$-\\frac{3\\pi}4$", -3 * pi / 4)]),
        opzioni("$\\sin\\bigl(\\arccos\\frac13\\bigr)$:", sin(acos(Rational(1, 3))),
                [("$\\frac{2\\sqrt2}3$", 2 * sqrt(2) / 3), ("$-\\frac{2\\sqrt2}3$", -2 * sqrt(2) / 3), ("$\\frac89$", Rational(8, 9)), ("$\\frac23$", Rational(2, 3))]),
        opzioni("$\\tan\\bigl(\\arcsin\\frac35\\bigr)$:", tan(asin(Rational(3, 5))),
                [("$\\frac34$", Rational(3, 4)), ("$\\frac43$", Rational(4, 3)), ("$-\\frac34$", -Rational(3, 4)), ("$\\frac35$", Rational(3, 5))]),
    ],
    25: [
        ins("[0, 1]", sol(2 * x - 1 >= -1) & sol(2 * x - 1 <= 1), p="$\\arcsin(2x-1)$:"),
        ins("]-inf, -1] U [1, +inf[", sol(Abs(1 / x) <= 1), p="$\\arccos\\frac1x$:"),
        ins("[-sqrt(2), sqrt(2)]", sol(x**2 - 1 >= -1) & sol(x**2 - 1 <= 1), p="$\\arcsin(x^2-1)$:"),
    ],
    26: [
        opzioni("$\\arctan x>\\frac\\pi3$:", sol(atan(x) > pi / 3),
                [("$x>\\sqrt3$", Io(sqrt(3), oo)), ("$x>\\frac\\pi3$", Io(pi / 3, oo)), ("$x>\\frac{\\sqrt3}2$", Io(sqrt(3) / 2, oo)), ("$x<\\sqrt3$", Io(-oo, sqrt(3)))],
                chk=campione("atan(x) > pi/3", "[1.8, 3, 100]", "[0, 1, 1.7, -5]")),
        opzioni("$\\arcsin x\\le\\frac\\pi6$:", Interval(-1, Rational(1, 2)),
                [("$\\bigl[-1,\\frac12\\bigr]$", I_(-1, Rational(1, 2))), ("$x\\le\\frac12$", Interval(-oo, Rational(1, 2))),
                 ("$\\bigl[\\frac12,1\\bigr]$", I_(Rational(1, 2), 1)), ("$\\bigl[-1,\\frac\\pi6\\bigr]$", I_(-1, pi / 6))],
                chk=campione("asin(x) <= pi/6", "[-1, 0, 0.5]", "[0.6, 1]")),
        opzioni("$\\arccos x<\\frac\\pi4$:", Ilo(sqrt(2) / 2, 1),
                [("$\\bigl]\\frac{\\sqrt2}2,1\\bigr]$", Ilo(sqrt(2) / 2, 1)), ("$\\bigl[-1,\\frac{\\sqrt2}2\\bigr[$", Iro(-1, sqrt(2) / 2)),
                 ("$x>\\frac{\\sqrt2}2$", Io(sqrt(2) / 2, oo)), ("$\\bigl]\\frac\\pi4,1\\bigr]$", Ilo(pi / 4, 1))],
                chk=campione("acos(x) < pi/4", "[0.71, 0.9, 1]", "[-1, 0, 0.7]")),
    ],
    # ---------------------------------------------------------------- campi di esistenza
    27: [
        ins("]-inf, 2] U [3, +inf[", sol(x**2 - 5 * x + 6 >= 0), p="$\\sqrt{x^2-5x+6}$:"),
        ins("]-2, 2[", sol(4 - x**2 > 0), p="$\\log(4-x^2)$:"),
        ins("]-inf, 0[ U ]0, +inf[", Union(Io(-oo, 0), Io(0, oo)), p="$\\frac1{e^x-1}$:", chk=["sol(Eq(exp(x), 1)) == FiniteSet(0)"]),
        ins("[1, +inf[", sol(log(x) >= 0) & Io(0, oo), p="$\\sqrt{\\log x}$:"),
        ins("]-3, 3[", sol(9 - x**2 > 0), p="$\\frac{x+1}{\\sqrt{9-x^2}}$:"),
    ],
    28: [
        opzioni("$\\sqrt{\\frac{x-1}{x+3}}$:", sol((x - 1) / (x + 3) >= 0),
                [("$x<-3$ oppure $x\\ge1$", Union(Io(-oo, -3), Interval(1, oo))), ("$x\\le-3$ oppure $x\\ge1$", Union(Interval(-oo, -3), Interval(1, oo))),
                 ("$-3<x\\le1$", Ilo(-3, 1)), ("$x\\ge1$", Interval(1, oo))]),
        opzioni("$\\log(|x|-2)$:", sol(Abs(x) - 2 > 0),
                [("$x<-2$ oppure $x>2$", Union(Io(-oo, -2), Io(2, oo))), ("$x>2$", Io(2, oo)), ("$-2<x<2$", Io(-2, 2)), ("$x\\ne\\pm2$", Union(Io(-oo, -2), Io(-2, 2), Io(2, oo)))]),
        opzioni("$\\sqrt{1-\\log_2x}$:", Io(0, oo) & sol(1 - log(x, 2) >= 0),
                [("$]0,2]$", Ilo(0, 2)), ("$x\\le2$", Interval(-oo, 2)), ("$[2,+\\infty[$", Interval(2, oo)), ("$]0,1]$", Ilo(0, 1))]),
        opzioni("$\\log_{1/3}(x^2-x)$:", sol(x**2 - x > 0),
                [("$x<0$ oppure $x>1$", Union(Io(-oo, 0), Io(1, oo))), ("$]0,1[$", Io(0, 1)), ("$x>1$", Io(1, oo)), ("$x\\le0$ oppure $x\\ge1$", Union(Interval(-oo, 0), Interval(1, oo)))]),
        opzioni("$\\frac{\\sqrt{2^x-8}}{x-5}$:", Union(Iro(3, 5), Io(5, oo)),
                [("$[3,5[\\,\\cup\\,]5,+\\infty[$", Union(Iro(3, 5), Io(5, oo))), ("$[3,+\\infty[$", Interval(3, oo)),
                 ("$]3,5[\\,\\cup\\,]5,+\\infty[$", Union(Io(3, 5), Io(5, oo))), ("$x\\ne5$", Union(Io(-oo, 5), Io(5, oo)))],
                chk=["sol(2**x - 8 >= 0) == Interval(3, oo)"]),
    ],
    29: [
        ins("[3, +inf[", Io(2, oo) & sol(x - 2 >= 1), p="$\\sqrt{\\log(x-2)}$:", chk=["sol(log(x-2) >= 0) == Interval(3, oo)"]),
        ins("]1, +inf[", Io(0, oo) & sol(log(x) > 0), p="$\\log(\\log x)$:"),
        ins("]-1, 0]", Io(-1, oo) & sol(x + 1 <= 1), p="$\\sqrt{\\log_{1/2}(x+1)}$:",
            chk=campione("log(x+1)/log(S(1)/2) >= 0", "[-0.9, -0.5, 0]", "[0.1, 1, 5]")),
        ins("[-4, 0[ U ]0, +inf[", Union(Iro(-4, 0), Io(0, oo)), p="$\\frac1{\\sqrt{x+4}-2}$:", chk=["sol(Eq(sqrt(x+4), 2)) == FiniteSet(0)"]),
        ins("]-inf, 0] U [1, +inf[", Union(Interval(-oo, 0), Interval(1, oo)), p="$\\sqrt{4^x-3\\cdot2^x+2}$:",
            chk=campione("4**x - 3*2**x + 2 >= 0", "[-3, -1, 0, 1, 2, 5]", "[0.2, 0.5, 0.9]")),
    ],
    30: [
        vf("$\\sqrt{\\sin x}$:", "$x\\in[2k\\pi,\\pi+2k\\pi]$, $k\\in\\mathbb Z$",
           ["$x\\in\\,]2k\\pi,\\pi+2k\\pi[$, $k\\in\\mathbb Z$", "$x\\in[k\\pi,\\pi+k\\pi]$, $k\\in\\mathbb Z$", "$x\\in[-\\frac\\pi2+2k\\pi,\\frac\\pi2+2k\\pi]$, $k\\in\\mathbb Z$"],
           chk=campione("sin(x) >= 0", "[0, 1, pi, 2*pi, -2*pi, 2*pi + 1]", "[-1, 4, 5, 2*pi - 0.1]")),
        vf("$\\log(\\cos x)$:", "$x\\in\\,]-\\frac\\pi2+2k\\pi,\\frac\\pi2+2k\\pi[$, $k\\in\\mathbb Z$",
           ["$x\\in[-\\frac\\pi2+2k\\pi,\\frac\\pi2+2k\\pi]$, $k\\in\\mathbb Z$", "$x\\in\\,]2k\\pi,\\pi+2k\\pi[$, $k\\in\\mathbb Z$", "$x\\ne\\frac\\pi2+k\\pi$"],
           chk=campione("cos(x) > 0", "[0, 1, -1, 1.5, 2*pi, -2*pi + 1]", "[pi/2, -pi/2, 2, 3, 4.5]")),
        vf("$\\frac1{2\\sin x-1}$:", "$x\\ne\\frac\\pi6+2k\\pi$ e $x\\ne\\frac{5\\pi}6+2k\\pi$",
           ["$x\\ne\\frac\\pi6+2k\\pi$", "$x\\ne\\frac\\pi3+2k\\pi$ e $x\\ne\\frac{2\\pi}3+2k\\pi$", "$x\\ne k\\pi$"],
           chk=["in02(Eq(2*sin(x) - 1, 0)) == FiniteSet(pi/6, 5*pi/6)"]),
        opzioni("$\\sqrt{1-2\\cos x}$ in $[0,2\\pi]$:", in02(1 - 2 * cos(x) >= 0),
                [("$\\bigl[\\frac\\pi3,\\frac{5\\pi}3\\bigr]$", I_(pi / 3, 5 * pi / 3)), ("$\\bigl[0,\\frac\\pi3\\bigr]\\cup\\bigl[\\frac{5\\pi}3,2\\pi\\bigr]$", Union(I_(0, pi / 3), I_(5 * pi / 3, 2 * pi))),
                 ("$\\bigl[\\frac\\pi6,\\frac{5\\pi}6\\bigr]$", I_(pi / 6, 5 * pi / 6)), ("$\\bigl[\\frac{2\\pi}3,\\frac{4\\pi}3\\bigr]$", I_(2 * pi / 3, 4 * pi / 3))]),
        opzioni("$\\arcsin(\\log x)$:", sol(log(x) >= -1) & sol(log(x) <= 1),
                [("$\\bigl[\\frac1e,e\\bigr]$", I_(1 / E, E)), ("$[-1,1]$", I_(-1, 1)), ("$]0,e]$", Ilo(0, E)), ("$[1,e]$", I_(1, E))]),
    ],
    31: [
        ins("[1, 2]", I_(1, 2), p="$\\sqrt{(2-x)\\log x}$:", chk=campione("x > 0 and (2-x)*log(x) >= 0", "[1, 1.5, 2]", "[0.5, 0.9, 2.1, 3]")),
        ins("[-3, 1]", I_(-3, 1), p="$\\sqrt{\\sqrt{x+3}-x-1}$:", chk=campione("x >= -3 and sqrt(x+3) - x - 1 >= 0", "[-3, -2, 0, 1]", "[1.1, 2, 5]")),
        ins("]-2, 1[ U ]2, +inf[", sol((x**2 - 4) / (x - 1) > 0), p="$\\log\\frac{x^2-4}{x-1}$:"),
        ins("[1, +inf[", sol(atan(x) - pi / 4 >= 0), p="$\\sqrt{\\arctan x-\\frac\\pi4}$:"),
    ],
    32: [
        opzioni("Il dominio di $f$ è:", sol(x**2 - 3 * x + 3 <= 1),
                [("$[1,2]$", I_(1, 2)), ("$\\mathbb R$", S.Reals), ("$]-\\infty,1]\\cup[2,+\\infty[$", Union(Interval(-oo, 1), Interval(2, oo))), ("$]1,2[$", Io(1, 2))],
                chk=["sol(x**2 - 3*x + 3 > 0) == S.Reals"]),
    ],
    # ---------------------------------------------------------------- successioni
    33: [
        tup("(0, 1/2, 2/3, 3/4, 4/5)", [(k - 1) / Rational(k) for k in range(1, 6)], p="$a_n$:"),
        tup("(-1, 2, -3, 4, -5)", [(-1)**k * k for k in range(1, 6)], p="$b_n$:"),
        tup("(0, 3/2, 2/3, 5/4, 4/5)", [1 + Rational((-1)**k, k) for k in range(1, 6)], p="$c_n$:"),
        tup("(1, 2, 5, 14, 41)", [1, 2, 5, 14, 41], p="$d_0,\\dots,d_4$:", chk=["[1, 3*1-1, 3*2-1, 3*5-1, 3*14-1] == [1, 2, 5, 14, 41]"]),
    ],
    34: [
        vf("$5,8,11,14,\\dots$", "$5+3n$ ($n\\ge0$)", ["$5n+3$ ($n\\ge0$)", "$3n+2$ ($n\\ge0$)", "$5\\cdot3^n$ ($n\\ge0$)"],
           chk=["[5 + 3*k for k in range(4)] == [5, 8, 11, 14]", "[3*k + 2 for k in range(4)] != [5, 8, 11, 14]"]),
        vf("$3,-6,12,-24,\\dots$", "$3(-2)^n$ ($n\\ge0$)", ["$-3\\cdot2^n$ ($n\\ge0$)", "$(-3)^n\\cdot2$ ($n\\ge0$)", "$3-9n$ ($n\\ge0$)"],
           chk=["[3*(-2)**k for k in range(4)] == [3, -6, 12, -24]"]),
        vf("$\\frac12,\\frac23,\\frac34,\\frac45,\\dots$", "$\\frac n{n+1}$ ($n\\ge1$)", ["$\\frac{n+1}n$ ($n\\ge1$)", "$\\frac1{n+1}$ ($n\\ge1$)", "$\\frac{n-1}n$ ($n\\ge1$)"],
           chk=["[Rational(k, k+1) for k in range(1, 5)] == [S(1)/2, S(2)/3, S(3)/4, S(4)/5]"]),
        vf("$1,8,27,64,\\dots$", "$n^3$ ($n\\ge1$)", ["$3^n$ ($n\\ge0$)", "$2^n-1$ ($n\\ge1$)", "$7n-6$ ($n\\ge1$)"],
           chk=["[k**3 for k in range(1, 5)] == [1, 8, 27, 64]", "[7*k - 6 for k in range(1, 5)] != [1, 8, 27, 64]"]),
    ],
    35: [
        num("610", fib(15), p="$F_{15}$:"),
        num("89/55", fib(11) / fib(10), tol=0.000001, p="$F_{11}/F_{10}$ (sei decimali):"),
        num("1", fib(5) * fib(3) - fib(4)**2, p="$F_5F_3-F_4^2$:"),
        num("-1", fib(4) * fib(2) - fib(3)**2, p="$F_4F_2-F_3^2$:"),
    ],
    36: [
        opzioni("Le due parti del segmento di $10$ cm:", 10 / phi,
                [("$\\approx6{,}18$ cm e $\\approx3{,}82$ cm", 10 / phi), ("$5$ cm e $5$ cm", 5),
                 ("$\\approx6{,}67$ cm e $\\approx3{,}33$ cm", Rational(20, 3)), ("$\\approx7{,}24$ cm e $\\approx2{,}76$ cm", Rational(724, 100))],
                chk=["simplify(10/phi + 10/phi**2 - 10) == 0"]),
        opzioni("Il lato maggiore del rettangolo aureo:", 5 * phi,
                [("$5\\varphi\\approx8{,}09$ cm", 5 * phi), ("$\\frac5\\varphi\\approx3{,}09$ cm", 5 / phi),
                 ("$5\\varphi^2\\approx13{,}09$ cm", 5 * phi**2), ("$10$ cm", 10)]),
    ],
    37: [
        vf("Per $n=10$ l'ordine crescente è:",
           "$\\log n<\\sqrt n<n^3<2^n<3^n<n!<n^n$",
           ["$\\log n<\\sqrt n<2^n<n^3<3^n<n!<n^n$", "$\\log n<\\sqrt n<n^3<2^n<n!<3^n<n^n$", "$\\sqrt n<\\log n<n^3<2^n<3^n<n!<n^n$"],
           chk=["log(10) < sqrt(10) < 10**3 < 2**10 < 3**10 < factorial(10) < 10**10"]),
        vf("Per $n=9$:", "$n^3=729>2^n=512$", ["$n^3=729<2^n=512$", "$n^3=2^n$", "$n^3=27<2^n=512$"],
           chk=["9**3 == 729", "2**9 == 512"]),
    ],
    38: [
        tup("(1, 1, 3, 5, 11, 21, 43, 85, 171, 341)", a_rec, p="(a) i primi dieci termini:"),
        num("2", solve(t**2 - t - 2, t)[1], p="(b) il candidato limite dei rapporti:",
            chk=["solve(t**2 - t - 2, t) == [-1, 2]"]),
    ],
    39: [
        num("2sqrt(2)", 4 * sin(pi / 4), p="$p_4$:"),
        num("3", 6 * sin(pi / 6), p="$p_6$:"),
        num("3(sqrt(6)-sqrt(2))", 12 * sin(pi / 12), p="$p_{12}$:", chk=["12*sin(pi/12) < pi"]),
    ],
}
