# Risposte della Scheda 7 (L19-L21). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.

n = Symbol("n", positive=True)
Rr = Symbol("R", positive=True)


def opzioni(p, ref, coppie, chk=None):
    """Scelta multipla: coppie (latex, valore sympy); la prima è quella giusta e deve valere ref."""
    return mc([c[0] for c in coppie], 0, v=ref, val=[c[1] for c in coppie], p=p, chk=chk)


def der(p, f, coppie):
    return opzioni(p, diff(f, x), coppie)


def tang(f, x0):
    return f.subs(x, x0) + diff(f, x).subs(x, x0) * (x - x0)


def L(f, x0, dir="+-"):
    return limit(f, x, x0, dir)


def Ln(a):
    return limit(a, n, oo)


R = {
    # ---------------------------------------------------------------- regole di derivazione (L19)
    1: [
        expr("3x^2 sin(x) + x^3 cos(x)", diff(x**3 * sin(x), x), p="(a)"),
        expr("(x^2-2x-1)/(x-1)^2", diff((x**2 + 1) / (x - 1), x), p="(b)"),
        expr("-2x e^(-x^2)", diff(exp(-x**2), x), p="(c)"),
        expr("-tan(x)", diff(log(cos(x)), x), p="(d)"),
        expr("21(3x-2)^6", diff((3 * x - 2)**7, x), p="(e)"),
        expr("x/sqrt(x^2+9)", diff(sqrt(x**2 + 9), x), p="(f)"),
    ],
    2: [
        der("(a)", exp(x) * sin(2 * x), [("$e^x(\\sin2x+2\\cos2x)$", exp(x) * (sin(2 * x) + 2 * cos(2 * x))),
                                          ("$e^x(\\sin2x+\\cos2x)$", exp(x) * (sin(2 * x) + cos(2 * x))),
                                          ("$2e^x\\cos2x$", 2 * exp(x) * cos(2 * x)), ("$e^x(\\sin2x-2\\cos2x)$", exp(x) * (sin(2 * x) - 2 * cos(2 * x)))]),
        der("(b)", log((x + 1) / (x**2 + 1)), [("$\\frac1{x+1}-\\frac{2x}{x^2+1}$", 1 / (x + 1) - 2 * x / (x**2 + 1)),
                                               ("$\\frac{x^2+1}{x+1}$", (x**2 + 1) / (x + 1)),
                                               ("$\\frac1{x+1}+\\frac{2x}{x^2+1}$", 1 / (x + 1) + 2 * x / (x**2 + 1)),
                                               ("$\\frac1{x+1}-\\frac1{x^2+1}$", 1 / (x + 1) - 1 / (x**2 + 1))]),
        der("(c)", x**x, [("$x^x(\\log x+1)$", x**x * (log(x) + 1)), ("$x\\cdot x^{x-1}=x^x$", x**x),
                           ("$x^x\\log x$", x**x * log(x)), ("$x^{x-1}(\\log x+1)$", x**(x - 1) * (log(x) + 1))]),
        der("(d)", sin(x**2)**3, [("$6x\\sin^2(x^2)\\cos(x^2)$", 6 * x * sin(x**2)**2 * cos(x**2)),
                                   ("$3\\sin^2(x^2)\\cos(x^2)$", 3 * sin(x**2)**2 * cos(x**2)),
                                   ("$3\\sin^2(2x)$", 3 * sin(2 * x)**2), ("$6x\\cos^3(x^2)$", 6 * x * cos(x**2)**3)]),
    ],
    3: [
        expr("e^x/(1+e^(2x))", diff(atan(exp(x)), x), p="(b) la derivata di $\\arctan(e^x)$:"),
        expr("1/(2 sqrt(x(1-x)))", diff(asin(sqrt(x)), x), p="(b) la derivata di $\\arcsin\\sqrt x$:", punti=[0.1, 0.25, 0.4, 0.6, 0.75, 0.9]),
    ],
    4: [
        opzioni("(a)", tang(log(x), E), [("$y=\\frac xe$", x / E), ("$y=x-e+1$", x - E + 1), ("$y=\\frac xe+1$", x / E + 1), ("$y=e\\,x-e^2+1$", E * x - E**2 + 1)]),
        opzioni("(b)", tang(x**3 - 2 * x, -1), [("$y=x+2$", x + 2), ("$y=x$", x), ("$y=-5x-4$", -5 * x - 4), ("$y=x-2$", x - 2)]),
        opzioni("(c)", tang(tan(x), pi / 4), [("$y=1+2\\bigl(x-\\frac\\pi4\\bigr)$", 1 + 2 * (x - pi / 4)),
                                              ("$y=1+\\bigl(x-\\frac\\pi4\\bigr)$", 1 + (x - pi / 4)),
                                              ("$y=2x$", 2 * x), ("$y=1+\\sqrt2\\bigl(x-\\frac\\pi4\\bigr)$", 1 + sqrt(2) * (x - pi / 4))]),
    ],
    5: [
        num("2.025", 2 + Rational(1, 10) / 4, p="$\\sqrt{4{,}1}\\approx$", chk=["diff(sqrt(x), x).subs(x, 4) == Rational(1,4)"]),
        num("0.02", Rational(2, 100), p="$\\log(1{,}02)\\approx$", chk=["diff(log(x), x).subs(x, 1) == 1"]),
        num("1.03", 1 + Rational(3, 100), p="$e^{0{,}03}\\approx$", chk=["diff(exp(x), x).subs(x, 0) == 1"]),
    ],
    6: [
        opzioni("l'errore assoluto sul volume (in cm$^3$):", diff(Rational(4, 3) * pi * x**3, x).subs(x, 5) * Rational(1, 10),
                [("$10\\pi\\approx31{,}4$", 10 * pi), ("$\\frac{4\\pi}3\\cdot0{,}1^3$", Rational(4, 3) * pi / 1000),
                 ("$100\\pi\\approx314$", 100 * pi), ("$\\frac{10\\pi}3\\approx10{,}5$", 10 * pi / 3)]),
        opzioni("l'errore relativo:", (diff(Rational(4, 3) * pi * x**3, x) * Rational(1, 10) / (Rational(4, 3) * pi * x**3)).subs(x, 5),
                [("$6\\%$, il triplo di quello sul raggio", Rational(6, 100)), ("$2\\%$, come quello sul raggio", Rational(2, 100)),
                 ("$8\\%$", Rational(8, 100)), ("$0{,}6\\%$", Rational(6, 1000))]),
    ],
    7: [
        num("1", L((exp(2 * x) - 1 - sin(x)) / x, 0), p="(a)"),
        num("1", L((sqrt(1 + 2 * x) - cos(x)) / x, 0), p="(b)"),
        num("5/3", L(((1 + x)**5 - 1) / sin(3 * x), 0), p="(c)"),
    ],
    # ---------------------------------------------------------------- massimi e minimi (L20)
    8: [
        tup("(1, -3)", [1, -3], p="(a) (massimo, minimo) $=$",
            chk=["max(f.subs(x, q) for q in [-1, 0, 2, 3]) == 1", "min(f.subs(x, q) for q in [-1, 0, 2, 3]) == -3"]),
        tup("(5, 4)", [5, 4], p="(b) (massimo, minimo) $=$",
            chk=["max((x+4/x).subs(x, q) for q in [1, 2, 4]) == 5", "min((x+4/x).subs(x, q) for q in [1, 2, 4]) == 4"]),
        tup("(3, 0)", [3, 0], p="(c) (massimo, minimo) $=$",
            chk=["max(Abs(x**2-1).subs(x, q) for q in [-2, -1, 0, 1, 2]) == 3", "min(Abs(x**2-1).subs(x, q) for q in [-2, -1, 0, 1, 2]) == 0"]),
    ],
    9: [
        mc(["no: Fermat vale nei punti interni, e $4$ è un estremo", "sì: nel punto di massimo la derivata deve essere $0$",
            "no: perché la derivata sinistra è positiva", "sì: la funzione non può essere derivabile in $4$"], 0, chk=["True"],
           p="Massimo in $x=4$ con derivata sinistra $3$: contraddice Fermat?"),
        mc(["sì: in un punto interno di massimo deve essere $f'=0$; una tale funzione non esiste", "no: Fermat vale solo agli estremi",
            "no: basta che $f'(2)>0$", "dipende da $f''(2)$"], 0, chk=["True"], p="E con il massimo in $x=2$ e $f'(2)=3$?"),
    ],
    10: mc(["lati $\\sqrt2\\,R$ e $\\frac R{\\sqrt2}$, area $R^2$", "il quadrato di lato $R$, area $R^2$",
            "lati $R$ e $\\frac R2$, area $\\frac{R^2}2$", "lati $\\sqrt3\\,R$ e $\\frac R2$, area $\\frac{\\sqrt3}2R^2$"], 0,
           chk=["(2*x*sqrt(Rr**2-x**2)).subs(x, Rr/sqrt(2)) == Rr**2", "diff(4*x**2*(Rr**2-x**2), x).subs(x, Rr/sqrt(2)) == 0",
                "(2*x*sqrt(Rr**2-x**2)).subs(x, Rr/2).subs(Rr, 1) < 1"]),
    11: [
        num("10", 10, p="il lato perpendicolare al muro (m):", chk=["sol(Eq(diff(2*x+200/x, x), 0)) & Interval.open(0, oo) == FiniteSet(10)"]),
        num("20", 200 / 10, p="il lato parallelo al muro (m):"),
        num("40", (2 * x + 200 / x).subs(x, 10), p="la rete (m):"),
        num("20sqrt(pi)", pi * sqrt(400 / pi), tol=0.1, p="la rete per il semicerchio (m, con un decimale):"),
    ],
    12: opzioni("la lunghezza della rete più corta (km):", 3 * 6 / sqrt(3),
                [("$6\\sqrt3\\approx10{,}39$", 6 * sqrt(3)), ("$12$", 12), ("$9$", 9), ("$3\\sqrt3+3\\approx8{,}20$", 3 * sqrt(3) + 3)]),
    13: [
        num("225", 15**2, p="(a) il quadrato (m$^2$):"),
        num("150sqrt(3)", 6 * sqrt(3) / 4 * 100, tol=0.1, p="(b) l'esagono (m$^2$, con un decimale):"),
        num("900/pi", 60**2 / (4 * pi), tol=0.1, p="(c) il cerchio (m$^2$, con un decimale):"),
    ],
    # ---------------------------------------------------------------- L21: combinatoria
    14: [
        num("120", factorial(5), p="(a)"),
        num("194481", 21**4, p="(b) con ripetizione:"),
        num("143640", ff(21, 4), p="(b) senza lettere ripetute:"),
        num("120", binomial(10, 3), p="(c)"),
    ],
    15: [
        opzioni("(a) i modi di rispondere a tutte:", 2**10, [("$1024$", 1024), ("$20$", 20), ("$100$", 100), ("$10!$", factorial(10))]),
        opzioni("(a) i modi con esattamente $7$ risposte giuste:", binomial(10, 7), [("$120$", 120), ("$7$", 7), ("$2^7=128$", 128), ("$\\frac{10!}{7!}=720$", 720)]),
        opzioni("(b) il coefficiente di $x^3$:", Poly((2 + x)**5, x).coeff_monomial(x**3), [("$40$", 40), ("$10$", 10), ("$80$", 80), ("$20$", 20)]),
        opzioni("(c) le commissioni con almeno un geologo:", binomial(10, 3) - binomial(6, 3), [("$100$", 100), ("$120$", 120), ("$4\\cdot\\binom92=144$", 144), ("$60$", 60)]),
    ],
    # ---------------------------------------------------------------- percentuali e progressioni
    16: [
        num("2376", 2000 * Rational(11, 10) * Rational(9, 10) * Rational(12, 10), p="(a) individui dopo tre anni:"),
        num("18.8", (Rational(11, 10) * Rational(9, 10) * Rational(12, 10) - 1) * 100, p="(b) la variazione complessiva, in percentuale:"),
        num("5.9", (Rational(1188, 1000)**Rational(1, 3) - 1) * 100, tol=0.06, p="(c) il tasso annuo, in percentuale (con un decimale):"),
    ],
    17: [
        opzioni("(a)", Rational(8, 10) * Rational(12, 10), [("minore del $4\\%$", Rational(96, 100)), ("uguale", 1),
                                                             ("maggiore del $4\\%$", Rational(104, 100)), ("minore del $2\\%$", Rational(98, 100))]),
        opzioni("(b)", 1 / Rational(8, 10) - 1, [("del $25\\%$", Rational(25, 100)), ("del $20\\%$", Rational(20, 100)),
                                                  ("del $24\\%$", Rational(24, 100)), ("del $40\\%$", Rational(40, 100))]),
    ],
    18: [
        num("2047", sum(2**k for k in range(11)), p="(a)"),
        num("230.56", 100 * sum(Rational(6, 10)**k for k in range(5)), tol=0.1, p="(b) $Q_5$ (mg, con un decimale):"),
        num("250", limit(250 * (1 - Rational(6, 10)**n), n, oo), p="(b) il limite di $Q_n$ (mg):"),
    ],
    # ---------------------------------------------------------------- disequazioni
    19: [
        opzioni("(a)", sol((x**2 - 5 * x + 6) / (x - 1) <= 0),
                [("$x<1$ oppure $2\\le x\\le3$", Union(Interval.open(-oo, 1), Interval(2, 3))),
                 ("$1<x\\le2$ oppure $x\\ge3$", Union(Interval.Lopen(1, 2), Interval(3, oo))),
                 ("$2\\le x\\le3$", Interval(2, 3)), ("$x\\le1$ oppure $2\\le x\\le3$", Union(Interval(-oo, 1), Interval(2, 3)))]),
        opzioni("(b)", sol(Abs(2 * x - 3) < x),
                [("$1<x<3$", Interval.open(1, 3)), ("$x<3$", Interval.open(-oo, 3)), ("$x>1$", Interval.open(1, oo)), ("$\\frac32<x<3$", Interval.open(Rational(3, 2), 3))]),
        opzioni("(c)", sol(sqrt(x + 3) > x - 3),
                [("$-3\\le x<6$", Interval.Ropen(-3, 6)), ("$1<x<6$", Interval.open(1, 6)), ("$3\\le x<6$", Interval.Ropen(3, 6)), ("$x\\ge-3$", Interval(-3, oo))]),
    ],
    20: [
        ins("]2, +inf[", sol(4**x - 3 * 2**x - 4 > 0), p="(a)"),
        ins("]1, 3]", sol(x**2 - 1 <= 8) & Interval.open(1, oo), p="(b)", chk=["sol(x - 1 > 0) & sol(x + 1 > 0) == Interval.open(1, oo)", "abs(N((log(x-1, 2) + log(x+1, 2) - log(x**2-1, 2)).subs(x, 3))) < 1e-12"]),
        ins("]0, 1/e] U [e^2, +inf[", sol(log(x)**2 - log(x) - 2 >= 0), p="(c)"),
    ],
    21: [
        opzioni("(a)", sol(2 * sin(x) - 1 >= 0, x) & Interval(0, 2 * pi),
                [("$\\frac\\pi6\\le x\\le\\frac{5\\pi}6$", Interval(pi / 6, 5 * pi / 6)), ("$\\frac\\pi6\\le x\\le\\frac\\pi2$", Interval(pi / 6, pi / 2)),
                 ("$\\frac\\pi3\\le x\\le\\frac{2\\pi}3$", Interval(pi / 3, 2 * pi / 3)), ("$0\\le x\\le\\frac\\pi6$", Interval(0, pi / 6))]),
        opzioni("(b)", None,
                [("$0<x<\\frac{2\\pi}3$ oppure $\\frac{4\\pi}3<x<2\\pi$", Union(Interval.open(0, 2 * pi / 3), Interval.open(4 * pi / 3, 2 * pi))),
                 ("$\\frac{2\\pi}3<x<\\frac{4\\pi}3$", Interval.open(2 * pi / 3, 4 * pi / 3)),
                 ("$0\\le x<\\frac{2\\pi}3$ oppure $\\frac{4\\pi}3<x\\le2\\pi$", Union(Interval.Ropen(0, 2 * pi / 3), Interval.Lopen(4 * pi / 3, 2 * pi))),
                 ("$0<x<\\frac\\pi3$ oppure $\\frac{5\\pi}3<x<2\\pi$", Union(Interval.open(0, pi / 3), Interval.open(5 * pi / 3, 2 * pi)))],
                chk=["sol(2*x**2 - x - 1 < 0) == Interval.open(-Rational(1,2), 1)",
                     "all((2*cos(x)**2-cos(x)-1).subs(x, q) < 0 for q in [0.1, 1, 2.09, 4.2, 5, 6.2])",
                     "all((2*cos(x)**2-cos(x)-1).subs(x, q) >= 0 for q in [0, 2*pi/3, 2.2, 3.14, 4.1, 4*pi/3, 2*pi])"]),
        opzioni("(c)", sol(tan(x) > 1, x) & Interval.open(-pi / 2, pi / 2),
                [("$\\frac\\pi4<x<\\frac\\pi2$", Interval.open(pi / 4, pi / 2)), ("$-\\frac\\pi2<x<\\frac\\pi4$", Interval.open(-pi / 2, pi / 4)),
                 ("$x>\\frac\\pi4$", Interval.open(pi / 4, oo)), ("$\\frac\\pi4<x<\\frac{3\\pi}4$", Interval.open(pi / 4, 3 * pi / 4))]),
    ],
    # ---------------------------------------------------------------- campi di esistenza
    22: [
        ins("]-inf, -2[ U [1, +inf[", sol((x - 1) / (x + 2) >= 0), p="(a)"),
        ins("]-2, 2[", sol(4 - x**2 > 0), p="(b)"),
        ins("]-inf, 0[ U ]0, +inf[", sol(Ne(exp(x), 1)), p="(c)"),
        ins("[0, 1]", sol(2 * x - 1 >= -1) & sol(2 * x - 1 <= 1), p="(d)"),
    ],
    23: [
        opzioni("(a)", sol(log(x - 2) >= 0) & Interval.open(2, oo),
                [("$x\\ge3$", Interval(3, oo)), ("$x>2$", Interval.open(2, oo)), ("$x\\ge2$", Interval(2, oo)), ("$x>3$", Interval.open(3, oo))]),
        opzioni("(b)", sol(sin(x) > 0, x) & Interval(0, 2 * pi),
                [("$0<x<\\pi$", Interval.open(0, pi)), ("$0\\le x\\le\\pi$", Interval(0, pi)), ("$\\pi<x<2\\pi$", Interval.open(pi, 2 * pi)),
                 ("$0<x<\\frac\\pi2$", Interval.open(0, pi / 2))]),
        opzioni("(c)", sol(2 - Abs(x - 1) >= 0),
                [("$-1\\le x\\le3$", Interval(-1, 3)), ("$-1<x<3$", Interval.open(-1, 3)), ("$x\\le3$", Interval(-oo, 3)), ("$-3\\le x\\le1$", Interval(-3, 1))]),
        opzioni("(d)", sol(x**2 - 3 * x > 0) & Interval.open(-oo, 5),
                [("$x<0$ oppure $3<x<5$", Union(Interval.open(-oo, 0), Interval.open(3, 5))), ("$0<x<3$", Interval.open(0, 3)),
                 ("$x\\le0$ oppure $3\\le x<5$", Union(Interval(-oo, 0), Interval.Ropen(3, 5))), ("$3<x<5$", Interval.open(3, 5))]),
        opzioni("(e)", sol(log(x) >= -1) & sol(log(x) <= 1) & Interval.open(0, oo),
                [("$\\frac1e\\le x\\le e$", Interval(1 / E, E)), ("$-1\\le x\\le1$", Interval(-1, 1)), ("$0<x\\le e$", Interval.Lopen(0, E)),
                 ("$1\\le x\\le e$", Interval(1, E))]),
    ],
    # ---------------------------------------------------------------- limiti di successioni
    24: [
        num("-3/2", Ln((3 * n**2 - n) / (1 - 2 * n**2)), p="(a)"),
        num("1/2", Ln(sqrt(n**2 + n) - n), p="(b)"),
        num("0", Ln((2**n + n**3) / 3**n), p="(c)"),
        num("2", Ln(n * sin(2 / n)), p="(d)"),
        num("e^3", Ln((1 + 3 / n)**n), p="(e)"),
    ],
    25: [
        opzioni("(a)", Ln(((n - 1) / (n + 1))**n), [("$e^{-2}$", exp(-2)), ("$1$", 1), ("$e^2$", exp(2)), ("$0$", 0)]),
        opzioni("(b)", Ln(n * (exp(1 / n) - 1)), [("$1$", 1), ("$0$", 0), ("$e$", E), ("$+\\infty$", oo)]),
        opzioni("(c)", Ln(n**2 * (1 - cos(1 / n))), [("$\\frac12$", Rational(1, 2)), ("$0$", 0), ("$1$", 1), ("$+\\infty$", oo)]),
        opzioni("(d)", Ln(log(n)**2 / sqrt(n)), [("$0$", 0), ("$+\\infty$", oo), ("$1$", 1), ("$2$", 2)]),
        opzioni("(e)", Ln((n**2 + 2**n) / factorial(n)), [("$0$", 0), ("$+\\infty$", oo), ("$1$", 1), ("$2$", 2)]),
    ],
    # ---------------------------------------------------------------- limiti di funzioni
    26: [
        num("4", L((x**2 - 4) / (x**2 - 3 * x + 2), 2), p="(a)"),
        num("2", L((2 * x**3 + 1) / (x**3 - x), oo), p="(b)"),
        num("3/2", L(sin(3 * x) / (2 * x), 0), p="(c)"),
        num("2", L((exp(2 * x) - 1) / sin(x), 0), p="(d)"),
        num("3", L(log(1 + 3 * x) / x, 0), p="(e)"),
        num("0", L(x * exp(-x), oo), p="(f)"),
    ],
    27: [
        opzioni("(a)", L((1 - cos(2 * x)) / (x * tan(x)), 0), [("$2$", 2), ("$\\frac12$", Rational(1, 2)), ("$1$", 1), ("$4$", 4)]),
        opzioni("(b)", L((1 - 2 / x)**x, oo), [("$e^{-2}$", exp(-2)), ("$e^2$", exp(2)), ("$1$", 1), ("$0$", 0)]),
        opzioni("(c)", L(x * log(x), 0, "+"), [("$0$", 0), ("$-\\infty$", -oo), ("$1$", 1), ("$-1$", -1)]),
        opzioni("(d)", L(log(x) / (x**2 - 1), 1), [("$\\frac12$", Rational(1, 2)), ("$0$", 0), ("$1$", 1), ("$2$", 2)]),
        opzioni("(e)", L(x * (log(x + 1) - log(x)), oo), [("$1$", 1), ("$0$", 0), ("$+\\infty$", oo), ("$e$", E)]),
        opzioni("(f)", L((sqrt(1 + x) - 1) / (exp(x) - 1), 0), [("$\\frac12$", Rational(1, 2)), ("$1$", 1), ("$0$", 0), ("$2$", 2)]),
    ],
    28: [
        num("1", 1, p="(a) l'asintoto verticale: $x=$", chk=["limit((x**2+1)/(x-1), x, 1, '+') == oo"]),
        expr("x+1", limit((x**2 + 1) / (x - 1) / x, x, oo) * x + limit((x**2 + 1) / (x - 1) - x, x, oo), p="(a) l'asintoto obliquo: $y=$"),
        mc(["di seconda specie", "eliminabile", "di prima specie (salto)", "non è una discontinuità"], 0,
           chk=["limit(exp(1/x), x, 0, '+') == oo", "limit(exp(1/x), x, 0, '-') == 0"], p="(b) il punto $0$ è una discontinuità"),
        tup("(2, 1)", [diff(exp(2 * x), x).subs(x, 0), exp(0)], p="(c) per la derivabilità: $(a,b)=$"),
    ],
    # ---------------------------------------------------------------- calcolo di derivate
    29: [
        der("(c)", (x - 1) / (x + 1), [("$\\frac2{(x+1)^2}$", 2 / (x + 1)**2), ("$\\frac{-2}{(x+1)^2}$", -2 / (x + 1)**2),
                                       ("$\\frac{2x}{(x+1)^2}$", 2 * x / (x + 1)**2), ("$1$", 1)]),
        der("(e)", log(x**2 + 1), [("$\\frac{2x}{x^2+1}$", 2 * x / (x**2 + 1)), ("$\\frac1{x^2+1}$", 1 / (x**2 + 1)),
                                   ("$\\frac{2x}{x^2}$", 2 / x), ("$2x\\log(x^2+1)$", 2 * x * log(x**2 + 1))]),
        der("(f)", sqrt(4 - x**2), [("$-\\frac x{\\sqrt{4-x^2}}$", -x / sqrt(4 - x**2)), ("$\\frac1{2\\sqrt{4-x^2}}$", 1 / (2 * sqrt(4 - x**2))),
                                    ("$-\\frac{2x}{\\sqrt{4-x^2}}$", -2 * x / sqrt(4 - x**2)), ("$\\frac x{\\sqrt{4-x^2}}$", x / sqrt(4 - x**2))]),
        der("(g)", sin(x)**2, [("$2\\sin x\\cos x$", 2 * sin(x) * cos(x)), ("$2\\cos x$", 2 * cos(x)),
                               ("$\\cos^2x$", cos(x)**2), ("$2\\sin x$", 2 * sin(x))]),
        der("(h)", x * exp(-x), [("$(1-x)e^{-x}$", (1 - x) * exp(-x)), ("$-e^{-x}$", -exp(-x)),
                                 ("$(1+x)e^{-x}$", (1 + x) * exp(-x)), ("$-xe^{-x}$", -x * exp(-x))]),
    ],
    30: [
        expr("e^(x^2)(2x cos(x) - sin(x))", diff(exp(x**2) * cos(x), x), p="(a)"),
        expr("cos(x)/sin(x)", diff(log(sin(x)), x), p="(b)"),
        expr("20x(x^2+1)^9", diff((x**2 + 1)**10, x), p="(c)"),
        expr("2x/cos(x^2)^2", diff(tan(x**2), x), p="(d)"),
        expr("(log(x)+2)/(2sqrt(x))", diff(sqrt(x) * log(x), x), p="(e)"),
        expr("2/(1-x^2)", diff(log((1 + x) / (1 - x)), x), p="(f)", punti=[-0.8, -0.5, -0.2, 0.1, 0.3, 0.6, 0.9]),
    ],
    31: [
        opzioni("(a)", tang(log(1 + x), 0), [("$y=x$", x), ("$y=x+1$", x + 1), ("$y=0$", Integer(0)), ("$y=2x$", 2 * x)]),
        opzioni("(b)", tang(x**2 * exp(x), 1), [("$y=e+3e(x-1)$", E + 3 * E * (x - 1)), ("$y=e+2e(x-1)$", E + 2 * E * (x - 1)),
                                                 ("$y=3e\\,x$", 3 * E * x), ("$y=e+e(x-1)$", E + E * (x - 1))]),
        opzioni("(c)", tang(exp(-x**2), 1), [("$y=\\frac{3-2x}e$", (3 - 2 * x) / E), ("$y=\\frac{1+2x}e$", (1 + 2 * x) / E),
                                              ("$y=\\frac{1-2x}e$", (1 - 2 * x) / E), ("$y=\\frac{2x-1}e$", (2 * x - 1) / E)]),
    ],
}

f = x**3 - 3 * x**2 + 1
