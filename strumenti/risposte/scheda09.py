# Risposte della Scheda 9 (L25-L27). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.


def prim(opz_latex, opz_sympy, f, p=None):
    """Scelta multipla fra primitive: la derivata della prima opzione deve essere f, quella delle altre no."""
    return mc(opz_latex, 0, v=f, val=[diff(g, x) for g in opz_sympy], p=p)


def prim_s(r, f, p=None):
    """Primitiva scritta: si controlla che la derivata di r sia f (a meno della costante)."""
    return expr(r, integrate(f, x), cost=True, p=p, chk=[])


R = {
    # ---------------------------------------------------------------- L25
    1: [
        mc(["$\\frac7{32}$", "$\\frac{15}{32}$", "$\\frac13$", "$\\frac9{32}$"], 0,
           v=sum(Rational(i, 4) ** 2 for i in range(4)) / 4, val=["Rational(7,32)", "Rational(15,32)", "Rational(1,3)", "Rational(9,32)"],
           p="la somma inferiore $s=$"),
        mc(["$\\frac{15}{32}$", "$\\frac7{32}$", "$\\frac13$", "$\\frac12$"], 0,
           v=sum(Rational(i, 4) ** 2 for i in range(1, 5)) / 4, val=["Rational(15,32)", "Rational(7,32)", "Rational(1,3)", "Rational(1,2)"],
           p="la somma superiore $S=$"),
    ],
    2: [
        num("6", integrate(3 * x**2 - 2 * x + 1, (x, 0, 2)), p="(a)"),
        num("1", integrate(1 / x, (x, 1, E)), p="(b)"),
        num("2", integrate(sin(x), (x, 0, pi)), p="(c)"),
        num("e-1", integrate(exp(x), (x, 0, 1)), p="(d)"),
        num("14/3", integrate(sqrt(x), (x, 1, 4)), p="(e)"),
    ],
    3: [
        mc(["$3$", "$9$", "$1$", "$\\frac32$"], 0, v=integrate(x**2, (x, 0, 3)) / 3, val=["3", "9", "1", "Rational(3,2)"],
           p="(a) il valor medio:"),
        mc(["$c=\\sqrt3$", "$c=\\frac32$", "$c=3$", "$c=9$"], 0, v=sqrt(3), val=["sqrt(3)", "Rational(3,2)", "3", "9"],
           chk=["sol(Eq(x**2, integrate(x**2, (x, 0, 3))/3)) & Interval(0, 3) == FiniteSet(sqrt(3))"], p="(a) il punto:"),
        mc(["$\\frac2\\pi$", "$2$", "$\\frac1\\pi$", "$0$"], 0, v=integrate(sin(x), (x, 0, pi)) / pi,
           val=["2/pi", "2", "1/pi", "0"], p="(b) il valor medio:"),
    ],
    4: [
        expr("e^(-x^2)", diff(integrate(exp(-t**2), (t, 0, x)), x), p="(a) $F'(x)=$"),
        expr("4x log(x)", diff(integrate(log(t), (t, 1, x**2)), x), p="(b) $G'(x)=$"),
        expr("0", diff(integrate(1 / t, (t, x, 2 * x)), x), p="(c) $H'(x)=$"),
    ],
    5: [
        mc(["$0$", "$e$", "$\\frac e2$", "$1$"], 0, v=integrate(x**3 * exp(x**2), (x, -1, 1)), val=["0", "E", "E/2", "1"], p="(a)"),
        mc(["$0$", "$2$", "$4$", "$-2$"], 0, v=integrate(sin(x), (x, 0, 2 * pi)), val=["0", "2", "4", "-2"], p="(b)"),
        mc(["è maggiore $\\int_0^1x^2\\,dx$", "è maggiore $\\int_0^1x^3\\,dx$", "sono uguali", "non si può dire senza calcolarli"], 0,
           chk=["integrate(x**2, (x, 0, 1)) > integrate(x**3, (x, 0, 1))"], p="(c)"),
    ],
    6: [
        num("5/2", integrate(Abs(x), (x, -1, 2)), p="(a)"),
        num("4", integrate(Abs(sin(x)), (x, 0, 2 * pi)), p="(b)"),
    ],
    7: mc(["massimo locale in $-1$, minimo locale in $1$", "minimo locale in $-1$, massimo locale in $1$",
           "minimo locale in $-1$ e in $1$", "un solo punto critico, in $1$"], 0,
          chk=["sol(Eq((x**2-1)*exp(-x), 0)) == FiniteSet(-1, 1)",
               "all(((x**2-1)*exp(-x)).subs(x, q) > 0 for q in (-2, 2))", "((x**2-1)*exp(-x)).subs(x, 0) < 0"]),
    # ---------------------------------------------------------------- L26
    8: [
        prim(["$\\frac{x^4}4-2\\log|x|+e^x+c$", "$\\frac{x^4}4+\\frac2{x^2}+e^x+c$", "$3x^2+\\frac2{x^2}+e^x+c$", "$\\frac{x^4}4-2\\log|x|+xe^x+c$"],
             [x**4 / 4 - 2 * log(x) + exp(x), x**4 / 4 + 2 / x**2 + exp(x), 3 * x**2 + 2 / x**2 + exp(x), x**4 / 4 - 2 * log(x) + x * exp(x)],
             x**3 - 2 / x + exp(x), p="(a)"),
        prim(["$3\\sin x+2\\cos x+c$", "$3\\sin x-2\\cos x+c$", "$-3\\sin x+2\\cos x+c$", "$-3\\sin x-2\\cos x+c$"],
             [3 * sin(x) + 2 * cos(x), 3 * sin(x) - 2 * cos(x), -3 * sin(x) + 2 * cos(x), -3 * sin(x) - 2 * cos(x)],
             3 * cos(x) - 2 * sin(x), p="(b)"),
        prim(["$\\arctan x+c$", "$\\log(1+x^2)+c$", "$x+\\frac{x^3}3+c$", "$-\\frac{1}{(1+x^2)^2}+c$"],
             [atan(x), log(1 + x**2), x + x**3 / 3, -1 / (1 + x**2)**2], 1 / (1 + x**2), p="(c)"),
        prim(["$\\frac23x^{3/2}+2\\sqrt x+c$", "$\\frac32x^{3/2}+2\\sqrt x+c$", "$\\frac23x^{3/2}+\\frac12\\sqrt x+c$", "$\\frac1{2\\sqrt x}-\\frac1{2x\\sqrt x}+c$"],
             [Rational(2, 3) * x**Rational(3, 2) + 2 * sqrt(x), Rational(3, 2) * x**Rational(3, 2) + 2 * sqrt(x),
              Rational(2, 3) * x**Rational(3, 2) + sqrt(x) / 2, 1 / (2 * sqrt(x)) - 1 / (2 * x * sqrt(x))],
             sqrt(x) + 1 / sqrt(x), p="(d)"),
        prim(["$\\tan x+c$", "$-\\tan x+c$", "$\\frac1{\\cos x}+c$", "$\\log|\\cos x|+c$"],
             [tan(x), -tan(x), 1 / cos(x), log(cos(x))], 1 / cos(x)**2, p="(e)"),
    ],
    9: [
        prim_s("e^(x^2)", 2 * x * exp(x**2), p="(a)"),
        prim_s("sin(x)^4/4", cos(x) * sin(x)**3, p="(b)"),
        prim_s("log(x^2+1)/2", x / (x**2 + 1), p="(c)"),
        prim_s("log(x)^2/2", log(x) / x, p="(d)"),
        prim_s("e^(3x)/3", exp(3 * x), p="(e)"),
        prim_s("-log(|cos(x)|)", tan(x), p="(f)"),
    ],
    10: [
        mc(["$\\frac{15}8$", "$\\frac{15}4$", "$4$", "$\\frac{15}2$"], 0, v=integrate(x * (1 + x**2)**3, (x, 0, 1)),
           val=["Rational(15,8)", "Rational(15,4)", "4", "Rational(15,2)"], p="(a)"),
        mc(["$\\frac13$", "$-\\frac13$", "$1$", "$\\frac23$"], 0, v=integrate(sin(x) * cos(x)**2, (x, 0, pi / 2)),
           val=["Rational(1,3)", "-Rational(1,3)", "1", "Rational(2,3)"], p="(b)"),
        mc(["$\\frac13$", "$\\frac12$", "$1$", "$\\frac e3$"], 0, v=integrate(log(x)**2 / x, (x, 1, E)),
           val=["Rational(1,3)", "Rational(1,2)", "1", "E/3"], p="(c)"),
    ],
    11: [
        num("4-2log(3)", integrate(1 / (1 + sqrt(x)), (x, 0, 4)), p="(a)"),
        num("2log(2)", integrate(1 / (x + sqrt(x)), (x, 1, 9)), p="(b)"),
    ],
    12: [
        prim(["$x\\sin x+\\cos x+c$", "$x\\sin x-\\cos x+c$", "$\\frac{x^2}2\\sin x+c$", "$-x\\sin x+\\cos x+c$"],
             [x * sin(x) + cos(x), x * sin(x) - cos(x), x**2 / 2 * sin(x), -x * sin(x) + cos(x)], x * cos(x), p="(a)"),
        prim(["$-(x+1)e^{-x}+c$", "$(x+1)e^{-x}+c$", "$(1-x)e^{-x}+c$", "$-\\frac{x^2}2e^{-x}+c$"],
             [-(x + 1) * exp(-x), (x + 1) * exp(-x), (1 - x) * exp(-x), -x**2 / 2 * exp(-x)], x * exp(-x), p="(b)"),
        prim(["$x\\arctan x-\\frac12\\log(1+x^2)+c$", "$x\\arctan x+\\frac12\\log(1+x^2)+c$", "$\\frac1{1+x^2}+c$", "$x\\arctan x-\\frac{x^2}{2(1+x^2)}+c$"],
             [x * atan(x) - log(1 + x**2) / 2, x * atan(x) + log(1 + x**2) / 2, 1 / (1 + x**2), x * atan(x) - x**2 / (2 * (1 + x**2))],
             atan(x), p="(c)"),
        prim(["$-x^2\\cos x+2x\\sin x+2\\cos x+c$", "$-x^2\\cos x+2x\\sin x-2\\cos x+c$", "$x^2\\cos x-2x\\sin x+c$", "$-x^2\\cos x-2x\\sin x+2\\cos x+c$"],
             [-x**2 * cos(x) + 2 * x * sin(x) + 2 * cos(x), -x**2 * cos(x) + 2 * x * sin(x) - 2 * cos(x),
              x**2 * cos(x) - 2 * x * sin(x), -x**2 * cos(x) - 2 * x * sin(x) + 2 * cos(x)], x**2 * sin(x), p="(d)"),
        prim(["$x\\log^2x-2x\\log x+2x+c$", "$x\\log^2x-2x\\log x+c$", "$\\frac{\\log^3x}3+c$", "$x\\log^2x+2x\\log x-2x+c$"],
             [x * log(x)**2 - 2 * x * log(x) + 2 * x, x * log(x)**2 - 2 * x * log(x), log(x)**3 / 3, x * log(x)**2 + 2 * x * log(x) - 2 * x],
             log(x)**2, p="(e)"),
    ],
    13: [
        num("(e^2+1)/4", integrate(x * exp(2 * x), (x, 0, 1)), p="(a)"),
        num("(e^2+1)/4", integrate(x * log(x), (x, 1, E)), p="(b)"),
    ],
    14: [
        prim(["$\\frac{e^x(\\sin x+\\cos x)}2+c$", "$\\frac{e^x(\\sin x-\\cos x)}2+c$", "$e^x\\sin x+c$", "$e^x(\\sin x+\\cos x)+c$"],
             [exp(x) * (sin(x) + cos(x)) / 2, exp(x) * (sin(x) - cos(x)) / 2, exp(x) * sin(x), exp(x) * (sin(x) + cos(x))],
             exp(x) * cos(x), p="(a)"),
        mc(["$\\frac{e^\\pi+1}2$", "$\\frac{e^\\pi-1}2$", "$e^\\pi+1$", "$0$"], 0, v=integrate(exp(x) * sin(x), (x, 0, pi)),
           val=["(exp(pi)+1)/2", "(exp(pi)-1)/2", "exp(pi)+1", "0"], p="(b)"),
    ],
    15: [
        prim_s("atan(x^2)/2", x / (1 + x**4), p="(a)"),
        prim_s("-cos(log(x))", sin(log(x)) / x, p="(b)"),
        prim_s("2/5 (x+1)^(5/2) - 2/3 (x+1)^(3/2)", x * sqrt(x + 1), p="(c)"),
    ],
    # ---------------------------------------------------------------- L27
    16: [
        prim_s("log(x^2+3x+5)", (2 * x + 3) / (x**2 + 3 * x + 5), p="(a)"),
        prim_s("-1/(x-2)", 1 / (x - 2)**2, p="(b)"),
        prim_s("x-atan(x)", x**2 / (x**2 + 1), p="(c)"),
    ],
    17: [
        prim(["$2\\log|x-1|-\\log|x+2|+c$", "$\\log|x-1|-2\\log|x+2|+c$", "$2\\log|x-1|+\\log|x+2|+c$", "$\\log|x^2+x-2|+c$"],
             [2 * log(x - 1) - log(x + 2), log(x - 1) - 2 * log(x + 2), 2 * log(x - 1) + log(x + 2), log(x**2 + x - 2)],
             (x + 5) / (x**2 + x - 2), p="(a)"),
        mc(["$\\log\\frac{16}5$", "$\\log\\frac5{16}$", "$2\\log2$", "$\\log\\frac45$"], 0,
           v=integrate((x + 5) / (x**2 + x - 2), (x, 2, 3)), val=["log(Rational(16,5))", "log(Rational(5,16))", "2*log(2)", "log(Rational(4,5))"],
           p="(b)"),
    ],
    18: [
        prim_s("log(|x-2|) - 2/(x-2)", x / (x**2 - 4 * x + 4), p="(a)"),
        prim_s("atan((x+1)/2)/2", 1 / (x**2 + 2 * x + 5), p="(b)"),
        prim_s("log(x^2+4)/2 + atan(x/2)/2", (x + 1) / (x**2 + 4), p="(c)"),
    ],
    19: prim(["$\\frac{x^3}3+x^2+4x+9\\log|x-2|+c$", "$\\frac{x^3}3+x^2+4x-9\\log|x-2|+c$", "$\\frac{x^3}3+x^2+4x+\\log|x-2|+c$",
              "$\\frac{x^3}3-x^2+4x+9\\log|x-2|+c$"],
             [x**3 / 3 + x**2 + 4 * x + 9 * log(x - 2), x**3 / 3 + x**2 + 4 * x - 9 * log(x - 2), x**3 / 3 + x**2 + 4 * x + log(x - 2),
              x**3 / 3 - x**2 + 4 * x + 9 * log(x - 2)], (x**3 + 1) / (x - 2)),
    20: [
        prim_s("log(|(e^x-1)/(e^x+1)|)/2", exp(x) / (exp(2 * x) - 1), p="(a)"),
        num("log(4/3)", integrate(1 / (1 + exp(x)), (x, 0, log(2))), p="(b)"),
    ],
    21: [
        mc(["$\\frac83$", "$4$", "$2$", "$\\frac{16}3$"], 0, v=integrate(x**2, (x, 0, 2)), val=["Rational(8,3)", "4", "2", "Rational(16,3)"], p="(a)"),
        mc(["$\\frac92$", "$\\frac32$", "$9$", "$\\frac76$"], 0, v=integrate(x + 2 - x**2, (x, -1, 2)),
           val=["Rational(9,2)", "Rational(3,2)", "9", "Rational(7,6)"], chk=["sol(Eq(x**2, x+2)) == FiniteSet(-1, 2)"], p="(b)"),
    ],
    22: [
        num("2(sqrt(2)-1)", integrate(Abs(cos(x) - sin(x)), (x, 0, pi / 2)), p="(a)"),
        num("e+1/e-2", integrate(exp(x) - exp(-x), (x, 0, 1)), p="(b)"),
        num("1", integrate(log(x), (x, 1, E)), p="(c)"),
    ],
    23: [
        mc(["$\\frac12$", "$0$", "$\\frac14$", "$1$"], 0, v=integrate(Abs(x**3 - x), (x, -1, 1)), val=["Rational(1,2)", "0", "Rational(1,4)", "1"],
           p="l'area:"),
        mc(["perché vale $0$: le parti sopra e sotto l'asse si compensano", "perché $f$ non è integrabile su $[-1,1]$",
            "perché l'integrale dà il doppio dell'area", "basta: l'area è proprio $\\int_{-1}^1f(x)\\,dx$"], 0,
           chk=["integrate(x**3 - x, (x, -1, 1)) == 0", "integrate(Abs(x**3 - x), (x, -1, 1)) != 0"],
           p="perché non basta $\\int_{-1}^1f(x)\\,dx$?"),
    ],
    24: num("2000(e^(1/2)-1)", integrate(200 * exp(t / 10), (t, 0, 5)), tol=1, p="aumento (numero di individui; va bene anche il valore arrotondato all'unità):"),
}
