# Risposte della Scheda 12 (L34-L35 e ripasso della probabilità). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.
# Le probabilità si ricalcolano contando gli eventi elementari (itertools), con la binomiale o con gli integrali.

from itertools import product
from collections import Counter

DADO = range(1, 7)
DUE = list(product(DADO, DADO))
TRE = list(product(DADO, DADO, DADO))
D = Rational
C = binomial
xx = Symbol("xx", real=True)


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


def bino(nn, kk, pp):
    return C(nn, kk) * pp**kk * (1 - pp)**(nn - kk)


def atteso(valori, prob):
    return sum(S(v) * S(q) for v, q in zip(valori, prob))


def varianza(valori, prob):
    mm = atteso(valori, prob)
    return atteso([(S(v) - mm)**2 for v in valori], prob)


def media(dati):
    return Rational(sum(S(q) for q in dati), len(dati))


def varcamp(dati):
    mm = media(dati)
    return sum((S(q) - mm)**2 for q in dati) / (len(dati) - 1)


def mediana(dati):
    d = sorted(S(q) for q in dati)
    n = len(d)
    return d[n // 2] if n % 2 else (d[n // 2 - 1] + d[n // 2]) / 2


def moda(dati):
    c = Counter(dati)
    top = max(c.values())
    mode = [q for q in c if c[q] == top]
    assert len(mode) == 1
    return S(mode[0])


def dec(q):
    """Un decimale scritto con la virgola: dec('0.55') -> '$0{,}55$'."""
    return "$" + q.replace("-", "-").replace(".", "{,}") + "$"


def ndec(p, ref, altri, chk=None):
    """Scelta multipla fra valori decimali scritti come stringhe ('5.78', ...)."""
    return opzioni(p, ref, [(dec(w), S(w)) for w in altri], chk=chk)


# ------------------------------------------------------------------- dati
X4, P4 = [D(12, 10), D(24, 10), D(48, 10), D(56, 10), D(112, 10)], [D(5, 100), D(1, 10), D(1, 2), D(15, 100), D(2, 10)]
X5, P5 = [D(35, 10), D(62, 10), D(8), D(122, 10)], [D(1, 10), D(3, 10), D(4, 10), D(2, 10)]
LOTTO = C(90, 5)
CARTE5 = C(52, 5)
NORM = lambda kk: erf(kk / sqrt(2))          # P(|X-m| <= k sigma) per la normale
RISO = [1001, 999, 1001, 997, 1001, 996, 1001, 1004, 1004, 1004, 999, 1002, 997, 1004, 997, 1004, 1000, 996, 998, 999,
        999, 1002, 997, 1002, 996, 1004, 999, 997, 996, 1000]
CHIODI = [502, 500, 502, 503, 503, 497, 501, 500, 502, 498, 503, 500, 499, 501, 499, 500, 498, 503, 503, 497]
M25 = [1, 0, 1, 0, 0, -1, 2, -1, 0, 1, 3, -1, -1, 0, 0, -1, 0, 1, -2, -2, 0, -2, -1, -2, 1]
M30 = [8, 4, 10, 16, 11, 13, 7, 13, 8, 9, 10, 6, 10, 9, 13, 8, 7, 9, 9, 9, 7, 9, 9, 10, 9, 9, 7, 9, 12, 11]
SOL = [D(35, 2)] * 4 + [D(37, 2)] * 26 + [D(39, 2)] * 47 + [D(41, 2)] * 46 + [D(43, 2)] * 22 + [D(45, 2)] * 5
BIMBI = [72] * 1 + [77] * 6 + [82] * 5 + [87] * 12 + [92] * 18 + [97] * 10 + [102] * 7 + [107] * 1

R = {
    # ---------------------------------------------------------------- eventi e valore atteso (ripasso)
    1: num("1/3", P(lambda q: q in (3, 5), DADO)),
    2: [
        val4("(a)", P(lambda q: q % 2 == 1, DADO), [D(1, 3), D(1, 6), D(2, 3)]),
        val4("(b)", P(lambda q: q == 1, DADO), [D(1, 2), D(1, 3), D(5, 6)]),
        val4("(c)", P(lambda q: q > 6, DADO), [D(1, 6), D(1, 2), 1]),
        val4("(d)", P(lambda q: q >= 6, DADO), [0, D(1, 3), D(5, 6)]),
    ],
    3: [
        num("1/2", P(lambda q: q == 1 or q > 4, DADO), p="(a)"),
        num("1/2", P(lambda q: q > 6 or q % 2 == 1, DADO), p="(b)"),
        num("2/3", P(lambda q: q >= 5 or q % 2 == 0, DADO), p="(c)"),
    ],
    4: [
        ndec("$\\langle X\\rangle=$", atteso(X4, P4), ["5.78", "5.04", "6.2", "4.8"]),
        ndec("$\\sigma^2\\simeq$", D(855, 100), ["8.55", "41.96", "33.41", "2.92"],
             chk=["abs(float(varianza(X4, P4)) - 8.55) < 0.005"]),
        ndec("$\\sigma\\simeq$", D(292, 100), ["2.92", "8.55", "1.71", "5.78"],
             chk=["abs(float(sqrt(varianza(X4, P4))) - 2.92) < 0.005"]),
    ],
    5: [
        num("9.85", atteso([q + 2 for q in X5], P5), p="(a)"),
        num("15.7", atteso([2 * q for q in X5], P5), p="(b)"),
        num("5.85", atteso([q - 2 for q in X5], P5), p="(c)"),
        num("16.7", atteso([2 * q + 1 for q in X5], P5), p="(d)"),
    ],
    6: [
        ndec("$\\sigma^2(X+a)=\\sigma^2(X-a)=$", varianza([q + 2 for q in X5], P5), ["6.5025", "10.5025", "8.5025", "26.01"],
             chk=["varianza([q - 2 for q in X5], P5) == varianza(X5, P5)"]),
        ndec("$\\sigma^2(aX)=\\sigma^2(aX+b)=$", varianza([2 * q for q in X5], P5), ["26.01", "13.005", "6.5025", "27.01"],
             chk=["varianza([2 * q + 1 for q in X5], P5) == varianza([2 * q for q in X5], P5)"]),
        ndec("deviazione standard di $aX$:", sqrt(varianza([2 * q for q in X5], P5)), ["5.1", "2.55", "26.01", "10.2"]),
    ],
    7: [
        num("2", atteso([1, 2, 4], [D(1, 2), D(1, 4), D(1, 4)]), p="(a) $\\langle X\\rangle=$"),
        num("3/2", varianza([1, 2, 4], [D(1, 2), D(1, 4), D(1, 4)]), p="$\\sigma^2=$"),
        num("3/4", atteso([log(q, 2) for q in (1, 2, 4)], [D(1, 2), D(1, 4), D(1, 4)]), p="(b) $\\langle\\log_2X\\rangle=$"),
        num("1/12", D(1, 4) * D(1, 3), p="(c) $P(E_1\\cap E_2)=$"),
        num("1/2", D(1, 4) + D(1, 3) - D(1, 4) * D(1, 3), p="$P(E_1\\cup E_2)=$"),
    ],
    8: val4("$P=$", D(4, 52) + D(26, 52) - D(2, 52), [D(15, 26), D(1, 26), D(1, 2)]),
    9: num("2/11", D(sum(1 for e in DUE if 2 in e and sum(e) == 6), sum(1 for e in DUE if 2 in e))),
    10: [
        val4("(a)", P(lambda e: e == ("T", "T"), product("TC", repeat=2)), [D(1, 2), D(1, 3), D(3, 4)]),
        val4("(b)", P(lambda e: e == ("T", "C"), product("TC", repeat=2)), [D(1, 2), D(1, 3), D(3, 4)]),
        val4("(c)", P(lambda e: set(e) == {"T", "C"}, product("TC", repeat=2)), [D(1, 4), D(1, 3), D(3, 4)]),
        val4("(d)", P(lambda e: "T" in e, product("TC", repeat=2)), [D(1, 2), D(1, 4), D(2, 3)]),
    ],
    11: [
        num("3/8", D(15000, 40000), p="bianca:"),
        num("1/8", D(40000 - 15000 - 20000, 40000), p="rossa:"),
        num("1/2", D(20000, 40000), p="verde:"),
    ],
    # ---------------------------------------------------------------- contare (ripasso)
    12: [
        num("11/130", C(12, 2) / C(40, 2), p="(a)"),
        num("11/156", C(11, 2) / C(40, 2), p="(b)"),
        num("187/780", D(11 * 17) / C(40, 2), p="(c)"),
    ],
    13: [
        val4("(a)", D(1, 2)**3 * D(1, 8)**2 * D(3, 8), [D(45, 256), D(1, 64), D(3, 64)]),
        val4("(b)", 60 * D(1, 2)**3 * D(1, 8)**2 * D(3, 8), [D(3, 1024), D(9, 512), D(15, 1024)]),
    ],
    14: [
        num("1-0.9^10", 1 - D(9, 10)**10, tol=0.001, p="(a)"),
        num("0.1^5*0.3^3*0.6^2", D(1, 10)**5 * D(3, 10)**3 * D(6, 10)**2, p="(b)"),
        num("2520*0.1^5*0.3^3*0.6^2", C(10, 5) * C(5, 3) * D(1, 10)**5 * D(3, 10)**3 * D(6, 10)**2, p="(c)"),
    ],
    15: [
        opzioni("(a)", D(40 * 39 * 38 * 10 * 9 * 30, 80 * 79 * 78 * 77 * 76 * 75), [
            ("$\\dfrac{40\\cdot39\\cdot38\\cdot10\\cdot9\\cdot30}{80\\cdot79\\cdot78\\cdot77\\cdot76\\cdot75}$", D(40 * 39 * 38 * 10 * 9 * 30, 80 * 79 * 78 * 77 * 76 * 75)),
            ("$\\bigl(\\frac12\\bigr)^3\\bigl(\\frac18\\bigr)^2\\frac38$", D(3, 1024)),
            ("$\\dfrac{\\binom{40}3\\binom{10}2\\binom{30}1}{\\binom{80}6}$", C(40, 3) * C(10, 2) * 30 / C(80, 6)),
            ("$\\dfrac{40\\cdot39\\cdot38\\cdot10\\cdot9\\cdot30}{80^6}$", D(40 * 39 * 38 * 10 * 9 * 30, 80**6)),
        ]),
        opzioni("(b)", C(40, 3) * C(10, 2) * 30 / C(80, 6), [
            ("$\\dfrac{\\binom{40}3\\binom{10}2\\binom{30}1}{\\binom{80}6}$", C(40, 3) * C(10, 2) * 30 / C(80, 6)),
            ("$\\dfrac{40\\cdot39\\cdot38\\cdot10\\cdot9\\cdot30}{80\\cdot79\\cdot78\\cdot77\\cdot76\\cdot75}$", D(40 * 39 * 38 * 10 * 9 * 30, 80 * 79 * 78 * 77 * 76 * 75)),
            ("$60\\bigl(\\frac12\\bigr)^3\\bigl(\\frac18\\bigr)^2\\frac38$", D(45, 256)),
            ("$\\dfrac{\\binom{40}3+\\binom{10}2+\\binom{30}1}{\\binom{80}6}$", (C(40, 3) + C(10, 2) + 30) / C(80, 6)),
        ],
            chk=["60 * Rational(40 * 39 * 38 * 10 * 9 * 30, 80 * 79 * 78 * 77 * 76 * 75) == binomial(40, 3) * binomial(10, 2) * 30 / binomial(80, 6)"]),
        opzioni("(c)", C(40, 3)**2 / C(80, 6), [
            ("$\\dfrac{\\binom{40}3\\binom{40}3}{\\binom{80}6}$", C(40, 3)**2 / C(80, 6)),
            ("$\\dfrac{\\binom{40}3}{\\binom{80}6}$", C(40, 3) / C(80, 6)),
            ("$\\binom63\\bigl(\\frac12\\bigr)^6$", C(6, 3) * D(1, 2)**6),
            ("$\\dfrac{\\binom{40}3\\binom{10}2\\binom{30}1}{\\binom{80}6}$", C(40, 3) * C(10, 2) * 30 / C(80, 6)),
        ]),
    ],
    16: [
        val4("(a)", C(88, 3) / LOTTO, [D(1, 4005), D(1, 400), D(1, 11748)]),
        val4("(b)", C(87, 2) / LOTTO, [D(1, 117480), D(1, 1174), D(2, 801)]),
        val4("(c)", D(86) / LOTTO, [D(4, 43949268), D(1, 11748), D(1, 43949268)]),
        val4("(d)", 1 / LOTTO, [D(1, 511038), D(1, 90**5), D(5, 43949268)]),
    ],
    17: [
        num("0.0225", C(5, 2) * C(85, 3) / LOTTO, tol=0.0001, p="(a) (quattro cifre decimali)"),
        num("1/1231", C(5, 3) * C(85, 2) / LOTTO, tol=0.000002, p="(b)"),
        num("1/103410", C(5, 4) * 85 / LOTTO, p="(c)"),
        num("0.0233", (C(5, 2) * C(85, 3) + C(5, 3) * C(85, 2) + C(5, 4) * 85 + 1) / LOTTO, tol=0.0001, p="(d) (quattro cifre decimali)"),
    ],
    18: [
        num("1/108290", C(4, 3) * C(4, 2) / CARTE5, p="(a)"),
        num("6/4165", 13 * 12 * C(4, 3) * C(4, 2) / CARTE5, p="(b)"),
    ],
    # ---------------------------------------------------------------- binomiale (ripasso)
    19: [
        vf("(a) La binomiale descrive", "il numero di successi in $n$ prove indipendenti con la stessa probabilità di successo $p$",
           ["il numero di prove necessarie per ottenere il primo successo",
            "il numero di successi in $n$ estrazioni senza reinserimento",
            "il risultato di una sola prova con $n$ esiti equiprobabili"], chk=["True"]),
        opzioni("(b) $P(X=k)=$", bino(10, 3, D(1, 4)), [
            ("$\\binom nkp^k(1-p)^{n-k}$", bino(10, 3, D(1, 4))),
            ("$p^k(1-p)^{n-k}$", D(1, 4)**3 * D(3, 4)**7),
            ("$\\binom nkp^{n-k}(1-p)^k$", C(10, 3) * D(1, 4)**7 * D(3, 4)**3),
            ("$\\binom nk\\frac1{2^n}$", C(10, 3) * D(1, 2**10)),
        ]),
        vf("(c) valore atteso e varianza:", "$\\langle X\\rangle=np$, $\\sigma^2=np(1-p)$",
           ["$\\langle X\\rangle=np$, $\\sigma^2=np$", "$\\langle X\\rangle=p$, $\\sigma^2=p(1-p)$", "$\\langle X\\rangle=np(1-p)$, $\\sigma^2=np$"],
           chk=["atteso(list(range(11)), [bino(10, j, Rational(1, 4)) for j in range(11)]) == Rational(10, 4)",
                "varianza(list(range(11)), [bino(10, j, Rational(1, 4)) for j in range(11)]) == Rational(30, 16)"]),
    ],
    20: [
        ndec("(a) $P(X=8)\\simeq$", D(30, 100), ["0.30", "0.17", "0.80", "0.08"],
             chk=["abs(float(bino(10, 8, Rational(8, 10))) - 0.30) < 0.005"]),
        val4("(b) in media guariscono", 10 * D(8, 10), [D(10), D(16, 10), D(5)],
             chk=["atteso(list(range(11)), [bino(10, j, Rational(8, 10)) for j in range(11)]) == 8"]),
    ],
    21: [
        num("1/1024", D(1, 2**10), p="(a)"),
        num("291/512", sum(bino(10, j, D(1, 2)) for j in (3, 4, 5)), p="(b)"),
        num("105/512", bino(10, 4, D(1, 2)), p="(c)"),
    ],
    22: [
        val4("(a)", D(1, 2**10), [D(15, 128), D(3, 10), D(1, 8)],
             chk=["P(lambda e: (e[0] + e[1]) % 2 == 0, DUE) == Rational(1, 2)"]),
        val4("(b)", sum(bino(10, j, D(1, 2)) for j in range(4)), [D(15, 128), D(1, 2), D(7, 64)]),
        val4("(c)", bino(10, 0, D(1, 2)), [0, D(1, 2), D(1, 10)]),
        val4("(d)", bino(10, 10, D(1, 2)), [1, D(1, 2), D(1, 10)]),
        val4("(e)", bino(10, 3, D(1, 2)), [D(1, 1024), D(11, 64), D(3, 10)]),
    ],
    23: [
        num("1944/390625", D(2, 5)**3 * D(3, 5)**5, p="(a)"),
        num("108864/390625", bino(8, 3, D(2, 5)), p="(b)"),
        num("6561/390625", bino(8, 0, D(2, 5)), p="(c)"),
        num("256/390625", bino(8, 8, D(2, 5)), p="(d)"),
        num("16/5", atteso(list(range(9)), [bino(8, j, D(2, 5)) for j in range(9)]), p="$\\langle X\\rangle=$"),
        num("48/25", varianza(list(range(9)), [bino(8, j, D(2, 5)) for j in range(9)]), p="$\\sigma^2=$"),
    ],
    24: [
        val4("(a)", bino(6, 2, D(1, 8)), [D(1, 64), D(15, 64), D(2401, 4096)]),
        val4("(b)", 6 * D(1, 8), [D(1, 8), D(21, 32), D(2)]),
        val4("(c)", 6 * D(1, 8) * D(7, 8), [D(3, 4), D(7, 64), D(9, 16)],
             chk=["varianza(list(range(7)), [bino(6, j, Rational(1, 8)) for j in range(7)]) == Rational(21, 32)"]),
    ],
    25: [
        num("3125/7776", bino(5, 0, D(1, 6)), p="(a)"),
        num("250/7776", bino(5, 3, D(1, 6)), p="(b)"),
        num("4651/7776", 1 - bino(5, 0, D(1, 6)), p="(c)"),
        num("10/1944", C(5, 3) * D(1, 3)**2 * D(1, 6)**3, p="(d)"),
        num("30/648", C(5, 2) * C(3, 2) * D(1, 3)**2 * D(1, 6)**2 * D(1, 2), p="(e)"),
        num("25/7917", C(10, 2) * C(5, 3) / C(30, 5), p="(f)"),
    ],
    26: [
        val4("(a)", bino(5, 0, D(1, 3)), [D(1, 243), D(211, 243), D(2, 3)]),
        val4("(b)", bino(5, 3, D(1, 3)), [D(1, 27), D(10, 243), D(1, 3)]),
        val4("(c)", C(5, 3) * D(1, 3)**3 * D(1, 2)**2, [D(1, 108), D(40, 243), D(1, 6)]),
        val4("(d)", C(5, 2) * C(3, 2) * D(1, 3)**2 * D(1, 2)**2 * D(1, 6), [D(1, 216), D(5, 108), D(1, 3)]),
    ],
    27: [
        num("1-(22/30)^3", 1 - D(22, 30)**3, p="(a)"),
        num("18/29", 1 - D(22 * 21 * 20, 30 * 29 * 28), p="(b)"),
    ],
    28: [
        val4("(a)", D(1, 9) + D(1, 4) + D(1, 36), [D(1, 3), D(11, 18), D(1, 2)]),
        val4("(b)", D(1, 3)**2, [D(1, 3), D(2, 3), D(1, 6)]),
        val4("(c)", D(1, 2)**2, [D(1, 2), D(1, 9), D(7, 18)]),
        val4("(d)", 1 - (D(1, 9) + D(1, 4) + D(1, 36)), [D(7, 18), D(1, 2), D(2, 3)]),
        val4("(e)", 0, [D(1, 36), D(1, 6), D(1, 18)]),
    ],
    29: [
        num("1/36", P(lambda e: len(set(e)) == 1, TRE), p="(a)"),
        num("35/36", P(lambda e: len(set(e)) > 1, TRE), p="(b)"),
        num("7/8", P(lambda e: any(q % 2 == 0 for q in e), TRE), p="(c)"),
        num("1/8", P(lambda e: all(q % 2 == 1 for q in e), TRE), p="(d)"),
        num("1/8", P(lambda e: all(q % 2 == 0 for q in e), TRE), p="(e)"),
    ],
    # ---------------------------------------------------------------- probabilità condizionata (ripasso)
    30: val4("$P=$", D(sum(1 for q in range(1, 91) if q % 4 == 0 and q % 6 == 0), sum(1 for q in range(1, 91) if q % 4 == 0)),
             [D(7, 90), D(1, 6), D(11, 45)]),
    31: [
        num("11/36", P(lambda e: 2 in e, DUE), p="$P(E_1)=$"),
        num("1/18", P(lambda e: 2 in e and sum(e) == 6, DUE), p="$P(E_1\\cap E_2)=$"),
        num("2/11", P(lambda e: 2 in e and sum(e) == 6, DUE) / P(lambda e: 2 in e, DUE), p="$P(E_2\\mid E_1)=$"),
    ],
    32: [
        num("3/4", 1 - D(1, 4), p="(i) $P(N)=$"),
        num("3/5", D(1, 10) + D(1, 2), p="(ii)"),
        num("5/8", (1 - D(1, 4) - D(1, 2)) / (1 - D(1, 10) - D(1, 2)), p="(iii) $P(N\\mid\\mathbf2)=$"),
        vf("(b) gli eventi", "non sono indipendenti", ["sono indipendenti", "sono incompatibili"],
           chk=["(1 - Rational(1, 4) - Rational(1, 2)) != (1 - Rational(1, 4)) * (1 - Rational(1, 10) - Rational(1, 2))",
                "1 - Rational(1, 4) - Rational(1, 2) != 0"]),
    ],
    33: ndec("$P(\\text{guarigione})=$", D(8, 10) * D(6, 10) + D(5, 100) * D(4, 10), ["0.5", "0.48", "0.85", "0.425"]),
    34: num("8/17", D(8, 10) * D(4, 10) / (D(8, 10) * D(4, 10) + D(6, 10) * D(6, 10))),
    35: val4("$P(\\text{prima}\\mid\\text{nera})=$", (D(1, 2) * D(1, 3)) / (D(1, 2) * D(1, 3) + D(1, 2) * D(3, 7)),
             [D(1, 3), D(8, 21), D(1, 2)]),
    36: [
        num("125/216", D(5, 6)**3, p="(a)"),
        num("0.554", D(1, 6) * sum(D(5, 6)**n for n in range(1, 7)), tol=0.001, p="(b) (tre cifre decimali)"),
    ],
    37: [
        val4("(a) $m=$", 12 * D(1, 3), [3, 6, D(8, 3)]),
        val4("$\\sigma^2=$", 12 * D(1, 3) * D(2, 3), [4, D(4, 3), D(2, 9)],
             chk=["varianza(list(range(13)), [bino(12, j, Rational(1, 3)) for j in range(13)]) == Rational(8, 3)"]),
        opzioni("(b) $P=$", sum(bino(n, 10, D(1, 3)) * D(6 - abs(n - 7), 36) for n in (10, 11, 12)), [
            ("$\\bigl(\\frac13\\bigr)^{10}\\frac3{36}+11\\bigl(\\frac13\\bigr)^{10}\\frac23\\cdot\\frac2{36}+66\\bigl(\\frac13\\bigr)^{10}\\bigl(\\frac23\\bigr)^2\\frac1{36}$",
             sum(bino(n, 10, D(1, 3)) * D(6 - abs(n - 7), 36) for n in (10, 11, 12))),
            ("$\\bigl(\\frac13\\bigr)^{10}$", D(1, 3**10)),
            ("$\\binom{12}{10}\\bigl(\\frac13\\bigr)^{10}\\bigl(\\frac23\\bigr)^2$", bino(12, 10, D(1, 3))),
            ("$\\bigl(\\frac13\\bigr)^{10}\\frac3{36}+\\bigl(\\frac13\\bigr)^{10}\\frac2{36}+\\bigl(\\frac13\\bigr)^{10}\\frac1{36}$", D(6, 36) * D(1, 3**10)),
        ], chk=["all(Rational(6 - abs(n - 7), 36) == P(lambda e, n=n: sum(e) == n, DUE) for n in (10, 11, 12))"]),
    ],
    # ---------------------------------------------------------------- variabili continue (L34)
    38: [
        num("1/4", 1 / integrate(1, (xx, 4, 8)), p="$\\rho(x)=$ (su $[4,8]$)"),
        num("6", integrate(xx / 4, (xx, 4, 8)), p="$\\langle X\\rangle=$"),
        num("4/3", integrate((xx - 6)**2 / 4, (xx, 4, 8)), p="$\\sigma^2=$"),
        num("1.155", sqrt(D(4, 3)), tol=0.005, p="$\\sigma\\simeq$"),
    ],
    39: [
        num("3", 1 / integrate((xx - 1)**2, (xx, 0, 1)), p="(a) $C=$"),
        num("1/4", integrate(3 * xx * (xx - 1)**2, (xx, 0, 1)), p="(b) $m=$"),
        num("3/80", integrate(3 * (xx - D(1, 4))**2 * (xx - 1)**2, (xx, 0, 1)), p="$\\sigma^2=$"),
        num("0.048", integrate(3 * (xx - 1)**2, (xx, D(1, 4) + 2 * sqrt(D(3, 80)), 1)), tol=0.001, p="(c) (tre cifre decimali)",
            chk=["Rational(1, 4) - 2 * sqrt(Rational(3, 80)) < 0"]),
    ],
    40: [
        val4("(a) $b=$", 1, [3, 0, D(1, 3)], chk=["integrate(3 / xx**4, (xx, 1, oo)) == 1"]),
        val4("(b) $\\langle X\\rangle=$", integrate(3 / xx**3, (xx, 1, oo)), [3, 1, D(3, 4)]),
        val4("$\\sigma^2=$", integrate(3 / xx**2, (xx, 1, oo)) - D(9, 4), [3, D(3, 2), D(9, 4)]),
        ndec("(c)", D(46, 1000), ["0.046", "0.44", "0.5", "0.0027"],
             chk=["abs(float(integrate(3 / xx**4, (xx, Rational(3, 2) + Rational(3, 2) * sqrt(3) / 2, oo))) - 0.046) < 0.0005",
                  "Rational(3, 2) - Rational(3, 2) * sqrt(3) / 2 < 1"]),
        val4("(d)", integrate(3 / xx**4, (xx, 1, 2)), [D(1, 8), D(3, 8), 1]),
    ],
    41: [
        num("0", integrate(xx * D(3, 4) * (1 - xx**2), (xx, -1, 1)), p="(a) $\\langle X\\rangle=$"),
        num("1/5", integrate(xx**2 * D(3, 4) * (1 - xx**2), (xx, -1, 1)), p="$\\sigma^2=$"),
        num("0.016", 2 * integrate(D(3, 4) * (1 - xx**2), (xx, 2 / sqrt(5), 1)), tol=0.001, p="(b) (tre cifre decimali)"),
    ],
    42: [
        opzioni("(a)", integrate(log(2) / 2**xx, (xx, 0, 1)),
                [("$\\frac12$", D(1, 2)), ("$\\log2$", log(2)), ("$\\frac14$", D(1, 4)), ("$1-\\log2$", 1 - log(2))]),
        opzioni("(b) $\\langle X\\rangle=$", 1 / log(2),
                [("$\\frac1{\\log2}$", 1 / log(2)), ("$\\log2$", log(2)), ("$2$", S(2)), ("$\\frac12$", D(1, 2))],
             chk=["simplify(integrate(xx * log(2) / 2**xx, (xx, 0, oo)) - 1 / log(2)) == 0"]),
    ],
    43: [
        vf("valore atteso di $X+a$:", "$m+a$", ["$m$", "$a\\,m$", "$m+a^2$"], chk=["True"]),
        vf("deviazione standard di $X+a$:", "$\\sigma$", ["$\\sigma+a$", "$a\\,\\sigma$", "$\\sigma+a^2$"], chk=["True"]),
    ],
    # ---------------------------------------------------------------- normale e limite centrale (L34)
    44: vf("Per $N$ grande, la media empirica $m_N$ di $N$ prove indipendenti è approssimativamente",
           "normale, con media $\\langle X\\rangle$ e deviazione standard $\\frac\\sigma{\\sqrt N}$",
           ["normale, con media $\\langle X\\rangle$ e deviazione standard $\\sigma$",
            "uguale a $\\langle X\\rangle$, senza dispersione",
            "binomiale, con media $N\\langle X\\rangle$ e varianza $N\\sigma^2$"], chk=["True"]),
    45: [
        opzioni("(a)", D(6826, 10000), [("$68{,}26\\%$", D(6826, 10000)), ("$95{,}44\\%$", D(9544, 10000)), ("$50\\%$", D(1, 2)), ("$34{,}13\\%$", D(3413, 10000))],
                chk=["abs(float(NORM(1)) - 0.6826) < 0.0005"]),
        opzioni("(b)", D(9544, 10000), [("$95{,}44\\%$", D(9544, 10000)), ("$68{,}26\\%$", D(6826, 10000)), ("$99{,}73\\%$", D(9973, 10000)), ("$47{,}72\\%$", D(4772, 10000))],
                chk=["abs(float(NORM(2)) - 0.9544) < 0.0005"]),
        opzioni("(c)", D(228, 10000), [("$2{,}28\\%$", D(228, 10000)), ("$4{,}56\\%$", D(456, 10000)), ("$15{,}87\\%$", D(1587, 10000)), ("$0{,}27\\%$", D(27, 10000))],
                chk=["abs(float((1 - NORM(2)) / 2) - 0.0228) < 0.0005"]),
    ],
    46: [
        num("5", 5, p="$m=$"),
        num("3", sqrt(D(18, 2)), p="$\\sigma=$", chk=["sqrt(2 * pi * 9) == sqrt(18 * pi)"]),
        fin("{2,8}", [5 - 3, 5 + 3], p="ascisse dei flessi:",
            chk=["solve(diff(exp(-(xx - 5)**2 / 18), xx, 2), xx) == [2, 8]"]),
    ],
    47: [
        num("0.0228", (1 - D(9544, 10000)) / 2, tol=0.0002, p="(a)", chk=["abs(float((1 - NORM(2)) / 2) - 0.0228) < 0.0002"]),
        num("0.8185", D(6826, 20000) + D(9544, 20000), tol=0.0002, p="(b)",
            chk=["abs(float((NORM(1) + NORM(2)) / 2) - 0.8185) < 0.0002"]),
        num("0.1587", (1 - D(6826, 10000)) / 2, tol=0.0002, p="(c)", chk=["abs(float((1 - NORM(1)) / 2) - 0.1587) < 0.0002"]),
    ],
    48: [
        val4("(a) $\\langle X\\rangle=$", 400 * D(1, 2), [100, 400, 20]),
        val4("deviazione standard:", sqrt(400 * D(1, 4)), [100, 20, 5]),
        opzioni("(b) fra $180$ e $220$:", D(9544, 10000), [("$0{,}9544$", D(9544, 10000)), ("$0{,}6826$", D(6826, 10000)), ("$0{,}9973$", D(9973, 10000)), ("$0{,}4772$", D(4772, 10000))],
                chk=["abs(float(sum(bino(400, j, Rational(1, 2)) for j in range(180, 221))) - 0.9544) < 0.01"]),
        opzioni("più di $230$:", D(135, 100000), [("$0{,}0014$", D(135, 100000)), ("$0{,}0027$", D(27, 10000)), ("$0{,}0228$", D(228, 10000)), ("$0{,}1587$", D(1587, 10000))],
                chk=["abs(float(sum(bino(400, j, Rational(1, 2)) for j in range(231, 401))) - 0.00135) < 0.001"]),
    ],
    # ---------------------------------------------------------------- statistica (L35)
    49: [
        vf("(a) $m_X=$", "$\\frac1N\\sum_{k=1}^NX_k$", ["$\\frac1{N-1}\\sum_{k=1}^NX_k$", "$\\sum_{k=1}^NX_k$", "$\\frac{X_1+X_N}2$"], chk=["True"]),
        vf("(b) $s_X^2=$", "$\\frac1{N-1}\\sum_{k=1}^N(X_k-m_X)^2$",
           ["$\\frac1N\\sum_{k=1}^N(X_k-m_X)^2$", "$\\frac1{N-1}\\sum_{k=1}^N(X_k-m_X)$", "$\\frac1{N-1}\\sum_{k=1}^NX_k^2$"], chk=["True"]),
        vf("(c) $s_X=$", "$\\sqrt{s_X^2}$", ["$\\frac{s_X^2}N$", "$\\frac{s_X^2}{\\sqrt N}$", "$(s_X^2)^2$"], chk=["True"]),
    ],
    50: [
        vf("$\\mu=$", "$\\frac1M\\sum_{i=1}^My_i$", ["$\\frac1{M-1}\\sum_{i=1}^My_i$", "$\\sum_{i=1}^My_i$", "$\\frac{y_1+y_M}2$"], chk=["True"]),
        vf("$\\sigma^2=$", "$\\frac1M\\sum_{i=1}^M(y_i-\\mu)^2$",
           ["$\\frac1{M-1}\\sum_{i=1}^M(y_i-\\mu)^2$", "$\\frac1M\\sum_{i=1}^M(y_i-\\mu)$", "$\\sqrt{\\frac1M\\sum_{i=1}^M(y_i-\\mu)^2}$"], chk=["True"]),
        vf("$\\sigma=$", "$\\sqrt{\\sigma^2}$", ["$\\frac{\\sigma^2}M$", "$\\frac{\\sigma^2}{\\sqrt M}$", "$(\\sigma^2)^2$"], chk=["True"]),
    ],
    51: [
        num("999.9", media(RISO), tol=0.05, p="(b) media (una cifra decimale)"),
        num("1004", moda(RISO), p="moda"),
        num("999.5", mediana(RISO), p="mediana"),
        num("7.9", varcamp(RISO), tol=0.05, p="varianza (una cifra decimale)"),
        num("2.8", sqrt(varcamp(RISO)), tol=0.05, p="deviazione standard (una cifra decimale)"),
        num("50", 100 * D(sum(1 for q in RISO if q < 1000), len(RISO)), p="(c) percentuale"),
    ],
    52: [
        num("500.55", media(CHIODI), p="(b) media"),
        num("503", moda(CHIODI), p="moda"),
        num("500.5", mediana(CHIODI), p="mediana"),
        num("4.26", varcamp(CHIODI), tol=0.005, p="varianza (due cifre decimali)"),
        num("2.06", sqrt(varcamp(CHIODI)), tol=0.005, p="deviazione standard (due cifre decimali)"),
        num("30", 100 * D(sum(1 for q in CHIODI if q < 500), len(CHIODI)), p="(c) percentuale"),
    ],
    53: [
        ndec("media:", media(M25), ["-0.16", "0", "0.16", "-4"]),
        val4("moda:", moda(M25), [-1, 8, 1]),
        val4("mediana:", mediana(M25), [-1, 13, D(1, 2)]),
        ndec("varianza:", varcamp(M25), ["1.64", "1.57", "1.28", "41"]),
        ndec("deviazione standard $\\simeq$", D(128, 100), ["1.28", "1.64", "2.69", "0.16"],
             chk=["abs(float(sqrt(varcamp(M25))) - 1.28) < 0.005"]),
    ],
    54: [
        num("9.37", media(M30), tol=0.005, p="(b) media (due cifre decimali)"),
        num("9", moda(M30), p="moda"),
        num("9", mediana(M30), p="mediana"),
        num("5.76", varcamp(M30), tol=0.01, p="varianza (due cifre decimali)"),
        num("2.40", sqrt(varcamp(M30)), tol=0.005, p="deviazione standard (due cifre decimali)"),
    ],
    55: [
        ndec("media $\\simeq$", D(20), ["20.0", "19.5", "20.5", "25.0"], chk=["abs(float(media(SOL)) - 20) < 0.05"]),
        ndec("moda:", moda(SOL), ["19.5", "20.5", "47", "20.0"]),
        ndec("deviazione standard $\\simeq$", D(11, 10), ["1.1", "1.3", "0.09", "2.0"],
             chk=["abs(float(sqrt(varcamp(SOL))) - 1.1) < 0.05"]),
    ],
    56: [
        num("90.6", media(BIMBI), tol=0.05, p="(b) media (una cifra decimale)"),
        num("92", moda(BIMBI), p="moda"),
        num("61", varcamp(BIMBI), tol=0.5, p="varianza (arrotondata all'unità)"),
        num("7.8", sqrt(varcamp(BIMBI)), tol=0.05, p="deviazione standard (una cifra decimale)"),
    ],
}
