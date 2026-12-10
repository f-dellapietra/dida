# Risposte della Scheda 6 (L16-L18). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.
# L'Esercizio 6.1 (verifiche con la definizione) resta senza correzione automatica.

n = Symbol("n", positive=True)


def opzioni(p, ref, coppie, chk=None):
    return mc([c[0] for c in coppie], 0, v=ref, val=[c[1] for c in coppie], p=p, chk=chk)


def L(f, x0, dir="+-"):
    return limit(f, x, x0, dir)


def lim4(p, ref):
    """Scelta fra quattro valori tipici di un limite."""
    altri = [w for w in [0, 1, Rational(1, 2), 2, oo, -oo, E, 3] if not (w == ref)][:3]
    def tex(w):
        return {0: "$0$", 1: "$1$", Rational(1, 2): "$\\frac12$", 2: "$2$", oo: "$+\\infty$", -oo: "$-\\infty$", E: "$e$", 3: "$3$"}[w]
    return opzioni(p, ref, [(tex(ref), ref)] + [(tex(w), w) for w in altri])


SPECIE = ["eliminabile", "di salto", "di seconda specie"]


def specie(p, k, chk):
    """k = indice in SPECIE della risposta giusta; la giusta va per prima."""
    o = [SPECIE[k]] + [s for i, s in enumerate(SPECIE) if i != k]
    return mc(o, 0, chk=chk, p=p)


def vf(p, giusta, sbagliate, chk):
    return mc([giusta] + sbagliate, 0, chk=chk, p=p)


R = {
    # ---------------------------------------------------------------- la definizione di limite
    2: opzioni("il $\\delta$ più grande che va bene:", Rational(1, 100) / 4,
               [("$\\delta=0{,}0025$", Rational(25, 10000)), ("$\\delta=0{,}01$", Rational(1, 100)),
                ("$\\delta=0{,}04$", Rational(4, 100)), ("$\\delta=0{,}25$", Rational(25, 100))]),
    3: [
        mc(["$x_n=n\\pi$ e $y_n=\\frac\\pi2+2n\\pi$", "$x_n=n$ e $y_n=2n$", "$x_n=n\\pi$ e $y_n=2n\\pi$", "$x_n=\\frac1n$ e $y_n=\\frac2n$"], 0,
           chk=["sin(n*pi).subs(n, 7) == 0", "sin(pi/2 + 2*7*pi) == 1", "sin(2*7*pi) == 0"], p="(a) due successioni adatte:"),
        mc(["$x_n=\\frac1{2n}$ e $y_n=\\frac1{2n+1}$", "$x_n=\\frac1n$ e $y_n=\\frac2n$", "$x_n=\\frac1{2n}$ e $y_n=\\frac1{4n}$", "$x_n=n$ e $y_n=n+1$"], 0,
           chk=["cos(pi*2*7) == 1", "cos(pi*(2*7+1)) == -1", "cos(pi*4*7) == 1"], p="(b) due successioni adatte:"),
    ],
    # ---------------------------------------------------------------- forme indeterminate
    4: [
        num("2", L((2 * x**3 - x + 1) / (x**3 + 4 * x**2), oo), p="(a)"),
        num("-inf", L((x**2 - 3) / (2 * x + 1), -oo), p="(b)"),
        num("6", L((x**2 - 9) / (x**2 - 5 * x + 6), 3), p="(c)"),
        num("3", L((x**3 + 1) / (x + 1), -1), p="(d)"),
        num("1/4", L((sqrt(4 + x) - 2) / x, 0), p="(e)"),
        num("3/2", L(sqrt(x**2 + 3 * x) - x, oo), p="(f)"),
    ],
    5: [
        lim4("(a)", L((exp(x) + x**100) / (exp(x) - log(x)), oo)),
        lim4("(b)", L(log(x**3 + 1) / log(x), oo)),
        lim4("(c)", L(x**2 * log(x), 0, "+")),
        lim4("(d)", L(log(x)**10 / x**Rational(1, 10), oo)),
        lim4("(e)", simplify(exp(log(x) / log(x)))),
    ],
    # ---------------------------------------------------------------- limiti notevoli
    6: [
        num("4/3", L(sin(4 * x) / (3 * x), 0), p="(a)"),
        num("2", L((1 - cos(2 * x)) / x**2, 0), p="(b)"),
        num("5", L(tan(5 * x) / x, 0), p="(c)"),
        num("4", L(log(1 + 4 * x) / x, 0), p="(d)"),
        num("2/3", L((exp(2 * x) - 1) / (3 * x), 0), p="(e)"),
        num("1/2", L((sqrt(1 + x) - 1) / x, 0), p="(f)"),
        num("e^(-3)", L((1 - 3 * x)**(1 / x), 0), p="(g)"),
        num("sqrt(e)", L((1 + 1 / (2 * x))**x, oo), p="(h)"),
    ],
    7: [
        opzioni("(a)", L(x * tan(1 / x), oo), [("$1$", 1), ("$0$", 0), ("$+\\infty$", oo), ("$\\frac\\pi4$", pi / 4)]),
        opzioni("(b)", L((1 + cos(x)) / (x - pi)**2, pi), [("$\\frac12$", Rational(1, 2)), ("$0$", 0), ("$1$", 1), ("$-\\frac12$", -Rational(1, 2))]),
        opzioni("(c)", L((x**3 - 1) / log(x), 1), [("$3$", 3), ("$0$", 0), ("$1$", 1), ("$+\\infty$", oo)]),
        opzioni("(d)", L(x * log(x)**2, 0, "+"), [("$0$", 0), ("$+\\infty$", oo), ("$1$", 1), ("$-\\infty$", -oo)]),
        opzioni("(e)", L((2**x - 4) / (x - 2), 2), [("$4\\log2$", 4 * log(2)), ("$\\log2$", log(2)), ("$4$", 4), ("$2\\log2$", 2 * log(2))]),
        opzioni("(f)", L(x * (2**(1 / x) - 1), oo), [("$\\log2$", log(2)), ("$1$", 1), ("$0$", 0), ("$2$", 2)]),
    ],
    8: [
        num("3", L((exp(sin(3 * x)) - 1) / log(1 + x), 0), p="(a)"),
        num("1", L(sin(x)**x, 0, "+"), p="(b)"),
        num("e^(-1/2)", L(cos(x)**(1 / x**2), 0), p="(c)"),
        num("e^(-1/2)", L(cos(1 / x)**(x**2), oo), p="(d)"),
    ],
    # ---------------------------------------------------------------- limiti destro e sinistro, asintoti
    9: [
        mc(["destro $+\\infty$, sinistro $-\\infty$: non esiste", "$+\\infty$", "destro $-\\infty$, sinistro $+\\infty$: non esiste", "$0$"], 0,
           chk=["L(1/(x-2), 2, '+') == oo", "L(1/(x-2), 2, '-') == -oo"], p="(a)"),
        mc(["destro $0$, sinistro $+\\infty$: non esiste", "destro $+\\infty$, sinistro $0$: non esiste", "$0$", "$1$"], 0,
           chk=["L(exp(-1/x), 0, '+') == 0", "L(exp(-1/x), 0, '-') == oo"], p="(b)"),
        mc(["destro $1$, sinistro $-1$: non esiste", "$1$", "$0$", "destro $-1$, sinistro $1$: non esiste"], 0,
           chk=["L(Abs(x)/(x**2+x), 0, '+') == 1", "L(Abs(x)/(x**2+x), 0, '-') == -1"], p="(c)"),
        mc(["destro $\\frac\\pi2$, sinistro $-\\frac\\pi2$: non esiste", "$\\frac\\pi2$", "$0$", "destro $+\\infty$, sinistro $-\\infty$: non esiste"], 0,
           chk=["L(atan(1/x), 0, '+') == pi/2", "L(atan(1/x), 0, '-') == -pi/2"], p="(d)"),
    ],
    10: [
        expr("x+2", x + L((x**2 + x) / (x - 1) - x, oo), p="(a) l'asintoto obliquo: $y=$",
             chk=["L((x**2+x)/(x-1)/x, oo) == 1", "L((x**2+x)/(x-1), 1, '+') == oo"]),
        num("2", L((2 * x**2 - 1) / (x**2 + 1), oo), p="(b) l'asintoto orizzontale: $y=$"),
        expr("x", L(sqrt(x**2 + 1) / x, oo) * x + L(sqrt(x**2 + 1) - x, oo), p="(c) l'asintoto per $x\\to+\\infty$: $y=$"),
        expr("-x", L(sqrt(x**2 + 1) / x, -oo) * x + L(sqrt(x**2 + 1) + x, -oo), p="(c) l'asintoto per $x\\to-\\infty$: $y=$"),
        expr("x+1", x + L(x * exp(1 / x) - x, oo), p="(d) l'asintoto obliquo: $y=$", chk=["L(x*exp(1/x) - x, -oo) == 1"]),
        fin("{-2, 2}", sol(Eq(x**2 - 4, 0)), p="(e) gli asintoti verticali sono $x=a$ con $a$ in",
            chk=["L(log(x**2-4), 2, '+') == -oo", "L(log(x**2-4), -2, '-') == -oo"]),
        expr("x", x + L(x**3 / (x**2 - 4) - x, oo), p="(f) l'asintoto obliquo: $y=$"),
    ],
    # ---------------------------------------------------------------- continuità
    11: [
        num("1", sol(Eq(a + 1, 3 - a), a).args[0], p="(a) $a=$"),
        num("2", L(sin(2 * x) / x, 0), p="(b) $b=$"),
        num("1", L((exp(x) - 1) / x, 0, "-"), p="(c) $c=$"),
        num("e", L((1 + x)**(1 / x), 0, "+"), p="(d) $k=$"),
    ],
    12: [
        specie("(a) in $2$:", 0, ["L((x**2-4)/(x-2), 2) == 4"]),
        specie("(b) in $0$:", 1, ["L(sin(x)/Abs(x), 0, '+') == 1", "L(sin(x)/Abs(x), 0, '-') == -1"]),
        specie("(c) in $0$:", 2, ["L(exp(1/x), 0, '+') == oo"]),
        specie("(d) in $0$:", 0, ["L((1-cos(x))/x**2, 0) == Rational(1,2)"]),
        specie("(e) in $\\pm1$:", 2, ["L(x/(x**2-1), 1, '+') == oo", "L(x/(x**2-1), -1, '+') == oo"]),
        specie("(f) in $0$:", 0, ["L(x*sin(1/x), 0) == 0"]),
        specie("(g) in $0$:", 2, ["L(log(Abs(x)), 0) == -oo"]),
        specie("(h) negli interi:", 0, ["floor(Rational(1,2)) + floor(-Rational(1,2)) == -1", "floor(3) + floor(-3) == 0"]),
    ],
    # ---------------------------------------------------------------- zeri, valori intermedi, Weierstrass
    13: [
        mc(["$f(1)=-2<0$ e $f(2)=7>0$", "$f(1)=2>0$ e $f(2)=7>0$", "$f(1)=-2<0$ e $f(2)=-1<0$", "$f(1)=0$"], 0,
           chk=["(x**3+2*x-5).subs(x, 1) == -2", "(x**3+2*x-5).subs(x, 2) == 7"], p="(a) i segni agli estremi:"),
        mc(["$g(1)=-1<0$ e $g(2)=\\log2>0$", "$g(1)=1>0$ e $g(2)=-\\log2<0$", "$g(1)=0$", "$g(1)=-1$ e $g(2)=-\\log2$, quindi non si può dire"], 0,
           chk=["(log(x)+x-2).subs(x, 1) == -1", "(log(x)+x-2).subs(x, 2) == log(2)"], p="(b) con $g(x)=\\log x+x-2$:"),
        mc(["$h(0)=1>0$ e $h(1)=-1<0$", "$h(0)=-1<0$ e $h(1)=1>0$", "$h(0)=0$", "$h(0)=1$ e $h(1)=2$, quindi non si può dire"], 0,
           chk=["(2**x-3*x).subs(x, 0) == 1", "(2**x-3*x).subs(x, 1) == -1"], p="(c) con $h(x)=2^x-3x$:"),
    ],
    14: [
        num("1.34375", (Rational(13125, 10000) + Rational(1375, 1000)) / 2, p="il punto medio dell'ultimo intervallo:",
            chk=["(x**3+2*x-5).subs(x, Rational(13125,10000)) < 0", "(x**3+2*x-5).subs(x, Rational(1375,1000)) > 0"]),
        num("1/32", Rational(1, 32), p="la distanza massima dallo zero:"),
        num("9", min(k for k in range(1, 30) if Rational(1, 2**(k + 1)) < Rational(1, 1000)), p="i passi necessari per un errore minore di $10^{-3}$:"),
    ],
    15: [
        mc(["perché $f(1)=-1$, $f(2)=27$ e $f$ è continua: teorema dei valori intermedi", "perché $f$ è crescente",
            "per il teorema di Weierstrass", "perché $f(2)>10$"], 0,
           chk=["(x**5-3*x+1).subs(x, 1) == -1", "(x**5-3*x+1).subs(x, 2) == 27"], p="(a)"),
        mc(["sì, e Weierstrass si applica", "solo il massimo", "solo il minimo", "né massimo né minimo"], 0, chk=["True"], p="(b) $x^2-2x$ su $[0,3]$:"),
        mc(["solo il minimo: l'intervallo non è chiuso", "sì, e Weierstrass si applica", "solo il massimo", "né massimo né minimo"], 0,
           chk=["L(1/x, 0, '+') == oo"], p="(b) $\\frac1x$ su $]0,1]$:"),
        mc(["solo il massimo, $1$ in $0$", "sì, e Weierstrass si applica", "solo il minimo", "né massimo né minimo"], 0,
           chk=["L(exp(-x**2), oo) == 0"], p="(b) $e^{-x^2}$ su $\\mathbb R$:"),
        mc(["né massimo né minimo", "sì: $\\pm\\frac\\pi2$", "solo il massimo", "sì, e Weierstrass si applica"], 0,
           chk=["L(atan(x), oo) == pi/2"], p="(b) $\\arctan x$ su $\\mathbb R$:"),
    ],
    # ---------------------------------------------------------------- la derivata
    16: [
        num("1", L(((2 * (1 + x)**2 - 3 * (1 + x)) - (2 - 3)) / x, 0), p="(a) $f'(1)=$"),
        num("-1/4", L((1 / (2 + x) - Rational(1, 2)) / x, 0), p="(b) $f'(0)=$"),
        num("1/6", L((sqrt(9 + x) - 3) / x, 0), p="(c) $f'(9)=$"),
    ],
    17: [
        mc(["no: punto angoloso (derivate $2$ e $-2$)", "sì, con derivata $0$", "no: non è continua", "sì, con derivata $2$"], 0,
           chk=["L((Abs((1+x)**2-1))/x, 0, '+') == 2", "L((Abs((1+x)**2-1))/x, 0, '-') == -2"], p="(a) in $1$:"),
        mc(["sì, $f'(0)=0$", "no: derivate destra e sinistra diverse", "no: non è continua", "sì, $f'(0)=1$"], 0,
           chk=["L(x**3/x, 0, '+') == 0", "L(x**2/x, 0, '-') == 0"], p="(b)"),
        mc(["sì, $f'(0)=1$", "no: derivate destra e sinistra diverse", "no: non è continua", "sì, $f'(0)=0$"], 0,
           chk=["L((exp(x)-1)/x, 0, '+') == 1", "L((x+1-1)/x, 0, '-') == 1"], p="(c)"),
        mc(["no: non è continua in $1$", "sì, $f'(1)=2$", "no: punto angoloso, ma è continua", "sì, $f'(1)=1$"], 0,
           chk=["L(2*x, 1, '+') != 1"], p="(d)"),
    ],
    18: [
        expr("20x^3-6x+2", diff(5 * x**4 - 3 * x**2 + 2 * x, x), p="(a)"),
        expr("(x^3+3x^2)e^x", diff(x**3 * exp(x), x), p="(b)"),
        expr("2x log(x)+x", diff(x**2 * log(x), x), p="(c)"),
        expr("(1-2x-x^2)/(x^2+1)^2", diff((x + 1) / (x**2 + 1), x), p="(d)"),
        expr("cos(x)^2-sin(x)^2", diff(sin(x) * cos(x), x), p="(e)"),
        expr("e^x/(1+e^x)^2", diff(exp(x) / (1 + exp(x)), x), p="(f)"),
        expr("(log(x)+2)/(2sqrt(x))", diff(sqrt(x) * log(x), x), p="(g)"),
        expr("2/3 x^(-1/3)", diff(x**Rational(2, 3), x), p="(h)", punti=[0.3, 0.8, 1.4, 2.2, 3.7, 5.1]),
        expr("3^x(1+x log(3))", diff(x * 3**x, x), p="(i)"),
        expr("tan(x)^2", diff(tan(x) - x, x), p="(j)"),
        expr("(1-2log(x))/x^3", diff(log(x) / x**2, x), p="(k)"),
        expr("(sin(x)-x cos(x))/sin(x)^2", diff(x / sin(x), x), p="(l)"),
    ],
    19: [
        opzioni("(a) a $y=x^3-2x$ in $1$:", (x**3 - 2 * x).subs(x, 1) + diff(x**3 - 2 * x, x).subs(x, 1) * (x - 1),
                [("$y=x-2$", x - 2), ("$y=x$", x), ("$y=-x$", -x), ("$y=3x-4$", 3 * x - 4)]),
        opzioni("(a) a $y=\\sin x$ in $\\pi$:", diff(sin(x), x).subs(x, pi) * (x - pi),
                [("$y=-(x-\\pi)$", -(x - pi)), ("$y=x-\\pi$", x - pi), ("$y=0$", Integer(0)), ("$y=-x$", -x)]),
        opzioni("(b) i punti a tangente orizzontale di $x^2e^x$:", sol(Eq(diff(x**2 * exp(x), x), 0)),
                [("$x=0$ e $x=-2$", FiniteSet(0, -2)), ("$x=0$", FiniteSet(0)), ("$x=0$ e $x=2$", FiniteSet(0, 2)), ("$x=-2$", FiniteSet(-2))]),
        opzioni("(b) i punti a tangente orizzontale di $\\frac{\\log x}x$:", sol(Eq(diff(log(x) / x, x), 0)),
                [("$x=e$", FiniteSet(E)), ("$x=1$", FiniteSet(1)), ("$x=\\frac1e$", FiniteSet(1 / E)), ("$x=e^2$", FiniteSet(E**2))]),
    ],
    20: [
        expr("3t^2-12t+9", diff(t**3 - 6 * t**2 + 9 * t, t), var="t", p="$v(t)=$"),
        fin("{1, 3}", sol(Eq(diff(t**3 - 6 * t**2 + 9 * t, t), 0), t), p="gli istanti in cui è fermo:"),
        ins("]1, 3[", sol(diff(t**3 - 6 * t**2 + 9 * t, t) < 0, t), p="dove torna indietro:"),
    ],
    21: mc(["$y=2ax-a^2$, che per $x=0$ vale $-a^2$", "$y=2ax+a^2$, che per $x=0$ vale $a^2$", "$y=ax-a^2$, che per $x=0$ vale $-a^2$",
            "$y=2a(x-a)$, che per $x=0$ vale $-2a^2$"], 0,
           chk=["expand(a**2 + 2*a*(x - a)) == 2*a*x - a**2"], p="la tangente in $(a,a^2)$:"),
    # ---------------------------------------------------------------- riepilogo
    22: [
        vf("(a) Se $f$ è continua in $x_0$, allora è derivabile in $x_0$.", "Falso: $|x|$ in $0$",
           ["Vero: è il teorema di L18", "Vero, se $x_0$ è interno", "Falso: $x^2$ in $0$"], ["L(Abs(x)/x, 0, '+') != L(Abs(x)/x, 0, '-')"]),
        vf("(b) Se $f$ è derivabile in $x_0$, allora è continua in $x_0$.", "Vero: è un teorema",
           ["Falso: $|x|$ in $0$", "Falso: $\\frac1x$ in $0$", "Vero solo per i polinomi"], ["True"]),
        vf("(c) Se $f(a)f(b)<0$, allora $f$ ha uno zero in $]a,b[$.", "Falso senza la continuità: $\\frac1x$ su $[-1,1]$",
           ["Vero: è il teorema degli zeri", "Vero, se $f$ è limitata", "Falso: $x^2-1$ su $[-2,2]$"], ["sol(Eq(1/x, 0)) == EmptySet"]),
        vf("(d) $\\frac{\\sin x}x\\to1$ per $x\\to+\\infty$.", "Falso: il limite è $0$",
           ["Vero: è un limite notevole", "Falso: il limite non esiste", "Falso: il limite è $+\\infty$"], ["L(sin(x)/x, oo) == 0"]),
        vf("(e) Una funzione continua in $]0,1[$ ha massimo.", "Falso: $f(x)=x$",
           ["Vero, per il teorema di Weierstrass", "Vero, se è limitata", "Falso: deve essere derivabile"], ["True"]),
        vf("(f) La derivata di un prodotto è il prodotto delle derivate.", "Falso: $(x\\cdot x)'=2x$, mentre $1\\cdot1=1$",
           ["Vero", "Vero, per i polinomi", "Falso: è la somma delle derivate"], ["diff(x*x, x) != 1"]),
    ],
}
