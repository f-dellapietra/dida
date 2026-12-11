# Risposte della Scheda 2 (L4-L6). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.

I_ = Interval
Io = Interval.open
Ilo = Interval.Lopen
Iro = Interval.Ropen
nn = Symbol("n", positive=True, integer=True)
VUOTO = S.EmptySet


def opzioni(p, ref, coppie, chk=None):
    return mc([c[0] for c in coppie], 0, v=ref, val=[c[1] for c in coppie], p=p, chk=chk)


def vf(p, giusta, sbagliate, chk):
    return mc([giusta] + sbagliate, 0, chk=chk, p=p)


def assunti(p, ha_min, ha_max, chk):
    """Scelta multipla: quali fra minimo e massimo esistono."""
    tutte = {(True, True): "ha minimo e massimo", (True, False): "ha minimo, non ha massimo",
             (False, True): "ha massimo, non ha minimo", (False, False): "non ha né minimo né massimo"}
    return vf(p, tutte[(ha_min, ha_max)], [v for c, v in tutte.items() if c != (ha_min, ha_max)], chk=chk)


def val4(p, ref, altri, chk=None):
    ref = S(ref)
    return opzioni(p, ref, [("$%s$" % latex(ref), ref)] + [("$%s$" % latex(S(w)), S(w)) for w in altri], chk=chk)


def campione(f_ok, dentro, fuori):
    return ["all(bool(%s) for x in %s)" % (f_ok, dentro), "all(not bool(%s) for x in %s)" % (f_ok, fuori)]


def primi(f, k=200):
    """I primi k termini (n = 1, ..., k) di una successione."""
    return [f.subs(nn, q) for q in range(1, k + 1)]


R = {
    # ---------------------------------------------------------------- primo grado
    1: [
        num("2", solve(2 * x + 3 - 7, x)[0], p="$2x+3=7$:"),
        num("3", solve(5 - x - (2 * x - 4), x)[0], p="$5-x=2x-4$:"),
        num("6", solve(x / 3 + 1 - x / 2, x)[0], p="$\\frac x3+1=\\frac x2$:"),
    ],
    2: [num("8", solve(2 * x - 5 - 11, x)[0], p="il numero è:")],
    3: [
        vf("$3(x-2)-2(x+1)=x-8$:", "indeterminata", ["impossibile", "determinata, con $x=0$", "determinata, con $x=-8$"],
           chk=["expand(3*(x-2) - 2*(x+1) - (x-8)) == 0"]),
        vf("$\\frac{x+1}{2}-\\frac{x-1}{3}=1$:", "determinata, con $x=1$", ["determinata, con $x=-1$", "impossibile", "indeterminata"],
           chk=["solve((x+1)/2 - (x-1)/3 - 1, x) == [1]"]),
        vf("$2(x-1)=2x+3$:", "impossibile", ["indeterminata", "determinata, con $x=\\frac54$", "determinata, con $x=0$"],
           chk=["expand(2*(x-1) - (2*x+3)) == -5"]),
    ],
    4: [
        opzioni("$5-2x\\ge3x+20$:", sol(5 - 2 * x >= 3 * x + 20),
                [("$x\\le-3$", Interval(-oo, -3)), ("$x\\ge-3$", Interval(-3, oo)), ("$x\\le3$", Interval(-oo, 3)), ("$x\\le-5$", Interval(-oo, -5))]),
        opzioni("$\\frac{x-2}{4}>\\frac{2x+1}{3}$:", sol((x - 2) / 4 > (2 * x + 1) / 3),
                [("$x<-2$", Io(-oo, -2)), ("$x>-2$", Io(-2, oo)), ("$x<2$", Io(-oo, 2)), ("$x>2$", Io(2, oo))]),
        opzioni("$0{,}2x-1{,}5<0{,}5x$:", sol(Rational(2, 10) * x - Rational(15, 10) < Rational(5, 10) * x),
                [("$x>-5$", Io(-5, oo)), ("$x<-5$", Io(-oo, -5)), ("$x>5$", Io(5, oo)), ("$x>-\\frac12$", Io(-Rational(1, 2), oo))]),
    ],
    5: [
        num("-8", solve(3 * (x + 2) - 2 * (x - 1), x)[0], p="$\\frac{3}{x-1}=\\frac{2}{x+2}$:"),
        vf("$\\frac{x}{x-2}-\\frac{2}{x-2}=3$:", "impossibile", ["$x=2$", "$x=3$", "indeterminata"],
           chk=["solve(x/(x-2) - 2/(x-2) - 3, x) == []"]),
    ],
    6: [
        opzioni("Il contenuto scende sotto i $3000$ L per:", sol(12000 - 60 * t < 3000, t),
                [("$t>150$ h", Io(150, oo)), ("$t>200$ h", Io(200, oo)), ("$t>60$ h", Io(60, oo)), ("$t>100$ h", Io(100, oo))]),
        opzioni("Il contenuto è fra $6000$ e $9000$ L per:", sol(12000 - 60 * t >= 6000, t) & sol(12000 - 60 * t <= 9000, t),
                [("$50\\le t\\le100$ h", I_(50, 100)), ("$40\\le t\\le60$ h", I_(40, 60)), ("$100\\le t\\le150$ h", I_(100, 150)), ("$20\\le t\\le40$ h", I_(20, 40))]),
    ],
    # ---------------------------------------------------------------- sistemi di disequazioni
    7: [
        ins("]1, 4[", sol(x - 1 > 0) & sol(x < 4), p="primo sistema:"),
        ins("[3, 5]", sol(2 * x >= 6) & sol(x - 5 <= 0), p="secondo sistema:"),
        ins("vuoto", sol(x > 2) & sol(x < -1), p="terzo sistema:"),
    ],
    8: [
        opzioni("Primo sistema:", sol(2 * x + 1 > 3) & sol(4 - x >= 0),
                [("$]1,4]$", Ilo(1, 4)), ("$[1,4]$", I_(1, 4)), ("$]1,4[$", Io(1, 4)), ("$x\\ge4$", Interval(4, oo))]),
        opzioni("Secondo sistema:", sol(3 * x - 2 <= x) & sol(x + 5 > 2 * x),
                [("$]-\\infty,1]$", Interval(-oo, 1)), ("$[1,5[$", Iro(1, 5)), ("$]-\\infty,5[$", Io(-oo, 5)), ("$]5,+\\infty[$", Io(5, oo))]),
        opzioni("$-1\\le\\frac{3-x}{2}<2$:", sol((3 - x) / 2 >= -1) & sol((3 - x) / 2 < 2),
                [("$]-1,5]$", Ilo(-1, 5)), ("$[-1,5[$", Iro(-1, 5)), ("$]-5,1]$", Ilo(-5, 1)), ("$[1,5]$", I_(1, 5))]),
    ],
    9: [ins("[0, 6[", sol((x - 3) / 2 >= x - 5) & sol(2 * (x + 1) > 3 * x - 4) & sol(x >= 0), p="soluzioni:")],
    # ---------------------------------------------------------------- segno di prodotti e quozienti
    10: [
        opzioni("Il quoziente è positivo per:", sol((x - 3) / (x + 2) > 0),
                [("$x<-2$ oppure $x>3$", Union(Io(-oo, -2), Io(3, oo))), ("$-2<x<3$", Io(-2, 3)), ("$x>3$", Io(3, oo)), ("$x<-3$ oppure $x>2$", Union(Io(-oo, -3), Io(2, oo)))]),
        opzioni("Il quoziente è negativo per:", sol((x - 3) / (x + 2) < 0),
                [("$-2<x<3$", Io(-2, 3)), ("$-2\\le x\\le3$", I_(-2, 3)), ("$x<-2$ oppure $x>3$", Union(Io(-oo, -2), Io(3, oo))), ("$-3<x<2$", Io(-3, 2))]),
        opzioni("È nullo per:", sol(Eq(x - 3, 0)),
                [("$x=3$", FiniteSet(3)), ("$x=-2$", FiniteSet(-2)), ("$x=3$ oppure $x=-2$", FiniteSet(-2, 3)), ("$x=0$", FiniteSet(0))]),
    ],
    11: [
        ins("]-inf, 1[ U ]4, +inf[", sol((x - 1) * (x - 4) > 0), p="$(x-1)(x-4)>0$:"),
        ins("[1, 4]", sol((x - 1) * (x - 4) <= 0), p="$(x-1)(x-4)\\le0$:"),
    ],
    12: [
        opzioni("$\\frac{x+3}{2-x}\\ge0$:", sol((x + 3) / (2 - x) >= 0),
                [("$[-3,2[$", Iro(-3, 2)), ("$[-3,2]$", I_(-3, 2)), ("$]-\\infty,-3]\\cup\\,]2,+\\infty[$", Union(Interval(-oo, -3), Io(2, oo))), ("$]-3,2[$", Io(-3, 2))]),
        opzioni("$(2x-1)(x+4)<0$:", sol((2 * x - 1) * (x + 4) < 0),
                [("$\\bigl]-4,\\frac12\\bigr[$", Io(-4, Rational(1, 2))), ("$\\bigl]-\\frac12,4\\bigr[$", Io(-Rational(1, 2), 4)),
                 ("$]-\\infty,-4[\\,\\cup\\,\\bigl]\\frac12,+\\infty\\bigr[$", Union(Io(-oo, -4), Io(Rational(1, 2), oo))), ("$]-4,1[$", Io(-4, 1))]),
        opzioni("$\\frac{3-x}{x+1}\\le0$:", sol((3 - x) / (x + 1) <= 0),
                [("$]-\\infty,-1[\\,\\cup\\,[3,+\\infty[$", Union(Io(-oo, -1), Interval(3, oo))), ("$]-1,3]$", Ilo(-1, 3)),
                 ("$]-\\infty,-1]\\cup[3,+\\infty[$", Union(Interval(-oo, -1), Interval(3, oo))), ("$[3,+\\infty[$", Interval(3, oo))]),
    ],
    13: [
        ins("[-2, 1] U ]4, +inf[", sol((x - 1) * (x + 2) / (x - 4) >= 0), p="$\\frac{(x-1)(x+2)}{x-4}\\ge0$:"),
        ins("]1, 3]", sol(2 / (x - 1) >= 1), p="$\\frac{2}{x-1}\\ge1$:"),
        ins("]-1, 1[", sol(1 / (x - 1) < 1 / (x + 1)), p="$\\frac1{x-1}<\\frac1{x+1}$:"),
    ],
    14: [
        opzioni("La concentrazione della miscela è $c(x)=$", (Rational(3, 10) * x + Rational(1, 10) * 5) / (x + 5),
                [("$\\dfrac{0{,}3x+0{,}5}{x+5}$", (Rational(3, 10) * x + Rational(1, 2)) / (x + 5)),
                 ("$\\dfrac{0{,}3x+0{,}5}{5x}$", (Rational(3, 10) * x + Rational(1, 2)) / (5 * x)),
                 ("$\\dfrac{0{,}3+0{,}1}{x+5}$", Rational(4, 10) / (x + 5)),
                 ("$0{,}3x+0{,}5$", Rational(3, 10) * x + Rational(1, 2))]),
        opzioni("La concentrazione supera il $20\\,\\%$ per:", sol((Rational(3, 10) * x + Rational(1, 2)) / (x + 5) > Rational(2, 10)) & Interval(0, oo),
                [("$x>5$ L", Io(5, oo)), ("$x>10$ L", Io(10, oo)), ("$x<5$ L", Iro(0, 5)), ("$x>2{,}5$ L", Io(Rational(5, 2), oo))]),
    ],
    # ---------------------------------------------------------------- valore assoluto
    15: [
        num("2", Abs(5 - 3), p="$x=5$:"),
        num("0", Abs(3 - 3), p="$x=3$:"),
        num("4", Abs(-1 - 3), p="$x=-1$:"),
        expr("3-x", 3 - x, p="per $x<3$, $|x-3|=$", chk=["all(Abs(q - 3) == 3 - q for q in [-5, -1, 0, 2, Rational(5, 2)])"]),
    ],
    16: [
        opzioni("$|x|=4$:", sol(Eq(Abs(x), 4)),
                [("$x=\\pm4$", FiniteSet(-4, 4)), ("$x=4$", FiniteSet(4)), ("$x=\\pm2$", FiniteSet(-2, 2)), ("nessuna soluzione", VUOTO)]),
        opzioni("$|x|<2$:", sol(Abs(x) < 2),
                [("$]-2,2[$", Io(-2, 2)), ("$x<2$", Io(-oo, 2)), ("$]-\\infty,-2[\\,\\cup\\,]2,+\\infty[$", Union(Io(-oo, -2), Io(2, oo))), ("$[0,2[$", Iro(0, 2))]),
        opzioni("$|x|\\ge1$:", sol(Abs(x) >= 1),
                [("$]-\\infty,-1]\\cup[1,+\\infty[$", Union(Interval(-oo, -1), Interval(1, oo))), ("$[-1,1]$", I_(-1, 1)), ("$x\\ge1$", Interval(1, oo)), ("$\\mathbb R$", S.Reals)]),
        opzioni("$|x|=-3$:", sol(Eq(Abs(x), -3)),
                [("nessuna soluzione", VUOTO), ("$x=\\pm3$", FiniteSet(-3, 3)), ("$x=-3$", FiniteSet(-3)), ("$x=3$", FiniteSet(3))]),
    ],
    17: [
        fin("{-1, 4}", sol(Eq(Abs(2 * x - 3), 5)), p="$|2x-3|=5$:"),
        ins("]-4, 2[", sol(Abs(x + 1) < 3), p="$|x+1|<3$:"),
        ins("]-inf, 3] U [5, +inf[", sol(Abs(4 - x) >= 1), p="$|4-x|\\ge1$:"),
        ins("vuoto", sol(Abs(3 * x + 2) <= -1), p="$|3x+2|\\le-1$:"),
    ],
    18: [
        opzioni("$|x-2|=|x+4|$:", sol(Eq(Abs(x - 2), Abs(x + 4))),
                [("$x=-1$", FiniteSet(-1)), ("$x=1$", FiniteSet(1)), ("$x=-1$ oppure $x=3$", FiniteSet(-1, 3)), ("nessuna soluzione", VUOTO)]),
        opzioni("$|x|+|x-2|=4$:", sol(Eq(Abs(x) + Abs(x - 2), 4)),
                [("$x=-1$ oppure $x=3$", FiniteSet(-1, 3)), ("$x=3$", FiniteSet(3)), ("$x=-1$ oppure $x=1$", FiniteSet(-1, 1)), ("$x=\\pm3$", FiniteSet(-3, 3))]),
        opzioni("$|x-1|>2x$:", Io(-oo, Rational(1, 3)),
                [("$\\bigl]-\\infty,\\frac13\\bigr[$", Io(-oo, Rational(1, 3))), ("$x<-1$", Io(-oo, -1)),
                 ("$\\bigl]-1,\\frac13\\bigr[$", Io(-1, Rational(1, 3))), ("$\\bigl]\\frac13,+\\infty\\bigr[$", Io(Rational(1, 3), oo))],
                chk=campione("Abs(x-1) > 2*x", "[-5, -1, 0, 0.33]", "[S(1)/3, 0.5, 1, 3]")),
        opzioni("$|x-1|+|x+1|<4$:", sol(Abs(x - 1) + Abs(x + 1) < 4),
                [("$]-2,2[$", Io(-2, 2)), ("$]-1,1[$", Io(-1, 1)), ("$[-2,2]$", I_(-2, 2)), ("$]-4,4[$", Io(-4, 4))]),
    ],
    19: [
        ins("[0, 17.5]", Interval(0, 20) & sol(Abs(6 - Rational(8, 10) * h) <= 8, h), p="profondità adatte (m):"),
    ],
    # ---------------------------------------------------------------- secondo grado e scomposizioni
    20: [
        opzioni("$x^2-10x+25$:", x**2 - 10 * x + 25,
                [("$(x-5)^2$", (x - 5)**2), ("$(x+5)^2$", (x + 5)**2), ("$(x-5)(x+5)$", (x - 5) * (x + 5)), ("$(x-25)(x-1)$", (x - 25) * (x - 1))]),
        opzioni("$4x^2-1$:", 4 * x**2 - 1,
                [("$(2x-1)(2x+1)$", (2 * x - 1) * (2 * x + 1)), ("$(2x-1)^2$", (2 * x - 1)**2), ("$(4x-1)(x+1)$", (4 * x - 1) * (x + 1)), ("$(x-2)(x+2)$", (x - 2) * (x + 2))]),
        opzioni("$x^3+27$:", x**3 + 27,
                [("$(x+3)(x^2-3x+9)$", (x + 3) * (x**2 - 3 * x + 9)), ("$(x+3)^3$", (x + 3)**3), ("$(x+3)(x^2+3x+9)$", (x + 3) * (x**2 + 3 * x + 9)), ("$(x-3)(x^2+3x+9)$", (x - 3) * (x**2 + 3 * x + 9))]),
        opzioni("$x^3-x^2-4x+4$:", x**3 - x**2 - 4 * x + 4,
                [("$(x-1)(x-2)(x+2)$", (x - 1) * (x - 2) * (x + 2)), ("$(x+1)(x-2)(x+2)$", (x + 1) * (x - 2) * (x + 2)), ("$(x-1)(x-2)^2$", (x - 1) * (x - 2)**2), ("$(x-1)(x^2+4)$", (x - 1) * (x**2 + 4))]),
        opzioni("$2x^2-7x+3$:", 2 * x**2 - 7 * x + 3,
                [("$(x-3)(2x-1)$", (x - 3) * (2 * x - 1)), ("$(x+3)(2x+1)$", (x + 3) * (2 * x + 1)), ("$(2x-3)(x-1)$", (2 * x - 3) * (x - 1)), ("$(x-3)(x-\\frac12)$", (x - 3) * (x - Rational(1, 2)))]),
    ],
    21: [
        fin("{-3, 4}", sol(Eq(x**2 - x - 12, 0)), p="$x^2-x-12=0$:"),
        fin("{0, 4}", sol(Eq(5 * x**2 - 20 * x, 0)), p="$5x^2-20x=0$:"),
        fin("{-2/3, 2/3}", sol(Eq(9 * x**2 - 4, 0)), p="$9x^2-4=0$:"),
        ins("vuoto", sol(Eq(x**2 + 6 * x + 10, 0)), p="$x^2+6x+10=0$ (insieme delle soluzioni):"),
        fin("{sqrt(2)}", sol(Eq(x**2 - 2 * sqrt(2) * x + 2, 0)), p="$x^2-2\\sqrt2\\,x+2=0$:"),
    ],
    22: [
        opzioni("(a) $(x-1)(x+2)=4$:", sol(Eq((x - 1) * (x + 2), 4)),
                [("$x=2$ oppure $x=-3$", FiniteSet(-3, 2)), ("$x=5$ oppure $x=2$", FiniteSet(2, 5)), ("$x=1$ oppure $x=-2$", FiniteSet(-2, 1)), ("$x=-2$ oppure $x=3$", FiniteSet(-2, 3))]),
        opzioni("(a) $\\frac{x}{x-1}+\\frac1x=2$:", sol(Eq(x**2 - 3 * x + 1, 0)),
                [("$x=\\frac{3\\pm\\sqrt5}2$", FiniteSet((3 - sqrt(5)) / 2, (3 + sqrt(5)) / 2)), ("$x=\\frac{3+\\sqrt5}2$", FiniteSet((3 + sqrt(5)) / 2)),
                 ("$x=\\frac{-1\\pm\\sqrt5}2$", FiniteSet((-1 - sqrt(5)) / 2, (-1 + sqrt(5)) / 2)), ("nessuna soluzione", VUOTO)],
                chk=["simplify(x/(x-1) + 1/x - 2 - (-(x**2 - 3*x + 1))/(x*(x-1))) == 0"]),
        opzioni("(b) Due soluzioni distinte per:", sol(16 - 4 * k > 0, k),
                [("$k<4$", Io(-oo, 4)), ("$k\\le4$", Interval(-oo, 4)), ("$k>4$", Io(4, oo)), ("$k<16$", Io(-oo, 16))]),
        opzioni("(c) I due numeri sono:", sol(Eq(t**2 - 10 * t + 21, 0), t),
                [("$3$ e $7$", FiniteSet(3, 7)), ("$1$ e $21$", FiniteSet(1, 21)), ("$4$ e $6$", FiniteSet(4, 6)), ("$-3$ e $-7$", FiniteSet(-7, -3))]),
    ],
    # ---------------------------------------------------------------- disequazioni di secondo grado
    23: [
        ins("]-3, 3[", sol(x**2 < 9), p="$x^2<9$:"),
        ins("]-inf, -2] U [2, +inf[", sol(x**2 >= 4), p="$x^2\\ge4$:"),
        ins("]-inf, 0] U [1, +inf[", sol(x**2 - x >= 0), p="$x^2-x\\ge0$:"),
        ins("R", sol(x**2 + 4 > 0), p="$x^2+4>0$:"),
    ],
    24: [
        opzioni("$x^2-3x-10\\le0$:", sol(x**2 - 3 * x - 10 <= 0),
                [("$[-2,5]$", I_(-2, 5)), ("$[-5,2]$", I_(-5, 2)), ("$]-\\infty,-2]\\cup[5,+\\infty[$", Union(Interval(-oo, -2), Interval(5, oo))), ("$]-2,5[$", Io(-2, 5))]),
        opzioni("$2x^2-x-1>0$:", sol(2 * x**2 - x - 1 > 0),
                [("$\\bigl]-\\infty,-\\frac12\\bigr[\\,\\cup\\,]1,+\\infty[$", Union(Io(-oo, -Rational(1, 2)), Io(1, oo))), ("$\\bigl]-\\frac12,1\\bigr[$", Io(-Rational(1, 2), 1)),
                 ("$]-\\infty,-1[\\,\\cup\\,\\bigl]\\frac12,+\\infty\\bigr[$", Union(Io(-oo, -1), Io(Rational(1, 2), oo))), ("$]1,+\\infty[$", Io(1, oo))]),
        opzioni("$-x^2+2x-1\\ge0$:", sol(-x**2 + 2 * x - 1 >= 0),
                [("$x=1$", FiniteSet(1)), ("nessuna soluzione", VUOTO), ("$\\mathbb R$", S.Reals), ("$x\\ne1$", Union(Io(-oo, 1), Io(1, oo)))]),
        opzioni("$x^2+x+1>0$:", sol(x**2 + x + 1 > 0),
                [("$\\mathbb R$", S.Reals), ("nessuna soluzione", VUOTO), ("$x>-1$", Io(-1, oo)), ("$x\\ne-\\frac12$", Union(Io(-oo, -Rational(1, 2)), Io(-Rational(1, 2), oo)))]),
        opzioni("$4-x^2<0$:", sol(4 - x**2 < 0),
                [("$]-\\infty,-2[\\,\\cup\\,]2,+\\infty[$", Union(Io(-oo, -2), Io(2, oo))), ("$]-2,2[$", Io(-2, 2)), ("$x>2$", Io(2, oo)), ("$x<-2$", Io(-oo, -2))]),
    ],
    25: [
        ins("[-2, -1[ U [2, +inf[", sol((x**2 - 4) / (x + 1) >= 0), p="$\\frac{x^2-4}{x+1}\\ge0$:"),
        ins("]2, 3[", sol((x**2 - 5 * x + 6) / (x**2 + x + 1) < 0), p="$\\frac{x^2-5x+6}{x^2+x+1}<0$:"),
        ins("]-1, 2[ U ]3, +inf[", sol((x - 2) * (x**2 - 2 * x - 3) > 0), p="$(x-2)(x^2-2x-3)>0$:"),
        ins("]-inf, -2[ U ]2, +inf[", sol(x / (x - 2) - 3 / (x + 2) >= 0), p="$\\frac{x}{x-2}\\ge\\frac{3}{x+2}$:"),
    ],
    26: [
        opzioni("Il sistema:", sol(x**2 - 5 * x + 4 <= 0) & sol(x**2 - 4 > 0),
                [("$]2,4]$", Ilo(2, 4)), ("$[1,4]$", I_(1, 4)), ("$[2,4]$", I_(2, 4)), ("$]-2,1]$", Ilo(-2, 1))]),
        opzioni("$x^4-13x^2+36\\le0$:", sol(x**4 - 13 * x**2 + 36 <= 0),
                [("$[-3,-2]\\cup[2,3]$", Union(I_(-3, -2), I_(2, 3))), ("$[4,9]$", I_(4, 9)), ("$[2,3]$", I_(2, 3)), ("$[-3,3]$", I_(-3, 3))]),
    ],
    27: [
        ins("]30, 70[", sol(x * (100 - x) > 2100), p="lunghezze del lato (m) per cui l'area supera $2100$ m$^2$:"),
        num("2500", maximum(x * (100 - x), x, I_(0, 100)), p="area massima (m$^2$):"),
    ],
    # ---------------------------------------------------------------- valore assoluto e radici
    28: [
        opzioni("$\\sqrt{3-x}$:", dominio(sqrt(3 - x)),
                [("$x\\le3$", Interval(-oo, 3)), ("$x\\ge3$", Interval(3, oo)), ("$x<3$", Io(-oo, 3)), ("$x\\ge-3$", Interval(-3, oo))]),
        opzioni("$\\sqrt{x^2-1}$:", sol(x**2 - 1 >= 0),
                [("$x\\le-1$ oppure $x\\ge1$", Union(Interval(-oo, -1), Interval(1, oo))), ("$x\\ge1$", Interval(1, oo)), ("$-1\\le x\\le1$", I_(-1, 1)), ("$\\mathbb R$", S.Reals)]),
        opzioni("$\\frac1{\\sqrt{x+4}}$:", sol(x + 4 > 0),
                [("$x>-4$", Io(-4, oo)), ("$x\\ge-4$", Interval(-4, oo)), ("$x>4$", Io(4, oo)), ("$x\\ne-4$", Union(Io(-oo, -4), Io(-4, oo)))]),
    ],
    29: [
        fin("{11}", FiniteSet(*solve(sqrt(x - 2) - 3, x)), p="$\\sqrt{x-2}=3$:"),
        ins("vuoto", FiniteSet(*solve(sqrt(x + 1) + 2, x)), p="$\\sqrt{x+1}=-2$ (insieme delle soluzioni):"),
        fin("{-5, 5}", sol(Eq(sqrt(x**2), 5)), p="$\\sqrt{x^2}=5$:"),
    ],
    30: [
        ins("]-sqrt(7), -1[ U ]1, sqrt(7)[", sol(Abs(x**2 - 4) < 3), p="$|x^2-4|<3$:"),
        fin("{-1, 2}", sol(Eq(Abs(x**2 - x), 2)), p="$|x^2-x|=2$:"),
        ins("]-3, -2[ U ]2, 3[", sol(x**2 - 5 * Abs(x) + 6 < 0), p="$x^2-5|x|+6<0$:"),
    ],
    # ---------------------------------------------------------------- estremo superiore e completezza
    31: [
        num("2", Iro(2, 5).inf, p="$[2,5[$: estremo inferiore"),
        num("5", Iro(2, 5).sup, p="$[2,5[$: estremo superiore"),
        assunti("$[2,5[$:", True, False, chk=["2 in Iro(2, 5)", "5 not in Iro(2, 5)"]),
        num("0", Io(0, oo).inf, p="$]0,+\\infty[$: estremo inferiore"),
        num("+inf", Io(0, oo).sup, p="$]0,+\\infty[$: estremo superiore"),
        assunti("$]0,+\\infty[$:", False, False, chk=["0 not in Io(0, oo)"]),
        assunti("$\\{1,2,3\\}$:", True, True, chk=["Min(1, 2, 3) == 1", "Max(1, 2, 3) == 3"]),
    ],
    32: [
        vf("$]-1,3]$:", "$\\max=3$, $\\inf=-1$, nessun minimo", ["$\\max=3$, $\\min=-1$", "$\\sup=3$, nessun massimo, $\\inf=-1$", "$\\max=3$, $\\min=0$"],
           chk=["3 in Interval.Lopen(-1, 3)", "-1 not in Interval.Lopen(-1, 3)"]),
        vf("$\\bigl\\{\\frac1n\\colon n\\in\\mathbb N\\bigr\\}$:", "$\\max=1$, $\\inf=0$, nessun minimo", ["$\\max=1$, $\\min=0$", "$\\sup=1$, nessun massimo, $\\inf=0$", "$\\max=1$, $\\min=\\frac12$"],
           chk=["max(primi(1/nn)) == 1", "limit(1/nn, nn, oo) == 0", "min(primi(1/nn)) > 0"]),
        vf("$\\{x\\in\\mathbb R\\colon x^2\\le4\\}$:", "$\\max=2$, $\\min=-2$", ["$\\max=4$, $\\min=0$", "$\\sup=2$, nessun massimo, $\\min=-2$", "$\\max=2$, $\\min=0$"],
           chk=["sol(x**2 <= 4) == Interval(-2, 2)"]),
        vf("$\\bigl\\{(-1)^n+\\frac1n\\colon n\\in\\mathbb N\\bigr\\}$:", "$\\max=\\frac32$, $\\inf=-1$, nessun minimo",
           ["$\\max=2$, $\\inf=-1$, nessun minimo", "$\\max=\\frac32$, $\\min=0$", "$\\sup=1$, $\\inf=-1$"],
           chk=["max(primi((-1)**nn + 1/nn)) == S(3)/2", "min(primi((-1)**nn + 1/nn)) > -1", "min(primi((-1)**nn + 1/nn)) < -S(99)/100"]),
    ],
    33: [
        vf("$\\mathbb N$:", "$\\min=1$, $\\sup=+\\infty$, nessun massimo",
           ["$\\min=0$, $\\sup=+\\infty$, nessun massimo", "$\\inf=1$, nessun minimo, $\\sup=+\\infty$", "$\\min=1$, $\\max=+\\infty$"],
           chk=["min(primi(nn)) == 1", "limit(nn, nn, oo) == oo"]),
        vf("$\\mathbb Z$:", "$\\inf=-\\infty$, $\\sup=+\\infty$, né minimo né massimo",
           ["$\\min=0$, nessun massimo", "$\\min=-\\infty$, $\\max=+\\infty$", "$\\inf=0$, $\\sup=+\\infty$"], chk=["True"]),
        vf("$\\bigl\\{-\\frac1n\\colon n\\in\\mathbb N\\bigr\\}$:", "$\\min=-1$, $\\sup=0$, nessun massimo",
           ["$\\min=-1$, $\\max=0$", "$\\inf=-1$, nessun minimo, $\\sup=0$", "$\\min=-1$, $\\max=-\\frac12$"],
           chk=["min(primi(-1/nn)) == -1", "limit(-1/nn, nn, oo) == 0", "max(primi(-1/nn)) < 0"]),
        vf("$\\bigl\\{\\frac n{n+1}\\colon n\\in\\mathbb N\\bigr\\}$:", "$\\min=\\frac12$, $\\sup=1$, nessun massimo",
           ["$\\min=\\frac12$, $\\max=1$", "$\\inf=0$, $\\sup=1$", "$\\min=0$, $\\max=1$"],
           chk=["min(primi(nn/(nn+1))) == S(1)/2", "limit(nn/(nn+1), nn, oo) == 1", "max(primi(nn/(nn+1))) < 1"]),
        vf("$\\{x\\in\\mathbb R\\colon |x-2|<1\\}$:", "$\\inf=1$, $\\sup=3$, né minimo né massimo",
           ["$\\min=1$, $\\max=3$", "$\\inf=-1$, $\\sup=1$", "$\\min=1$, $\\sup=3$, nessun massimo"],
           chk=["sol(Abs(x - 2) < 1) == Interval.open(1, 3)"]),
        vf("$]-\\infty,3]\\cup\\{5\\}$:", "$\\max=5$, $\\inf=-\\infty$, nessun minimo",
           ["$\\sup=3$, nessun massimo", "$\\max=3$, nessun minimo", "$\\max=5$, $\\min=3$"],
           chk=["Union(Interval(-oo, 3), FiniteSet(5)).sup == 5", "5 in Union(Interval(-oo, 3), FiniteSet(5))"]),
    ],
    34: [
        vf("Le affermazioni vere sono:", "(a), (b), (c), (e)", ["(a), (b), (c), (d), (e)", "(a), (b), (e)", "(b), (c), (e), (f)"],
           chk=["Interval.open(0, 1).sup == 1", "1 not in Interval.open(0, 1)"]),
    ],
    35: [
        num("14", min(primi(15 - 1 / nn)), p="(b) estremo inferiore:"),
        num("15", limit(15 - 1 / nn, nn, oo), p="(b) estremo superiore:"),
        assunti("(b) L'insieme", True, False, chk=["min(primi(15 - 1/nn)) == 14", "max(primi(15 - 1/nn)) < 15"]),
    ],
    36: [
        vf("Dato $\\eps>0$, si ha $1-\\frac1n>1-\\eps$ quando:", "$n>\\frac1\\eps$", ["$n<\\frac1\\eps$", "$n>\\eps$", "$n=1$"],
           chk=["simplify((1 - 1/nn) - (1 - s) - (s - 1/nn)) == 0"]),
        vf("La proprietà di $\\mathbb R$ usata è:", "la proprietà di Archimede", ["la densità di $\\mathbb Q$", "il principio di induzione", "la proprietà commutativa"],
           chk=["True"]),
    ],
    37: [
        num("5", max(primi(2 + 3 / nn)), p="estremo superiore:"),
        assunti("L'insieme", False, True, chk=["limit(2 + 3/nn, nn, oo) == 2", "min(primi(2 + 3/nn)) > 2", "max(primi(2 + 3/nn)) == 5"]),
    ],
    38: [
        opzioni("$\\{x^2\\colon -1<x<2\\}$:", imageset(Lambda(x, x**2), Io(-1, 2)),
                [("$[0,4[$: $\\min=0$, $\\sup=4$, nessun massimo", Iro(0, 4)), ("$]1,4[$: $\\inf=1$, $\\sup=4$", Io(1, 4)),
                 ("$[0,4]$: $\\min=0$, $\\max=4$", I_(0, 4)), ("$]0,4[$: $\\inf=0$, $\\sup=4$", Io(0, 4))]),
        opzioni("$\\bigl\\{\\frac1x\\colon x>0\\bigr\\}$:", imageset(Lambda(x, 1 / x), Io(0, oo)),
                [("$]0,+\\infty[$: $\\inf=0$, nessun minimo, non limitato superiormente", Io(0, oo)), ("$[0,+\\infty[$: $\\min=0$", Interval(0, oo)),
                 ("$]0,1]$: $\\max=1$", Ilo(0, 1)), ("$\\mathbb R$", S.Reals)]),
    ],
    39: [
        vf("Un esempio con $A\\subseteq B$, $A\\ne B$ e $\\sup A=\\sup B$:", "$A=\\,]0,1[$, $B=[0,1]$",
           ["$A=[0,1]$, $B=[0,2]$", "$A=\\{1\\}$, $B=\\{2\\}$", "$A=\\,]0,1[$, $B=\\,]0,2[$"],
           chk=["Interval.open(0, 1).is_subset(Interval(0, 1))", "Interval.open(0, 1).sup == Interval(0, 1).sup", "Interval(0, 1).sup != Interval(0, 2).sup"]),
    ],
    40: [num("sqrt(3)", sqrt(3), p="$\\sup A=$", chk=["sol(x**2 < 3) & Interval.open(0, oo) == Interval.open(0, sqrt(3))", "not sqrt(3).is_rational"])],
    41: [
        vf("$\\inf(-A)=$", "$-\\sup A$", ["$\\sup A$", "$-\\inf A$", "$\\frac1{\\sup A}$"],
           chk=["Interval(-3, -1).inf == -Interval(1, 3).sup", "Interval(-3, -1).inf != -Interval(1, 3).inf"]),
    ],
    # ---------------------------------------------------------------- potenze e radici
    42: [
        num("1/8", 2**-3, p="$2^{-3}$:"),
        num("4", Rational(1, 2)**-2, p="$\\bigl(\\tfrac12\\bigr)^{-2}$:"),
        num("1", 10**0, p="$10^0$:"),
        num("2", 4**Rational(1, 2), p="$4^{1/2}$:"),
        num("4", 8**Rational(2, 3), p="$8^{2/3}$:"),
    ],
    43: [
        opzioni("$a^3a^5$:", a**3 * a**5, [("$a^8$", a**8), ("$a^{15}$", a**15), ("$a^2$", a**2), ("$2a^8$", 2 * a**8)]),
        opzioni("$(a^2)^4$:", (a**2)**4, [("$a^8$", a**8), ("$a^6$", a**6), ("$a^{16}$", a**16), ("$4a^2$", 4 * a**2)]),
        opzioni("$\\frac{a^7}{a^3}$:", a**7 / a**3, [("$a^4$", a**4), ("$a^{10}$", a**10), ("$a^{7/3}$", a**Rational(7, 3)), ("$1$", 1)]),
        opzioni("$(2a)^3$:", (2 * a)**3, [("$8a^3$", 8 * a**3), ("$2a^3$", 2 * a**3), ("$6a^3$", 6 * a**3), ("$8a$", 8 * a)]),
    ],
    44: [
        num("4", (2**3 * Rational(2)**-5)**-1, p="$\\bigl(2^3\\cdot2^{-5}\\bigr)^{-1}$:"),
        num("9", 27**Rational(2, 3), p="$27^{2/3}$:"),
        num("1/8", 16**Rational(-3, 4), p="$16^{-3/4}$:"),
        num("2sqrt(2)", sqrt(50) - sqrt(18), p="$\\sqrt{50}-\\sqrt{18}$:"),
        num("-4", real_root(-64, 3), p="$\\sqrt[3]{-64}$:"),
    ],
    45: [
        opzioni("$\\sqrt{x^2-2x+1}$:", sqrt(x**2 - 2 * x + 1),
                [("$|x-1|$", Abs(x - 1)), ("$x-1$", x - 1), ("$x+1$", x + 1), ("$1-x$", 1 - x)]),
        opzioni("$\\sqrt[3]{(x-2)^3}$:", x - 2,
                [("$x-2$", x - 2), ("$|x-2|$", Abs(x - 2)), ("$2-x$", 2 - x), ("$(x-2)^{9}$", (x - 2)**9)],
                chk=["all(real_root((q-2)**3, 3) == q - 2 for q in [-5, -1, 0, 1, 3, 7])"]),
        opzioni("$\\sqrt{x^4}$:", sqrt(x**4), [("$x^2$", x**2), ("$|x|$", Abs(x)), ("$x^8$", x**8), ("$x^{1/4}$", x**Rational(1, 4))]),
        opzioni("$\\bigl(x^{1/2}x^{1/3}\\bigr)^6$ (con $x>0$):", (x**Rational(1, 2) * x**Rational(1, 3))**6,
                [("$x^5$", x**5), ("$x$", x), ("$x^6$", x**6), ("$x^{5/6}$", x**Rational(5, 6))]),
    ],
    46: [
        fin("{5}", sol(Eq(x**3, 125)), p="$x^3=125$:"),
        fin("{-3, 3}", sol(Eq(x**4, 81)), p="$x^4=81$:"),
        ins("vuoto", sol(Eq(x**6, -1)), p="$x^6=-1$ (insieme delle soluzioni):"),
        ins("]-inf, -2]", sol(x**3 <= -8), p="$x^3\\le-8$:"),
        ins("]-inf, -2] U [2, +inf[", sol(x**4 >= 16), p="$x^4\\ge16$:"),
        ins("]-1, +inf[", sol(x**5 + 1 > 0), p="$x^5+1>0$:"),
        ins("]-inf, 1[", Io(-oo, 1), p="$\\sqrt[3]{2x-1}<1$:", chk=campione("real_root(2*x - 1, 3) < 1", "[-10, 0, 0.9]", "[1, 2, 10]")),
        ins("[14, +inf[", sol(x + 2 >= 16), p="$\\sqrt[4]{x+2}\\ge2$:", chk=campione("x >= -2 and (x+2)**Rational(1,4) >= 2", "[14, 20]", "[-2, 0, 13.9]")),
    ],
    47: [
        vf("Fra $\\sqrt[3]3$ e $\\sqrt2$:", "$\\sqrt[3]3>\\sqrt2$", ["$\\sqrt[3]3<\\sqrt2$", "sono uguali"], chk=["3**2 > 2**3", "cbrt(3) > sqrt(2)"]),
        vf("In ordine crescente:", "$5^{1/5}<2^{1/2}<3^{1/3}$", ["$2^{1/2}<3^{1/3}<5^{1/5}$", "$2^{1/2}<5^{1/5}<3^{1/3}$", "$5^{1/5}<3^{1/3}<2^{1/2}$"],
           chk=["5**6 < 2**15 < 3**10", "5**Rational(1,5) < 2**Rational(1,2) < 3**Rational(1,3)"]),
    ],
    # ---------------------------------------------------------------- notazione scientifica
    48: [
        num("3.2*10^(-4)", Rational(32, 100000), p="$0{,}000\\,32$:"),
        num("4.5*10^7", 45000000, p="$45\\,000\\,000$:"),
        num("6.05*10^(-2)", Rational(605, 10000), p="$0{,}0605$:"),
    ],
    49: [
        opzioni("$(2{,}5\\cdot10^{6})(4\\cdot10^{-9})$:", Rational(25, 10) * 10**6 * 4 * Rational(1, 10**9),
                [("$1\\cdot10^{-2}$", Rational(1, 100)), ("$1\\cdot10^{-3}$", Rational(1, 1000)), ("$1\\cdot10^{15}$", 10**15), ("$6{,}5\\cdot10^{-3}$", Rational(65, 10000))]),
        opzioni("$\\frac{6\\cdot10^{3}}{1{,}5\\cdot10^{-4}}$:", 6 * 10**3 / (Rational(15, 10) * Rational(1, 10**4)),
                [("$4\\cdot10^{7}$", 4 * 10**7), ("$4\\cdot10^{-1}$", Rational(4, 10)), ("$9\\cdot10^{-1}$", Rational(9, 10)), ("$4\\cdot10^{-7}$", Rational(4, 10**7))]),
        opzioni("$(3\\cdot10^{5})^{2}$:", (3 * 10**5)**2,
                [("$9\\cdot10^{10}$", 9 * 10**10), ("$9\\cdot10^{25}$", 9 * 10**25), ("$6\\cdot10^{10}$", 6 * 10**10), ("$9\\cdot10^{7}$", 9 * 10**7)]),
        opzioni("$\\sqrt{1{,}6\\cdot10^{9}}$:", sqrt(Rational(16, 10) * 10**9),
                [("$4\\cdot10^{4}$", 4 * 10**4), ("$1{,}26\\cdot10^{4}$", Rational(126, 100) * 10**4), ("$4\\cdot10^{4{,}5}$", 4 * 10**Rational(9, 2)), ("$0{,}8\\cdot10^{9}$", 8 * 10**8)]),
    ],
    50: [
        num("3", 3, p="$0{,}004\\,50$:"),
        num("3", 3, p="$4{,}50\\cdot10^{3}$:"),
        num("4", 4, p="$1{,}200\\cdot10^{3}$:"),
        num("1", 1, p="$0{,}1$:"),
    ],
    51: [
        opzioni("La superficie della Terra:", 4 * pi * (Rational(637, 100) * 10**6)**2,
                [("$5{,}10\\cdot10^{14}$ m$^2$", 4 * pi * (Rational(637, 100) * 10**6)**2), ("$1{,}27\\cdot10^{14}$ m$^2$", pi * (Rational(637, 100) * 10**6)**2),
                 ("$5{,}10\\cdot10^{12}$ m$^2$", Rational(510, 100) * 10**12), ("$8{,}00\\cdot10^{7}$ m$^2$", 4 * pi * Rational(637, 100) * 10**6)]),
        opzioni("Il volume della Terra:", Rational(4, 3) * pi * (Rational(637, 100) * 10**6)**3,
                [("$1{,}08\\cdot10^{21}$ m$^3$", Rational(4, 3) * pi * (Rational(637, 100) * 10**6)**3), ("$1{,}08\\cdot10^{18}$ m$^3$", Rational(108, 100) * 10**18),
                 ("$3{,}25\\cdot10^{21}$ m$^3$", 4 * pi * (Rational(637, 100) * 10**6)**3), ("$2{,}58\\cdot10^{20}$ m$^3$", Rational(4, 3) * (Rational(637, 100) * 10**6)**3)]),
    ],
    52: [num("2^30", 2**(10 * 60 // 20), tol=10**8, p="numero di batteri dopo $10$ ore:")],
    # ---------------------------------------------------------------- percentuali
    53: [
        num("84", Rational(35, 100) * 240, p="il $35\\,\\%$ di $240$:"),
        num("15", Rational(5, 1000) * 3000, p="lo $0{,}5\\,\\%$ di $3000$:"),
        num("12", Rational(18, 150) * 100, p="$18$ rispetto a $150$ (in \\%):"),
        num("250", 150 / Rational(60, 100), p="il numero di cui $150$ è il $60\\,\\%$:"),
    ],
    54: [
        val4("Variazione assoluta (individui):", 1100 - 1250, [150, -12, 12]),
        opzioni("Variazione relativa:", Rational(1100 - 1250, 1250) * 100,
                [("$-12\\,\\%$", -12), ("$-15\\,\\%$", -15), ("$+12\\,\\%$", 12), ("$-13{,}6\\,\\%$", Rational(-150, 1100) * 100)]),
    ],
    55: [num("1200", solve(Rational(75, 100) * x - 900, x)[0], p="individui prima della diminuzione:")],
    56: [
        opzioni("In punti percentuali:", 28 - 32, [("$-4$ punti", -4), ("$-12{,}5$ punti", -Rational(25, 2)), ("$-14{,}3$ punti", Rational(-4, 28) * 100), ("$+4$ punti", 4)]),
        opzioni("In percentuale:", Rational(28 - 32, 32) * 100,
                [("$-12{,}5\\,\\%$", -Rational(25, 2)), ("$-4\\,\\%$", -4), ("$-14{,}3\\,\\%$", Rational(-4, 28) * 100), ("$-1{,}28\\,\\%$", -Rational(128, 100))]),
    ],
    # ---------------------------------------------------------------- riepilogo
    57: [
        num("144", 8 * 6 * 3, p="volume (m$^3$):"),
        num("144000", 8 * 6 * 3 * 1000, p="volume (L):"),
    ],
    58: [
        opzioni("Il lato della vasca cubica:", cbrt(Rational(32, 10) * 10**6 * Rational(45, 10)),
                [("$\\approx2{,}4\\cdot10^2$ m", cbrt(Rational(32, 10) * 10**6 * Rational(45, 10))), ("$\\approx3{,}8\\cdot10^3$ m", sqrt(Rational(32, 10) * 10**6 * Rational(45, 10))),
                 ("$\\approx2{,}4\\cdot10^4$ m", 24000), ("$\\approx1{,}4\\cdot10^7$ m", Rational(32, 10) * 10**6 * Rational(45, 10))]),
    ],
}
