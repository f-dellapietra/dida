# Risposte della Scheda 3 (L7-L9). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.

I_ = Interval
Io = Interval.open
Ilo = Interval.Lopen
Iro = Interval.Ropen
pp = Symbol("p", positive=True)
L_, T_, M_ = symbols("L T M", positive=True)


def opzioni(p, ref, coppie, chk=None):
    return mc([c[0] for c in coppie], 0, v=ref, val=[c[1] for c in coppie], p=p, chk=chk)


def vf(p, giusta, sbagliate, chk):
    return mc([giusta] + sbagliate, 0, chk=chk, p=p)


def val4(p, ref, altri, chk=None):
    """Scelta fra il valore giusto (ref) e tre distrattori; le opzioni sono scritte con latex()."""
    ref = S(ref)
    return opzioni(p, ref, [("$%s$" % latex(ref), ref)] + [("$%s$" % latex(S(w)), S(w)) for w in altri], chk=chk)


def campione(f_ok, dentro, fuori):
    """Condizioni: f_ok (stringa con x) vera nei punti 'dentro' e falsa nei punti 'fuori'."""
    return ["all(bool(%s) for x in %s)" % (f_ok, dentro), "all(not bool(%s) for x in %s)" % (f_ok, fuori)]


def pari(f):
    return simplify(f.subs(x, -x) - f) == 0


def dispari(f):
    return simplify(f.subs(x, -x) + f) == 0


def immagine(f):
    return Interval(minimum(f, x, S.Reals), oo)


fi = y / (1 - Abs(y))
R = {
    # ---------------------------------------------------------------- percentuali
    1: [num("33.1", (Rational(11, 10)**3 - 1) * 100, p="aumento complessivo (in \\%):")],
    2: [
        opzioni("Grammi di mercurio in $5$ t di suolo:", Rational(2, 10) * 10**-6 * 5 * 10**6,
                [("$1$ g", 1), ("$0{,}2$ g", Rational(2, 10)), ("$10$ g", 10), ("$1$ kg", 1000)]),
    ],
    3: [
        num("20", Rational(5, 100) * 400, p="grammi di sale:"),
        num("380", 400 - Rational(5, 100) * 400, p="grammi di acqua:"),
        num("4", Rational(20, 500) * 100, p="concentrazione dopo l'aggiunta (in \\%):"),
    ],
    4: [
        vf("Quale delle due specie sta meglio?", "nessuna: il fattore complessivo è $0{,}75$ in entrambi i casi",
           ["la prima", "la seconda", "nessuna: entrambe tornano al valore iniziale"],
           chk=["Rational(3,2)*Rational(1,2) == Rational(1,2)*Rational(3,2) == Rational(3,4)"]),
        opzioni("Un aumento del $p\\,\\%$ seguito da una diminuzione del $p\\,\\%$ dà una diminuzione del:",
                -expand(((1 + pp / 100) * (1 - pp / 100) - 1) * 100),
                [("$\\frac{p^2}{100}\\,\\%$", pp**2 / 100), ("$0\\,\\%$", 0), ("$\\frac{p}{100}\\,\\%$", pp / 100), ("$2p\\,\\%$", 2 * pp)]),
    ],
    # ---------------------------------------------------------------- logaritmi
    5: [
        num("4", log(16, 2), p="$\\log_2 16$:"),
        num("3", log(27, 3), p="$\\log_3 27$:"),
        num("3", log(1000, 10), p="$\\log_{10}1000$:"),
        num("-2", log(Rational(1, 100), 10), p="$\\log_{10}0{,}01$:"),
        num("0", log(1, 5), p="$\\log_5 1$:"),
        num("1", log(7, 7), p="$\\log_7 7$:"),
    ],
    6: [
        val4("$\\log_2\\frac18$:", log(Rational(1, 8), 2), [3, -Rational(1, 3), Rational(1, 3)]),
        val4("$\\log_9 3$:", Rational(1, 2), [2, 3, -Rational(1, 2)], chk=["simplify(log(3, 9) - Rational(1, 2)) == 0"]),
        val4("$\\log_{1/3}9$:", -2, [2, -Rational(1, 2), 3], chk=["simplify(log(9, Rational(1, 3)) + 2) == 0"]),
        val4("$2^{\\log_2 5}$:", 2**log(5, 2), [2, 10, 32]),
        opzioni("$\\log_{10}4+\\log_{10}25$:", log(4, 10) + log(25, 10),
                [("$2$", 2), ("$100$", 100), ("$\\log_{10}29$", log(29, 10)), ("$1$", 1)]),
        opzioni("$\\log_3 18-\\log_3 2$:", log(18, 3) - log(2, 3),
                [("$2$", 2), ("$\\log_3 16$", log(16, 3)), ("$9$", 9), ("$3$", 3)]),
    ],
    7: [
        num("5", solve(2**x - 32, x)[0], p="$2^x=32$:"),
        num("-2", solve(3**x - Rational(1, 9), x)[0], p="$3^x=\\frac19$:"),
        num("-3", solve(10**x - Rational(1, 1000), x)[0], p="$10^x=0{,}001$:"),
        num("log(7)/log(5)", solve(5**x - 7, x)[0], p="$5^x=7$:"),
        num("32", solve(log(x, 2) - 5, x)[0], p="$\\log_2x=5$:"),
        num("0.01", solve(log(x, 10) + 2, x)[0], p="$\\log_{10}x=-2$:"),
    ],
    8: [
        val4("$2\\cdot3^x+1=19$:", solve(2 * 3**x + 1 - 19, x)[0], [3, 9, Rational(1, 2)]),
        val4("$4^{x-1}=8$:", solve(4**(x - 1) - 8, x)[0], [3, 2, Rational(3, 2)]),
        opzioni("$7^{2x}=5$:", solve(7**(2 * x) - 5, x)[0],
                [("$\\frac12\\log_75$", log(5) / (2 * log(7))), ("$2\\log_75$", 2 * log(5) / log(7)),
                 ("$\\log_7\\frac52$", log(Rational(5, 2)) / log(7)), ("$\\frac5{14}$", Rational(5, 14))]),
        val4("$\\log_3(2x-1)=2$:", solve(log(2 * x - 1, 3) - 2, x)[0], [Rational(7, 2), Rational(3, 2), 4]),
        opzioni("$\\log_2x+\\log_2(x-2)=3$:", FiniteSet(4),
                [("$x=4$", FiniteSet(4)), ("$x=4$ oppure $x=-2$", FiniteSet(-2, 4)), ("$x=-2$", FiniteSet(-2)), ("$x=5$", FiniteSet(5))],
                chk=["solve(x*(x - 2) - 8, x) == [-2, 4]", "log(4, 2) + log(2, 2) == 3"]),
    ],
    9: [
        num("20", floor(64 * log(2, 10)) + 1, p="cifre di $2^{64}$:", chk=["len(str(2**64)) == 20"]),
        num("17", floor(20 * log(7, 10)) + 1, p="cifre di $7^{20}$:", chk=["len(str(7**20)) == 17"]),
    ],
    10: [
        opzioni("Con il raddoppio ogni $3$ ore:", solve(2**(t / 3) - 1000, t)[0],
                [("$\\approx29{,}9$ ore", 3 * log(1000) / log(2)), ("$\\approx10$ ore", log(1000) / log(2)),
                 ("$\\approx333$ ore", Rational(1000, 3)), ("$1500$ ore", 1500)]),
        opzioni("Con la crescita del $25\\,\\%$ all'ora:", solve(Rational(5, 4)**t - 1000, t)[0],
                [("$\\approx31{,}0$ ore", log(1000) / log(Rational(5, 4))), ("$4000$ ore", 4000),
                 ("$\\approx27{,}6$ ore", 4 * log(1000)), ("$3$ ore", 3)]),
    ],
    # ---------------------------------------------------------------- piano cartesiano e retta
    11: [
        num("5", sqrt((4 - 1)**2 + (2 + 2)**2), p="$AB$:"),
        tup("(5/2, 0)", (Rational(1 + 4, 2), Rational(-2 + 2, 2)), p="punto medio:"),
        expr("4/3 x - 10/3", Rational(4, 3) * (x - 1) - 2, p="retta $AB$: $y=$", chk=["Rational(4,3)*(4-1) - 2 == 2"]),
    ],
    12: [
        opzioni("La parallela per $P$:", -3 * (x - 2) + 1,
                [("$y=-3x+7$", -3 * x + 7), ("$y=-3x+5$", -3 * x + 5), ("$y=3x-5$", 3 * x - 5), ("$y=\\frac13x+\\frac13$", x / 3 + Rational(1, 3))],
                chk=["solve(3*x + y - 4, y) == [4 - 3*x]"]),
        opzioni("La perpendicolare per $P$:", Rational(1, 3) * (x - 2) + 1,
                [("$y=\\frac13x+\\frac13$", x / 3 + Rational(1, 3)), ("$y=-\\frac13x+\\frac53$", -x / 3 + Rational(5, 3)),
                 ("$y=3x-5$", 3 * x - 5), ("$y=-3x+7$", -3 * x + 7)]),
    ],
    13: [
        tup("(2, -3)", (2, -3), p="centro:", chk=["expand((x-2)**2 + (y+3)**2 - 16) == x**2 + y**2 - 4*x + 6*y - 3"]),
        num("4", 4, p="raggio:"),
        num("5", sqrt((5 - 2)**2 + (1 + 3)**2), p="distanza di $(5,1)$ dal centro:"),
    ],
    14: [
        opzioni("L'area della regione è:", Rational(1, 2) * (2 - solve(2 * x + 1, x)[0]) * (2 * 2 + 1),
                [("$\\frac{25}4$", Rational(25, 4)), ("$\\frac{25}2$", Rational(25, 2)), ("$5$", 5), ("$\\frac{15}2$", Rational(15, 2))]),
    ],
    15: [
        num("1.8", Rational(212 - 32, 100), p="coefficiente angolare (°F per °C):"),
        num("32", 32, p="termine noto:"),
        num("-40", solve(Rational(9, 5) * c + 32 - c, c)[0], p="temperatura con lo stesso valore:"),
    ],
    16: [
        opzioni("La retta $y=kx$ interseca la circonferenza per:", sol(16 - 12 * (1 + k**2) >= 0, k),
                [("$-\\frac1{\\sqrt3}\\le k\\le\\frac1{\\sqrt3}$", I_(-1 / sqrt(3), 1 / sqrt(3))),
                 ("$-\\frac1{\\sqrt3}<k<\\frac1{\\sqrt3}$", Io(-1 / sqrt(3), 1 / sqrt(3))),
                 ("$-\\sqrt3\\le k\\le\\sqrt3$", I_(-sqrt(3), sqrt(3))),
                 ("$k\\le-\\frac1{\\sqrt3}$ oppure $k\\ge\\frac1{\\sqrt3}$", Union(Interval(-oo, -1 / sqrt(3)), Interval(1 / sqrt(3), oo)))],
                chk=["expand((x-4)**2 + (k*x)**2 - 4) == expand((1+k**2)*x**2 - 8*x + 12)"]),
    ],
    # ---------------------------------------------------------------- funzioni
    17: [
        ins("[2, 5[ U ]5, +inf[", dominio(sqrt(x - 2) / (x - 5)), p="$f$:"),
        ins("]-inf, 1[ U ]1, 3[ U ]3, +inf[", dominio(1 / (x**2 - 4 * x + 3)), p="$g$:"),
        ins("[-2, 2]", sol(4 - x**2 >= 0), p="$h$:"),
        ins("]-inf, -2] U [3, +inf[", sol(x**2 - x - 6 >= 0), p="$k$:"),
    ],
    18: [
        val4("Le funzioni da $A$ in $B$ sono:", 2**3, [6, 9, 5]),
        val4("Di queste, le suriettive sono:", 2**3 - 2, [8, 2, 4]),
        val4("Le iniettive da $A$ in $B$ sono:", 0, [6, 8, 2], chk=["3 > 2"]),
        val4("Le funzioni da $B$ in $A$ sono:", 3**2, [8, 6, 5]),
        val4("Di queste, le iniettive sono:", 3 * 2, [9, 3, 0]),
    ],
    19: [
        ins("[-1, +inf[", immagine(x**2 - 2 * x), p="(a) immagine:"),
        fin("{-1, 3}", sol(Eq(x**2 - 2 * x, 3)), p="(b) $f^{-1}(\\{3\\})$:"),
        ins("[-1, 0] U [2, 3]", sol(x**2 - 2 * x >= 0) & sol(x**2 - 2 * x <= 3), p="(b) $f^{-1}([0,3])$:"),
        expr("1+sqrt(1+y)", 1 + sqrt(1 + y), var="y", p="(d) l'inversa della restrizione a $[1,+\\infty[$: $y\\mapsto$",
             chk=["simplify((1 + sqrt(1+y))**2 - 2*(1 + sqrt(1+y)) - y) == 0"]),
    ],
    20: [
        vf("$x^3-x$:", "dispari", ["pari", "né pari né dispari"], chk=["dispari(x**3 - x)"]),
        vf("$x^2+|x|$:", "pari", ["dispari", "né pari né dispari"], chk=["pari(x**2 + Abs(x))"]),
        vf("$x^2+x$:", "né pari né dispari", ["pari", "dispari"], chk=["not pari(x**2 + x)", "not dispari(x**2 + x)"]),
        vf("$\\frac{x^2+1}x$:", "dispari", ["pari", "né pari né dispari"], chk=["dispari((x**2 + 1)/x)"]),
        vf("$|x-1|$:", "né pari né dispari", ["pari", "dispari"], chk=["not pari(Abs(x - 1))", "not dispari(Abs(x - 1))"]),
    ],
    21: [
        expr("sqrt(x^2-1)", sqrt(x**2 - 1), p="$(g\\circ f)(x)=$"),
        ins("]-inf, -1] U [1, +inf[", sol(x**2 - 1 >= 0), p="dominio di $g\\circ f$:"),
        expr("x-1", sqrt(x - 1)**2, p="$(f\\circ g)(x)=$"),
        ins("[1, +inf[", sol(x - 1 >= 0), p="dominio di $f\\circ g$:"),
    ],
    22: [
        opzioni("(c) L'immagine di $f$ è:", Io(-1, 1),
                [("$]-1,1[$", Io(-1, 1)), ("$[-1,1]$", I_(-1, 1)), ("$\\mathbb R$", S.Reals), ("$[0,1[$", Iro(0, 1))],
                chk=["limit(x/(1+Abs(x)), x, oo) == 1", "limit(x/(1+Abs(x)), x, -oo) == -1"]),
        vf("(c) Estremo superiore e inferiore:", "$\\sup=1$, $\\inf=-1$, e non sono massimo né minimo",
           ["$\\max=1$, $\\min=-1$", "$\\sup=1$, $\\inf=0$", "$\\sup=+\\infty$, $\\inf=-\\infty$"],
           chk=["sol(Eq(x/(1+Abs(x)), 1)) == S.EmptySet"]),
        opzioni("(d) L'inversa è $f^{-1}(y)=$", fi,
                [("$\\dfrac{y}{1-|y|}$", fi), ("$\\dfrac{y}{1+|y|}$", y / (1 + Abs(y))), ("$\\dfrac{1-|y|}{y}$", (1 - Abs(y)) / y), ("$\\dfrac{1+|y|}{y}$", (1 + Abs(y)) / y)],
                chk=["all(abs(N(fi.subs(y, q)/(1 + abs(fi.subs(y, q)))) - q) < 1e-12 for q in [-0.9, -0.3, 0.2, 0.7])"]),
    ],
    # ---------------------------------------------------------------- funzioni potenza
    23: [
        vf("Per $x=\\frac12$:", "$x^2<x^{3/2}<x^{1/3}<x^{-1}$",
           ["$x^{-1}<x^{1/3}<x^{3/2}<x^2$", "$x^{3/2}<x^2<x^{1/3}<x^{-1}$", "$x^2<x^{1/3}<x^{3/2}<x^{-1}$"],
           chk=["(S(1)/2)**2 < (S(1)/2)**Rational(3,2) < (S(1)/2)**Rational(1,3) < (S(1)/2)**-1"]),
        vf("Per $x=2$:", "$x^{-1}<x^{1/3}<x^{3/2}<x^2$",
           ["$x^2<x^{3/2}<x^{1/3}<x^{-1}$", "$x^{-1}<x^{3/2}<x^{1/3}<x^2$", "$x^{1/3}<x^{-1}<x^{3/2}<x^2$"],
           chk=["S(2)**-1 < S(2)**Rational(1,3) < S(2)**Rational(3,2) < S(2)**2"]),
    ],
    24: [
        ins("[0, 4]", I_(0, 4), p="$x^{3/2}\\le8$:", chk=campione("x >= 0 and x**Rational(3,2) <= 8", "[0, 1, 3.9, 4]", "[-1, 4.1, 9]")),
        ins("]-1/2, 0[ U ]0, 1/2[", Union(Io(-Rational(1, 2), 0), Io(0, Rational(1, 2))), p="$x^{-2}>4$:",
            chk=campione("x != 0 and x**-2 > 4", "[-0.4, -0.1, 0.1, 0.49]", "[-0.5, 0, 0.5, 1, -2]")),
        ins("]8, +inf[", Io(8, oo), p="$x^{1/3}>2$ (con $x>0$):", chk=campione("x > 0 and x**Rational(1,3) > 2", "[8.1, 27]", "[0.5, 1, 8]")),
        ins("]0, 1/9]", Ilo(0, Rational(1, 9)), p="$x^{-1/2}\\ge3$:", chk=campione("x > 0 and x**-Rational(1,2) >= 3", "[0.01, 0.1, S(1)/9]", "[0.2, 1, 4]")),
    ],
    # ---------------------------------------------------------------- equazioni e disequazioni irrazionali
    25: [
        fin("{10}", FiniteSet(*solve(sqrt(x - 1) - 3, x)), p="$\\sqrt{x-1}=3$:"),
        fin("{3}", FiniteSet(*solve(sqrt(2 * x + 3) - x, x)), p="$\\sqrt{2x+3}=x$:"),
        fin("{4}", FiniteSet(*solve(sqrt(x + 5) - x + 1, x)), p="$\\sqrt{x+5}=x-1$:"),
    ],
    26: [
        opzioni("$\\sqrt{x+2}<3$:", Iro(-2, 7),
                [("$[-2,7[$", Iro(-2, 7)), ("$x<7$", Io(-oo, 7)), ("$]-2,7[$", Io(-2, 7)), ("$[-2,1[$", Iro(-2, 1))],
                chk=campione("x >= -2 and sqrt(x+2) < 3", "[-2, 0, 6.9]", "[-3, 7, 8]")),
        opzioni("$\\sqrt{3-x}\\ge2$:", Interval(-oo, -1),
                [("$x\\le-1$", Interval(-oo, -1)), ("$-1\\le x\\le3$", I_(-1, 3)), ("$x\\le3$", Interval(-oo, 3)), ("$x\\ge-1$", Interval(-1, oo))],
                chk=campione("x <= 3 and sqrt(3-x) >= 2", "[-5, -1]", "[-0.9, 0, 3]")),
        opzioni("$\\sqrt{x^2-1}>0$:", sol(x**2 - 1 > 0),
                [("$x<-1$ oppure $x>1$", Union(Io(-oo, -1), Io(1, oo))), ("$x\\le-1$ oppure $x\\ge1$", Union(Interval(-oo, -1), Interval(1, oo))),
                 ("$\\mathbb R$", S.Reals), ("$x>1$", Io(1, oo))]),
        opzioni("$\\sqrt{x-4}\\ge-1$:", Interval(4, oo),
                [("$x\\ge4$", Interval(4, oo)), ("nessuna soluzione", S.EmptySet), ("$x\\ge5$", Interval(5, oo)), ("$4\\le x\\le5$", I_(4, 5))],
                chk=campione("x >= 4 and sqrt(x-4) >= -1", "[4, 5, 100]", "[3.9, 0]")),
    ],
    27: [
        ins("[1, +inf[", Interval(1, oo), p="$\\sqrt{x+3}\\le x+1$:", chk=campione("x >= -3 and sqrt(x+3) <= x+1", "[1, 2, 10]", "[-3, -2, 0, 0.9]")),
        ins("[3, +inf[", Interval(3, oo), p="$\\sqrt{x^2-3x}<x-1$:", chk=campione("x**2 - 3*x >= 0 and sqrt(x**2-3*x) < x-1", "[3, 4, 50]", "[-5, -1, 0, 2.9]")),
    ],
    28: [
        opzioni("$\\sqrt{x^2-4}\\ge x-1$:", Union(Interval(-oo, -2), Interval(Rational(5, 2), oo)),
                [("$]-\\infty,-2]\\cup\\bigl[\\frac52,+\\infty\\bigr[$", Union(Interval(-oo, -2), Interval(Rational(5, 2), oo))),
                 ("$\\bigl[\\frac52,+\\infty\\bigr[$", Interval(Rational(5, 2), oo)),
                 ("$]-\\infty,-2]\\cup[2,+\\infty[$", Union(Interval(-oo, -2), Interval(2, oo))),
                 ("$]-\\infty,1[$", Io(-oo, 1))],
                chk=campione("x**2 >= 4 and sqrt(x**2-4) >= x-1", "[-5, -2, 2.5, 3, 10]", "[2, 2.4]")),
        opzioni("$\\sqrt{5-x}>x+1$:", Io(-oo, 1),
                [("$]-\\infty,1[$", Io(-oo, 1)), ("$[-1,1[$", Iro(-1, 1)), ("$]-4,1[$", Io(-4, 1)), ("$]-\\infty,5]$", Interval(-oo, 5))],
                chk=campione("x <= 5 and sqrt(5-x) > x+1", "[-10, -4, -1, 0.9]", "[1, 2, 5]")),
    ],
    29: [
        num("25/9.8", solve(Rational(98, 10) * h - 25, h)[0], tol=0.05, p="profondità minima (m, una cifra decimale):"),
    ],
    30: [
        opzioni("$\\sqrt{2x-x^2}\\ge x-1$:", I_(0, 1 + sqrt(2) / 2),
                [("$\\bigl[0,1+\\frac{\\sqrt2}2\\bigr]$", I_(0, 1 + sqrt(2) / 2)), ("$[0,2]$", I_(0, 2)),
                 ("$\\bigl[1-\\frac{\\sqrt2}2,1+\\frac{\\sqrt2}2\\bigr]$", I_(1 - sqrt(2) / 2, 1 + sqrt(2) / 2)), ("$[0,1[$", Iro(0, 1))],
                chk=campione("2*x - x**2 >= 0 and sqrt(2*x - x**2) >= x - 1", "[0, 0.5, 1, 1.7, 1+sqrt(2)/2]", "[-0.1, 1.71, 2]")),
    ],
    31: [
        fin("{6}", FiniteSet(*solve(sqrt(x + 3) - x + 3, x)), p="$\\sqrt{x+3}=x-3$:"),
        ins("[-1/2, 4]", sol(2 * x + 1 >= 0) & sol(2 * x + 1 <= 9), p="$\\sqrt{2x+1}\\le3$:"),
        ins("]-inf, -1] U [2, +inf[", Union(Interval(-oo, -1), Interval(2, oo)), p="$\\sqrt{x^2-x-2}>x-3$:",
            chk=campione("x**2 - x - 2 >= 0 and sqrt(x**2 - x - 2) > x - 3", "[-5, -1, 2, 2.5, 3, 10]", "[-0.9, 0, 1.9]")),
    ],
    32: [
        opzioni("$\\sqrt{x}+\\sqrt{x-3}>3$:", Io(4, oo),
                [("$x>4$", Io(4, oo)), ("$x>9$", Io(9, oo)), ("$x\\ge3$", Interval(3, oo)), ("$3\\le x<4$", Iro(3, 4))],
                chk=campione("x >= 3 and sqrt(x) + sqrt(x-3) > 3", "[4.01, 5, 9, 20]", "[3, 3.5, 4]")),
        opzioni("$\\dfrac{|x-1|-3}{\\sqrt x-1}>0$:", Union(Iro(0, 1), Io(4, oo)),
                [("$[0,1[\\,\\cup\\,]4,+\\infty[$", Union(Iro(0, 1), Io(4, oo))), ("$]4,+\\infty[$", Io(4, oo)),
                 ("$]1,4[$", Io(1, 4)), ("$]-\\infty,-2[\\,\\cup\\,]4,+\\infty[$", Union(Io(-oo, -2), Io(4, oo)))],
                chk=campione("x >= 0 and x != 1 and (Abs(x-1) - 3)/(sqrt(x) - 1) > 0", "[0, 0.5, 0.99, 4.1, 10]", "[1.5, 2, 4]")),
    ],
    # ---------------------------------------------------------------- funzioni esponenziali e logaritmiche
    33: [
        vf("$\\bigl(\\frac13\\bigr)^x$:", "decrescente, immagine $]0,+\\infty[$, passa per $(-1,3)$",
           ["crescente, immagine $]0,+\\infty[$, passa per $(1,3)$", "decrescente, immagine $\\mathbb R$, passa per $(-1,3)$",
            "decrescente, immagine $]0,+\\infty[$, passa per $(3,-1)$"],
           chk=["(S(1)/3)**-1 == 3", "(S(1)/3)**2 < (S(1)/3)**1"]),
        vf("$\\log_{1/2}x$:", "dominio $]0,+\\infty[$, decrescente, passa per $(2,-1)$",
           ["dominio $]0,+\\infty[$, crescente, passa per $(2,-1)$", "dominio $\\mathbb R$, decrescente, passa per $(2,-1)$",
            "dominio $]0,+\\infty[$, decrescente, passa per $(-1,2)$"],
           chk=["log(2, S(1)/2) == -1", "log(4, S(1)/2) < log(2, S(1)/2)"]),
    ],
    34: [
        ins("]3, +inf[", sol(x - 3 > 0), p="$\\log_2(x-3)$:"),
        ins("]-inf, -1[ U ]1, +inf[", sol(x**2 - 1 > 0), p="$\\log(x^2-1)$:"),
        ins("]-inf, -2[ U ]1, +inf[", sol((x - 1) / (x + 2) > 0), p="$\\log_{10}\\frac{x-1}{x+2}$:"),
        ins("[2, +inf[", sol(2**x - 4 >= 0), p="$\\sqrt{2^x-4}$:"),
        ins("]0, 1[ U ]1, +inf[", Union(Io(0, 1), Io(1, oo)), p="$\\frac1{\\log x}$:", chk=["sol(Eq(log(x), 0)) == FiniteSet(1)"]),
    ],
    35: [
        vf("(a) I segni di $\\log_20{,}7$, $\\log_{0{,}3}0{,}2$, $\\log_{1/2}5$, $\\log_75$:", "$-$, $+$, $-$, $+$",
           ["$-$, $-$, $-$, $+$", "$+$, $+$, $-$, $+$", "$-$, $-$, $+$, $+$"],
           chk=["log(Rational(7,10), 2) < 0", "log(Rational(2,10), Rational(3,10)) > 0", "log(5, S(1)/2) < 0", "log(5, 7) > 0"]),
        vf("(b) Fra $2^{\\sqrt3}$ e $2^{1{,}7}$:", "$2^{\\sqrt3}>2^{1{,}7}$", ["$2^{\\sqrt3}<2^{1{,}7}$", "sono uguali"],
           chk=["2**sqrt(3) > 2**Rational(17,10)"]),
        vf("(b) Fra $0{,}4^{-1}$ e $0{,}4^{-2}$:", "$0{,}4^{-2}>0{,}4^{-1}$", ["$0{,}4^{-2}<0{,}4^{-1}$", "sono uguali"],
           chk=["Rational(4,10)**-2 > Rational(4,10)**-1"]),
    ],
    36: [
        ins("[0, +inf[", immagine(log(x**2 + 1)), p="immagine di $f$:"),
        num("0", minimum(log(x**2 + 1), x, S.Reals), p="valore minimo:"),
        ins("[0, +inf[", Interval(0, oo), p="$f$ è crescente su:", chk=["sol(diff(log(x**2+1), x) >= 0) == Interval(0, oo)"]),
    ],
    # ---------------------------------------------------------------- trasformazioni dei grafici
    37: [
        tup("(3, 0)", (3, 0), p="$(x-3)^2$: vertice"),
        ins("[0, +inf[", immagine((x - 3)**2), p="immagine"),
        tup("(0, -4)", (0, -4), p="$x^2-4$: vertice"),
        ins("[-4, +inf[", immagine(x**2 - 4), p="immagine"),
        tup("(-1, 2)", (-1, 2), p="$(x+1)^2+2$: vertice"),
        ins("[2, +inf[", immagine((x + 1)**2 + 2), p="immagine"),
        tup("(0, 1)", (0, 1), p="$1-x^2$: vertice"),
        ins("]-inf, 1]", Interval(-oo, maximum(1 - x**2, x, S.Reals)), p="immagine"),
        tup("(0, 0)", (0, 0), p="$2x^2$: vertice"),
        ins("[0, +inf[", immagine(2 * x**2), p="immagine"),
    ],
    38: [
        vf("$\\sqrt{x+4}$:", "dominio $[-4,+\\infty[$, immagine $[0,+\\infty[$",
           ["dominio $[4,+\\infty[$, immagine $[0,+\\infty[$", "dominio $[0,+\\infty[$, immagine $[4,+\\infty[$", "dominio $[-4,+\\infty[$, immagine $[-4,+\\infty[$"],
           chk=["sol(x + 4 >= 0) == Interval(-4, oo)"]),
        vf("$\\sqrt x-2$:", "dominio $[0,+\\infty[$, immagine $[-2,+\\infty[$",
           ["dominio $[2,+\\infty[$, immagine $[0,+\\infty[$", "dominio $[0,+\\infty[$, immagine $[2,+\\infty[$", "dominio $[-2,+\\infty[$, immagine $[0,+\\infty[$"],
           chk=["sqrt(0) - 2 == -2"]),
        vf("$-\\sqrt x$:", "dominio $[0,+\\infty[$, immagine $]-\\infty,0]$",
           ["dominio $]-\\infty,0]$, immagine $[0,+\\infty[$", "dominio $]-\\infty,0]$, immagine $]-\\infty,0]$", "dominio $\\mathbb R$, immagine $]-\\infty,0]$"],
           chk=["-sqrt(4) == -2"]),
        vf("$\\sqrt{-x}$:", "dominio $]-\\infty,0]$, immagine $[0,+\\infty[$",
           ["dominio $[0,+\\infty[$, immagine $]-\\infty,0]$", "dominio $]-\\infty,0]$, immagine $]-\\infty,0]$", "non è definita per nessun $x$"],
           chk=["sol(-x >= 0) == Interval(-oo, 0)"]),
        vf("$\\sqrt{3-x}$:", "dominio $]-\\infty,3]$, immagine $[0,+\\infty[$",
           ["dominio $[3,+\\infty[$, immagine $[0,+\\infty[$", "dominio $]-\\infty,-3]$, immagine $[0,+\\infty[$", "dominio $]-\\infty,3]$, immagine $]-\\infty,0]$"],
           chk=["sol(3 - x >= 0) == Interval(-oo, 3)"]),
    ],
    39: [
        fin("{-2, 2}", sol(Eq(Abs(x**2 - 4), 0)), p="$|x^2-4|$: zeri"),
        num("-4", minimum(x**2 - 4 * x, x, Interval(0, oo)), p="$x^2-4|x|$: valore minimo"),
        tup("(-2, 2)", (-2, 2), p="$x^2-4|x|$: ascisse dei punti di minimo"),
        num("2", Abs(Abs(0) - 2), p="$\\bigl||x|-2\\bigr|$: valore in $0$"),
        vf("Quali sono pari?", "tutte e tre", ["solo $|x^2-4|$ e $\\bigl||x|-2\\bigr|$", "solo $|x^2-4|$", "nessuna"],
           chk=["pari(Abs(x**2 - 4)) and pari(x**2 - 4*Abs(x)) and pari(Abs(Abs(x) - 2))"]),
    ],
    40: [
        vf("$2^{|x|}$:", "immagine $[1,+\\infty[$, pari, minimo in $0$",
           ["immagine $]0,+\\infty[$, pari, minimo in $0$", "immagine $[1,+\\infty[$, dispari", "immagine $]0,1]$, pari, massimo in $0$"],
           chk=["2**Abs(-x) == 2**Abs(x)", "2**Abs(0) == 1"]),
        vf("$|2^x-2|$:", "zero in $x=1$, asintoto orizzontale $y=2$ a sinistra",
           ["zero in $x=1$, asintoto orizzontale $y=0$ a sinistra", "zero in $x=2$, asintoto orizzontale $y=2$ a sinistra", "nessuno zero, asintoto orizzontale $y=2$ a destra"],
           chk=["limit(Abs(2**x - 2), x, -oo) == 2", "sol(Eq(2**x, 2)) == FiniteSet(1)"]),
        vf("$\\log(-x)$:", "dominio $]-\\infty,0[$, simmetrico di $\\log x$ rispetto all'asse $y$",
           ["dominio $]0,+\\infty[$, simmetrico di $\\log x$ rispetto all'asse $x$", "dominio $]-\\infty,0[$, simmetrico di $\\log x$ rispetto all'asse $x$", "non è definita per nessun $x$"],
           chk=["sol(-x > 0) == Interval.open(-oo, 0)"]),
        vf("$\\log(x+1)-1$:", "dominio $]-1,+\\infty[$, asintoto verticale $x=-1$, zero in $x=e-1$",
           ["dominio $]1,+\\infty[$, asintoto verticale $x=1$, zero in $x=e+1$", "dominio $]-1,+\\infty[$, asintoto verticale $x=-1$, zero in $x=0$",
            "dominio $]-1,+\\infty[$, asintoto orizzontale $y=-1$, zero in $x=e-1$"],
           chk=["solve(log(x+1) - 1, x) == [E - 1]", "limit(log(x+1) - 1, x, -1, '+') == -oo"]),
        vf("$|\\log x|$:", "dominio $]0,+\\infty[$, immagine $[0,+\\infty[$, zero in $x=1$",
           ["dominio $\\mathbb R\\setminus\\{0\\}$, immagine $[0,+\\infty[$, zero in $x=1$", "dominio $]0,+\\infty[$, immagine $\\mathbb R$, zero in $x=1$",
            "dominio $]0,+\\infty[$, immagine $[0,+\\infty[$, zero in $x=0$"],
           chk=["Abs(log(1)) == 0"]),
    ],
    41: [
        tup("(3, -4)", (3, -4), p="(a) $(h,k)$:", chk=["expand((x-3)**2 - 4) == x**2 - 6*x + 5"]),
        num("4", len(sol(Eq(Abs(x**2 - 6 * x + 5), 3))), p="(b) numero di soluzioni di $|x^2-6x+5|=3$:"),
        fin("{3-sqrt(7), 2, 4, 3+sqrt(7)}", sol(Eq(Abs(x**2 - 6 * x + 5), 3)), p="(b) le soluzioni:"),
    ],
    42: [
        vf("Per $0<k<4$ le soluzioni sono:", "quattro", ["due", "tre", "nessuna"], chk=["len(sol(Eq(Abs(x**2 - 4), 1))) == 4", "len(sol(Eq(Abs(x**2 - 4), Rational(39,10)))) == 4"]),
        vf("Per $k=4$ le soluzioni sono:", "tre", ["due", "quattro", "una"], chk=["sol(Eq(Abs(x**2 - 4), 4)) == FiniteSet(-2*sqrt(2), 0, 2*sqrt(2))"]),
        vf("Per $k>4$ le soluzioni sono:", "due", ["quattro", "tre", "nessuna"], chk=["len(sol(Eq(Abs(x**2 - 4), 5))) == 2"]),
        vf("Per $k=0$ le soluzioni sono:", "due", ["nessuna", "una", "quattro"], chk=["sol(Eq(Abs(x**2 - 4), 0)) == FiniteSet(-2, 2)"]),
    ],
    # ---------------------------------------------------------------- disequazioni esponenziali e logaritmiche
    43: [
        ins("]4, +inf[", sol(2**x > 16), p="$2^x>16$:"),
        ins("]-inf, -1]", sol(3**(x - 1) <= Rational(1, 9)), p="$3^{x-1}\\le\\frac19$:"),
        ins("]-3, +inf[", sol((Rational(1, 2))**x < 8), p="$(\\frac12)^x<8$:"),
        ins("[-2, +inf[", sol(10**x >= Rational(1, 100)), p="$10^x\\ge0{,}01$:"),
        ins("R", sol(exp(x) > 0), p="$e^x>0$:"),
        ins("vuoto", sol(5**x < 0), p="$5^x<0$:"),
    ],
    44: [
        opzioni("$\\log_2x>3$:", Io(8, oo), [("$x>8$", Io(8, oo)), ("$x>9$", Io(9, oo)), ("$x>\\frac32$", Io(Rational(3, 2), oo)), ("$0<x<8$", Io(0, 8))],
                chk=campione("log(x, 2) > 3", "[8.1, 100]", "[1, 8]")),
        opzioni("$\\log_3x\\le-1$:", Ilo(0, Rational(1, 3)),
                [("$0<x\\le\\frac13$", Ilo(0, Rational(1, 3))), ("$x\\le\\frac13$", Interval(-oo, Rational(1, 3))), ("$x\\le-3$", Interval(-oo, -3)), ("$x\\ge\\frac13$", Interval(Rational(1, 3), oo))],
                chk=campione("x > 0 and log(x, 3) <= -1", "[0.01, S(1)/3]", "[0.34, 1, 3]")),
        opzioni("$\\log_{1/2}x\\ge2$:", Ilo(0, Rational(1, 4)),
                [("$0<x\\le\\frac14$", Ilo(0, Rational(1, 4))), ("$x\\ge\\frac14$", Interval(Rational(1, 4), oo)), ("$x\\ge4$", Interval(4, oo)), ("$0<x\\le4$", Ilo(0, 4))],
                chk=campione("x > 0 and log(x, S(1)/2) >= 2", "[0.01, S(1)/4]", "[0.26, 1, 4]")),
        opzioni("$\\log x<0$:", Io(0, 1), [("$0<x<1$", Io(0, 1)), ("$x<1$", Io(-oo, 1)), ("$x<0$", Io(-oo, 0)), ("$x>1$", Io(1, oo))],
                chk=campione("x > 0 and log(x) < 0", "[0.01, 0.5, 0.99]", "[1, 2]")),
    ],
    45: [
        ins("]1, 2[", sol(x**2 - 3 * x < -2), p="$2^{x^2-3x}<\\frac14$:", chk=campione("2**(x**2 - 3*x) < S(1)/4", "[1.1, 1.5, 1.9]", "[0, 1, 2, 3]")),
        ins("]-inf, -3[", sol(2 * x + 1 < x - 2), p="$0{,}5^{2x+1}>0{,}5^{x-2}$:", chk=campione("(S(1)/2)**(2*x+1) > (S(1)/2)**(x-2)", "[-10, -3.1]", "[-3, 0, 5]")),
        ins("[2, +inf[", sol(4**x - 2**(x + 1) - 8 >= 0), p="$4^x-2^{x+1}-8\\ge0$:"),
    ],
    46: [
        opzioni("$\\log_2(3x-1)\\le3$:", Ilo(Rational(1, 3), 3),
                [("$\\bigl]\\frac13,3\\bigr]$", Ilo(Rational(1, 3), 3)), ("$x\\le3$", Interval(-oo, 3)), ("$\\bigl[\\frac13,3\\bigr]$", I_(Rational(1, 3), 3)), ("$\\bigl]\\frac13,\\frac73\\bigr]$", Ilo(Rational(1, 3), Rational(7, 3)))],
                chk=campione("3*x - 1 > 0 and log(3*x - 1, 2) <= 3", "[0.34, 1, 3]", "[0, S(1)/3, 3.1]")),
        opzioni("$\\log_{1/3}(x-1)>-2$:", Io(1, 10),
                [("$]1,10[$", Io(1, 10)), ("$x>10$", Io(10, oo)), ("$x<10$", Io(-oo, 10)), ("$\\bigl]1,\\frac{10}9\\bigr[$", Io(1, Rational(10, 9)))],
                chk=campione("x > 1 and log(x - 1, S(1)/3) > -2", "[1.01, 5, 9.9]", "[1, 10.5, 20]")),
        opzioni("$\\log(x^2-3)>0$:", sol(x**2 - 3 > 1),
                [("$x<-2$ oppure $x>2$", Union(Io(-oo, -2), Io(2, oo))), ("$x<-\\sqrt3$ oppure $x>\\sqrt3$", Union(Io(-oo, -sqrt(3)), Io(sqrt(3), oo))),
                 ("$-2<x<2$", Io(-2, 2)), ("$x>2$", Io(2, oo))]),
        opzioni("$\\log_{10}(x+1)+\\log_{10}(x-1)<\\log_{10}3$:", Io(1, 2),
                [("$]1,2[$", Io(1, 2)), ("$]-2,2[$", Io(-2, 2)), ("$]-1,2[$", Io(-1, 2)), ("$x>1$", Io(1, oo))],
                chk=campione("x > 1 and log(x+1, 10) + log(x-1, 10) < log(3, 10)", "[1.01, 1.5, 1.99]", "[2, 3]")),
    ],
    47: [
        ins("]1/e, e^2[", Io(exp(-1), exp(2)), p="$(\\log x)^2-\\log x-2<0$:", chk=["sol(t**2 - t - 2 < 0, t) == Interval.open(-1, 2)"]),
        ins("]-inf, log(3)/log(3/2)[", sol(x * log(2) > (x - 1) * log(3)), p="$2^x>3^{x-1}$:",
            chk=campione("2**x > 3**(x-1)", "[-5, 0, 2, 2.7]", "[2.72, 3, 10]")),
    ],
    # ---------------------------------------------------------------- misure e ordini di grandezza
    48: [
        num("3200", Rational(32, 10) * 1000, p="$3{,}2$ km in m:"),
        num("0.45", Rational(450, 1000), p="$450$ mL in L:"),
        num("9000", Rational(25, 10) * 3600, p="$2{,}5$ h in s:"),
        num("20", 72 * Rational(1000, 3600), p="$72$ km/h in m/s:"),
        num("15000", Rational(15, 10) * 100**2, p="$1{,}5$ m$^2$ in cm$^2$:"),
        num("800", Rational(8, 10) * 1000, p="$0{,}8$ m$^3$ in L:"),
    ],
    49: [
        opzioni("$1{,}03$ g/cm$^3$ in kg/m$^3$:", Rational(103, 100) * Rational(1, 1000) * 100**3,
                [("$1030$", 1030), ("$1{,}03$", Rational(103, 100)), ("$103$", 103), ("$10\\,300$", 10300)]),
    ],
    50: [num("300000", Rational(12, 1000) * 25 * 10**6, p="metri cubi d'acqua:")],
    51: [
        opzioni("Litri d'acqua in un'ora:", Rational(36, 10) * 3600 * 1000,
                [("$\\approx1{,}30\\cdot10^7$ L", 12960000), ("$12\\,960$ L", 12960), ("$\\approx1{,}30\\cdot10^{10}$ L", 12960000000), ("$216$ L", 216)]),
    ],
    52: [num("0.52", Rational(52, 10) * 1000 / 10**4, p="resa in kg/m$^2$:")],
    53: [
        vf("Sono dimensionalmente corrette:", "la prima, la terza e la quarta",
           ["la prima e la terza", "la prima, la seconda e la terza", "tutte"],
           chk=["L_/T_ == (L_/T_**2)*T_", "L_ != (L_/T_)*T_**2", "L_**3/T_ == L_**2*(L_/T_)", "L_ == (L_/T_)**2/(L_/T_**2)", "L_ != M_*(L_/T_)/T_"]),
    ],
    54: [
        num("1", 1, p="esponente di $L$ nelle dimensioni di $k$:", chk=["L_ / T_**2 * T_**2 == L_"]),
        num("-2", -2, p="esponente di $T$ nelle dimensioni di $k$:"),
    ],
    55: [
        opzioni("Concentrazione in mol/L:", Rational(8, 1000) / 32,
                [("$2{,}5\\cdot10^{-4}$", Rational(25, 100000)), ("$0{,}25$", Rational(1, 4)), ("$4$", 4), ("$2{,}5\\cdot10^{-7}$", Rational(25, 10**8))]),
    ],
    56: [num("37", Rational(37, 10) * 10**13 * 10**-9 / 1000, p="massa complessiva (kg):")],
    57: [
        opzioni("Consumo annuo in m$^3$:", 200 * 10**6 * 365 / 1000,
                [("$\\approx7{,}3\\cdot10^7$", 73000000), ("$\\approx7{,}3\\cdot10^{10}$", 73000000000), ("$2\\cdot10^5$", 200000), ("$\\approx7{,}3\\cdot10^4$", 73000)]),
        opzioni("Rispetto al volume del lago è circa:", Rational(73000000, 5 * 10**6 * 20) * 100,
                [("il $73\\,\\%$", 73), ("il $7{,}3\\,\\%$", Rational(73, 10)), ("il $730\\,\\%$", 730), ("lo $0{,}73\\,\\%$", Rational(73, 100))]),
    ],
    # ---------------------------------------------------------------- problemi di riepilogo
    58: [
        num("1200", Rational(5, 100) * Rational(24, 10) * 10**10 / 10**6, p="inquinante nel lago (kg):"),
        num("0.0256", Rational(5, 100) * Rational(8, 10)**3, p="concentrazione dopo tre anni (mg/L):"),
        num("48.8", (1 - Rational(8, 10)**3) * 100, p="diminuzione (in \\%):"),
    ],
    59: [
        val4("Ne resta meno del $10\\,\\%$ dopo (anni):", ceiling(log(Rational(1, 10)) / log(Rational(7, 10))), [6, 3, 10],
             chk=["Rational(7,10)**7 < Rational(1,10) < Rational(7,10)**6"]),
    ],
    60: [
        num("4", solve(2**(t / 4) - 2, t)[0], p="tempo di raddoppio (ore):"),
        num("4*log(200)/log(2)", solve(500 * 2**(t / 4) - 10**5, t)[0], tol=0.1, p="supera $10^5$ dopo (ore, una cifra decimale):"),
    ],
    61: [
        vf("Il tipo di crescita:", "$A$ affine, $B$ esponenziale", ["$A$ esponenziale, $B$ affine", "entrambi affini", "entrambi esponenziali"],
           chk=["diff(1000 + 150*t, t, 2) == 0"]),
        vf("Dopo $5$ anni è maggiore:", "$A$ ($1750$ contro $\\approx1611$)", ["$B$ ($\\approx1611$ contro $1750$)", "sono uguali"],
           chk=["1000 + 150*5 > 1000*Rational(11,10)**5"]),
        val4("$B$ supera $A$ a partire dall'anno:", next(q for q in range(1, 50) if 1000 * Rational(11, 10)**q > 1000 + 150 * q), [8, 5, 10],
             chk=["1000*Rational(11,10)**8 < 1000 + 150*8"]),
    ],
}
