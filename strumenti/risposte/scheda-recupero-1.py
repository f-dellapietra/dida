# Risposte della Scheda di recupero R1. Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.

I_ = Interval
Io = Interval.open
Ilo = Interval.Lopen
Iro = Interval.Ropen
n = Symbol("n", positive=True)
P02 = Interval(0, 2 * pi)


def opzioni(p, ref, coppie, chk=None):
    return mc([c[0] for c in coppie], 0, v=ref, val=[c[1] for c in coppie], p=p, chk=chk)


def vf(p, giusta, sbagliate, chk):
    return mc([giusta] + sbagliate, 0, chk=chk, p=p)


def val4(p, ref, altri, chk=None):
    ref = S(ref)
    return opzioni(p, ref, [("$%s$" % latex(ref), ref)] + [("$%s$" % latex(S(w)), S(w)) for w in altri], chk=chk)


def campione(f_ok, dentro, fuori):
    return ["all(bool(%s) for x in %s)" % (f_ok, dentro), "all(not bool(%s) for x in %s)" % (f_ok, fuori)]


def Ln(a):
    return limit(a, n, oo)


def tang(f, x0):
    return f.subs(x, x0) + diff(f, x).subs(x, x0) * (x - x0)


R = {
    # ---------------------------------------------------------------- combinatorio
    1: [
        vf("(a) Presidente, vice e segretario fra $9$:", "conta l'ordine: $504$", ["non conta l'ordine: $84$", "conta l'ordine: $729$", "non conta l'ordine: $27$"],
           chk=["ff(9, 3) == 504", "binomial(9, 3) == 84"]),
        vf("(b) Una commissione di $3$ fra $9$:", "non conta l'ordine: $84$", ["conta l'ordine: $504$", "non conta l'ordine: $27$", "conta l'ordine: $729$"],
           chk=["binomial(9, 3) == 84"]),
        vf("(c) Parole di $4$ lettere diverse con A, B, C, D, E, F:", "conta l'ordine: $360$", ["non conta l'ordine: $15$", "conta l'ordine: $1296$", "conta l'ordine: $24$"],
           chk=["ff(6, 4) == 360", "binomial(6, 4) == 15", "6**4 == 1296"]),
        vf("(d) $4$ campioni fra $11$:", "non conta l'ordine: $330$", ["conta l'ordine: $7920$", "non conta l'ordine: $44$", "conta l'ordine: $14\\,641$"],
           chk=["binomial(11, 4) == 330", "ff(11, 4) == 7920"]),
    ],
    2: [
        num("792", binomial(12, 5), p="(a) in tutto:"),
        num("336", binomial(4, 2) * binomial(8, 3), p="(b) esattamente $2$ vicino al fiume:"),
        num("736", binomial(12, 5) - binomial(8, 5), p="(c) almeno una vicino al fiume:"),
    ],
    3: [
        val4("(a) Percorsi, se conta l'ordine:", ff(8, 3), [56, 512, 24]),
        val4("(b) Scelte, se conta solo quali rifugi:", binomial(8, 3), [336, 24, 512]),
        vf("(c) Il primo numero è $6$ volte il secondo perché:", "ogni scelta di $3$ rifugi si percorre in $3!=6$ ordini",
           ["ci sono $6$ rifugi non visitati", "$8-2=6$", "ogni rifugio si visita in $6$ modi"], chk=["ff(8, 3) == factorial(3)*binomial(8, 3)"]),
    ],
    # ---------------------------------------------------------------- progressioni geometriche
    4: [
        num("8", solve(3 * 2**(k - 1) - 384, k)[0], p="numero degli addendi:"),
        num("765", sum(3 * 2**q for q in range(8)), p="la somma:"),
    ],
    5: [
        val4("(a) Alla fine della sesta ora:", 600 * 3**5, [600 * 3**6, 600 * 6, 3600 * 3]),
        val4("(b) Si superano $10^6$ batteri alla fine dell'ora:", next(q for q in range(1, 40) if 600 * 3**(q - 1) > 10**6), [7, 6, 9],
             chk=["600*3**6 < 10**6 < 600*3**7"]),
    ],
    # ---------------------------------------------------------------- esponenziali e logaritmiche
    6: [
        ins("]-inf, -1[", sol((Rational(1, 3))**(x - 1) > 9), p="(a)"),
        ins("[3/2, +inf[", sol(Rational(1, 2)**(2 * x) <= Rational(1, 8)), p="(b)"),
        ins("]-2, 2[", sol(x**2 < 4), p="(c)", chk=campione("2**(x**2) < 16", "[-1.9, 0, 1.9]", "[-2, 2, 3]")),
    ],
    7: [
        opzioni("(a) $\\log_{1/2}(x-3)\\ge-2$:", Ilo(3, 7),
                [("$3<x\\le7$", Ilo(3, 7)), ("$x\\ge7$", Interval(7, oo)), ("$x\\le7$", Interval(-oo, 7)), ("$3<x\\le\\frac{13}4$", Ilo(3, Rational(13, 4)))],
                chk=campione("x > 3 and N(log(x - 3, S(1)/2)) >= -2 - 1e-12", "[3.1, 5, 7]", "[3, 7.5, 10]")),
        opzioni("(b) $\\log_3(2x+1)<2$:", Io(-Rational(1, 2), 4),
                [("$-\\frac12<x<4$", Io(-Rational(1, 2), 4)), ("$x<4$", Io(-oo, 4)), ("$-\\frac12<x<\\frac52$", Io(-Rational(1, 2), Rational(5, 2))), ("$x>4$", Io(4, oo))],
                chk=campione("2*x + 1 > 0 and log(2*x + 1, 3) < 2", "[-0.4, 0, 3.9]", "[-0.5, 4, 5]")),
        opzioni("(c) $\\log x+\\log(x-2)<\\log3$:", Io(2, 3),
                [("$2<x<3$", Io(2, 3)), ("$-1<x<3$", Io(-1, 3)), ("$x>2$", Io(2, oo)), ("$0<x<3$", Io(0, 3))],
                chk=campione("x > 2 and log(x) + log(x - 2) < log(3)", "[2.1, 2.5, 2.9]", "[3, 4, 10]")),
    ],
    8: [num("14", ceiling(log(Rational(1, 4)) / log(Rational(9, 10))), p="anni:", chk=["80*Rational(9,10)**13 > 20 > 80*Rational(9,10)**14"])],
    # ---------------------------------------------------------------- fratte
    9: [
        ins("]2, 7]", sol((x + 3) / (x - 2) >= 2), p="(a)"),
        ins("]-inf, -6[ U ]-4, 0[", sol(3 / x < 1 / (x + 4)), p="(b)"),
    ],
    10: [
        vf("Un valore che smentisce lo studente:", "$x=0$: soddisfa $x\\le\\frac32$, ma $\\frac1{0-1}=-1<2$", ["$x=\\frac32$", "$x=\\frac54$", "$x=1{,}2$"],
           chk=["1/(0 - 1) < 2", "1/(Rational(3,2) - 1) >= 2", "1/(Rational(5,4) - 1) >= 2", "1/(Rational(6,5) - 1) >= 2"]),
        opzioni("La soluzione corretta:", sol(1 / (x - 1) >= 2),
                [("$1<x\\le\\frac32$", Ilo(1, Rational(3, 2))), ("$x\\le\\frac32$", Interval(-oo, Rational(3, 2))), ("$x\\ge\\frac32$", Interval(Rational(3, 2), oo)), ("$1\\le x\\le\\frac32$", I_(1, Rational(3, 2)))]),
    ],
    11: [ins("[-2, 1[ U [2, 5[", sol((x**2 - 4) / (x**2 - 6 * x + 5) <= 0), p="soluzioni:")],
    # ---------------------------------------------------------------- irrazionali
    12: [
        opzioni("(a) $\\sqrt{x+5}<x-1$:", Io(4, oo),
                [("$x>4$", Io(4, oo)), ("$x<-1$ oppure $x>4$", Union(Io(-oo, -1), Io(4, oo))), ("$x>1$", Io(1, oo)), ("$-5\\le x<-1$", Iro(-5, -1))],
                chk=campione("x >= -5 and sqrt(x + 5) < x - 1", "[4.1, 5, 20]", "[-5, -2, 0, 3, 4]")),
        opzioni("(b) $\\sqrt{2x+6}\\ge x+1$:", I_(-3, sqrt(5)),
                [("$-3\\le x\\le\\sqrt5$", I_(-3, sqrt(5))), ("$-1\\le x\\le\\sqrt5$", I_(-1, sqrt(5))), ("$-\\sqrt5\\le x\\le\\sqrt5$", I_(-sqrt(5), sqrt(5))), ("$x\\ge-3$", Interval(-3, oo))],
                chk=campione("x >= -3 and sqrt(2*x + 6) >= x + 1", "[-3, -2, 0, 2, sqrt(5)]", "[-4, 2.3, 5]")),
    ],
    13: [
        ins("]-inf, -4] U ]5, +inf[", Union(Interval(-oo, -4), Io(5, oo)), p="soluzioni:",
            chk=campione("x**2 >= 16 and sqrt(x**2 - 16) > x - 2", "[-10, -4, 5.1, 10]", "[-3, 0, 4, 5]")),
    ],
    # ---------------------------------------------------------------- trigonometriche e domini
    14: [
        ins("[0, pi/4] U [3pi/4, 5pi/4] U [7pi/4, 2pi]", Union(I_(0, pi / 4), I_(3 * pi / 4, 5 * pi / 4), I_(7 * pi / 4, 2 * pi)), p="in $[0,2\\pi]$:",
            chk=campione("2*sin(x)**2 - 1 <= 0", "[0, pi/4, 2.4, pi, 5*pi/4, 7*pi/4, 6, 2*pi]", "[1, pi/2, 2.2, 4, 3*pi/2, 5.4]")),
    ],
    15: [
        opzioni("$\\cos^2x-\\cos x\\ge0$ in $[0,2\\pi]$:", Union(FiniteSet(0), I_(pi / 2, 3 * pi / 2), FiniteSet(2 * pi)),
                [("$\\{0\\}\\cup\\bigl[\\frac\\pi2,\\frac{3\\pi}2\\bigr]\\cup\\{2\\pi\\}$", Union(FiniteSet(0), I_(pi / 2, 3 * pi / 2), FiniteSet(2 * pi))),
                 ("$\\bigl[\\frac\\pi2,\\frac{3\\pi}2\\bigr]$", I_(pi / 2, 3 * pi / 2)),
                 ("$\\bigl[0,\\frac\\pi2\\bigr]\\cup\\bigl[\\frac{3\\pi}2,2\\pi\\bigr]$", Union(I_(0, pi / 2), I_(3 * pi / 2, 2 * pi))),
                 ("$[0,2\\pi]$", P02)],
                chk=campione("cos(x)**2 - cos(x) >= 0", "[0, pi/2, 2, pi, 4, 3*pi/2, 2*pi]", "[0.1, 1, 1.5, 4.8, 6]")),
    ],
    16: [
        ins("]1, 4[", sol((x - 1) / (4 - x) > 0) & sol(x >= 0), p="(a) dominio di $f$:"),
        ins("[-4, -2[ U ]-2, 2[", (sol((x + 1) / 3 >= -1) & sol((x + 1) / 3 <= 1)) - FiniteSet(-2, 2), p="(b) dominio di $g$:"),
    ],
    # ---------------------------------------------------------------- limiti di successioni
    17: [
        opzioni("(a) $\\bigl(1-\\frac1{2n}\\bigr)^n$:", Ln((1 - 1 / (2 * n))**n),
                [("$\\frac1{\\sqrt e}$", exp(-Rational(1, 2))), ("$1$", 1), ("$\\sqrt e$", exp(Rational(1, 2))), ("$0$", 0)]),
        opzioni("(b) $\\bigl(1+\\frac1{n^3}\\bigr)^{n^2}$:", Ln((1 + 1 / n**3)**(n**2)),
                [("$1$", 1), ("$e$", E), ("$+\\infty$", oo), ("$0$", 0)]),
        opzioni("(c) $\\bigl(1+\\frac1{\\sqrt n}\\bigr)^n$:", Ln((1 + 1 / sqrt(n))**n),
                [("$+\\infty$", oo), ("$e$", E), ("$1$", 1), ("$\\sqrt e$", exp(Rational(1, 2)))]),
    ],
    18: [num("e^4", Ln(((n + 3) / (n + 1))**(2 * n)), p="il limite:")],
    19: [
        val4("(a) $n\\log\\bigl(1+\\frac2n\\bigr)\\to$", Ln(n * log(1 + 2 / n)), [1, 0, oo]),
        val4("(b) $\\sqrt n\\,\\bigl(e^{1/n}-1\\bigr)\\to$", Ln(sqrt(n) * (exp(1 / n) - 1)), [1, 2, oo]),
    ],
    # ---------------------------------------------------------------- limiti notevoli
    20: [
        num("5/2", limit(sin(5 * x) / (2 * x), x, 0), p="(a)"),
        num("3", limit((exp(3 * x) - 1) / sin(x), x, 0), p="(b)"),
        num("2", limit(log(1 + x**2) / (1 - cos(x)), x, 0), p="(c)"),
    ],
    21: [
        val4("(a) $\\lim_{x\\to0}\\frac{\\sqrt[3]{1+x}-1}{\\sin2x}$:", limit(((1 + x)**Rational(1, 3) - 1) / sin(2 * x), x, 0), [Rational(1, 3), Rational(2, 3), 0]),
        val4("(b) $\\lim_{x\\to+\\infty}x\\sin\\frac2x$:", limit(x * sin(2 / x), x, oo), [0, 1, oo]),
        val4("(c) $\\lim_{x\\to0}\\frac{1-\\cos x}{x\\sin2x}$:", limit((1 - cos(x)) / (x * sin(2 * x)), x, 0), [Rational(1, 2), 1, 0]),
    ],
    22: [
        val4("(a) Il valore corretto di $\\lim_{x\\to0}\\frac{e^{2x}-1}x$:", limit((exp(2 * x) - 1) / x, x, 0), [0, 1, oo]),
        val4("(b) Il valore corretto di $\\lim_{x\\to+\\infty}x\\sin\\frac1x$:", limit(x * sin(1 / x), x, oo), [0, oo, 2]),
    ],
    # ---------------------------------------------------------------- retta tangente
    23: [expr("x-4", tang(x**2 - 3 * x, 2), p="$y=$")],
    24: [
        opzioni("La tangente parallela a $y=4x+1$:", tang(exp(2 * x), solve(2 * exp(2 * x) - 4, x)[0]),
                [("$y=4x+2-2\\log2$", 4 * x + 2 - 2 * log(2)), ("$y=4x+2$", 4 * x + 2), ("$y=4x+1$", 4 * x + 1), ("$y=4x+2-\\log2$", 4 * x + 2 - log(2))]),
    ],
    25: [expr("x/6+5/3", tang(sqrt(x + 1), solve(1 / (2 * sqrt(x + 1)) - Rational(1, 6), x)[0]), p="$y=$")],
    26: [
        opzioni("La tangente orizzontale:", tang(x * exp(-x), solve(diff(x * exp(-x), x), x)[0]),
                [("$y=\\frac1e$, nel punto $\\bigl(1,\\frac1e\\bigr)$", exp(-1)), ("$y=0$, nel punto $(0,0)$", S(0)), ("$y=e$, nel punto $(1,e)$", E), ("$y=1$, nel punto $(1,1)$", S(1))]),
    ],
    # ---------------------------------------------------------------- asintoti
    27: [
        num("1", solve(x - 1, x)[0], p="asintoto verticale $x=$", chk=["limit((2*x**2 + 1)/(x - 1), x, 1, '+') == oo"]),
        expr("2x+2", limit((2 * x**2 + 1) / (x * (x - 1)), x, oo) * x + limit((2 * x**2 + 1) / (x - 1) - 2 * x, x, oo), p="asintoto obliquo $y=$"),
    ],
    28: [
        vf("Asintoti e discontinuità di $\\frac{\\log x}{x-1}$:", "asintoto verticale $x=0$, discontinuità eliminabile in $x=1$, asintoto orizzontale $y=0$",
           ["asintoti verticali $x=0$ e $x=1$, asintoto orizzontale $y=0$", "asintoto verticale $x=1$, asintoto orizzontale $y=1$",
            "asintoto verticale $x=0$, discontinuità di salto in $x=1$, nessun asintoto orizzontale"],
           chk=["limit(log(x)/(x - 1), x, 0, '+') == oo", "limit(log(x)/(x - 1), x, 1) == 1", "limit(log(x)/(x - 1), x, oo) == 0"]),
    ],
    29: [
        expr("x+2", x + limit(sqrt(x**2 + 4 * x) - x, x, oo), p="per $x\\to+\\infty$: $y=$", chk=["limit(sqrt(x**2 + 4*x)/x, x, oo) == 1"]),
        expr("-x-2", -x + limit(sqrt(x**2 + 4 * x) + x, x, -oo), p="per $x\\to-\\infty$: $y=$", chk=["limit(sqrt(x**2 + 4*x)/x, x, -oo) == -1"]),
    ],
    # ---------------------------------------------------------------- continuità e derivabilità con parametri
    30: [
        vf("Continua in $0$ per:", "$b=1$, con $a$ qualsiasi", ["$a=2$, $b=1$", "$b=0$, con $a$ qualsiasi", "$a=1$, $b=1$"],
           chk=["limit(a*x + b, x, 0, '-') == b", "exp(0) == 1"]),
        opzioni("Derivabile in $0$ per:", Matrix([diff(exp(2 * x), x).subs(x, 0), exp(0)]),
                [("$a=2$, $b=1$", Matrix([2, 1])), ("$a=1$, $b=1$", Matrix([1, 1])), ("$a=2$, $b=0$", Matrix([2, 0])), ("$a=1$, $b=2$", Matrix([1, 2]))]),
    ],
    31: [
        num("2", solve(1 + a - 3, a)[0], p="$a=$"),
        num("2", diff(b * log(x) + 3, x).subs(x, 1).subs(b, diff(x**2, x).subs(x, 1)), p="$b=$", chk=["diff(b*log(x) + 3, x).subs(x, 1) == b"]),
    ],
    32: [
        vf("Esiste $a$ per cui $f$ è derivabile in $x=1$?", "no: la continuità richiede $a=1$, ma con $a=1$ le derivate sono $2$ e $1$",
           ["sì, $a=1$", "sì, $a=2$", "no: $f$ non è mai continua in $x=1$"],
           chk=["solve(1 - a, a) == [1]", "diff(x**2, x).subs(x, 1) == 2", "diff(1*x, x) == 1"]),
    ],
    33: [
        num("2", limit(sqrt(x + 4), x, 0, "+"), p="(a) continua per $b=$"),
        num("1/4", diff(sqrt(x + 4), x).subs(x, 0), p="(b) derivabile per $a=$", chk=["diff(a*sin(x) + b, x).subs(x, 0) == a"]),
    ],
}
