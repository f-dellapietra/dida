# Risposte della Scheda 1 (L1-L3). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Nelle domande a scelta multipla l'opzione giusta è sempre la prima: il sito le mescola.

I_ = Interval
Io = Interval.open
Ilo = Interval.Lopen
Iro = Interval.Ropen
nn = Symbol("n", positive=True, integer=True)
FS = FiniteSet

U = FS(*range(1, 13))
A_ = FS(*[q for q in range(1, 13) if q % 2 == 0])
B_ = FS(*[q for q in range(1, 13) if q % 3 == 0])
C_ = FS(*[q for q in range(1, 13) if 12 % q == 0])
# le due aree protette dell'esempio guida di L1 (Esercizio 9)
AREA_A = {'airone', 'garzetta', 'cavaliere', 'martin', 'tuffetto'}
AREA_B = {'garzetta', 'martin', 'tuffetto', 'gallinella'}


def opzioni(p, ref, coppie, chk=None):
    return mc([c[0] for c in coppie], 0, v=ref, val=[c[1] for c in coppie], p=p, chk=chk)


def vf(p, giusta, sbagliate, chk):
    return mc([giusta] + sbagliate, 0, chk=chk, p=p)


def val4(p, ref, altri, chk=None):
    ref = S(ref)
    return opzioni(p, ref, [("$%s$" % latex(ref), ref)] + [("$%s$" % latex(S(w)), S(w)) for w in altri], chk=chk)


def somma(f, k0, n):
    return summation(f, (k, k0, n))


def jaccard(X, Y):
    return Rational(len(X & Y), len(X | Y))


def periodica(intero, antiperiodo, periodo):
    """Il numero 0,antiperiodo(periodo) più l'intero, come frazione."""
    a, p = len(antiperiodo), len(periodo)
    base = Rational(int(antiperiodo or "0"), 10**a)
    return intero + base + Rational(int(periodo), (10**p - 1) * 10**a)


SA, SB, SC = FS(1, 2, 3, 4, 5, 6), FS(4, 5, 6, 7, 8), FS(1, 2, 9)

R = {
    # ---------------------------------------------------------------- insiemi e operazioni
    1: [
        fin("{6, 12}", A_ & B_ & C_, p="$A\\cap B\\cap C$:"),
        fin("{8, 9, 10}", (A_ | B_) - C_, p="$(A\\cup B)\\setminus C$:"),
        fin("{5, 7, 8, 9, 10, 11}", U - C_, p="$C^{c}$:"),
        fin("{2, 4, 6, 12}", A_ & (B_ | C_), p="$A\\cap(B\\cup C)$:"),
    ],
    2: [
        vf("$\\{1,4,9,16,25\\}$:", "$\\{n^{2}\\colon n\\in\\mathbb N,\\ n\\le5\\}$",
           ["$\\{2n-1\\colon n\\in\\mathbb N,\\ n\\le5\\}$", "$\\{n^{2}\\colon n\\in\\mathbb N\\}$", "$\\{n^{2}\\colon n\\in\\mathbb N,\\ n<5\\}$"],
           chk=["FiniteSet(*[q**2 for q in range(1, 6)]) == FiniteSet(1, 4, 9, 16, 25)"]),
        vf("$\\{\\ldots,-6,-3,0,3,6,\\ldots\\}$:", "$\\{3k\\colon k\\in\\mathbb Z\\}$",
           ["$\\{3k\\colon k\\in\\mathbb N\\}$", "$\\{k+3\\colon k\\in\\mathbb Z\\}$", "$\\{k^3\\colon k\\in\\mathbb Z\\}$"],
           chk=["[3*q for q in range(-2, 3)] == [-6, -3, 0, 3, 6]"]),
        vf("$\\bigl\\{\\frac12,\\frac14,\\frac18,\\frac1{16}\\bigr\\}$:", "$\\{2^{-n}\\colon n\\in\\mathbb N,\\ n\\le4\\}$",
           ["$\\{\\frac1{2n}\\colon n\\in\\mathbb N,\\ n\\le4\\}$", "$\\{2^{-n}\\colon n\\in\\mathbb N\\}$", "$\\{\\frac1{n^2}\\colon n\\in\\mathbb N,\\ n\\le4\\}$"],
           chk=["[S(2)**-q for q in range(1, 5)] == [S(1)/2, S(1)/4, S(1)/8, S(1)/16]"]),
    ],
    3: [
        fin("{2, 3}", sol(Eq(x**2 - 5 * x + 6, 0)) & Naturals, p="$\\{x\\in\\mathbb N\\colon x^{2}-5x+6=0\\}$:"),
        fin("{-2, -1, 0, 1, 2}", sol(Abs(x) < 3) & Integers, p="$\\{x\\in\\mathbb Z\\colon |x|<3\\}$:"),
        fin("{1, 2, 3}", sol(3 * x + 1 < 11) & Naturals, p="$\\{x\\in\\mathbb N\\colon 3x+1<11\\}$:"),
    ],
    4: [
        vf("Sono vere:", "la seconda, la terza, la quinta e la sesta",
           ["la prima, la seconda, la terza e la quinta", "la seconda, la terza, la quarta e la sesta", "tutte tranne la prima"],
           chk=["S.EmptySet not in S.EmptySet", "S.EmptySet.is_subset(S.EmptySet)", "S.EmptySet in FiniteSet(S.EmptySet)",
                "not FiniteSet(1).is_subset(FiniteSet(FiniteSet(1), 2))", "FiniteSet(1) in FiniteSet(FiniteSet(1), 2)",
                "FiniteSet(1, 2).is_subset(FiniteSet(1, 2, FiniteSet(1, 2)))"]),
    ],
    5: [
        num("4", 2**len(FS(1, FS(2))), p="quanti elementi ha l'insieme delle parti:"),
        vf("L'insieme delle parti è:", "$\\bigl\\{\\emptyset,\\ \\{1\\},\\ \\{\\{2\\}\\},\\ \\{1,\\{2\\}\\}\\bigr\\}$",
           ["$\\bigl\\{\\emptyset,\\ \\{1\\},\\ \\{2\\},\\ \\{1,2\\}\\bigr\\}$", "$\\bigl\\{\\{1\\},\\ \\{\\{2\\}\\},\\ \\{1,\\{2\\}\\}\\bigr\\}$",
            "$\\bigl\\{\\emptyset,\\ \\{1\\},\\ \\{\\{2\\}\\}\\bigr\\}$"],
           chk=["FiniteSet(1, FiniteSet(2)).powerset() == FiniteSet(S.EmptySet, FiniteSet(1), FiniteSet(FiniteSet(2)), FiniteSet(1, FiniteSet(2)))"]),
    ],
    6: [
        vf("$A\\cup(A\\cap B)=A$ perché:", "$A\\cap B\\subseteq A$", ["$A\\subseteq A\\cap B$", "$A\\cap B=\\emptyset$", "$B\\subseteq A$"],
           chk=["all(P | (P & Q) == P and P & (P | Q) == P for P in [FiniteSet(1, 2), FiniteSet(3)] for Q in [FiniteSet(2, 3), S.EmptySet])"]),
        vf("$A\\cap(A\\cup B)=A$ perché:", "$A\\subseteq A\\cup B$", ["$A\\cup B\\subseteq A$", "$B\\subseteq A$", "$A\\cap B=A$"],
           chk=["FiniteSet(1).is_subset(FiniteSet(1) | FiniteSet(2))"]),
    ],
    7: [
        vf("Se $A\\setminus B=B\\setminus A$, allora $A=B$:", "vera", ["falsa: $A=\\{1\\}$, $B=\\{2\\}$", "falsa: $A=\\{1,2\\}$, $B=\\{2\\}$"],
           chk=["FiniteSet(1) - FiniteSet(2) != FiniteSet(2) - FiniteSet(1)"]),
        vf("Se $A\\cup B=A\\cup C$, allora $B=C$:", "falsa: $A=\\{1,2\\}$, $B=\\{1\\}$, $C=\\{2\\}$", ["vera", "falsa: $A=\\emptyset$, $B=\\{1\\}$, $C=\\{2\\}$"],
           chk=["FiniteSet(1, 2) | FiniteSet(1) == FiniteSet(1, 2) | FiniteSet(2)", "S.EmptySet | FiniteSet(1) != S.EmptySet | FiniteSet(2)"]),
        vf("$A\\cap B=A$ se e solo se $A\\subseteq B$:", "vera", ["falsa: $A=\\{1\\}$, $B=\\{1,2\\}$", "vera solo se $A=B$"],
           chk=["FiniteSet(1) & FiniteSet(1, 2) == FiniteSet(1)"]),
    ],
    8: [
        vf("(a) I mammiferi notturni non protetti:", "$M\\cap N\\cap P^{c}$", ["$M\\cup N\\cup P^{c}$", "$(M\\cap N)^{c}\\cap P$", "$M\\cap N\\cap P$"],
           chk=["True"]),
        vf("(b) Le specie che non sono né mammiferi né protette:", "$M^{c}\\cap P^{c}$", ["$M^{c}\\cup P^{c}$", "$(M\\cap P)^{c}$", "$M\\setminus P$"],
           chk=["U - (A_ | B_) == (U - A_) & (U - B_)", "U - (A_ | B_) != (U - A_) | (U - B_)"]),
        vf("(c) Le specie protette che non sono mammiferi notturni:", "$P\\setminus(M\\cap N)$", ["$(P\\setminus M)\\cap N$", "$P\\cap M^{c}\\cap N^{c}$", "$(M\\cap N)\\setminus P$"],
           chk=["True"]),
    ],
    9: [
        num("3", len((AREA_A - AREA_B) | (AREA_B - AREA_A)), p="quante specie ha $A\\,\\Delta\\,B$:",
            chk=["all(((P - Q) | (Q - P)) == ((P | Q) - (P & Q)) for P in [A_, B_, C_] for Q in [A_, B_, C_])",
                 "((AREA_A - AREA_B) | (AREA_B - AREA_A)) == ((AREA_A | AREA_B) - (AREA_A & AREA_B))"]),
        mc(["airone, cavaliere d'Italia, gallinella d'acqua", "garzetta, martin pescatore, tuffetto",
            "airone, cavaliere d'Italia", "tutte e sei le specie censite"], 0,
           chk=["((AREA_A - AREA_B) | (AREA_B - AREA_A)) == {'airone', 'cavaliere', 'gallinella'}",
                "AREA_A & AREA_B == {'garzetta', 'martin', 'tuffetto'}", "AREA_A - AREA_B == {'airone', 'cavaliere'}"],
           p="$A\\,\\Delta\\,B$ contiene:"),
    ],
    # ---------------------------------------------------------------- quantificatori
    10: [
        vf("(a) La negazione di ``ogni campione ha pH minore di $8$'':", "esiste un campione con pH maggiore o uguale a $8$",
           ["ogni campione ha pH maggiore o uguale a $8$", "esiste un campione con pH maggiore di $8$", "nessun campione ha pH minore di $8$"], chk=["True"]),
        vf("(b) La negazione di ``esiste una specie presente in tutti i siti'':", "per ogni specie esiste un sito in cui non è presente",
           ["esiste una specie assente da tutti i siti", "nessuna specie è presente in qualche sito", "esiste un sito in cui non c'è nessuna specie"], chk=["True"]),
        vf("(c) La negazione di ``in ogni sito c'è almeno una specie protetta'':", "esiste un sito in cui non c'è alcuna specie protetta",
           ["in ogni sito c'è almeno una specie non protetta", "in nessun sito ci sono specie protette", "esiste un sito con almeno una specie non protetta"], chk=["True"]),
    ],
    11: [
        vf("(a) $\\forall n\\in\\mathbb N:\\ n^2\\ge n$:", "vera", ["falsa", "vera solo per $n\\ge2$"], chk=["all(q**2 >= q for q in range(1, 100))"]),
        num("1", len([q for q in range(1, 100) if q**2 == 2 * q]), p="(b) quanti sono gli $n\\in\\mathbb N$ con $n^2=2n$:"),
        vf("(c) $\\forall n\\ \\exists m:\\ m>n$:", "vera", ["falsa", "vera solo per $n\\ge2$"], chk=["True"]),
        vf("(d) $\\exists m\\ \\forall n:\\ m>n$:", "falsa", ["vera", "vera con $m=n+1$"], chk=["True"]),
    ],
    12: [
        vf("La negazione di $\\exists\\,M\\in\\mathbb R\\ \\forall x\\in A:\\ x\\le M$ è:", "$\\forall M\\in\\mathbb R\\ \\exists\\,x\\in A:\\ x>M$",
           ["$\\exists\\,M\\in\\mathbb R\\ \\forall x\\in A:\\ x>M$", "$\\forall M\\in\\mathbb R\\ \\forall x\\in A:\\ x>M$", "$\\forall M\\in\\mathbb R\\ \\exists\\,x\\in A:\\ x\\ge M$"],
           chk=["True"]),
    ],
    # ---------------------------------------------------------------- prodotto cartesiano e cardinalità
    13: [
        num("12", 3 * 4, p="$|A\\times B|$:"),
        num("8", 2**3, p="$|\\mathcal P(A)|$:"),
        num("4096", 2**(3 * 4), p="$|\\mathcal P(A\\times B)|$:"),
    ],
    14: [
        vf("$\\{0,1\\}\\times\\{a,b,c\\}$ e $\\{a,b,c\\}\\times\\{0,1\\}$:", "non sono uguali, ma hanno entrambi $6$ elementi",
           ["sono uguali", "non sono uguali e hanno un numero diverso di elementi", "sono uguali e hanno $5$ elementi"],
           chk=["ProductSet(FiniteSet(0, 1), FiniteSet(a, b, c)) != ProductSet(FiniteSet(a, b, c), FiniteSet(0, 1))",
                "len(ProductSet(FiniteSet(0, 1), FiniteSet(a, b, c))) == 6"]),
    ],
    15: [num("12", 4 * 3, p="numero di prelievi:")],
    16: [
        val4("Le coppie $(a,b)$ sono:", 2 * 3, [5, 8, 9]),
        val4("Quelle con $b$ dispari sono:", 2 * 2, [2, 3, 6]),
    ],
    17: [
        num("15", 50 + 35 - (80 - 10), p="siti con entrambe le specie:"),
        num("35", 50 - (50 + 35 - 70), p="siti con soltanto $X$:"),
    ],
    18: [
        val4("Almeno una soglia:", 25 + 20 + 15 - 8 - 5 - 4 + 2, [60, 43, 47]),
        val4("Nessuna soglia:", 60 - 45, [0, 17, 13]),
        val4("Esattamente una soglia:", (25 - 8 - 5 + 2) + (20 - 8 - 4 + 2) + (15 - 5 - 4 + 2), [45, 28, 30]),
    ],
    19: [
        vf("Sono partizioni di $[0,14]$:", "solo (a)", ["(a) e (b)", "(a) e (c)", "tutte e tre"],
           chk=["Union(Interval.Ropen(0, 7), FiniteSet(7), Interval.Lopen(7, 14)) == Interval(0, 14)",
                "Interval(0, 6) & Interval(6, 8) != S.EmptySet",
                "Union(Interval.Ropen(0, 6), Interval.Ropen(6, 8), Interval.Lopen(8, 14)) != Interval(0, 14)"]),
    ],
    20: [
        num("3/8", jaccard(SA, SB), p="$J(A,B)$:"),
        num("2/7", jaccard(SA, SC), p="$J(A,C)$:"),
        num("0", jaccard(SB, SC), p="$J(B,C)$:"),
    ],
    21: [num("11", 30 - 12 - 7, p="campioni basici:")],
    22: [
        vf("Il punto chiave è che $A$ è unione disgiunta di:", "$A\\setminus B$ e $A\\cap B$", ["$A\\setminus B$ e $B\\setminus A$", "$A$ e $B$", "$A\\cup B$ e $A\\cap B$"],
           chk=["(SA - SB) & (SA & SB) == S.EmptySet", "(SA - SB) | (SA & SB) == SA", "len(SA - SB) == len(SA) - len(SA & SB)"]),
    ],
    # ---------------------------------------------------------------- principio di induzione
    23: [
        vf("Per il principio di induzione:", "$2^n\\ge n+1$ per ogni $n\\in\\mathbb N$", ["$2^n\\ge n+1$ solo per $n=1$", "$2^n>n+1$ per ogni $n\\in\\mathbb N$", "non si può concludere nulla"],
           chk=["all(2**q >= q + 1 for q in range(1, 60))", "2**1 == 1 + 1"]),
    ],
    24: [
        num("440", somma(k * (k + 1), 1, 10), p="la somma per $n=10$:", chk=["simplify(somma(k*(k+1), 1, nn) - nn*(nn+1)*(nn+2)/3) == 0"]),
    ],
    25: [
        opzioni("$\\frac{n}{n+1}+\\frac{1}{(n+1)(n+2)}=$", nn / (nn + 1) + 1 / ((nn + 1) * (nn + 2)),
                [("$\\frac{n+1}{n+2}$", (nn + 1) / (nn + 2)), ("$\\frac{n+1}{(n+1)(n+2)}$", 1 / (nn + 2)), ("$\\frac{n}{n+2}$", nn / (nn + 2)), ("$\\frac{n+2}{n+3}$", (nn + 2) / (nn + 3))],
                chk=["simplify(somma(1/(k*(k+1)), 1, nn) - nn/(nn+1)) == 0"]),
    ],
    26: [
        num("1023", somma(2**k, 0, 9), p="con la formula, $\\sum_{k=0}^{9}2^k=$", chk=["all(somma(r_**k, 0, q) == (1 - r_**(q+1))/(1 - r_) for r_ in [S(3), -S(1)/2, S(5)/7] for q in range(0, 12))"]),
    ],
    27: [
        opzioni("$(n+1)^3-(n+1)=(n^3-n)+{}$", expand((nn + 1)**3 - (nn + 1) - (nn**3 - nn)),
                [("$3(n^2+n)$", 3 * (nn**2 + nn)), ("$3n^2+1$", 3 * nn**2 + 1), ("$3n$", 3 * nn), ("$n^2+n+1$", nn**2 + nn + 1)],
                chk=["all((q**3 - q) % 3 == 0 for q in range(1, 100))"]),
    ],
    28: [
        fin("{2, 3, 4}", FS(*[q for q in range(1, 5) if not 2**q > q**2]), p="per quali $n\\le4$ la disuguaglianza è falsa:",
            chk=["all(2**q > q**2 for q in range(5, 80))"]),
    ],
    29: [
        num("280", 100 + 20 * (10 - 1), p="$P_{10}$:"),
        num("100*1.1^9", 100 * Rational(11, 10)**9, tol=0.01, p="$Q_{10}$ (due cifre decimali):"),
    ],
    30: [
        vf("L'errore sta:", "nel passo da $n=1$ a $n=2$: i gruppi $\\{c_1\\}$ e $\\{c_2\\}$ non hanno cavalli in comune",
           ["nel caso base: $P(1)$ è falsa", "nel passo da $n=2$ a $n=3$", "nell'uso del principio di induzione, che vale solo per le formule"],
           chk=["FiniteSet(1) & FiniteSet(2) == S.EmptySet"]),
    ],
    # ---------------------------------------------------------------- calcolo combinatorio
    31: [
        num("10000", 10**4, p="codici di $4$ cifre:"),
        num("5040", ff(10, 4), p="con le cifre tutte diverse:"),
    ],
    32: [val4("I modi sono:", factorial(6), [36, 6, 46656])],
    33: [
        num("56", binomial(8, 3), p="$\\binom83$:"),
        num("252", binomial(10, 5), p="$\\binom{10}{5}$:"),
        num("190", binomial(20, 2), p="$\\binom{20}{2}$:"),
        num("190", binomial(20, 18), p="$\\binom{20}{18}$:"),
    ],
    34: [
        val4("Responsabile, vice e segretario:", ff(12, 3), [220, 1728, 36]),
        val4("Tre rappresentanti:", binomial(12, 3), [1320, 36, 1728]),
    ],
    35: [
        num("504", ff(9, 3), p="escursioni (in ordine):"),
        num("84", binomial(9, 3), p="contando solo quali sentieri:"),
    ],
    36: [
        val4("Esattamente $2$ coleotteri:", binomial(5, 2) * binomial(10, 2), [100, 900, 1365]),
        val4("Almeno un coleottero:", binomial(15, 4) - binomial(10, 4), [1365, 210, 1300]),
    ],
    37: [num("781", 4**5 - 3**5, p="sequenze con almeno una A:")],
    38: [
        val4("Sottoinsiemi che contengono $1$:", 2**9, [1024, 511, 256]),
        val4("Con $3$ elementi e che contengono $1$:", binomial(9, 2), [120, 72, 84]),
    ],
    39: [num("10", [q for q in solve(k * (k - 1) / 2 - 45, k) if q > 0][0], p="partecipanti:")],
    40: [
        val4("Esattamente tre cifre $1$:", binomial(8, 3), [336, 24, 70]),
        val4("Almeno una cifra $1$:", 2**8 - 1, [256, 8, 128]),
    ],
    41: [
        num("72", 4 * 3 * 2 * 3, p="unità sperimentali:"),
        num("12", Rational(72, 6), p="vasche:"),
    ],
    42: [
        tup("(1, 7, 21, 35, 35, 21, 7, 1)", [binomial(7, q) for q in range(8)], p="la riga $n=7$:"),
        num("128", sum(binomial(7, q) for q in range(8)), p="la somma:"),
    ],
    43: [
        val4("Coefficiente di $x^3$ in $(1+2x)^6$:", Poly(expand((1 + 2 * x)**6), x).coeff_monomial(x**3), [20, 120, 40]),
        val4("Termine senza $x$ in $\\bigl(x+\\frac1x\\bigr)^6$:", binomial(6, 3), [15, 6, 1],
             chk=["expand((x + 1/x)**6).as_coefficients_dict()[1] == 20"]),
    ],
    44: [
        num("360", factorial(6) / factorial(2), p="anagrammi di NATURA:"),
        num("20160", factorial(8) / factorial(2), p="anagrammi di AMBIENTE:"),
    ],
    45: [val4("I pasti sono:", 3 * 4 * 2, [9, 12, 48])],
    46: [
        num("120", factorial(5), p="$5!$:"),
        num("42", factorial(7) / factorial(5), p="$\\frac{7!}{5!}$:"),
        num("45", factorial(10) / (factorial(8) * factorial(2)), p="$\\frac{10!}{8!\\,2!}$:"),
    ],
    47: [
        vf("Contando le commissioni con presidente, $n\\binom{n-1}{k-1}$ corrisponde a:", "scegliere prima il presidente, poi gli altri $k-1$ membri fra le $n-1$ persone rimaste",
           ["scegliere prima la commissione, poi il presidente al suo interno", "scegliere $k-1$ membri fra $n$ persone", "scegliere il presidente fra i $k$ membri"],
           chk=["all(q*binomial(m_, q) == m_*binomial(m_ - 1, q - 1) for m_ in range(1, 12) for q in range(1, m_ + 1))"]),
    ],
    48: [
        vf("La somma si ottiene dal binomio di Newton con:", "$a=1$, $b=-1$", ["$a=1$, $b=1$", "$a=-1$, $b=-1$", "$a=0$, $b=1$"],
           chk=["all(sum((-1)**q*binomial(m_, q) for q in range(m_ + 1)) == 0 for m_ in range(1, 15))"]),
        vf("I sottoinsiemi con un numero pari di elementi sono:", "$2^{n-1}$", ["$2^n$", "$\\frac n2$", "$2^{n/2}$"],
           chk=["all(sum(binomial(m_, q) for q in range(0, m_ + 1, 2)) == 2**(m_ - 1) for m_ in range(1, 15))"]),
    ],
    # ---------------------------------------------------------------- numeri razionali e irrazionali
    49: [
        num("7/9", periodica(0, "", "7"), p="$0{,}\\overline{7}$:"),
        num("11/90", periodica(0, "1", "2"), p="$0{,}1\\overline{2}$:"),
        num("1/22", periodica(0, "0", "45"), p="$0{,}0\\overline{45}$:"),
        num("3139/999", periodica(3, "", "142"), p="$3{,}\\overline{142}$:"),
    ],
    50: [
        num("0.375", Rational(3, 8), p="$\\frac38$:"),
        num("0.325", Rational(13, 40), p="$\\frac{13}{40}$:"),
        vf("Hanno rappresentazione finita:", "$\\frac38$ e $\\frac{13}{40}$, i cui denominatori hanno solo i fattori primi $2$ e $5$",
           ["tutte e quattro", "solo $\\frac38$", "$\\frac7{12}$ e $\\frac56$, perché i denominatori sono pari"],
           chk=["primefactors(8) == [2]", "primefactors(40) == [2, 5]", "3 in primefactors(12)", "3 in primefactors(6)"]),
    ],
    51: [
        num("6", n_order(10, 7), p="lunghezza del periodo di $\\frac17$:"),
        num("6", n_order(10, 13), p="lunghezza del periodo di $\\frac1{13}$:"),
    ],
    52: [
        vf("Se fosse $q+x=r\\in\\mathbb Q$, allora:", "$x=r-q\\in\\mathbb Q$, assurdo", ["$q=r-x\\notin\\mathbb Q$, assurdo", "$r=0$", "$x=q$"],
           chk=["(Rational(3, 7) + sqrt(2) - Rational(3, 7)) == sqrt(2)"]),
    ],
    53: [
        vf("La somma di due irrazionali è sempre irrazionale?", "No: $\\sqrt2+(-\\sqrt2)=0$", ["Sì, sempre", "No: $\\sqrt2+\\sqrt2=2\\sqrt2$"],
           chk=["sqrt(2) + (-sqrt(2)) == 0", "(2*sqrt(2)).is_rational == False"]),
        vf("E il prodotto?", "No: $\\sqrt2\\cdot\\sqrt2=2$", ["Sì, sempre", "No: $\\sqrt2\\cdot\\sqrt3=\\sqrt6$"],
           chk=["sqrt(2)*sqrt(2) == 2", "(sqrt(2)*sqrt(3)).is_rational == False"]),
    ],
    54: [
        vf("$1+\\sqrt2$ è irrazionale perché:", "è somma di un razionale e di un irrazionale", ["è somma di due irrazionali", "è prodotto di un razionale per un irrazionale", "il suo quadrato è razionale"],
           chk=["(1 + sqrt(2)).is_rational == False", "((1 + sqrt(2))**2).expand() == 3 + 2*sqrt(2)"]),
    ],
    # ---------------------------------------------------------------- numeri reali e ordine
    55: [
        num("4", 4, p="quanti dei cinque numeri sono razionali:",
            chk=["sqrt(Rational(16, 9)) == Rational(4, 3)", "sqrt(2)*sqrt(8) == 4"]),
        num("4/33", periodica(0, "", "12"), p="$0{,}\\overline{12}$ come frazione ridotta:"),
    ],
    56: [
        vf("In ordine crescente:", "$1{,}41<1{,}\\overline{41}<1{,}4142<\\sqrt2<\\frac{99}{70}$",
           ["$1{,}41<1{,}4142<1{,}\\overline{41}<\\sqrt2<\\frac{99}{70}$", "$1{,}41<1{,}\\overline{41}<1{,}4142<\\frac{99}{70}<\\sqrt2$", "$\\frac{99}{70}<1{,}41<1{,}\\overline{41}<1{,}4142<\\sqrt2$"],
           chk=["Rational(141, 100) < Rational(140, 99) < Rational(14142, 10000) < sqrt(2) < Rational(99, 70)"]),
    ],
    57: [
        num("0.49995", Rational(49995, 100000), tol=0.0000499, p="un numero razionale fra $0{,}4999$ e $0{,}5$ (con almeno cinque decimali):"),
    ],
    58: [
        vf("Un controesempio:", "$x=-3$, $y=1$: $-3<1$ ma $9>1$", ["$x=1$, $y=3$", "$x=0$, $y=1$", "$x=2$, $y=3$"],
           chk=["-3 < 1 and (-3)**2 > 1**2", "not (1**2 > 3**2)"]),
    ],
    # ---------------------------------------------------------------- intervalli e valore assoluto
    59: [
        ins("]-2, 5]", Ilo(-2, 5), p="$\\{-2<x\\le5\\}$:"),
        ins("[3, 7[", Interval(3, oo) & Io(-oo, 7), p="$\\{x\\ge3\\}\\cap\\{x<7\\}$:"),
        ins("]-inf, 0[ U [1, +inf[", Io(-oo, 0) | Interval(1, oo), p="$\\{x<0\\}\\cup\\{x\\ge1\\}$:"),
        ins("]-inf, 0[ U [1, +inf[", S.Reals - Iro(0, 1), p="$\\mathbb R\\setminus[0,1[$:"),
    ],
    60: [
        opzioni("$]1,5[$:", Io(1, 5), [("$|x-3|<2$", sol(Abs(x - 3) < 2)), ("$|x-3|\\le2$", sol(Abs(x - 3) <= 2)), ("$|x-1|<5$", sol(Abs(x - 1) < 5)), ("$|x+3|<2$", sol(Abs(x + 3) < 2))]),
        opzioni("$[-4,2]$:", I_(-4, 2), [("$|x+1|\\le3$", sol(Abs(x + 1) <= 3)), ("$|x-1|\\le3$", sol(Abs(x - 1) <= 3)), ("$|x+1|<3$", sol(Abs(x + 1) < 3)), ("$|x+4|\\le2$", sol(Abs(x + 4) <= 2))]),
        opzioni("$]-\\infty,-1[\\,\\cup\\,]1,+\\infty[$:", Union(Io(-oo, -1), Io(1, oo)),
                [("$|x|>1$", sol(Abs(x) > 1)), ("$|x|\\ge1$", sol(Abs(x) >= 1)), ("$|x|<1$", sol(Abs(x) < 1)), ("$|x-1|>0$", sol(Abs(x - 1) > 0))]),
        vf("Un intervallo chiuso $[a,b]$:", "$\\bigl|x-\\frac{a+b}2\\bigr|\\le\\frac{b-a}2$", ["$|x-a|\\le b$", "$\\bigl|x-\\frac{b-a}2\\bigr|\\le\\frac{a+b}2$", "$|x|\\le b-a$"],
           chk=["sol(Abs(x - Rational(-4 + 2, 2)) <= Rational(2 + 4, 2)) == Interval(-4, 2)"]),
    ],
    61: [
        opzioni("Il pH:", I_(Rational(69, 10), Rational(75, 10)),
                [("$|\\mathrm{pH}-7{,}2|\\le0{,}3$, cioè $[6{,}9;\\,7{,}5]$", sol(Abs(x - Rational(72, 10)) <= Rational(3, 10))),
                 ("$|\\mathrm{pH}-0{,}3|\\le7{,}2$, cioè $[-6{,}9;\\,7{,}5]$", I_(-Rational(69, 10), Rational(75, 10))),
                 ("$|\\mathrm{pH}-7{,}2|<0{,}3$, cioè $]6{,}9;\\,7{,}5[$", Io(Rational(69, 10), Rational(75, 10))),
                 ("$|\\mathrm{pH}-7{,}2|\\le0{,}3$, cioè $[7{,}2;\\,7{,}5]$", I_(Rational(72, 10), Rational(75, 10)))]),
        opzioni("La temperatura:", I_(Rational(185, 10), Rational(215, 10)),
                [("$|T-20|\\le1{,}5$, cioè $[18{,}5;\\,21{,}5]$", sol(Abs(x - 20) <= Rational(3, 2))),
                 ("$|T-20|\\le1{,}5$, cioè $[20;\\,21{,}5]$", I_(20, Rational(43, 2))),
                 ("$|T-1{,}5|\\le20$, cioè $[-18{,}5;\\,21{,}5]$", I_(-Rational(37, 2), Rational(43, 2))),
                 ("$|T-20|\\le3$, cioè $[17;\\,23]$", I_(17, 23))]),
    ],
    62: [
        num("5", Abs(0 - 2) + Abs(0 + 3), p="$x=0$:"),
        num("11", Abs(5 - 2) + Abs(5 + 3), p="$x=5$:"),
        num("7", Abs(-4 - 2) + Abs(-4 + 3), p="$x=-4$:"),
    ],
    63: [
        num("3", Abs(-3), p="$|-3|$:"),
        num("3", Abs(2 - 5), p="$|2-5|$:"),
        num("2-sqrt(2)", Abs(sqrt(2) - 2), p="$|\\sqrt2-2|$:"),
        num("pi-3", Abs(3 - pi), p="$|3-\\pi|$:"),
    ],
    # ---------------------------------------------------------------- riepilogo
    64: [val4("I piani di campionamento sono:", binomial(10, 3) * binomial(4, 2)**3, [720, 8640, 25920 * 8])],
    65: [
        ins("[12.4, 13.6]", I_(Rational(124, 10), Rational(136, 10)), p="l'intervallo:"),
        num("13", Rational(124 + 136, 20), p="centro $c$:"),
        num("0.6", Rational(136 - 124, 20), p="semiampiezza $\\delta$:"),
    ],
    66: [
        val4("Laghi senza nessuna delle due condizioni:", 200 - (Rational(40, 100) * 200 + Rational(25, 100) * 200 - 30), [70, 30, 135]),
        opzioni("Dei laghi con fioriture, hanno fosforo elevato:", Rational(30, 50) * 100,
                [("il $60\\,\\%$", 60), ("il $37{,}5\\,\\%$", Rational(30, 80) * 100), ("il $15\\,\\%$", 15), ("il $30\\,\\%$", 30)]),
    ],
}
