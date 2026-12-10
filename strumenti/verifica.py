"""Risposte dell'eserciziario: come si scrivono e come si verificano con sympy.

Ogni scheda ha (se le ha) un file strumenti/risposte/<scheda>.py che definisce un dizionario
    R = {numero_esercizio: parte_o_lista_di_parti, ...}
Le parti si scrivono con le funzioni qui sotto. In ognuna:
    r   la risposta come la scriverebbe uno studente (la sintassi della guida del sito);
    v   il conto fatto da sympy a partire dal testo dell'esercizio (codice Python con sympy):
        la generazione si ferma se r e v non coincidono;
    p   l'etichetta mostrata davanti alla casella, per esempio "(a) $f'(x)=$";
    chk condizioni aggiuntive (codice sympy) che devono risultare vere.

    num(r, v)            un numero
    expr(r, v, var="x")  un'espressione; cost=True per le primitive (a meno di una costante)
    ins(r, v)            un sottoinsieme di R: v è un insieme sympy (Interval, Union, FiniteSet, ...)
    fin(r, v)            un insieme finito di numeri: v è una lista o un FiniteSet
    tup(r, v)            una n-upla: v è una lista, una tupla o un vettore
    mat(r, v)            una matrice: v è una Matrix
    mc(o, k, ...)        scelta multipla: o elenco delle opzioni (LaTeX), k indice di quella giusta;
                         val = valori sympy delle opzioni (val[k] deve valere v, le altre no),
                         oppure chk = condizioni che giustificano la risposta.
"""
import re
import sympy as sp
from sympy.parsing.sympy_parser import (parse_expr, standard_transformations,
                                        implicit_multiplication_application, convert_xor)

TRASF = standard_transformations + (implicit_multiplication_application, convert_xor)
SIMBOLI = {n: sp.Symbol(n, real=True) for n in "x y z t u w a b c k h m s".split()}
NOMI = dict(vars(sp))
NOMI.update(SIMBOLI)


def sol(disug, var=None):
    """Insieme delle soluzioni reali di una disequazione o equazione in una variabile."""
    var = var or SIMBOLI["x"]
    return sp.solveset(disug, var, sp.S.Reals)


def dominio(f, var=None):
    var = var or SIMBOLI["x"]
    from sympy.calculus.util import continuous_domain
    return continuous_domain(f, var, sp.S.Reals)


NOMI.update({"sol": sol, "dominio": dominio})


AMBIENTE = None   # i nomi definiti nel file delle risposte (li imposta il generatore)


def calcola(v):
    if isinstance(v, str):
        return eval(v, AMBIENTE if AMBIENTE is not None else dict(NOMI))
    return v


# ----------------------------------------------------------------------------- lettura di r
def normalizza(s):
    s = s.strip()
    s = s.replace("·", "*").replace("×", "*").replace("−", "-").replace("π", "pi").replace("∞", "inf")
    s = re.sub(r"√\s*\(", "sqrt(", s)
    s = re.sub(r"√\s*([0-9a-z.]+)", r"sqrt(\1)", s)
    s = re.sub(r"\barctg\b|\barctan\b", "atan", s)
    s = re.sub(r"\barcsin\b", "asin", s)
    s = re.sub(r"\barccos\b", "acos", s)
    s = re.sub(r"\bsen\b", "sin", s)
    s = re.sub(r"\btg\b", "tan", s)
    s = re.sub(r"\bln\b", "log", s)
    for _ in range(3):
        s = re.sub(r"\|([^|]+)\|", r"(abs(\1))", s, count=1)
    if "=" in s:
        s = s[s.rindex("=") + 1:]
    return s


LOCALI = {"e": sp.E, "pi": sp.pi, "inf": sp.oo, "abs": sp.Abs, "log": sp.log, "sqrt": sp.sqrt,
          "atan": sp.atan, "asin": sp.asin, "acos": sp.acos, "exp": sp.exp}
LOCALI.update(SIMBOLI)


def leggi(s):
    s = normalizza(s)
    s = re.sub(r"(\d),(\d)", r"\1.\2", s)
    return parse_expr(s, local_dict=dict(LOCALI), transformations=TRASF)


def uguali(a, b, tol=None):
    a, b = sp.sympify(a), sp.sympify(b)
    if a.is_infinite or b.is_infinite:
        return a == b
    if tol is not None:
        return abs(float(sp.N(a - b))) <= tol
    d = sp.simplify(a - b)
    if d == 0:
        return True
    if d.free_symbols:
        # campionamento: tutti i punti in cui la differenza è reale devono darla nulla
        valori = []
        for q in (0.37, 0.93, 1.27, 2.13, 3.33, 5.77):
            w = sp.N(d.subs({s: q for s in d.free_symbols}), 30)
            if w.is_real:
                valori.append(abs(float(w)))
        return len(valori) >= 3 and max(valori) < 1e-10
    try:
        return abs(complex(sp.N(d, 30))) < 1e-10
    except (TypeError, ValueError):
        return False


def separa(corpo):
    liv, parti, cur = 0, [], ""
    for c in corpo:
        if c in "([":
            liv += 1
        if c in ")]":
            liv -= 1
        if c in ",;" and liv == 0:
            parti.append(cur)
            cur = ""
            continue
        cur += c
    parti.append(cur)
    return [p.strip() for p in parti if p.strip()]


def elenco(s, apre, chiude):
    s = s.strip()
    assert s[0] == apre and s[-1] == chiude, "formato: " + s
    corpo = s[1:-1]
    parti = corpo.split(";") if ";" in corpo else separa(corpo)
    return [leggi(p) for p in parti if p.strip()]


def insieme_da_testo(s):
    s = s.replace("∞", "inf").strip()
    if re.fullmatch(r"R|ℝ", s):
        return [(-sp.oo, sp.oo, False, False)]
    if re.fullmatch(r"vuoto|∅|\{\s*\}", s):
        return []
    out = []
    for p in re.split(r"\s*(?:∪|\bU\b)\s*", s):
        p = p.strip()
        if p.startswith("{"):
            for x in elenco(p, "{", "}"):
                out.append((x, x, True, True))
            continue
        m = re.fullmatch(r"([\[\]\(])(.*)([\[\]\)])", p)
        assert m, "formato dell'intervallo: " + p
        a, b = separa(m.group(2))
        out.append((leggi(a), leggi(b), m.group(1) == "[", m.group(3) == "]"))
    return norm_insieme(out)


def insieme_da_sympy(S):
    S = sp.sympify(S)
    out = []
    pezzi = S.args if isinstance(S, sp.Union) else [S]
    for P in pezzi:
        if isinstance(P, sp.Interval):
            out.append((P.start, P.end, not P.left_open, not P.right_open))
        elif isinstance(P, sp.FiniteSet):
            out += [(x, x, True, True) for x in P]
        elif P == sp.S.Reals:
            out.append((-sp.oo, sp.oo, False, False))
        elif P == sp.S.EmptySet:
            pass
        else:
            raise ValueError("insieme non gestito: %s" % P)
    return norm_insieme(out)


def norm_insieme(l):
    l = [(a, b, ca and a.is_finite, cb and b.is_finite) for a, b, ca, cb in l]
    l = [x for x in l if float(x[0]) < float(x[1]) or (uguali(x[0], x[1]) and x[2] and x[3])]
    l.sort(key=lambda x: (float(x[0]), not x[2]))
    out = []
    for x in l:
        if out and (float(x[0]) < float(out[-1][1]) or (uguali(x[0], out[-1][1]) and (out[-1][3] or x[2]))):
            a, b, ca, cb = out[-1]
            if float(x[1]) > float(b):
                out[-1] = (a, x[1], ca, x[3])
            elif uguali(x[1], b):
                out[-1] = (a, b, ca, cb or x[3])
        else:
            out.append(x)
    return out


def insiemi_uguali(A, B):
    if len(A) != len(B):
        return False
    for (a1, b1, c1, d1), (a2, b2, c2, d2) in zip(A, B):
        if not (uguali(a1, a2) and uguali(b1, b2) and c1 == c2 and d1 == d2):
            return False
    return True


# ----------------------------------------------------------------------------- le parti
class Errore(Exception):
    pass


def _parte(t, r=None, v=None, p=None, chk=None, **altro):
    d = {"t": t}
    if r is not None:
        d["r"] = r
    if p is not None:
        d["p"] = p
    d["_v"] = v
    d["_chk"] = chk or []
    d.update({k: w for k, w in altro.items() if w is not None})
    return d


def num(r, v=None, p=None, tol=None, chk=None):
    return _parte("num", r, v, p, chk, tol=tol)


def expr(r, v=None, var="x", p=None, cost=False, punti=None, chk=None):
    return _parte("expr", r, v, p, chk, var=None if var == "x" else var, cost=cost or None, punti=punti)


def ins(r, v=None, p=None, chk=None):
    return _parte("set", r, v, p, chk)


def fin(r, v=None, p=None, chk=None):
    return _parte("fin", r, v, p, chk)


def tup(r, v=None, p=None, tol=None, chk=None):
    return _parte("tup", r, v, p, chk, tol=tol)


def mat(r, v=None, p=None, chk=None):
    return _parte("mat", r, v, p, chk)


def mc(o, k, v=None, val=None, p=None, chk=None):
    d = _parte("mc", None, v, p, chk)
    d["o"] = list(o)
    d["k"] = k
    d["_val"] = val
    return d


def verifica_parte(d):
    """Lancia Errore se la risposta non è verificata; restituisce True se c'è stato un controllo."""
    t, v = d["t"], d["_v"]
    controllato = False
    for c in d["_chk"]:
        if not bool(calcola(c)):
            raise Errore("condizione falsa: " + c)
        controllato = True
    if t == "mc":
        o, k, val = d["o"], d["k"], d["_val"]
        if not (0 <= k < len(o)) or len(o) < 3:
            raise Errore("opzioni o indice non validi")
        if len(set(o)) != len(o):
            raise Errore("opzioni ripetute")
        if val is not None:
            ref = calcola(v) if v is not None else calcola(val[k])
            vals = [calcola(x) for x in val]
            for i, w in enumerate(vals):
                ok = confronta_valori(w, ref)
                if i == k and not ok:
                    raise Errore("l'opzione giusta %s non vale %s" % (val[i], ref))
                if i != k and ok:
                    raise Errore("anche l'opzione %d (%s) vale %s" % (i, val[i], ref))
            controllato = True
        return controllato
    if v is None:
        return controllato
    ref = calcola(v)
    r = d["r"]
    if t == "num":
        ok = uguali(leggi(r), ref, d.get("tol"))
    elif t == "expr":
        var = SIMBOLI[d.get("var") or "x"]
        diff = leggi(r) - ref
        if d.get("cost"):
            diff = sp.diff(diff, var)
        ok = sp.simplify(diff) == 0
        if not ok:
            ok = all(uguali(diff.subs(var, q), 0) for q in (0.37, 1.27, 2.13, 3.33, 5.77)
                     if sp.N(ref.subs(var, q)).is_real)
    elif t == "set":
        ok = insiemi_uguali(insieme_da_testo(r), insieme_da_sympy(ref))
    elif t == "fin":
        a = sorted(set(elenco(r, "{", "}")), key=float)
        b = sorted(set(sp.sympify(list(ref))), key=float)
        ok = len(a) == len(b) and all(uguali(x, y) for x, y in zip(a, b))
    elif t == "tup":
        a = elenco(r, "(", ")")
        b = list(ref)
        ok = len(a) == len(b) and all(uguali(x, y, d.get("tol")) for x, y in zip(a, b))
    elif t == "mat":
        righe = [separa(x) for x in r.strip()[1:-1].split(";")]
        a = sp.Matrix([[leggi(x) for x in riga] for riga in righe])
        b = sp.Matrix(ref)
        ok = a.shape == b.shape and all(uguali(x, y) for x, y in zip(a, b))
    else:
        raise Errore("tipo sconosciuto " + t)
    if not ok:
        raise Errore("la risposta %s non coincide con il conto di sympy %s" % (r, ref))
    return True


def confronta_valori(w, ref):
    if isinstance(ref, (sp.Set,)) or isinstance(w, sp.Set):
        return insiemi_uguali(insieme_da_sympy(w), insieme_da_sympy(ref))
    if isinstance(ref, (list, tuple, sp.MatrixBase)):
        a, b = list(sp.Matrix(w)), list(sp.Matrix(ref))
        return len(a) == len(b) and all(uguali(x, y) for x, y in zip(a, b))
    if isinstance(ref, bool) or isinstance(w, bool):
        return w == ref
    try:
        return uguali(w, ref)
    except TypeError:
        return w == ref


def per_il_sito(d, in_html):
    """Toglie i campi interni e converte etichette e opzioni in HTML."""
    out = {k: w for k, w in d.items() if not k.startswith("_")}
    if "p" in out:
        out["p"] = in_html(out["p"])
    if "o" in out:
        out["o"] = [in_html(x) for x in out["o"]]
    return out
