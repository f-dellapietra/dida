# Risposte della Scheda 11 (L32-L33, probabilità). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.
# Le probabilità si ricalcolano contando gli eventi elementari (itertools) o con la binomiale.

from itertools import product, permutations, combinations

DADO = range(1, 7)
DUE = list(product(DADO, DADO))


def opzioni(p, ref, coppie, chk=None):
    return mc([c[0] for c in coppie], 0, v=ref, val=[c[1] for c in coppie], p=p, chk=chk)


def vf(p, giusta, sbagliate, chk):
    return mc([giusta] + sbagliate, 0, chk=chk, p=p)


def val4(p, ref, altri, chk=None):
    ref = S(ref)
    return opzioni(p, ref, [("$%s$" % latex(ref), ref)] + [("$%s$" % latex(S(w)), S(w)) for w in altri], chk=chk)


def P(evento, spazio):
    spazio = list(spazio)
    return Rational(sum(1 for e in spazio if evento(e)), len(spazio))


def Pc(ev_b, ev_a, spazio):
    """P(E_B | E_A) contando: |E_A ∩ E_B| / |E_A|."""
    a = [e for e in spazio if ev_a(e)]
    return Rational(sum(1 for e in a if ev_b(e)), len(a))


def bino(nn, kk, pp):
    return binomial(nn, kk) * pp**kk * (1 - pp)**(nn - kk)


LANCI20 = [3, 6, 1, 6, 2, 5, 6, 4, 1, 3, 6, 2, 5, 1, 4, 6, 3, 2, 6, 5]
MONETE3 = list(product("TC", repeat=3))
MD = list(product("TC", DADO))                                   # moneta e dado
URNA3 = list(permutations([1, 2, 3], 2))
URNA4_CON = list(product([1, 2, 3, 4], repeat=2))
URNA4_SENZA = list(permutations([1, 2, 3, 4], 2))
pari = lambda q: q % 2 == 0
D = Rational

GERM = [7, 9, 8, 6, 8, 10, 7, 9]
V26, P26 = [0, 1, 2], [D(5, 10), D(3, 10), D(2, 10)]


def atteso(valori, prob):
    return sum(S(v) * S(q) for v, q in zip(valori, prob))


INDIP = ["sono indipendenti", "non sono indipendenti", "sono incompatibili"]
NON_INDIP = ["non sono indipendenti", "sono indipendenti", "sono incompatibili"]

R = {
    # ---------------------------------------------------------------- eventi e probabilità (L32-L33)
    1: [
        fin("{3,6}", [3, 6], p="$E_1=$"),
        num("1/3", P(lambda q: q % 3 == 0, DADO), p="$P(E_1)=$"),
        num("1/2", P(lambda q: q % 2 == 1, DADO), p="$P(E_2)=$"),
        num("1/6", P(lambda q: q % 3 == 0 and q % 2 == 1, DADO), p="$P(E_1\\cap E_2)=$"),
        num("2/3", P(lambda q: q % 3 == 0 or q % 2 == 1, DADO), p="$P(E_1\\cup E_2)=$"),
        num("1/2", P(lambda q: q % 2 == 0, DADO), p="$P(E_2^c)=$"),
    ],
    2: [
        val4("(a)", P(lambda e: e[0] + e[1] == 5, DUE), [D(1, 12), D(5, 36), D(1, 6)]),
        val4("(b)", P(lambda e: e[0] + e[1] <= 4, DUE), [D(1, 12), D(1, 9), D(1, 4)]),
        val4("(c)", P(lambda e: (e[0] * e[1]) % 2 == 0, DUE), [D(1, 2), D(1, 4), D(2, 3)]),
    ],
    3: [
        val4("(a) frequenza assoluta del $6$:", LANCI20.count(6), [5, 3, 7]),
        opzioni("(a) frequenza relativa del $6$:", D(LANCI20.count(6), 20),
                [("$0{,}3$", D(3, 10)), ("$\\frac16$", D(1, 6)), ("$0{,}6$", D(3, 5)), ("$0{,}25$", D(1, 4))]),
        opzioni("(b) frequenza relativa dei pari:", Rational(sum(1 for q in LANCI20 if q % 2 == 0), len(LANCI20)),
                [("$0{,}55$", D(55, 100)), ("$0{,}5$", D(1, 2)), ("$0{,}45$", D(45, 100)), ("$0{,}6$", D(3, 5))]),
    ],
    4: [
        num("3/8", P(lambda e: e.count("T") == 2, MONETE3), p="(a)"),
        num("7/8", P(lambda e: "T" in e, MONETE3), p="(b)"),
        num("1/4", P(lambda e: len(set(e)) == 1, MONETE3), p="(c)"),
    ],
    5: [
        num("0.55", D(40, 100) + D(25, 100) - D(10, 100), p="(a)"),
        num("0.45", 1 - (D(40, 100) + D(25, 100) - D(10, 100)), p="(b)"),
        num("0.3", D(40, 100) - D(10, 100), p="(c)"),
    ],
    6: [
        val4("(a)", P(lambda c: c[0] < 2 and c[1] < 2, combinations(range(6), 2)), [D(1, 9), D(2, 15), D(1, 30)]),
        val4("(b)", P(lambda c: c[0] < 2 or c[1] < 2, combinations(range(6), 2)), [D(2, 5), D(8, 15), D(2, 3)]),
        val4("(c)", P(lambda c: c[0] < 2 and c[1] < 2, product(range(6), repeat=2)), [D(1, 15), D(1, 3), D(2, 9)]),
    ],
    7: vf("L'affermazione vera è la", "(a)", ["(b)", "(c)", "(d)"], chk=[
        # (a): E e il suo opposto non hanno elementi comuni
        "len({2,4,6} & ({1,2,3,4,5,6} - {2,4,6})) == 0",
        # (b) falsa: {1} e {2} sono incompatibili ma non opposti
        "len({1} & {2}) == 0 and {1} | {2} != {1,2,3,4,5,6}",
        # (c) falsa: {1,2,3} e {3,4,5} hanno probabilità 1/2 ciascuno ma non sono opposti
        "Rational(3,6) + Rational(3,6) == 1 and {1,2,3} & {3,4,5} != set()",
        # (d) falsa: per {1} e {2} la probabilità dell'unione è 1/3, il prodotto 1/36
        "Rational(2,6) != Rational(1,6)*Rational(1,6)",
    ]),
    8: [
        num("1/130", D(binomial(4, 2), binomial(40, 2)), p="(a)"),
        num("5/26", 1 - D(binomial(36, 2), binomial(40, 2)), p="(b)"),
    ],
    # ---------------------------------------------------------------- indipendenza e condizionata (L33)
    9: [
        val4("(a)", P(lambda e: e[0] == "C" and e[1] >= 5, MD), [D(1, 12), D(1, 3), D(1, 4)]),
        vf("(b) gli eventi $E_C$ ed $E_{\\ge5}$", INDIP[0], INDIP[1:], chk=[
            "P(lambda e: e[0] == 'C' and e[1] >= 5, MD) == P(lambda e: e[0] == 'C', MD) * P(lambda e: e[1] >= 5, MD)"]),
    ],
    10: [
        val4("$P(E_1\\cap E_2)=$", P(lambda q: pari(q) and q >= 4, DADO), [D(1, 4), D(1, 2), D(1, 6)]),
        val4("$P(E_2\\mid E_1)=$", Pc(lambda q: q >= 4, pari, DADO), [D(1, 2), D(1, 3), D(1, 4)]),
        vf("Gli eventi $E_1$ ed $E_2$", NON_INDIP[0], NON_INDIP[1:], chk=[
            "Pc(lambda q: q >= 4, pari, DADO) != P(lambda q: q >= 4, DADO)"]),
    ],
    11: [
        num("6", len(URNA3), p="(a) numero di eventi elementari:"),
        num("2/3", P(lambda e: e[0] % 2 == 1, URNA3), p="(b) $P(E_A)=$"),
        num("1/3", P(lambda e: e[1] == 2, URNA3), p="$P(E_B)=$"),
        num("1/2", Pc(lambda e: e[1] == 2, lambda e: e[0] % 2 == 1, URNA3), p="$P(E_B\\mid E_A)=$"),
        vf("(c) gli eventi $E_A$ ed $E_B$", NON_INDIP[0], NON_INDIP[1:], chk=[
            "Pc(lambda e: e[1] == 2, lambda e: e[0] % 2 == 1, URNA3) != P(lambda e: e[1] == 2, URNA3)"]),
    ],
    12: [
        num("1/2", Pc(lambda e: e[0] + e[1] >= 10, lambda e: e[0] == 6, DUE), p="(a)"),
        num("1/3", Pc(lambda e: e[0] == e[1], lambda e: e[0] + e[1] >= 10, DUE), p="(b)"),
        num("1/2", Pc(lambda e: e[0] == 6, lambda e: e[0] + e[1] >= 10, DUE), p="(c)"),
    ],
    13: [
        val4("(a)", D(20, 60), [D(1, 10), D(2, 5), D(1, 4)]),
        val4("(b)", D(20, 50), [D(1, 3), D(1, 10), D(1, 4)]),
        vf("(c) gli eventi", NON_INDIP[0], NON_INDIP[1:], chk=["Rational(60,200)*Rational(50,200) != Rational(20,200)"]),
    ],
    14: [
        num("0.72", D(9, 10) * D(8, 10), p="(a)"),
        num("0.98", D(9, 10) + D(8, 10) - D(9, 10) * D(8, 10), p="(b)"),
        num("0.02", D(1, 10) * D(2, 10), p="(c)"),
    ],
    15: [
        vf("(a) se sono incompatibili,", "non sono indipendenti", ["sono indipendenti", "sono opposti"],
           chk=["0 != Rational(3,10)*Rational(4,10)", "Rational(3,10) + Rational(4,10) != 1"]),
        opzioni("(b) $P(E_1\\cup E_2)=$", D(3, 10) + D(4, 10) - D(3, 10) * D(4, 10),
                [("$0{,}58$", D(58, 100)), ("$0{,}7$", D(7, 10)), ("$0{,}12$", D(12, 100)), ("$0{,}82$", D(82, 100))]),
    ],
    16: [
        num("1/2", P(lambda e: pari(e[1]), URNA4_CON), p="(a) $P(E_B)=$"),
        num("1/2", Pc(lambda e: pari(e[1]), lambda e: pari(e[0]), URNA4_CON), p="$P(E_B\\mid E_A)=$"),
        num("1/2", P(lambda e: pari(e[1]), URNA4_SENZA), p="(b) $P(E_B)=$"),
        num("1/3", Pc(lambda e: pari(e[1]), lambda e: pari(e[0]), URNA4_SENZA), p="$P(E_B\\mid E_A)=$"),
        vf("Gli eventi sono indipendenti", "solo con la reimmissione",
           ["solo senza la reimmissione", "in entrambi i casi", "in nessuno dei due casi"], chk=[
               "Pc(lambda e: pari(e[1]), lambda e: pari(e[0]), URNA4_CON) == P(lambda e: pari(e[1]), URNA4_CON)",
               "Pc(lambda e: pari(e[1]), lambda e: pari(e[0]), URNA4_SENZA) != P(lambda e: pari(e[1]), URNA4_SENZA)"]),
    ],
    # ---------------------------------------------------------------- distribuzione, permutazioni, binomiale (L33)
    17: [
        num("120", factorial(5), p="$5!=$"),
        num("720", factorial(6), p="$6!=$"),
        num("35", binomial(7, 3), p="$\\binom73=$"),
        num("45", binomial(10, 2), p="$\\binom{10}2=$"),
        num("45", binomial(10, 8), p="$\\binom{10}8=$"),
    ],
    18: [
        val4("(a)", factorial(4), [16, 4, 12]),
        val4("(b)", binomial(7, 2), [42, 14, 49]),
        val4("(c)", 7 * 6, [21, 49, 13]),
    ],
    19: [
        tup("(1/16,1/4,3/8,1/4,1/16)", [P(lambda e, a=a: e.count("T") == a, product("TC", repeat=4)) for a in range(5)],
            p="$\\bigl(P(X=0),P(X=1),P(X=2),P(X=3),P(X=4)\\bigr)=$"),
        num("5/16", P(lambda e: e.count("T") >= 3, product("TC", repeat=4)), p="$P(X\\ge3)=$"),
    ],
    20: [
        val4("(a) $P(X=1)=$", P(lambda e: max(e) == 1, DUE), [D(1, 6), D(1, 18), D(1, 12)]),
        val4("$P(X=3)=$", P(lambda e: max(e) == 3, DUE), [D(1, 6), D(1, 12), D(1, 4)]),
        val4("$P(X=6)=$", P(lambda e: max(e) == 6, DUE), [D(1, 6), D(1, 3), D(5, 18)]),
        val4("(b) $P(X\\le3)=$", P(lambda e: max(e) <= 3, DUE), [D(1, 2), D(5, 36), D(1, 12)]),
    ],
    21: [
        num("35/128", binomial(8, 4) / D(2**8), p="(a) $P(E_{T=4})=$"),
        num("1/256", D(1, 2**8), p="(b)"),
        num("255/256", 1 - D(1, 2**8), p="(c)"),
    ],
    22: [
        opzioni("(a) $P(X=4)=$", bino(4, 4, D(7, 10)),
                [("$0{,}2401$", D(2401, 10000)), ("$0{,}0081$", D(81, 10000)), ("$0{,}28$", D(28, 100)), ("$0{,}7$", D(7, 10))]),
        opzioni("(b) $P(X=3)=$", bino(4, 3, D(7, 10)),
                [("$0{,}4116$", D(4116, 10000)), ("$0{,}1029$", D(1029, 10000)), ("$0{,}0756$", D(756, 10000)), ("$0{,}75$", D(75, 100))]),
        opzioni("(c) $P(X\\ge3)=$", bino(4, 3, D(7, 10)) + bino(4, 4, D(7, 10)),
                [("$0{,}6517$", D(6517, 10000)), ("$0{,}3483$", D(3483, 10000)), ("$0{,}4116$", D(4116, 10000)), ("$0{,}9163$", D(9163, 10000))]),
    ],
    23: [
        val4("(a)", binomial(5, 2) / D(32), [D(1, 32), D(1, 5), D(3, 16)]),
        val4("(b)", 2 / D(32), [D(1, 32), D(1, 8), D(1, 3)]),
        vf("(c) le scatole più probabili:", "la $2$ e la $3$", ["solo la $2$", "la $0$ e la $5$", "sono tutte ugualmente probabili"],
           chk=["binomial(5,2) == binomial(5,3) and all(binomial(5,j) < 10 for j in (0,1,4,5))"]),
    ],
    24: [
        num("0.3487", D(9, 10)**10, tol=0.001, p="(a) (tre cifre decimali)"),
        num("0.7361", bino(10, 10, D(9, 10)) + bino(10, 9, D(9, 10)), tol=0.001, p="(b) (tre cifre decimali)"),
        vf("(c)", "no: le germinazioni non sarebbero più indipendenti",
           ["sì: la probabilità di germinare di ogni seme resta $0{,}9$",
            "no: con $10$ semi la binomiale non si può usare",
            "sì: basta che i semi vengano dallo stesso lotto"],
           chk=["abs(float(Rational(9,10)**10 - Rational(3487,10000))) < 0.001"]),
    ],
    # ---------------------------------------------------------------- media, varianza e deviazione standard (L33)
    25: [
        num("8", Rational(sum(GERM), len(GERM)), p="(a) $m_8=$"),
        num("1/4", Rational(GERM.count(7), len(GERM)), p="(b) $f_8(7)=$"),
        num("1/4", Rational(GERM.count(8), len(GERM)), p="$f_8(8)=$"),
        num("1/4", Rational(GERM.count(9), len(GERM)), p="$f_8(9)=$"),
    ],
    26: [
        opzioni("$\\langle X\\rangle=$", atteso(V26, P26),
                [("$0{,}7$", D(7, 10)), ("$1$", D(1)), ("$0{,}5$", D(1, 2)), ("$1{,}1$", D(11, 10))]),
        opzioni("$\\langle X^2\\rangle=$", atteso([q**2 for q in V26], P26),
                [("$1{,}1$", D(11, 10)), ("$0{,}49$", D(49, 100)), ("$0{,}7$", D(7, 10)), ("$1{,}4$", D(14, 10))]),
        opzioni("$\\sigma^2=$", atteso([q**2 for q in V26], P26) - atteso(V26, P26)**2,
                [("$0{,}61$", D(61, 100)), ("$0{,}4$", D(4, 10)), ("$1{,}1$", D(11, 10)), ("$0{,}21$", D(21, 100))]),
    ],
    27: [
        val4("$\\langle V\\rangle=$", atteso([q - 2 for q in DADO], [D(1, 6)] * 6), [D(7, 2), D(-1, 2), D(1, 2)]),
        vf("Il gioco", "conviene al giocatore", ["non conviene al giocatore", "è equo"],
           chk=["atteso([q - 2 for q in DADO], [Rational(1, 6)] * 6) > 0"]),
    ],
    28: [
        num("6", 20 * D(3, 10), p="$\\langle X\\rangle=$",
            chk=["atteso(list(range(21)), [bino(20, j, Rational(3, 10)) for j in range(21)]) == 6"]),
        num("4.2", 20 * D(3, 10) * D(7, 10), p="$\\sigma^2=$",
            chk=["atteso([j**2 for j in range(21)], [bino(20, j, Rational(3, 10)) for j in range(21)]) - 36 == Rational(21, 5)"]),
        num("sqrt(4.2)", sqrt(D(21, 5)), tol=0.01, p="$\\sigma\\approx$ (due cifre decimali)"),
    ],
    29: [
        val4("$\\langle X\\rangle=$", atteso([1, 2, 3, 4], [D(1, 4)] * 4), [2, 3, D(10, 3)]),
        val4("$\\langle X^2\\rangle=$", atteso([1, 4, 9, 16], [D(1, 4)] * 4), [D(25, 4), 30, D(5, 4)]),
        val4("$\\sigma^2=$", atteso([1, 4, 9, 16], [D(1, 4)] * 4) - D(25, 4), [D(5, 2), D(1, 2), D(15, 2)]),
    ],
    30: [
        num("1", atteso([1, 1], [D(1, 2)] * 2), p="$\\sigma_X^2=$"),
        num("3", atteso([9, 0, 9], [D(1, 6), D(2, 3), D(1, 6)]), p="$\\sigma_Y^2=$",
            chk=["atteso([-3, 0, 3], [Rational(1, 6), Rational(2, 3), Rational(1, 6)]) == 0", "atteso([-1, 1], [Rational(1, 2)] * 2) == 0"]),
        vf("È più dispersa", "$Y$", ["$X$", "nessuna delle due: hanno la stessa media"],
           chk=["atteso([9, 0, 9], [Rational(1, 6), Rational(2, 3), Rational(1, 6)]) > 1"]),
    ],
}
