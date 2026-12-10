# Risposte della Scheda 5 (L13-L15). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.

n = Symbol("n", positive=True)
I_ = Interval
Io = Interval.open
Ilo = Interval.Lopen
Iro = Interval.Ropen


def opzioni(p, ref, coppie, chk=None):
    return mc([c[0] for c in coppie], 0, v=ref, val=[c[1] for c in coppie], p=p, chk=chk)


def Ln(a):
    return limit(a, n, oo)


TEX = {0: "$0$", 1: "$1$", 2: "$2$", 3: "$3$", oo: "$+\\infty$", -oo: "$-\\infty$", E: "$e$"}


def lim4(p, ref, tex_ref=None, altri=None, chk=None):
    """Scelta fra quattro valori: il giusto (ref) e tre distrattori."""
    if altri is None:
        altri = [w for w in [0, 1, oo, 2, -oo, E] if not (w == ref)][:3]
    coppie = [(tex_ref or TEX[ref], ref)] + [(TEX[w] if not isinstance(w, tuple) else w[0], w if not isinstance(w, tuple) else w[1]) for w in altri]
    return opzioni(p, ref, coppie, chk=chk)


def vf(p, giusta, sbagliate, chk):
    return mc([giusta] + sbagliate, 0, chk=chk, p=p)


def campione(f_ok, dentro, fuori):
    """Condizioni: f_ok (stringa con x) vera nei punti 'dentro' e falsa nei punti 'fuori'."""
    return ["all(bool(%s) for x in %s)" % (f_ok, dentro), "all(not bool(%s) for x in %s)" % (f_ok, fuori)]


R = {
    # ---------------------------------------------------------------- campi di esistenza
    1: [
        ins("]-inf, 0] U [4, +inf[", sol(x**2 - 4 * x >= 0), p="$\\sqrt{x^2-4x}$:"),
        ins("]-inf, -2[ U ]3, +inf[", sol(x**2 - x - 6 > 0), p="$\\log(x^2-x-6)$:"),
        ins("]-inf, 2[ U ]2, +inf[", Union(Io(-oo, 2), Io(2, oo)), p="$\\frac1{2^x-4}$:", chk=["sol(Eq(2**x, 4)) == FiniteSet(2)"]),
        ins("[-3, 3]", sol(3 - Abs(x) >= 0), p="$\\sqrt{3-|x|}$:"),
        ins("[0, 5[", sol(5 - x > 0) & sol(x >= 0), p="$\\log_3(5-x)+\\sqrt x$:"),
    ],
    2: [
        opzioni("$\\sqrt{\\frac{x+2}{1-x}}$:", sol((x + 2) / (1 - x) >= 0),
                [("$[-2,1[$", Iro(-2, 1)), ("$[-2,1]$", I_(-2, 1)), ("$]-\\infty,-2]\\cup\\,]1,+\\infty[$", Union(Interval(-oo, -2), Io(1, oo))), ("$]-2,1[$", Io(-2, 1))]),
        opzioni("$\\log\\frac{x-1}{x^2-4}$:", sol((x - 1) / (x**2 - 4) > 0),
                [("$]-2,1[\\,\\cup\\,]2,+\\infty[$", Union(Io(-2, 1), Io(2, oo))), ("$]1,+\\infty[$", Io(1, oo)),
                 ("$]-\\infty,-2[\\,\\cup\\,]1,2[$", Union(Io(-oo, -2), Io(1, 2))), ("$]2,+\\infty[$", Io(2, oo))]),
        opzioni("$\\sqrt{\\log(2-x)}$:", sol(2 - x >= 1),
                [("$x\\le1$", Interval(-oo, 1)), ("$x<2$", Io(-oo, 2)), ("$x\\ge1$", Interval(1, oo)), ("$1\\le x<2$", Iro(1, 2))]),
        opzioni("$\\frac1{\\log(x+3)}$:", Union(Io(-3, -2), Io(-2, oo)),
                [("$x>-3$, $x\\ne-2$", Union(Io(-3, -2), Io(-2, oo))), ("$x>-3$", Io(-3, oo)), ("$x>-2$", Io(-2, oo)), ("$x\\ne-3$", Union(Io(-oo, -3), Io(-3, oo)))],
                chk=["sol(Eq(log(x+3), 0)) == FiniteSet(-2)"]),
        opzioni("$\\sqrt{e^{2x}-3e^x+2}$:", Union(Interval(-oo, 0), Interval(log(2), oo)),
                [("$x\\le0$ oppure $x\\ge\\log2$", Union(Interval(-oo, 0), Interval(log(2), oo))), ("$0\\le x\\le\\log2$", I_(0, log(2))),
                 ("$x\\le1$ oppure $x\\ge2$", Union(Interval(-oo, 1), Interval(2, oo))), ("$\\mathbb R$", S.Reals)],
                chk=["sol(t**2 - 3*t + 2 >= 0, t) == Union(Interval(-oo, 1), Interval(2, oo))"]),
    ],
    3: [
        ins("[0, pi/3] U [5pi/3, 2pi]", Union(I_(0, pi / 3), I_(5 * pi / 3, 2 * pi)), p="$\\sqrt{2\\cos x-1}$ in $[0,2\\pi]$:",
            chk=campione("2*cos(x) - 1 >= 0", "[0, 0.5, pi/3, 5*pi/3, 5.5, 2*pi]", "[1.1, 2, 3, 4, 5.2]")),
        ins("[-1, 3]", sol((x - 1) / 2 >= -1) & sol((x - 1) / 2 <= 1), p="$\\arcsin\\frac{x-1}2$:"),
        ins("[1/e, e]", sol(log(x) >= -1) & sol(log(x) <= 1), p="$\\arccos(\\log x)$:"),
        ins("[0, 1]", I_(0, 1), p="$\\sqrt{\\arcsin x}$:", chk=campione("asin(x) >= 0", "[0, 0.5, 1]", "[-1, -0.5]")),
    ],
    4: [
        opzioni("$\\sqrt{\\log_{1/2}(x^2-2x)}$:", sol(x**2 - 2 * x > 0) & sol(x**2 - 2 * x <= 1),
                [("$[1-\\sqrt2,0[\\,\\cup\\,]2,1+\\sqrt2]$", Union(Iro(1 - sqrt(2), 0), Ilo(2, 1 + sqrt(2)))),
                 ("$]-\\infty,0[\\,\\cup\\,]2,+\\infty[$", Union(Io(-oo, 0), Io(2, oo))),
                 ("$[1-\\sqrt2,1+\\sqrt2]$", I_(1 - sqrt(2), 1 + sqrt(2))),
                 ("$]-\\infty,1-\\sqrt2]\\cup[1+\\sqrt2,+\\infty[$", Union(Interval(-oo, 1 - sqrt(2)), Interval(1 + sqrt(2), oo)))]),
        opzioni("$\\log\\bigl(\\sqrt{x+1}-x+1\\bigr)$:", Iro(-1, 3),
                [("$[-1,3[$", Iro(-1, 3)), ("$]0,3[$", Io(0, 3)), ("$[-1,+\\infty[$", Interval(-1, oo)), ("$[1,3[$", Iro(1, 3))],
                 chk=campione("sqrt(x+1) - x + 1 > 0", "[-1, 0, 1, 2, 2.9]", "[3, 3.5, 5]")),
        opzioni("$\\sqrt{\\frac{\\log x-1}{x-3}}$:", Union(Ilo(0, E), Io(3, oo)),
                [("$]0,e]\\cup\\,]3,+\\infty[$", Union(Ilo(0, E), Io(3, oo))), ("$[e,3[$", Iro(E, 3)),
                 ("$]0,+\\infty[$, $x\\ne3$", Union(Io(0, 3), Io(3, oo))), ("$]3,+\\infty[$", Io(3, oo))],
                chk=campione("(log(x)-1)/(x-3) >= 0", "[0.1, 1, 2, E, 3.1, 10]", "[2.8, 2.9]")),
        opzioni("$\\arcsin(2^x-1)$:", sol(2**x <= 2),
                [("$x\\le1$", Interval(-oo, 1)), ("$0\\le x\\le1$", I_(0, 1)), ("$-1\\le x\\le1$", I_(-1, 1)), ("$x\\ge0$", Interval(0, oo))],
                chk=["sol(2**x - 1 >= -1) == Reals"]),
        opzioni("$\\frac{\\sqrt{|x-1|-2}}{\\log x}$:", Interval(3, oo),
                [("$[3,+\\infty[$", Interval(3, oo)), ("$]-\\infty,-1]\\cup[3,+\\infty[$", Union(Interval(-oo, -1), Interval(3, oo))),
                 ("$]0,+\\infty[$, $x\\ne1$", Union(Io(0, 1), Io(1, oo))), ("$]3,+\\infty[$", Io(3, oo))],
                chk=["sol(Abs(x-1) - 2 >= 0) & Interval.open(0, oo) == Interval(3, oo)"]),
    ],
    5: ins("[-1, 0[ U ]0, 1]", sol(1 - x**2 >= 0) & sol(1 - sqrt(1 - x**2) > 0), p="il dominio:"),
    6: [
        opzioni("il dominio:", Union(Io(-1, 0), Io(0, oo)),
                [("$x>-1$, $x\\ne0$", Union(Io(-1, 0), Io(0, oo))), ("$x>-1$", Io(-1, oo)), ("$x>0$", Io(0, oo)), ("$x\\ne0$", Union(Io(-oo, 0), Io(0, oo)))],
                chk=["sol(Eq(log(x+1), 0)) == FiniteSet(0)"]),
        mc(["$f>0$ in $]-1,0[$ e in $]\\log2,+\\infty[$; $f<0$ in $]0,\\log2[$", "$f>0$ in $]\\log2,+\\infty[$; $f<0$ in $]-1,0[$ e in $]0,\\log2[$",
            "$f>0$ in $]0,\\log2[$; $f<0$ altrove", "$f>0$ per ogni $x>0$"], 0,
           chk=campione("(exp(x)-2)/log(x+1) > 0", "[-0.5, -0.1, 0.8, 3]", "[0.1, 0.5, log(2)]"), p="il segno:"),
    ],
    # ---------------------------------------------------------------- la definizione di limite
    7: [
        num("100", min(k for k in range(1, 1000) if Rational(1, k + 1) < Rational(1, 100)), p="(a) il primo $n$ da cui $\\bigl|\\frac{3n+2}{n+1}-3\\bigr|<10^{-2}$:"),
        mc(["$n>\\frac4{\\varepsilon^2}$", "$n>\\frac2\\varepsilon$", "$n>\\frac4\\varepsilon$", "$n>\\frac1{\\varepsilon^2}$"], 0,
           chk=["(2/sqrt(n)).subs(n, 4/Rational(1,100)**2) == Rational(1,100)"], p="(b) $\\frac2{\\sqrt n}<\\varepsilon$ per"),
    ],
    8: [
        mc(["irregolare", "converge a $1$", "converge a $0$", "diverge"], 0, chk=["Ln(n/(n+1)) == 1"], p="$(-1)^n\\frac n{n+1}$"),
        mc(["irregolare", "converge a $0$", "converge a $1$", "diverge"], 0, chk=["[cos(k*pi/2) for k in range(1,5)] == [0, -1, 0, 1]"], p="$\\cos\\frac{n\\pi}2$"),
        mc(["converge a $0$", "irregolare", "converge a $1$", "diverge"], 0, chk=["Ln(1/n**2) == 0"], p="$\\frac{(-1)^n}{n^2}$"),
        mc(["diverge a $+\\infty$", "irregolare", "converge", "diverge a $-\\infty$"], 0, chk=["Ln(n - 1) == oo"], p="$n+(-1)^n$"),
        mc(["irregolare", "diverge a $+\\infty$", "converge a $0$", "diverge a $-\\infty$"], 0, chk=["Ln(n**2) == oo"], p="$(-1)^nn^2$"),
    ],
    # ---------------------------------------------------------------- confronto e limiti trigonometrici
    9: [
        num("0", 0, p="$\\frac{\\sin n}n$:", chk=["Ln(1/n) == 0"]),
        num("1", 1, p="$\\frac{n+\\cos n}n$:", chk=["Ln((n-1)/n) == 1", "Ln((n+1)/n) == 1"]),
        num("0", 0, p="$\\frac{(-1)^n+3}{\\sqrt n}$:", chk=["Ln(4/sqrt(n)) == 0"]),
        num("1", 1, p="$\\frac{\\lfloor\\sqrt n\\rfloor}{\\sqrt n}$:", chk=["Ln(1 - 1/sqrt(n)) == 1"]),
    ],
    10: [
        lim4("$n\\sin\\frac2n$:", Ln(n * sin(2 / n))),
        lim4("$n^2\\sin\\frac1{n^2}$:", Ln(n**2 * sin(1 / n**2))),
        lim4("$\\frac{\\sin(1/n)}{\\sin(2/n)}$:", Ln(sin(1 / n) / sin(2 / n)), "$\\frac12$"),
        lim4("$n\\tan\\frac3n$:", Ln(n * tan(3 / n))),
        lim4("$\\frac{\\sin(3/n)}{\\tan(5/n)}$:", Ln(sin(3 / n) / tan(5 / n)), "$\\frac35$"),
    ],
    11: [
        num("1/2", Ln(n**2 * (1 - cos(1 / n))), p="(b) $n^2\\bigl(1-\\cos\\frac1n\\bigr)$:"),
        num("0", Ln(n * (1 - cos(1 / n))), p="(b) $n\\bigl(1-\\cos\\frac1n\\bigr)$:"),
        num("9/2", Ln(n**2 * (1 - cos(3 / n))), p="(b) $n^2\\bigl(1-\\cos\\frac3n\\bigr)$:"),
    ],
    12: [
        lim4("$n\\sin\\frac1{n^2}$:", Ln(n * sin(1 / n**2))),
        lim4("$\\frac{1-\\cos(2/n)}{\\sin^2(1/n)}$:", Ln((1 - cos(2 / n)) / sin(1 / n)**2)),
        lim4("$\\sqrt n\\,\\sin\\frac1n$:", Ln(sqrt(n) * sin(1 / n))),
        lim4("$\\frac{\\tan(1/n)-\\sin(1/n)}{\\sin(1/n)}$:", Ln((tan(1 / n) - sin(1 / n)) / sin(1 / n))),
    ],
    13: num("pi", Ln(n * sin(pi / n)), p="$\\lim p_n=$"),
    14: lim4("il limite:", Ln(n**3 * (sin(1 / n) - tan(1 / n))), "$-\\frac12$",
             altri=[0, ("$\\frac12$", Rational(1, 2)), -oo]),
    # ---------------------------------------------------------------- algebra dei limiti
    15: [
        lim4("$\\bigl(2+\\frac1n\\bigr)\\bigl(3-\\frac2{n^2}\\bigr)$:", Ln((2 + 1 / n) * (3 - 2 / n**2)), "$6$", altri=[2, 3, oo]),
        lim4("$\\frac{1-n}{2+\\frac1n}$:", Ln((1 - n) / (2 + 1 / n))),
        lim4("$\\frac1{n^2+\\sin n}$:", 0, chk=["Ln(1/(n**2-1)) == 0"]),
        lim4("$\\frac{3+\\frac{(-1)^n}n}{1+\\frac1{\\sqrt n}}$:", 3, chk=["Ln((3+1/n)/(1+1/sqrt(n))) == 3", "Ln((3-1/n)/(1+1/sqrt(n))) == 3"]),
        lim4("$n^2\\bigl(2+\\frac1n\\bigr)$:", Ln(n**2 * (2 + 1 / n))),
    ],
    16: [
        num("2/5", Ln((2 * n**3 - n + 4) / (5 * n**3 + n**2)), p="(a)"),
        num("0", Ln((n**2 + 1) / (n**3 - 2)), p="(b)"),
        num("-inf", Ln((1 - 4 * n**4) / (n**3 + 2 * n)), p="(c)"),
        num("2/3", Ln((sqrt(n) + 2 * n) / (3 * n - sqrt(n))), p="(d)"),
        num("3", Ln(((n + 1)**3 - n**3) / n**2), p="(e)"),
    ],
    17: [
        lim4("$\\sqrt{n^2+4n}-n$:", Ln(sqrt(n**2 + 4 * n) - n)),
        lim4("$\\sqrt{n+1}-\\sqrt{n-1}$:", Ln(sqrt(n + 1) - sqrt(n - 1))),
        lim4("$n\\bigl(\\sqrt{n^2+1}-n\\bigr)$:", Ln(n * (sqrt(n**2 + 1) - n)), "$\\frac12$"),
        lim4("$\\sqrt{n^2+n}-\\sqrt{n^2-n}$:", Ln(sqrt(n**2 + n) - sqrt(n**2 - n))),
    ],
    18: num("1/3", Ln(cbrt(n**3 + n**2) - n), p="il limite:"),
    19: [
        lim4("$n^2\\bigl(\\frac1n-\\frac1{n+1}\\bigr)$:", Ln(n**2 * (1 / n - 1 / (n + 1)))),
        lim4("$n-\\log n$:", Ln(n - log(n))),
        lim4("$2^n-n^{10}$:", Ln(2**n - n**10)),
        lim4("$\\log(n+1)-\\log n$:", Ln(log(n + 1) - log(n))),
        lim4("$\\log(2n^2+1)-2\\log n$:", Ln(log(2 * n**2 + 1) - 2 * log(n)), "$\\log2$"),
    ],
    # ---------------------------------------------------------------- gerarchia degli infiniti
    20: [
        num("0", Ln((n**5 + 3**n) / (2**n + 4**n)), p="(a)"),
        num("1", 1, p="(b)", chk=["Ln((1 + 2**n/factorial(n)) / (1 - n**3/factorial(n))) == 1"]),
        num("0", Ln(log(n)**2 / sqrt(n)), p="(c)"),
        num("+inf", Ln(n**n / factorial(n)), p="(d)"),
        num("0", Ln((5**n + factorial(n)) / n**n), p="(e)"),
        num("0", Ln(n**2 * 2**n / 3**n), p="(f)"),
    ],
    21: mc(["$3\\log n\\ll\\sqrt n\\ll n\\log n\\ll n^2\\ll1{,}1^n\\ll n!\\ll n^n$",
            "$3\\log n\\ll\\sqrt n\\ll n\\log n\\ll1{,}1^n\\ll n^2\\ll n!\\ll n^n$",
            "$\\sqrt n\\ll3\\log n\\ll n\\log n\\ll n^2\\ll1{,}1^n\\ll n!\\ll n^n$",
            "$3\\log n\\ll\\sqrt n\\ll n\\log n\\ll n^2\\ll1{,}1^n\\ll n^n\\ll n!$"], 0,
           chk=["Ln(3*log(n)/sqrt(n)) == 0", "Ln(sqrt(n)/(n*log(n))) == 0", "Ln(n*log(n)/n**2) == 0", "Ln(n**2/Rational(11,10)**n) == 0",
                "Ln(Rational(11,10)**n/factorial(n)) == 0", "Ln(factorial(n)/n**n) == 0"]),
    # ---------------------------------------------------------------- successioni monotone
    22: [
        num("sqrt(7)", sqrt(6 + 1), p="$a_2=$"),
        num("3", sol(Eq(x, sqrt(6 + x))).args[0], p="il limite:"),
    ],
    23: [
        mc(["$\\frac2{n+1}\\le1$ per $n\\ge1$", "$\\frac2{n+1}>1$ per $n\\ge1$", "$2^n<n!$ per ogni $n$", "$b_n>0$"], 0,
           chk=["simplify((2**(n+1)/factorial(n+1)) / (2**n/factorial(n)) - 2/(n+1)) == 0"], p="(a) è decrescente perché"),
        lim4("(c) il limite:", Ln(2**n / factorial(n))),
    ],
    24: [
        num("1.1^10", Rational(11, 10)**10, tol=0.0001, p="(c) per $n=10$, la stima dal basso $\\bigl(1+\\frac1{10}\\bigr)^{10}$ (quattro decimali):"),
        num("1.1^11", Rational(11, 10)**11, tol=0.0001, p="(c) la stima dall'alto $\\bigl(1+\\frac1{10}\\bigr)^{11}$ (quattro decimali):"),
    ],
    # ---------------------------------------------------------------- il numero e
    25: [
        opzioni("$\\bigl(1+\\frac2n\\bigr)^n$:", Ln((1 + 2 / n)**n), [("$e^2$", exp(2)), ("$e$", E), ("$1$", 1), ("$2e$", 2 * E)]),
        opzioni("$\\bigl(1-\\frac1n\\bigr)^n$:", Ln((1 - 1 / n)**n), [("$e^{-1}$", exp(-1)), ("$e$", E), ("$1$", 1), ("$0$", 0)]),
        opzioni("$\\bigl(1+\\frac1{n^2}\\bigr)^{n^2}$:", Ln((1 + 1 / n**2)**(n**2)), [("$e$", E), ("$e^2$", exp(2)), ("$1$", 1), ("$+\\infty$", oo)]),
        opzioni("$\\bigl(1+\\frac1{3n}\\bigr)^n$:", Ln((1 + 1 / (3 * n))**n), [("$e^{1/3}$", exp(Rational(1, 3))), ("$e^3$", exp(3)), ("$e$", E), ("$1$", 1)]),
        opzioni("$\\bigl(\\frac{n+3}n\\bigr)^{2n}$:", Ln(((n + 3) / n)**(2 * n)), [("$e^6$", exp(6)), ("$e^3$", exp(3)), ("$e^{3/2}$", exp(Rational(3, 2))), ("$1$", 1)]),
        opzioni("$\\bigl(1+\\frac1n\\bigr)^{n/2}$:", Ln((1 + 1 / n)**(n / 2)), [("$\\sqrt e$", sqrt(E)), ("$e^2$", exp(2)), ("$e$", E), ("$1$", 1)]),
    ],
    26: [
        num("e^2", Ln(((n + 1) / (n - 1))**n), p="(a)"),
        num("1", Ln(((n**2 + 1) / n**2)**n), p="(b)"),
        num("e", Ln((1 + sin(1 / n))**n), p="(c)"),
        num("1", Ln((1 + 1 / n)**sqrt(n)), p="(d)"),
        num("+inf", Ln((1 + 1 / sqrt(n))**n), p="(e)"),
    ],
    27: opzioni("il limite:", Ln(cos(1 / n)**(n**2)), [("$e^{-1/2}$", exp(-Rational(1, 2))), ("$1$", 1), ("$e^{1/2}$", exp(Rational(1, 2))), ("$0$", 0)]),
    28: [
        num("1", Ln(n**(1 / n)), p="$\\sqrt[n]n$:"),
        num("3", Ln((n**2 + 3**n)**(1 / n)), p="$\\sqrt[n]{n^2+3^n}$:"),
        num("1/e", simplify(exp(-log(n) / log(n))), p="$\\bigl(\\frac1n\\bigr)^{1/\\log n}$:"),
        num("1", Ln(log(n)**(1 / n)), p="$(\\log n)^{1/n}$:"),
        num("5", Ln((2**n + 5**n)**(1 / n)), p="$\\sqrt[n]{2^n+5^n}$:"),
        num("1", Ln((n**n)**(1 / n**2)), p="$\\bigl(n^n\\bigr)^{1/n^2}$:"),
    ],
    29: [
        lim4("$\\bigl(\\frac12+\\frac1n\\bigr)^n$:", Ln((Rational(1, 2) + 1 / n)**n)),
        lim4("$\\bigl(2-\\frac1n\\bigr)^n$:", Ln((2 - 1 / n)**n)),
        lim4("$\\bigl(3+\\frac1n\\bigr)^{-n}$:", Ln((3 + 1 / n)**(-n))),
        mc(["$\\bigl(\\frac{n+1}n\\bigr)^{-n}$, che tende a $\\frac1e$", "$\\bigl(\\frac1n\\bigr)^n$, che tende a $1$",
            "$\\bigl(2-\\frac1n\\bigr)^n$, che tende a $e^{-1/2}$", "nessuna"], 0, chk=["Ln(((n+1)/n)**(-n)) == exp(-1)"],
           p="quale è una forma indeterminata?"),
    ],
    # ---------------------------------------------------------------- riepilogo
    30: [
        num("1", Ln((n**2 * sin(1 / n) + log(n)) / (n + 1)), p="(a)"),
        num("3", Ln((3**(n + 1) + 2**n) / (3**n + n**3)), p="(b)"),
        num("1", Ln(n * (log(n + 1) - log(n))), p="(c)"),
        num("1/2", Ln(sqrt(n) * (sqrt(n + 1) - sqrt(n))), p="(d)"),
    ],
    31: mc(["$+\\infty$ se $a>2$; $1$ se $a=2$; $0$ se $0<a<2$", "$+\\infty$ se $a>1$; $0$ se $0<a\\le1$",
            "$+\\infty$ se $a>2$; $0$ se $0<a\\le2$", "$\\frac a2$ per ogni $a$"], 0,
           chk=["Ln((3**n + n**2)/(2**n + n)) == oo", "Ln((2**n + n**2)/(2**n + n)) == 1", "Ln((Rational(3,2)**n + n**2)/(2**n + n)) == 0",
                "Ln((Rational(1,2)**n + n**2)/(2**n + n)) == 0"]),
    32: [
        vf("(a) Se $a_n\\to1$ e $b_n\\to+\\infty$, allora $a_n^{b_n}\\to1$.", "Falso: $\\bigl(1+\\frac1n\\bigr)^n\\to e$",
           ["Vero: $1$ elevato a qualunque numero fa $1$", "Vero, se $a_n>1$", "Falso: il limite è sempre $+\\infty$"], ["Ln((1+1/n)**n) == E"]),
        vf("(b) Se $a_n\\to\\frac12$ e $b_n\\to+\\infty$, allora $a_n^{b_n}\\to0$.", "Vero: è una forma determinata",
           ["Falso: è una forma indeterminata", "Falso: il limite è $\\frac12$", "Vero solo se $a_n=\\frac12$"], ["Ln((Rational(1,2)+1/n)**n) == 0"]),
        vf("(c) Se $\\frac{a_n}{b_n}\\to1$ e $b_n\\to+\\infty$, allora $a_n-b_n\\to0$.", "Falso: con $a_n=n+1$ e $b_n=n$ la differenza è $1$",
           ["Vero: $a_n$ e $b_n$ sono equivalenti", "Vero, perché $1-1=0$", "Falso: la differenza tende sempre a $+\\infty$"], ["Ln((n+1)/n) == 1"]),
        vf("(d) Se $a_n\\to0$, allora $\\frac{\\sin a_n}{a_n}\\to1$.", "Falso così: serve $a_n\\ne0$; con $a_n\\ne0$ è vero",
           ["Vero, sempre", "Falso: il limite è $0$", "Vero solo se $a_n>0$"], ["Ln(sin(1/n)*n) == 1"]),
    ],
}
