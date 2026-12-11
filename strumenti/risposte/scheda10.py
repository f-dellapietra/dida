# Risposte della Scheda 10 (L28-L31). Ogni risposta è verificata con sympy da genera_eserciziario.py.
# Sintassi: vedi strumenti/verifica.py. Gli esercizi a scelta multipla si alternano a quelli a risposta scritta.

u, w = Matrix([1, -2, 2]), Matrix([3, 0, -4])
A1, B1 = Matrix([1, 2, -1]), Matrix([3, -2, 3])


def R_(th):
    return Matrix([[cos(th), -sin(th)], [sin(th), cos(th)]])


MA = Matrix([[1, 2, 0], [-1, 3, 1]])
MB = Matrix([[2, -1, 1], [0, 1, 4]])
MC = Matrix([[1, 0], [2, -1], [0, 3]])
K3 = Matrix([[1, k, 1], [k, 1, 1], [1, 1, k]])

R = {
    # ---------------------------------------------------------------- vettori, rette (L28)
    1: [
        tup("(4,-2,-2)", u + w, p="$u+v=$"),
        tup("(-1,-4,8)", 2 * u - w, p="$2u-v=$"),
        num("3", u.norm(), p="$|u|=$"),
        num("5", w.norm(), p="$|v|=$"),
        num("-5", u.dot(w), p="$u\\cdot v=$"),
        num("-1/3", u.dot(w) / (u.norm() * w.norm()), p="$\\cos\\theta=$"),
    ],
    2: [
        mc(["$(2,-4,4)$", "$(-2,4,-4)$", "$(4,0,2)$", "$(2,4,4)$"], 0,
           v=B1 - A1, val=["Matrix([2,-4,4])", "Matrix([-2,4,-4])", "Matrix([4,0,2])", "Matrix([2,4,4])"],
           p="$\\overrightarrow{AB}=$"),
        mc(["$6$", "$36$", "$2\\sqrt3$", "$\\sqrt{12}+2$"], 0,
           v=(B1 - A1).norm(), val=["6", "36", "2*sqrt(3)", "sqrt(12)+2"], p="$d(A,B)=$"),
        mc(["$(2,0,1)$", "$(1,-2,2)$", "$(4,0,2)$", "$(1,2,-1)$"], 0,
           v=(A1 + B1) / 2, val=["Matrix([2,0,1])", "Matrix([1,-2,2])", "Matrix([4,0,2])", "Matrix([1,2,-1])"],
           p="punto medio di $AB$:"),
        mc(["$\\bigl(\\frac13,-\\frac23,\\frac23\\bigr)$", "$(2,-4,4)$", "$\\bigl(\\frac12,-1,1\\bigr)$", "$\\bigl(\\frac16,-\\frac46,\\frac46\\bigr)$"], 0,
           v=(B1 - A1) / 6, val=["Matrix([1,-2,2])/3", "Matrix([2,-4,4])", "Matrix([1,-2,2])/2", "Matrix([1,-4,4])/6"],
           p="versore di $\\overrightarrow{AB}$:"),
    ],
    3: [
        num("1/2", sol(Eq(Matrix([k, 1, 2]).dot(Matrix([3, k, -1])), 0), k).args[0], p="(a) $k=$"),
        tup("(6,2)", [6, 2], p="(b) $(k,h)=$",
            chk=["Matrix([2,6,4]).cross(Matrix([1,3,2])) == zeros(3,1)",
                 "solve(Matrix([2,k,4]).cross(Matrix([1,3,h])), [k,h]) == [(6, 2)]"]),
    ],
    4: mc([
        "$\\bigl(\\frac52,\\frac52,0\\bigr)+\\bigl(-\\frac12,\\frac12,1\\bigr)$",
        "$(2,2,0)+(0,1,1)$",
        "$\\bigl(\\frac32,\\frac32,0\\bigr)+\\bigl(\\frac12,\\frac32,1\\bigr)$",
        "$(5,5,0)+(-3,-2,1)$",
    ], 0, chk=[
        # la prima: componenti parallela e perpendicolare giuste
        "Matrix([2,3,1]).dot(Matrix([1,1,0]))/2*Matrix([1,1,0]) == Matrix([Rational(5,2),Rational(5,2),0])",
        "Matrix([-Rational(1,2),Rational(1,2),1]).dot(Matrix([1,1,0])) == 0",
        # le altre: la somma è v, ma il secondo addendo non è perpendicolare a u
        "Matrix([0,1,1]).dot(Matrix([1,1,0])) != 0",
        "Matrix([Rational(1,2),Rational(3,2),1]).dot(Matrix([1,1,0])) != 0",
        "Matrix([-3,-2,1]).dot(Matrix([1,1,0])) != 0",
    ]),
    5: [
        num("6", Matrix([3, -1, 2]).dot(Matrix([2, 2, 1])), p="lavoro $W$ (in J) $=$"),
        num("2/sqrt(14)", Matrix([3, -1, 2]).dot(Matrix([2, 2, 1])) / (Matrix([3, -1, 2]).norm() * 3), p="$\\cos\\theta=$"),
        num("57.7", acos(2 / sqrt(14)) * 180 / pi, tol=0.06, p="$\\theta$ in gradi, con una cifra decimale:"),
    ],
    6: [
        mc(["$(2,3,-1)$", "$(-2,-3,1)$", "$(2,-3,-1)$", "$(2,5,-1)$"], 0,
           v=Matrix([1, 0, 2]).cross(Matrix([2, -1, 1])),
           val=["Matrix([2,3,-1])", "Matrix([-2,-3,1])", "Matrix([2,-3,-1])", "Matrix([2,5,-1])"],
           p="$(1,0,2)\\times(2,-1,1)=$"),
        mc(["$(0,0,0)$: i due vettori sono paralleli", "$(-18,-2,-8)$: il prodotto componente per componente",
            "$-28$: il prodotto scalare", "un vettore non nullo perpendicolare a tutti e due"], 0,
           chk=["Matrix([3,1,-2]).cross(Matrix([-6,-2,4])) == zeros(3,1)", "Matrix([-6,-2,4]) == -2*Matrix([3,1,-2])"],
           p="$(3,1,-2)\\times(-6,-2,4)$:"),
    ],
    7: num("3*sqrt(3)/2", (Matrix([2, 3, 1]) - Matrix([1, 1, 0])).cross(Matrix([0, 2, 2]) - Matrix([1, 1, 0])).norm() / 2,
           p="area $=$"),
    8: [
        mc(["$\\frac{x-1}2=\\frac{y+1}2=\\frac{z-2}{-1}$", "$\\frac{x-3}2=\\frac{y-1}2=\\frac{z-1}{1}$",
            "$\\frac{x-1}3=\\frac{y+1}1=\\frac{z-2}1$", "$\\frac{x+1}2=\\frac{y-1}2=\\frac{z+2}{-1}$"], 0,
           chk=["Matrix([3,1,1]) - Matrix([1,-1,2]) == Matrix([2,2,-1])"],
           p="(a) equazioni cartesiane della retta $AB$:"),
        mc(["sì, con $t=2$", "sì, con $t=1$", "no: le tre frazioni non sono uguali", "no: $P$ non ha $z=2$"], 0,
           chk=["Matrix([1,-1,2]) + 2*Matrix([2,2,-1]) == Matrix([5,3,0])"],
           p="(a) $P=(5,3,0)$ appartiene alla retta?"),
        mc(["$x=2,\\ \\ y=\\frac{z-1}3$", "$\\frac{x-2}0=y=\\frac{z-1}3$, senza altro", "$y=2,\\ \\ x=\\frac{z-1}3$",
            "$x=0,\\ \\ y=\\frac{z+1}3$"], 0,
           chk=["Matrix([2,0,1]) + t*Matrix([0,1,3]) == Matrix([2, t, 1+3*t])"],
           p="(b) equazioni cartesiane della retta per $Q$:"),
    ],
    # ---------------------------------------------------------------- piani, matrici (L29)
    9: tup("(2,-1,3,-3)", [2, -1, 3, 2 * 1 - 2 + 3 * (-1)],
           p="Scrivete il piano come $ax+by+cz=d$ con $a=2$: $(a,b,c,d)=$"),
    10: mc(["$4x-y+3z=7$", "$4x+y+3z=7$", "$x+y-z=1$", "$4x-y+3z=0$"], 0, chk=[
        "(Matrix([2,1,0])-Matrix([1,0,1])).cross(Matrix([0,2,3])-Matrix([1,0,1])) == Matrix([4,-1,3])",
        "all(Matrix([4,-1,3]).dot(P) == 7 for P in [Matrix([1,0,1]), Matrix([2,1,0]), Matrix([0,2,3])])",
        "Matrix([4,1,3]).dot(Matrix([2,1,0])) != 7",
        "Matrix([1,1,-1]).dot(Matrix([0,2,3])) != 1",
    ]),
    11: [
        tup("(1,2,0)", list(solve([x + y - 3, 2 * x - y], [x, y]).values()) + [0],
            p="il punto della retta con $z=0$:"),
        tup("(2,1,-3)", Matrix([1, 1, 1]).cross(Matrix([2, -1, 1])),
            p="il vettore direttore con prima componente $2$:"),
    ],
    12: [
        mc(["paralleli e distinti: nessun punto comune", "paralleli e coincidenti", "incidenti in una retta",
            "perpendicolari"], 0,
           chk=["Matrix([-4,2,-2]) == -2*Matrix([2,-1,1])", "-2*1 != 3"], p="(a) I piani $2x-y+z=1$ e $-4x+2y-2z=3$ sono"),
        mc(["sì, perché il prodotto scalare delle normali è $0$", "no, perché le normali non sono parallele",
            "no, perché hanno il punto $(0,0,0)$ in comune", "sì, perché le normali sono parallele"], 0,
           chk=["Matrix([1,1,-1]).dot(Matrix([2,-1,1])) == 0"], p="(b) I piani $x+y-z=0$ e $2x-y+z=4$ sono perpendicolari?"),
    ],
    13: [
        mat("[3,1,1;-1,4,5]", MA + MB, p="$A+B=$"),
        mat("[1,7,-1;-3,8,-1]", 3 * MA - MB, p="$3A-B=$"),
        mat("[1,-1;2,3;0,1]", MA.T, p="$A^T=$"),
        mat("[5,-2;5,0]", MA * MC, p="$AC=$"),
        mat("[1,2,0;3,1,-1;-3,9,3]", MC * MA, p="$CA=$"),
    ],
    14: mc(["$AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$, $BA=\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$: diverse",
            "$AB=BA=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$",
            "$AB=\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$, $BA=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$: diverse",
            "$AB=BA=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$"], 0,
           chk=["Matrix([[1,1],[0,1]])*Matrix([[1,0],[1,1]]) == Matrix([[2,1],[1,1]])",
                "Matrix([[1,0],[1,1]])*Matrix([[1,1],[0,1]]) == Matrix([[1,1],[1,2]])"]),
    15: [
        mat("[2,-1;1,1]", Matrix([[2, -1], [1, 1]]), p="(a) la matrice:",
            chk=["Matrix([[2,-1],[1,1]])*Matrix([1,0]) == Matrix([2,1])", "Matrix([[2,-1],[1,1]])*Matrix([0,1]) == Matrix([-1,1])"]),
        tup("(0,3)", Matrix([[2, -1], [1, 1]]) * Matrix([1, 2]), p="(a) l'immagine di $(1,2)$:"),
        mat("[-1,0;0,1]", Matrix([[-1, 0], [0, 1]]), p="(b) la simmetria rispetto all'asse $y$:"),
        tup("(-3,1)", Matrix([[-1, 0], [0, 1]]) * Matrix([3, 1]), p="(b) l'immagine di $(3,1)$ con la simmetria:"),
        mat("[0,-1;1,0]", R_(pi / 2), p="(b) la rotazione di $\\frac\\pi2$:"),
        tup("(-1,3)", R_(pi / 2) * Matrix([3, 1]), p="(b) l'immagine di $(3,1)$ con la rotazione:"),
    ],
    16: [
        mc(["$(\\sqrt3,1)$", "$(1,\\sqrt3)$", "$(2,1)$", "$(\\sqrt3,-1)$"], 0, v=R_(pi / 6) * Matrix([2, 0]),
           val=["Matrix([sqrt(3),1])", "Matrix([1,sqrt(3)])", "Matrix([2,1])", "Matrix([sqrt(3),-1])"],
           p="(a) $R_{\\pi/6}(2,0)=$"),
        mc(["$\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$", "$\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$",
            "$\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$", "$\\begin{pmatrix}\\frac{\\sqrt3}4&-\\frac14\\\\[2pt]\\frac14&\\frac{\\sqrt3}4\\end{pmatrix}$"], 0,
           v=R_(pi / 3) * R_(pi / 6),
           val=["Matrix([[0,-1],[1,0]])", "Matrix([[0,1],[-1,0]])", "eye(2)", "Matrix([[sqrt(3)/4,-Rational(1,4)],[Rational(1,4),sqrt(3)/4]])"],
           p="(b) $R_{\\pi/3}R_{\\pi/6}=$"),
    ],
    # ---------------------------------------------------------------- determinante, Cramer (L30)
    17: [
        num("11", Matrix([[3, -2], [4, 1]]).det(), p="primo determinante:"),
        num("15", Matrix([[2, 0, 1], [1, 3, -1], [0, 1, 2]]).det(), p="secondo:"),
        num("0", Matrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]]).det(), p="terzo:"),
    ],
    18: [
        mc(["$k\\ne2$ e $k\\ne-2$", "$k\\ne2$", "$k\\ne4$", "per ogni $k$"], 0,
           chk=["sol(Eq(Matrix([[k,1],[4,k]]).det(), 0), k) == FiniteSet(-2, 2)"], p="(a)"),
        mc(["$k\\ne-1$", "$k\\ne1$", "$k\\ne0$", "per ogni $k$"], 0,
           chk=["sol(Eq(Matrix([[1,k,0],[0,1,k],[k,0,1]]).det(), 0), k) == FiniteSet(-1)"], p="(b)"),
    ],
    19: [
        mat("[3,-1;-5,2]", Matrix([[2, 1], [5, 3]]).inv(), p="(a) l'inversa:"),
        mc(["non è invertibile: il determinante è $0$", "$\\begin{pmatrix}1&-2\\\\-2&4\\end{pmatrix}$",
            "$\\begin{pmatrix}\\frac14&\\frac12\\\\[2pt]\\frac12&1\\end{pmatrix}$", "$\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$"], 0,
           chk=["Matrix([[4,2],[2,1]]).det() == 0"], p="(b)"),
        mat("[2/5,1/5;-3/10,1/10]", Matrix([[1, -2], [3, 4]]).inv(), p="(c) l'inversa:"),
    ],
    20: [
        mc(["$(2,1)$", "$(1,2)$", "$(-2,-1)$", "$\\bigl(\\frac85,\\frac35\\bigr)$"], 0,
           v=Matrix([[2, 3], [1, -1]]).LUsolve(Matrix([7, 1])),
           val=["Matrix([2,1])", "Matrix([1,2])", "Matrix([-2,-1])", "Matrix([Rational(8,5),Rational(3,5)])"],
           p="(a) $(x,y)=$"),
        mc(["$(1,-1,2)$", "$(1,1,0)$", "$(2,-1,1)$", "$(-1,1,2)$"], 0,
           v=Matrix([[1, 1, 1], [2, -1, 1], [1, 2, -1]]).LUsolve(Matrix([2, 5, -3])),
           val=["Matrix([1,-1,2])", "Matrix([1,1,0])", "Matrix([2,-1,1])", "Matrix([-1,1,2])"],
           p="(b) $(x,y,z)=$"),
    ],
    21: [
        mc(["Cramer non si applica e il sistema è impossibile", "Cramer si applica: una sola soluzione",
            "Cramer non si applica e ci sono infinite soluzioni", "Cramer si applica e il sistema è impossibile"], 0,
           chk=["Matrix([[1,1,-1],[2,2,-2],[1,-1,0]]).det() == 0",
                "linsolve((Matrix([[1,1,-1],[2,2,-2],[1,-1,0]]), Matrix([1,3,0])), x, y, z) == EmptySet"], p="(a)"),
        mc(["infinite soluzioni: $x=y=\\frac{1+z}2$ con $z$ libero", "una sola soluzione: $x=y=z=1$",
            "impossibile", "infinite soluzioni: $x=y=1+z$ con $z$ libero"], 0,
           chk=["linsolve((Matrix([[1,1,-1],[2,2,-2],[1,-1,0]]), Matrix([1,2,0])), x, y, z) == FiniteSet(((1+z)/2, (1+z)/2, z))"],
           p="(b)"),
    ],
    22: [
        mc(["infinite soluzioni, con un parametro", "una sola soluzione", "nessuna soluzione", "infinite soluzioni, con due parametri"], 0,
           chk=["Matrix([[1,1,2],[2,3,3],[1,2,1]]).rank() == 2", "Matrix([[1,1,2,4],[2,3,3,9],[1,2,1,5]]).rank() == 2"],
           p="Il sistema ha"),
        expr("1+z", list(linsolve((Matrix([[1, 1, 2], [2, 3, 3], [1, 2, 1]]), Matrix([4, 9, 5])), x, y, z))[0][1].subs(z, z),
             var="z", p="Con $z$ come parametro: $y=$"),
        expr("3-3z", list(linsolve((Matrix([[1, 1, 2], [2, 3, 3], [1, 2, 1]]), Matrix([4, 9, 5])), x, y, z))[0][0],
             var="z", p="$x=$"),
        mc(["no: $\\det A=0$", "sì: $\\det A\\ne0$", "no: il sistema non è quadrato", "sì, ma solo per $z=0$"], 0,
           chk=["Matrix([[1,1,2],[2,3,3],[1,2,1]]).det() == 0"], p="Si poteva usare Cramer?"),
    ],
    # ---------------------------------------------------------------- rango, Rouché-Capelli (L31-L32)
    23: num("2", Matrix([[1, -1, 2, 0], [2, -2, 4, 1], [1, -1, 2, 1]]).rank(), p="rango $=$"),
    24: mc(["$3$ per $k\\ne1,-2$; $1$ per $k=1$; $2$ per $k=-2$", "$3$ per $k\\ne1,-2$; $2$ per $k=1$ e per $k=-2$",
            "$3$ per $k\\ne1$; $1$ per $k=1$", "$3$ per ogni $k$"], 0,
           chk=["factor(K3.det()) == -(k-1)**2*(k+2)", "K3.subs(k,1).rank() == 1", "K3.subs(k,-2).rank() == 2",
                "K3.subs(k,5).rank() == 3"]),
    25: [
        num("2", Matrix([[1, 1, 1], [2, 2, 2], [1, -1, 1]]).rank(), p="$\\operatorname{rk}A=$"),
        num("2", Matrix([[1, 1, 1, 1], [2, 2, 2, 2], [1, -1, 1, 3]]).rank(), p="$\\operatorname{rk}(A|b)=$"),
        mc(["ha soluzioni: i due ranghi sono uguali", "non ha soluzioni: i due ranghi sono diversi",
            "non ha soluzioni: $\\det A=0$", "ha una sola soluzione: il rango è $2$"], 0,
           chk=["Matrix([[1,1,1],[2,2,2],[1,-1,1]]).rank() == Matrix([[1,1,1,1],[2,2,2,2],[1,-1,1,3]]).rank()"],
           p="Quindi il sistema"),
        num("1", 3 - 2, p="numero di parametri:"),
        mc(["la prima e la terza", "la prima e la seconda", "la seconda e la terza", "tutte e tre"], 0,
           chk=["Matrix([[1,1],[1,-1]]).det() != 0", "Matrix([[1,1],[2,2]]).det() == 0"], p="si tengono le equazioni"),
        expr("2-z", list(linsolve((Matrix([[1, 1, 1], [2, 2, 2], [1, -1, 1]]), Matrix([1, 2, 3])), x, y, z))[0][0],
             var="z", p="con $z$ parametro: $x=$"),
        num("-1", list(linsolve((Matrix([[1, 1, 1], [2, 2, 2], [1, -1, 1]]), Matrix([1, 2, 3])), x, y, z))[0][1], p="$y=$"),
    ],
    26: [
        mc(["solo per $k=3$", "per ogni $k$", "per $k\\ne3$", "per nessun $k$"], 0,
           chk=["Matrix([[1,1,2],[1,-1,0],[2,1,k]]).det() == 6-2*k",
                "linsolve((Matrix([[1,1],[1,-1],[2,1]]), Matrix([2,0,3])), x, y) == FiniteSet((1,1))"],
           p="Il sistema ha soluzioni"),
        mc(["no: il sistema non è quadrato", "sì, per $k=3$", "sì, per ogni $k$", "no: il determinante è nullo"], 0,
           chk=["Matrix([[1,1],[1,-1],[2,1]]).shape == (3,2)"], p="Si può usare Cramer?"),
    ],
    27: [
        expr("1/(k+2)", list(linsolve((K3, Matrix([1, 1, 1])), x, y, z))[0][0], var="k",
             p="per $k\\ne1,-2$: $x=$",
             chk=["all(c == 1/(k+2) for c in list(linsolve((K3, Matrix([1,1,1])), x, y, z))[0])"]),
        fin("{-2}", [-2], p="i valori di $k$ per cui il sistema è impossibile:",
            chk=["linsolve((K3.subs(k,-2), Matrix([1,1,1])), x, y, z) == EmptySet",
                 "linsolve((K3.subs(k,1), Matrix([1,1,1])), x, y, z) != EmptySet"]),
        num("2", 3 - K3.subs(k, 1).rank(), p="per $k=1$, il numero di parametri:"),
    ],
}
