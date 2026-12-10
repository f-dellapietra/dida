# Risposte della Scheda 8 (L22-L24). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.


def L(f, x0, dir="+-"):
    return limit(f, x, x0, dir)


def T(f, n, x0=0):
    return series(f, x, x0, n + 1).removeO()


def vf(p, giusta, sbagliate, chk):
    return mc([giusta] + sbagliate, 0, chk=chk, p=p)


R = {
    # ---------------------------------------------------------------- Rolle, Lagrange, monotonia (L22)
    1: [
        num("1", sol(Eq(diff(x**2 + 2 * x, x), (8 - 0) / 2)).args[0], p="(a) $c=$"),
        num("1", (sol(Eq(diff(x**3 - x, x), (6 - 0) / 3)) & Interval.open(-1, 2)).args[0], p="(b) $c=$"),
        num("log(e-1)", sol(Eq(exp(x), E - 1)).args[0], p="(c) $c=$"),
        num("sqrt(3)", (sol(Eq(-1 / x**2, (Rational(1, 3) - 1) / 2)) & Interval.open(1, 3)).args[0], p="(d) $c=$"),
    ],
    2: [
        mc(["sì, $c=\\frac\\pi2$", "sì, $c=\\frac\\pi4$", "sì, $c=0$", "no"], 0,
           chk=["sin(0) == sin(pi)", "sol(Eq(cos(x), 0)) & Interval.open(0, pi) == FiniteSet(pi/2)"], p="(a)"),
        mc(["sì, $c=3$", "sì, $c=1$ e $c=5$", "sì, $c=\\frac52$", "no"], 0,
           chk=["(x**2-6*x+5).subs(x,1) == (x**2-6*x+5).subs(x,5) == 0", "sol(Eq(2*x-6, 0)) == FiniteSet(3)"], p="(b)"),
        mc(["no: non è derivabile in $0$, e infatti $f'$ non si annulla mai", "sì, $c=0$", "no: $f(-1)\\ne f(1)$", "no: non è continua in $0$"], 0,
           chk=["diff(cbrt(x**2), x).subs(x, Rational(1,8)) == Rational(4,3)", "limit(cbrt(x**2)/x, x, 0, '+') == oo"], p="(c)"),
    ],
    3: [
        mc(["$3^\\circ$C all'ora, per il teorema di Lagrange", "$9^\\circ$C all'ora, per il teorema di Lagrange",
            "$3^\\circ$C all'ora, per il teorema di Rolle", "nessuna velocità è garantita"], 0,
           chk=["Rational(21-12, 11-8) == 3"], p="Quale velocità di crescita è sicuramente raggiunta, e per quale teorema?"),
        mc(["$T$ continua su $[8,11]$ e derivabile in $]8,11[$", "$T$ crescente su $[8,11]$", "$T(8)=T(11)$",
            "$T$ derivabile due volte"], 0, chk=["True"], p="Quali ipotesi servono su $T$?"),
    ],
    4: [
        tup("(1,3)", [1, 3], p="(a) i punti di massimo e di minimo locale: (massimo, minimo) $=$",
            chk=["sol(Eq(diff(x**3-6*x**2+9*x+1, x), 0)) == FiniteSet(1, 3)", "diff(x**3-6*x**2+9*x+1, x, 2).subs(x,1) < 0"]),
        num("1/e", (x * exp(-x)).subs(x, 1), p="(b) il massimo assoluto:", chk=["sol(Eq(diff(x*exp(-x), x), 0)) == FiniteSet(1)"]),
        num("-2e", ((x**2 - 3) * exp(x)).subs(x, 1), p="(c) il minimo assoluto:",
            chk=["sol(Eq(diff((x**2-3)*exp(x), x), 0)) == FiniteSet(-3, 1)", "limit((x**2-3)*exp(x), x, -oo) == 0"]),
        num("-1/(2e)", (x**2 * log(x)).subs(x, exp(-Rational(1, 2))), p="(d) il minimo assoluto:",
            chk=["sol(Eq(diff(x**2*log(x), x), 0)) & Interval.open(0, oo) == FiniteSet(exp(-Rational(1,2)))"]),
        num("e", (x / log(x)).subs(x, E), p="(e) il valore del minimo locale:",
            chk=["sol(Eq(diff(x/log(x), x), 0)) & Interval.open(1, oo) == FiniteSet(E)"]),
        num("2pi+2", (x + 2 * cos(x)).subs(x, 2 * pi), p="(f) il massimo assoluto su $[0,2\\pi]$:",
            chk=["(pi/6 + sqrt(3)).n() < (2*pi + 2).n()", "sol(Eq(1-2*sin(x), 0)) & Interval(0, 2*pi) == FiniteSet(pi/6, 5*pi/6)"]),
    ],
    5: [
        mc(["$g'(x)=\\frac{x^4}{1+x^2}\\ge0$", "$g'(x)=\\frac1{1+x^2}-1\\le0$", "$g'(x)=\\frac{x^2}{1+x^2}$", "$g'(x)=\\frac{-x^4}{1+x^2}$"], 0,
           v=diff(atan(x) - x + x**3 / 3, x), val=["x**4/(1+x**2)", "1/(1+x**2)-1", "x**2/(1+x**2)", "-x**4/(1+x**2)"],
           p="(b) Con $g(x)=\\arctan x-x+\\frac{x^3}3$:"),
        mc(["$g(x)=2\\sqrt x+\\frac1x-3$, con $g(1)=0$ e $g'(x)=\\frac{x^{3/2}-1}{x^2}>0$ per $x>1$",
            "$g(x)=2\\sqrt x+\\frac1x-3$, con $g(1)=0$ e $g'(x)=\\frac1{\\sqrt x}+\\frac1{x^2}$",
            "$g(x)=2\\sqrt x-\\frac1x-3$, con $g(1)=0$", "$g(x)=2\\sqrt x+\\frac1x-3$, con $g(0)=0$"], 0,
           chk=["simplify(diff(2*sqrt(x)+1/x-3, x) - (x**Rational(3,2)-1)/x**2) == 0", "(2*sqrt(x)+1/x-3).subs(x,1) == 0"],
           p="(c) La funzione da studiare:"),
    ],
    6: [
        num("1", len(real_roots(x**5 + 2 * x + 1)), p="(a) numero di soluzioni reali:"),
        num("2", 2, p="(b) numero di soluzioni:",
            chk=["3 - 3*log(3) < 0", "sol(Eq(diff(exp(x)-3*x, x), 0)) == FiniteSet(log(3))", "limit(exp(x)-3*x, x, oo) == oo", "limit(exp(x)-3*x, x, -oo) == oo"]),
        num("3", len(real_roots(x**3 - 3 * x - 1)), p="(c) numero di soluzioni per $k=1$:"),
        num("2", len(set(real_roots(x**3 - 3 * x - 2))), p="(c) per $k=2$:"),
        num("1", len(real_roots(x**3 - 3 * x - 5)), p="(c) per $k=5$:"),
    ],
    7: mc(["$-\\frac\\pi2$", "$\\frac\\pi2$", "$0$", "dipende da $x$"], 0, v=atan(-1) + atan(-1),
          val=["-pi/2", "pi/2", "0", "x"], chk=["simplify(diff(atan(x)+atan(1/x), x)) == 0"], p="Per $x<0$ la somma vale"),
    # ---------------------------------------------------------------- de l'Hôpital (L23)
    8: [
        num("3", L((exp(3 * x) - 1) / sin(x), 0), p="(a)"),
        num("3", L((x**3 - 1) / log(x), 1), p="(b)"),
        num("0", L(log(x) / sqrt(x), oo), p="(c)"),
        num("0", L(x**3 / exp(2 * x), oo), p="(d)"),
        num("1/2", L((1 - cos(x)) / (x * sin(x)), 0), p="(e)"),
        num("0", L(x**2 * log(x), 0, "+"), p="(f)"),
    ],
    9: [
        mc(["$\\frac13$", "$0$", "$1$", "$-\\frac13$"], 0, v=L((x - atan(x)) / x**3, 0), val=["Rational(1,3)", "0", "1", "-Rational(1,3)"], p="(a)"),
        mc(["$\\frac13$", "$\\frac16$", "$0$", "$+\\infty$"], 0, v=L((exp(x) - exp(-x) - 2 * x) / x**3, 0), val=["Rational(1,3)", "Rational(1,6)", "0", "oo"], p="(b)"),
        mc(["$1$", "$0$", "$e$", "non esiste"], 0, v=L(x**x, 0, "+"), val=["1", "0", "E", "nan"], p="(c)"),
        mc(["$1$", "$0$", "$\\frac\\pi2$", "$+\\infty$"], 0, v=L(x * (pi / 2 - atan(x)), oo), val=["1", "0", "pi/2", "oo"], p="(d)"),
        mc(["$0$", "$1$", "$\\frac12$", "$+\\infty$"], 0, v=L(1 / sin(x) - 1 / x, 0), val=["0", "1", "Rational(1,2)", "oo"], p="(e)"),
    ],
    10: [
        num("3", L((3 * x - cos(x)) / (x + sin(x)), oo), p="(a) il limite:"),
        mc(["il rapporto delle derivate $\\frac{3+\\sin x}{1+\\cos x}$ non ha limite", "la forma non è indeterminata",
            "le funzioni non sono derivabili", "il rapporto delle derivate tende a $3$ ma più lentamente"], 0,
           chk=["(3+sin(x))/(1+cos(x)) != 3"], p="(a) perché de l'Hôpital non aiuta:"),
        num("0", L(sin(x) / (x + 1), 0), p="(b) il limite giusto:"),
    ],
    # ---------------------------------------------------------------- convessità (L23)
    11: [
        fin("{2}", sol(Eq(diff(x**3 - 6 * x**2 + 1, x, 2), 0)), p="(a) i punti di flesso:"),
        fin("{0, 2}", sol(Eq(diff(x**4 - 4 * x**3, x, 2), 0)), p="(b)"),
        fin("{2}", sol(Eq(diff(x * exp(-x), x, 2), 0)), p="(c)"),
        fin("{0}", sol(Eq(diff(atan(x), x, 2), 0)), p="(d)"),
        fin("{-1/sqrt(3), 1/sqrt(3)}", sol(Eq(diff(1 / (1 + x**2), x, 2), 0)), p="(e)"),
    ],
    12: [
        vf("(a) Se $f''(x_0)=0$, in $x_0$ c'è un flesso.", "Falso: $x^4$ ha $f''(0)=0$ ed è convessa",
           ["Vero: è la definizione di flesso", "Vero, se $f$ è un polinomio", "Falso: in un flesso $f''$ non è definita"],
           ["diff(x**4, x, 2).subs(x, 0) == 0", "sol(diff(x**4, x, 2) < 0) == EmptySet"]),
        vf("(b) $x^5$ ha un flesso in $0$.", "Vero: $f''=20x^3$ cambia segno in $0$",
           ["Falso: $f''(0)=0$ ma $f'''(0)=0$", "Falso: $0$ è un punto di minimo", "Vero: $f'(0)=0$"],
           ["diff(x**5, x, 2) == 20*x**3"]),
        vf("(c) $|x|$ è convessa su $\\mathbb R$.", "Vero: il grafico non sta mai sopra le corde",
           ["Falso: non è derivabile in $0$", "Vero: $f''(x)\\ge0$ per ogni $x$", "Falso: è concava per $x<0$"], ["True"]),
        vf("(d) Se $f''\\ge0$ su $\\mathbb R$ e $f'(0)=0$, allora $0$ è un punto di minimo assoluto.",
           "Vero: $f'$ è crescente, quindi $f'\\le0$ prima di $0$ e $f'\\ge0$ dopo",
           ["Falso: potrebbe essere un flesso", "Falso: è solo un minimo locale", "Vero, ma solo se $f''(0)>0$"], ["True"]),
    ],
    13: [
        ins("[0, +inf[", Interval(0, oo), p="i valori di $a$ per cui $f$ è convessa su $\\mathbb R$:",
            chk=["sol(12*x**2 >= 0) == Reals", "sol(12*x**2 + 2*Rational(-1,10) >= 0) != Reals", "sol(12*x**2 + 2*Rational(1,10) >= 0) == Reals"]),
        fin("{-1, 1}", sol(Eq(diff(x**4 - 6 * x**2, x, 2), 0)), p="per $a=-6$, i punti di flesso:"),
    ],
    # ---------------------------------------------------------------- studio di funzione (L23)
    14: [
        mc(["massimo locale $4$ in $0$, minimo locale $0$ in $2$, flesso in $(1,2)$", "massimo locale $4$ in $0$, minimo locale $0$ in $2$, nessun flesso",
            "minimo locale $4$ in $0$, massimo locale $0$ in $2$", "massimo assoluto $4$ in $0$"], 0,
           chk=["sol(Eq(diff(x**3-3*x**2+4, x), 0)) == FiniteSet(0, 2)", "(x**3-3*x**2+4).subs(x, 1) == 2",
                "sol(Eq(diff(x**3-3*x**2+4, x, 2), 0)) == FiniteSet(1)"], p="(a)"),
        mc(["minimo assoluto $-\\frac14$ in $-1$; asintoti $x=1$ e $y=0$", "minimo assoluto $-\\frac14$ in $-1$; asintoti $x=1$ e $y=1$",
            "massimo assoluto $-\\frac14$ in $-1$; asintoto $x=1$", "nessun estremo; asintoti $x=1$ e $y=0$"], 0,
           chk=["(x/(x-1)**2).subs(x, -1) == -Rational(1,4)", "limit(x/(x-1)**2, x, oo) == 0", "limit(x/(x-1)**2, x, 1) == oo"], p="(b)"),
        mc(["minimo locale $e$ in $1$; asintoti $x=0$ e, a sinistra, $y=0$", "minimo assoluto $e$ in $1$; asintoto $y=0$ da entrambi i lati",
            "massimo locale $e$ in $1$; asintoto $x=0$", "minimo locale $e$ in $1$; asintoto obliquo $y=x$"], 0,
           chk=["sol(Eq(diff(exp(x)/x, x), 0)) == FiniteSet(1)", "limit(exp(x)/x, x, -oo) == 0", "limit(exp(x)/x**2, x, oo) == oo"], p="(c)"),
        mc(["$y=x-\\pi$ per $x\\to+\\infty$ e $y=x+\\pi$ per $x\\to-\\infty$", "$y=x+\\pi$ per $x\\to+\\infty$ e $y=x-\\pi$ per $x\\to-\\infty$",
            "$y=x-\\frac\\pi2$ da entrambi i lati", "non ha asintoti obliqui"], 0,
           chk=["limit(x-2*atan(x)-x, x, oo) == -pi", "limit(x-2*atan(x)-x, x, -oo) == pi"], p="(d) gli asintoti obliqui:"),
    ],
    15: [
        num("1", 1, p="il punto di minimo locale:",
            chk=["simplify(diff(x*exp(1/x), x) - (x-1)*exp(1/x)/x) == 0", "diff(x*exp(1/x), x, 2).subs(x, 1) > 0"]),
        num("e", (x * exp(1 / x)).subs(x, 1), p="il minimo locale:"),
        expr("x+1", x + limit(x * exp(1 / x) - x, x, oo), p="l'asintoto obliquo: $y=$",
             chk=["limit(x*exp(1/x)/x, x, oo) == 1", "limit(x*exp(1/x) - x, x, -oo) == 1"]),
    ],
    16: [
        mc(["due", "una", "nessuna", "tre"], 0, chk=["(log(x)-x+2).subs(x, 1) == 1", "nsolve(log(x)-x+2, x, 0.15) < 1", "nsolve(log(x)-x+2, x, 3.1) > 1"],
           p="Quante soluzioni ha l'equazione?"),
        mc(["una in $]e^{-2},1[$ e una in $]1,e^2[$", "una in $]0,e^{-2}[$ e una in $]1,e^2[$", "una in $]1,e[$ e una in $]e,e^2[$",
            "una sola, in $]1,e^2[$"], 0,
           chk=["(log(x)-x+2).subs(x, exp(-2)) < 0", "(log(x)-x+2).subs(x, exp(2)) < 0", "(log(x)-x+2).subs(x, E) > 0"],
           p="Dove sono?"),
    ],
    # ---------------------------------------------------------------- infinitesimi (L24)
    17: [
        expr("2x^3", 2 * x**3, p="(a) l'infinitesimo equivalente:", chk=["limit((2*x**3-x**4)/(2*x**3), x, 0) == 1"]),
        expr("x^2", x**2, p="(b)", chk=["limit(sin(x**2)/x**2, x, 0) == 1"]),
        expr("x^3/2", x**3 / 2, p="(c)", chk=["limit((tan(x)-sin(x))/(x**3/2), x, 0) == 1"]),
        expr("3x^2/2", 3 * x**2 / 2, p="(d)", chk=["limit((exp(x**2)-cos(x))/(3*x**2/2), x, 0) == 1"]),
        expr("-9x^2/2", -9 * x**2 / 2, p="(e)", chk=["limit((log(1+3*x)-3*x)/(-9*x**2/2), x, 0) == 1"]),
        expr("-x^2/2", -x**2 / 2, p="(f)", chk=["limit((sqrt(1+2*x)-1-x)/(-x**2/2), x, 0) == 1"]),
    ],
    18: [
        mc(["$\\frac23$", "$\\frac32$", "$0$", "$1$"], 0, v=L((sin(2 * x) + x**3) / (tan(3 * x) - x**2), 0), val=["Rational(2,3)", "Rational(3,2)", "0", "1"], p="(a)"),
        mc(["$\\frac12$", "$0$", "$1$", "$+\\infty$"], 0, v=L((1 - cos(x)) / (x**2 + x**3), 0), val=["Rational(1,2)", "0", "1", "oo"], p="(b)"),
        mc(["$\\frac15$", "$5$", "$\\frac45$", "$1$"], 0, v=L((exp(x) - 1 + 4 * x**2) / log(1 + 5 * x), 0), val=["Rational(1,5)", "5", "Rational(4,5)", "1"], p="(c)"),
        mc(["$0$", "$1$", "$\\frac23$", "$+\\infty$"], 0, v=L((x**3 + 2**x) / (3**x + x**5), oo), val=["0", "1", "Rational(2,3)", "oo"], p="(d)"),
        mc(["$1$", "$0$", "$2$", "$+\\infty$"], 0, v=L((sqrt(x) + x) / (x + log(x)), oo), val=["1", "0", "2", "oo"], p="(e)"),
    ],
    19: [
        vf("(a) $o(x^3)\\cdot o(x^2)=o(x^5)$", "Vero", ["Falso: è $o(x^6)$", "Falso: è $o(x^3)$", "Falso: è $o(x^2)$"], ["True"]),
        vf("(b) $x^2+o(x)=o(x)$", "Vero: $x^2=o(x)$", ["Falso: è $o(x^2)$", "Falso: è $x^2+o(x)$ e non si semplifica", "Falso: è $\\sim x^2$"],
           ["limit(x**2/x, x, 0) == 0"]),
        vf("(c) $\\bigl(x+o(x)\\bigr)^2=x^2+o(x^2)$", "Vero", ["Falso: è $x^2+o(x)$", "Falso: è $x^2+2x\\,o(x)$ e non si semplifica",
                                                            "Falso: è $o(x^2)$"], ["True"]),
        vf("(e) se $f\\sim x$ e $g\\sim x$, allora $f-g\\sim0$", "Falso: \"$\\sim0$\" non ha senso; si sa solo che $f-g=o(x)$",
           ["Vero: si sottraggono gli equivalenti", "Vero, perché $x-x=0$", "Falso: $f-g\\sim2x$"],
           ["limit(((x+x**2)-(x+x**3))/x, x, 0) == 0"]),
    ],
    # ---------------------------------------------------------------- Taylor (L24)
    20: [
        expr("1-x+x^2/2-x^3/6+x^4/24", T(exp(-x), 4), p="(a)"),
        expr("2x-4x^3/3+4x^5/15", T(sin(2 * x), 5), p="(b)"),
        expr("-x-x^2/2-x^3/3", T(log(1 - x), 3), p="(c)", punti=[-0.9, -0.5, -0.2, 0.1, 0.3, 0.6]),
        expr("1+x+x^2+x^3+x^4", T(1 / (1 - x), 4), p="(d)"),
        expr("1-x^4/2+x^8/24", T(cos(x**2), 8), p="(e)"),
        expr("x+x^2+x^3/2", T(x * exp(x), 3), p="(f)"),
    ],
    21: [
        mc(["$e+e(x-1)+\\frac e2(x-1)^2$", "$1+x+\\frac{x^2}2$", "$e+e(x-1)+e(x-1)^2$", "$e+(x-1)+\\frac12(x-1)^2$"], 0,
           v=T(exp(x), 2, 1), val=["E+E*(x-1)+E/2*(x-1)**2", "1+x+x**2/2", "E+E*(x-1)+E*(x-1)**2", "E+(x-1)+(x-1)**2/2"], p="(a)"),
        mc(["$\\frac12-\\frac{x-2}4+\\frac{(x-2)^2}8-\\frac{(x-2)^3}{16}$", "$\\frac12+\\frac{x-2}4+\\frac{(x-2)^2}8+\\frac{(x-2)^3}{16}$",
            "$\\frac12-\\frac{x-2}2+\\frac{(x-2)^2}2-\\frac{(x-2)^3}2$", "$\\frac12-\\frac{x-2}4+\\frac{(x-2)^2}4-\\frac{(x-2)^3}{8}$"], 0,
           v=T(1 / x, 3, 2), val=["1/2-(x-2)/4+(x-2)**2/8-(x-2)**3/16", "1/2+(x-2)/4+(x-2)**2/8+(x-2)**3/16",
                                   "1/2-(x-2)/2+(x-2)**2/2-(x-2)**3/2", "1/2-(x-2)/4+(x-2)**2/4-(x-2)**3/8"], p="(b)"),
        mc(["$1-\\frac12\\bigl(x-\\frac\\pi2\\bigr)^2+\\frac1{24}\\bigl(x-\\frac\\pi2\\bigr)^4$", "$x-\\frac{x^3}6$",
            "$\\bigl(x-\\frac\\pi2\\bigr)-\\frac16\\bigl(x-\\frac\\pi2\\bigr)^3$", "$1+\\frac12\\bigl(x-\\frac\\pi2\\bigr)^2+\\frac1{24}\\bigl(x-\\frac\\pi2\\bigr)^4$"], 0,
           v=T(sin(x), 4, pi / 2), val=["1-(x-pi/2)**2/2+(x-pi/2)**4/24", "x-x**3/6", "(x-pi/2)-(x-pi/2)**3/6", "1+(x-pi/2)**2/2+(x-pi/2)**4/24"], p="(c)"),
        mc(["il polinomio stesso, $x^3$, scritto in potenze di $x-1$", "$1+3(x-1)$: i termini successivi sono nulli",
            "$x^3-1$", "un polinomio diverso da $x^3$"], 0, chk=["expand(T(x**3, 3, 1)) == x**3"], p="(d) Che cosa si ottiene?"),
    ],
    22: [
        expr("x+x^2+x^3/3", T(exp(x) * sin(x), 3), p="(a)"),
        expr("1+x+x^2/2", T(exp(sin(x)), 3), p="(b)"),
        expr("1+x^2/2-x^4/8", T(sqrt(1 + x**2), 4), p="(c)"),
        expr("-x^2/2-x^4/12", T(log(cos(x)), 4), p="(d)", punti=[-1.3, -0.9, -0.4, 0.2, 0.7, 1.1]),
    ],
    23: [
        mc(["$\\frac16$", "$\\frac12$", "$0$", "$1$"], 0, v=L((exp(x) - 1 - x - x**2 / 2) / x**3, 0), val=["Rational(1,6)", "Rational(1,2)", "0", "1"], p="(a)"),
        mc(["$\\frac1{120}$", "$\\frac16$", "$0$", "$-\\frac1{120}$"], 0, v=L((sin(x) - x + x**3 / 6) / x**5, 0), val=["Rational(1,120)", "Rational(1,6)", "0", "-Rational(1,120)"], p="(b)"),
        mc(["$-\\frac12$", "$\\frac12$", "$1$", "$-2$"], 0, v=L((x - sin(x)) / (x - tan(x)), 0), val=["-Rational(1,2)", "Rational(1,2)", "1", "-2"], p="(c)"),
        mc(["$-\\frac12$", "$0$", "$\\frac12$", "$-1$"], 0, v=L((log(1 + x) - sin(x)) / x**2, 0), val=["-Rational(1,2)", "0", "Rational(1,2)", "-1"], p="(d)"),
        mc(["$\\frac1{24}$", "$0$", "$\\frac12$", "$-\\frac1{24}$"], 0, v=L((cos(x) - 1 + x**2 / 2) / (x**2 * sin(x)**2), 0), val=["Rational(1,24)", "0", "Rational(1,2)", "-Rational(1,24)"], p="(e)"),
        mc(["$2$", "$\\frac12$", "$1$", "$4$"], 0, v=L((exp(x**2) - 1 - x**2) / (1 - cos(x))**2, 0), val=["2", "Rational(1,2)", "1", "4"], p="(f)"),
    ],
    24: [
        mc(["$\\frac12$", "$0$", "$1$", "$+\\infty$"], 0, v=L(x**2 * (1 - cos(1 / x)), oo), val=["Rational(1,2)", "0", "1", "oo"], p="(a)"),
        mc(["$\\frac12$", "$0$", "$1$", "$-\\frac12$"], 0, v=L(x - x**2 * log(1 + 1 / x), oo), val=["Rational(1,2)", "0", "1", "-Rational(1,2)"], p="(b)"),
    ],
    25: [
        tup("(1, -1/2)", [1, -Rational(1, 2)], p="$(a,b)=$",
            chk=["solve([diff(series(log(1+x)-a*x-b*x**2, x, 0, 4).removeO(), x).subs(x,0), diff(series(log(1+x)-a*x-b*x**2, x, 0, 4).removeO(), x, 2).subs(x,0)], [a, b]) == {a: 1, b: -Rational(1,2)}"]),
        num("1/3", L((log(1 + x) - x + x**2 / 2) / x**3, 0), p="il limite:"),
    ],
    26: [
        mc(["$0{,}905$", "$0{,}9$", "$0{,}9048$", "$1{,}105$"], 0, v=T(exp(x), 2).subs(x, -Rational(1, 10)),
           val=["Rational(905,1000)", "Rational(9,10)", "Rational(9048,10000)", "Rational(1105,1000)"], p="(a)"),
        mc(["$0{,}182\\overline6$", "$0{,}18$", "$0{,}1823$", "$0{,}2$"], 0, v=T(log(1 + x), 3).subs(x, Rational(1, 5)),
           val=["Rational(548,3000)", "Rational(18,100)", "Rational(1823,10000)", "Rational(2,10)"], p="(b)"),
        mc(["$0{,}955$ e $0{,}9553375$", "$0{,}955$ e $0{,}955$", "$0{,}91$ e $0{,}9553375$", "$1{,}045$ e $1{,}0453375$"], 0,
           chk=["T(cos(x), 2).subs(x, Rational(3,10)) == Rational(955,1000)", "T(cos(x), 4).subs(x, Rational(3,10)) == Rational(9553375,10000000)"],
           p="(c) con l'ordine $2$ e con l'ordine $4$:"),
    ],
    # ---------------------------------------------------------------- estremi con la derivata seconda (L24)
    27: [
        num("1", 1, p="(a) il punto di minimo locale:", chk=["diff(x**3-3*x, x).subs(x,1) == 0", "diff(x**3-3*x, x, 2).subs(x,1) > 0"]),
        num("-1/(2e)", (x**2 * log(x)).subs(x, exp(-Rational(1, 2))), p="(b) il valore del minimo:"),
        num("-2", (x + 1 / x).subs(x, -1), p="(c) il valore del massimo locale:", chk=["diff(x+1/x, x, 2).subs(x,-1) < 0"]),
        num("sqrt(2)", (sin(x) + cos(x)).subs(x, pi / 4), p="(d) il valore del massimo:", chk=["diff(sin(x)+cos(x), x, 2).subs(x, pi/4) < 0"]),
    ],
    28: [
        mc(["minimo", "massimo", "né massimo né minimo"], 0, chk=["T(x*sin(x), 3) == x**2"], p="(a) $x\\sin x$"),
        mc(["minimo", "massimo", "né massimo né minimo"], 0, chk=["T(exp(x)+exp(-x)-x**2, 4) == 2 + x**4/12"], p="(b) $e^x+e^{-x}-x^2$"),
        mc(["né massimo né minimo", "minimo", "massimo"], 0, chk=["T(sin(x)-x, 3) == -x**3/6"], p="(c) $\\sin x-x$"),
    ],
    # ---------------------------------------------------------------- riepilogo
    29: num("log(2/3)", L((2**x - 3**x) / x, 0), p="il limite:"),
    30: mc(["$\\frac{x^3}3$, ordine $3$", "$\\frac{x^2}2$, ordine $2$", "$-\\frac{x^3}3$, ordine $3$", "$\\frac{x^3}6$, ordine $3$"], 0,
           chk=["limit((log(1+x)-x+x**2/2)/(x**3/3), x, 0) == 1", "limit((log(1+x)-x+x**2/2)/x**2, x, 0) == 0"],
           p="(b) infinitesimo equivalente e ordine:"),
}
