#!/usr/bin/env python3
"""Genera i dati dell'eserciziario web (cartella eserciziario/) dalle schede LaTeX.

Uso, dalla radice del repository:
    python3 strumenti/genera_eserciziario.py

Legge le schede incluse in esercizi.tex (\\include{schedaNN} e \\include{scheda-recupero-N}),
nell'ordine in cui compaiono, e scrive:
    eserciziario/data/indice.js        capitoli, sezioni, simulazioni
    eserciziario/data/<scheda>.js      esercizi di ogni scheda
Gli esercizi si correggono nei file .tex: i file .js si rigenerano sempre con questo script.
"""
import json
import os
import re
import sys

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
USCITA = os.path.join(RADICE, "eserciziario", "data")
RISPOSTE = os.path.join(RADICE, "strumenti", "risposte")
sys.path.insert(0, os.path.join(RADICE, "strumenti"))

# ----------------------------------------------------------------------------
# Lettura a parentesi bilanciate
# ----------------------------------------------------------------------------

def leggi_gruppo(s, i, apri="{", chiudi="}"):
    """s[i] == apri; restituisce (contenuto, indice dopo la chiusa)."""
    assert s[i] == apri, (s[i:i + 40], apri)
    livello = 0
    j = i
    while j < len(s):
        c = s[j]
        if c == "\\":
            j += 2
            continue
        if c == apri:
            livello += 1
        elif c == chiudi:
            livello -= 1
            if livello == 0:
                return s[i + 1:j], j + 1
        j += 1
    raise ValueError("parentesi non chiusa: " + s[i:i + 80])


def salta_spazi(s, i):
    while i < len(s) and s[i] in " \t\n":
        i += 1
    return i


def togli_commenti(s):
    righe = []
    for r in s.split("\n"):
        out = []
        k = 0
        while k < len(r):
            if r[k] == "\\" and k + 1 < len(r):
                out.append(r[k:k + 2])
                k += 2
                continue
            if r[k] == "%":
                break
            out.append(r[k])
            k += 1
        righe.append("".join(out))
    return "\n".join(righe)


# ----------------------------------------------------------------------------
# Conversione del testo LaTeX in HTML (la matematica resta per KaTeX)
# ----------------------------------------------------------------------------

ACCENTI = {
    "\\`a": "à", "\\`e": "è", "\\`i": "ì", "\\`o": "ò", "\\`u": "ù",
    "\\'a": "á", "\\'e": "é", "\\'i": "í", "\\'o": "ó", "\\'u": "ú",
    "\\`E": "È", "\\'E": "É", "\\`A": "À", "\\`O": "Ò",
}


def html_escape(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def proteggi_math(s):
    """Sostituisce la matematica con segnaposto; restituisce (testo, lista)."""
    pezzi = []
    out = []
    i = 0
    n = len(s)
    while i < n:
        if s.startswith("\\[", i):
            j = s.index("\\]", i + 2)
            pezzi.append(("d", s[i + 2:j]))
            out.append("\x00%d\x00" % (len(pezzi) - 1))
            i = j + 2
            continue
        m = re.match(r"\\begin\{(gather\*|align\*|equation\*|gather|align)\}", s[i:])
        if m:
            env = m.group(1)
            fine = "\\end{%s}" % env
            j = s.index(fine, i)
            corpo = s[i:j + len(fine)]
            corpo = corpo.replace("gather}", "gather*}") if env == "gather" else corpo
            pezzi.append(("d", corpo))
            out.append("\x00%d\x00" % (len(pezzi) - 1))
            i = j + len(fine)
            continue
        if s[i] == "\\" and i + 1 < n:
            out.append(s[i:i + 2])
            i += 2
            continue
        if s[i] == "$":
            if s.startswith("$$", i):
                j = s.index("$$", i + 2)
                pezzi.append(("d", s[i + 2:j]))
                out.append("\x00%d\x00" % (len(pezzi) - 1))
                i = j + 2
                continue
            j = i + 1
            while j < n:
                if s[j] == "\\":
                    j += 2
                    continue
                if s[j] == "$":
                    break
                j += 1
            pezzi.append(("i", s[i + 1:j]))
            out.append("\x00%d\x00" % (len(pezzi) - 1))
            i = j + 1
            continue
        out.append(s[i])
        i += 1
    return "".join(out), pezzi


def ripristina_math(t, pezzi):
    def f(m):
        tipo, corpo = pezzi[int(m.group(1))]
        corpo = corpo.strip()
        corpo = corpo.replace("\\textcolor{gray}{\\bullet}", "\\bullet")
        # KaTeX non accetta un esponente dopo uno spazio: \,^\circ -> \,{}^\circ
        corpo = re.sub(r"(\\[,;:!])\^", r"\1{}^", corpo)
        if tipo == "d":
            return '<span class="dm">$$' + html_escape(corpo) + "$$</span>"
        return "$" + html_escape(corpo) + "$"
    return re.sub("\x00(\\d+)\x00", f, t)


def sostituisci_comando(t, nome, apre, chiude):
    """\\nome{...} -> apre ... chiude, con argomenti annidati."""
    pat = "\\" + nome + "{"
    while True:
        i = t.find(pat)
        if i < 0:
            return t
        corpo, j = leggi_gruppo(t, i + len(pat) - 1)
        t = t[:i] + apre + corpo + chiude + t[j:]


def stelle(k):
    k = int(k)
    return '<span class="liv">' + "●" * k + "○" * (3 - k) + "</span>"


def latex_a_html(s):
    s = s.strip()
    t, pezzi = proteggi_math(s)
    t = html_escape(t)
    for k, v in ACCENTI.items():
        t = t.replace(k, v)
    t = re.sub(r"\\emergencystretch=[0-9.]+em\s*", "", t)
    t = re.sub(r"\\label\{[^}]*\}", "", t)
    for c in ("noindent", "smallskip", "medskip", "bigskip", "centering"):
        t = re.sub(r"\\" + c + r"\b\s*", "", t)
    t = re.sub(r"\\liv\{(\d)\}", lambda m: stelle(m.group(1)), t)
    t = t.replace("\\bul", "•")
    # elenchi
    t = re.sub(r"\\begin\{itemize\}(\[[^\]]*\])?", "<ul>", t)
    t = t.replace("\\end{itemize}", "</li></ul>")
    t = re.sub(r"\\begin\{enumerate\}(\[[^\]]*\])?", '<ol class="alfa">', t)
    t = t.replace("\\end{enumerate}", "</li></ol>")

    def item(m):
        lab = m.group(1)
        if lab:
            lab = lab[1:-1]
            if lab in ("•", "\\bul"):
                return "</li><li>"
            return '</li><li class="lab"><span class="lab">' + lab + "</span> "
        return "</li><li>"
    t = re.sub(r"\\item(\[[^\]]*\])?\s*", item, t)
    t = t.replace("<ul></li>", "<ul>").replace('<ol class="alfa"></li>', '<ol class="alfa">')
    t = re.sub(r"<ul>\s*</li>", "<ul>", t)
    t = re.sub(r'<ol class="alfa">\s*</li>', '<ol class="alfa">', t)
    # stili
    for _ in range(3):
        t = sostituisci_comando(t, "textbf", "<b>", "</b>")
        t = sostituisci_comando(t, "emph", "<em>", "</em>")
        t = sostituisci_comando(t, "textit", "<i>", "</i>")
        t = sostituisci_comando(t, "text", "", "")
        t = sostituisci_comando(t, "mbox", "", "")
    t = re.sub(r"\\\\(\[[^\]]*\])?\s*", "<br>", t)
    t = re.sub(r"\\q?quad\b\s*", " ", t)
    t = t.replace("\\hfill", " ")
    t = t.replace("\\,", "&thinsp;").replace("\\ ", " ").replace("\\;", " ")
    t = t.replace("\\S", "§").replace("\\ldots", "…").replace("\\dots", "…")
    t = t.replace("\\%", "%").replace("\\&amp;", "&amp;").replace("\\_", "_")
    t = t.replace("---", "—").replace("--", "–")
    t = t.replace("``", "“").replace("''", "”")
    t = t.replace("~", "&nbsp;")
    t = t.replace("{,}", ",")
    # paragrafi
    t = re.sub(r"\n\s*\n", "</p><p>", t)
    t = re.sub(r"\s*\n\s*", " ", t)
    t = "<p>" + t + "</p>"
    t = t.replace("<p></p>", "")
    t = re.sub(r"<p>\s*(<ul>|<ol)", r"\1", t)
    t = re.sub(r"(</ul>|</ol>)\s*</p>", r"\1", t)
    t = ripristina_math(t, pezzi)
    resto = re.findall(r"\\[a-zA-Z]+", re.sub(r"\$[^$]*\$", "", re.sub(r"\$\$.*?\$\$", "", t, flags=re.S)))
    if resto:
        AVVISI.add(" ".join(sorted(set(resto))))
    return t


AVVISI = set()

# ----------------------------------------------------------------------------
# Soluzione divisa in passi: (a), (b), (c), ...
# ----------------------------------------------------------------------------

def dividi_parti(s):
    """Divide la soluzione in passi alle etichette (a), (b), ... fuori dalla matematica."""
    t, pezzi = proteggi_math(s)
    posizioni = []
    atteso = "a"
    inizio = 0
    while True:
        m = re.compile(r"(^|[\s;.:~)])\(" + atteso + r"\)").search(t, inizio)
        if not m:
            break
        posizioni.append(m.start() + len(m.group(1)))
        inizio = m.end()
        atteso = chr(ord(atteso) + 1)
    if len(posizioni) < 2:
        return [s]
    parti = []
    tagli = posizioni + [len(t)]
    prefisso = t[:tagli[0]].strip()
    for k in range(len(posizioni)):
        pezzo = t[tagli[k]:tagli[k + 1]].strip()
        if k == 0 and prefisso:
            pezzo = prefisso + " " + pezzo
        parti.append(pezzo)

    def rimetti(x):
        def f(m):
            tipo, corpo = pezzi[int(m.group(1))]
            if tipo == "d":
                return "\\[" + corpo + "\\]"
            return "$" + corpo + "$"
        return re.sub("\x00(\\d+)\x00", f, x)
    return [rimetti(p) for p in parti]


# ----------------------------------------------------------------------------
# Lettura di una scheda
# ----------------------------------------------------------------------------

def leggi_scheda(nome):
    testo = open(os.path.join(RADICE, nome + ".tex"), encoding="utf-8").read()
    testo = togli_commenti(testo)
    m = re.search(r"\\renewcommand\{\\thechapter\}\{([^}]*)\}", testo)
    num = m.group(1) if m else None
    m = re.search(r"\\chapter\{", testo)
    titolo, pos = leggi_gruppo(testo, m.end() - 1)
    cap = {"file": nome, "num": num, "title": titolo, "intro": [], "sections": []}
    sezione = None
    sotto = None
    esercizi = []
    elementi_capitolo = []   # promemoria prima della prima sezione
    i = pos
    n = len(testo)
    contatore = 0

    def aggiungi(elem):
        if sezione is None:
            elementi_capitolo.append(elem)
        else:
            sezione["items"].append(elem)

    buffer_testo = []

    def scarica_testo():
        t = "".join(buffer_testo).strip()
        buffer_testo.clear()
        if not t:
            return
        if t.startswith("Il livello di difficoltà") or t.startswith("Il livello di difficolt\\`a"):
            return
        t = t.replace("\\stampasoluzioni", "").strip()
        if t:
            aggiungi({"k": "testo", "html": latex_a_html(t)})

    while i < n:
        if testo.startswith("\\section", i) or testo.startswith("\\subsection", i):
            scarica_testo()
            sub = testo.startswith("\\subsection", i)
            j = testo.index("{", i)
            tit, i = leggi_gruppo(testo, j)
            if sub:
                sotto = latex_a_html(tit).replace("<p>", "").replace("</p>", "")
                sezione["items"].append({"k": "sotto", "html": sotto})
            else:
                sezione = {"title": latex_a_html(tit).replace("<p>", "").replace("</p>", ""), "items": []}
                cap["sections"].append(sezione)
                sotto = None
            continue
        if testo.startswith("\\begin{vuoto}", i):
            scarica_testo()
            j = i + len("\\begin{vuoto}")
            tit = ""
            if testo[j] == "[":
                tit, j = leggi_gruppo(testo, j, "[", "]")
            if testo[j] == "{":
                _, j = leggi_gruppo(testo, j)
            fine = testo.index("\\end{vuoto}", j)
            corpo = testo[j:fine]
            i = fine + len("\\end{vuoto}")
            blocco = {"k": "box", "title": latex_a_html(tit).replace("<p>", "").replace("</p>", ""),
                      "html": latex_a_html(corpo)}
            if sezione is None and tit.startswith("Argomenti svolti"):
                cap["intro"].append(blocco)
            elif sezione is None and tit.startswith("Come usare"):
                cap["intro"].append(blocco)
            else:
                aggiungi(blocco)
            continue
        if testo.startswith("\\boxr{", i):
            scarica_testo()
            corpo, i = leggi_gruppo(testo, i + len("\\boxr"))
            aggiungi({"k": "attenzione", "html": latex_a_html(corpo)})
            continue
        if testo.startswith("\\begin{esercizio}", i):
            scarica_testo()
            j = i + len("\\begin{esercizio}")
            livello = None
            if testo[j] == "[":
                opz, j = leggi_gruppo(testo, j, "[", "]")
                m = re.search(r"\\liv\{(\d)\}", opz)
                if m:
                    livello = int(m.group(1))
            fine = testo.index("\\end{esercizio}", j)
            corpo = testo[j:fine]
            i = fine + len("\\end{esercizio}")
            k = salta_spazi(testo, i)
            sol = None
            if testo.startswith("\\risp{", k):
                sol, i = leggi_gruppo(testo, k + len("\\risp"))
            contatore += 1
            es = {
                "n": contatore,
                "level": livello,
                "text": latex_a_html(corpo),
            }
            if sol is not None:
                es["steps"] = [latex_a_html(p) for p in dividi_parti(sol)]
            es["sec"] = len(cap["sections"])          # 0 = prima di ogni sezione
            if sotto:
                es["sub"] = sotto
            esercizi.append(es)
            aggiungi({"k": "es", "n": contatore})
            continue
        if testo.startswith("\\chapter", i) or testo.startswith("\\renewcommand", i):
            j = testo.index("{", i)
            _, i = leggi_gruppo(testo, j)
            if testo.startswith("{", i):
                _, i = leggi_gruppo(testo, i)
            continue
        buffer_testo.append(testo[i])
        i += 1
    scarica_testo()
    if elementi_capitolo:
        cap["intro"].extend(elementi_capitolo)
    return cap, esercizi


# ----------------------------------------------------------------------------
# Risposte per la correzione automatica (strumenti/risposte/<scheda>.py)
# ----------------------------------------------------------------------------

def etichetta_html(t):
    return latex_a_html(t).replace("<p>", "").replace("</p>", "")


def aggiungi_risposte(nome, cap, esercizi):
    """Aggiunge a ogni esercizio le domande q, verificate con sympy. Restituisce le statistiche."""
    f = os.path.join(RISPOSTE, nome + ".py")
    if not os.path.exists(f):
        return None
    import verifica as V
    amb = dict(V.NOMI)        # sympy, i simboli reali x, y, z, t, k, ... e le funzioni sol, dominio
    amb.update({k: getattr(V, k) for k in ("num", "expr", "ins", "fin", "tup", "mat", "mc")})
    exec(compile(open(f, encoding="utf-8").read(), f, "exec"), amb)
    R = amb["R"]
    V.AMBIENTE = amb
    errori = []
    non_verificate = []
    for n, parti in sorted(R.items()):
        if not 1 <= n <= len(esercizi):
            errori.append("esercizio %d inesistente" % n)
            continue
        if isinstance(parti, dict):
            parti = [parti]
        for j, d in enumerate(parti):
            try:
                if not V.verifica_parte(d):
                    non_verificate.append("%s.%d/%d" % (cap["key"], n, j + 1))
            except Exception as ex:  # noqa: BLE001
                errori.append("Esercizio %s.%d, parte %d: %s" % (cap["key"], n, j + 1, ex))
        e = esercizi[n - 1]
        e["q"] = [V.per_il_sito(d, etichetta_html) for d in parti]
        e["mode"] = "mc" if all(d["t"] == "mc" for d in parti) else "scritta"
    if errori:
        raise SystemExit("Risposte sbagliate o illeggibili in %s:\n  " % f + "\n  ".join(errori))
    return non_verificate


def statistiche_risposte(cap, esercizi):
    """Conta per sezione gli esercizi a scelta multipla, a risposta scritta e senza correzione."""
    righe = []
    for si in range(0, len(cap["sections"]) + 1):
        lista = [e for e in esercizi if e["sec"] == si]
        if not lista:
            continue
        nm = sum(1 for e in lista if e.get("mode") == "mc")
        ns = sum(1 for e in lista if e.get("mode") == "scritta")
        righe.append((si, len(lista), nm, ns))
    return righe


# ----------------------------------------------------------------------------
# Simulazioni: per ogni posto, l'insieme delle sezioni da cui pescare
# ----------------------------------------------------------------------------

def sezioni_per_titolo(capitoli, chiave_cap, frammento, sotto=None):
    out = []
    for c in capitoli:
        if c["key"] != chiave_cap:
            continue
        for s_idx, s in enumerate(c["sections"], start=1):
            if frammento.lower() in s["title"].lower():
                out.append({"cap": c["key"], "sec": s_idx, **({"sub": sotto} if sotto else {})})
    if not out:
        raise SystemExit("Sezione non trovata per le simulazioni: %s / %s" % (chiave_cap, frammento))
    return out


def simulazioni(capitoli):
    S = lambda *a: sezioni_per_titolo(capitoli, *a)
    prima = [
        ("Calcolo combinatorio", S("R1", "combinatorio") + S("1", "Calcolo combinatorio") + S("7", "Lezione 21", "Calcolo combinatorio")),
        ("Percentuali", S("2", "Percentuali") + S("3", "Percentuali") + S("7", "Lezione 21", "Percentuali e progressioni")),
        ("Progressioni geometriche", S("R1", "Progressioni")),
        ("Disequazione esponenziale o logaritmica", S("R1", "esponenziali e logaritmiche") + S("3", "Disequazioni esponenziali")),
        ("Limite di successione", S("R1", "successioni") + S("5", "Algebra dei limiti") + S("5", "numero $e$") + S("7", "Lezione 21", "Limiti di successioni")),
        ("Derivate", S("6", "La derivata") + S("7", "Regole di derivazione") + S("7", "Lezione 21", "Calcolo di derivate")),
        ("Disequazione fratta e irrazionale", S("R1", "fratte") + S("R1", "irrazionali") + S("2", "Segno di prodotti") + S("3", "irrazionali")),
        ("Trigonometria e domini", S("R1", "trigonometriche") + S("4", "Disequazioni trigonometriche") + S("4", "Campi di esistenza") + S("5", "Campi di esistenza")),
        ("Limiti di funzioni", S("R1", "Limiti notevoli") + S("6", "Limiti notevoli") + S("7", "Lezione 21", "Limiti di funzioni")),
        ("Retta tangente", S("R1", "Retta tangente")),
        ("Asintoti", S("R1", "Asintoti") + S("6", "asintoti")),
        ("Continuità e derivabilità con parametri", S("R1", "Continuità e derivabilità")),
    ]
    seconda = [
        ("Teoremi del calcolo differenziale", S("8", "Rolle") + S("8", "de l'Hôpital")),
        ("Studio di funzione", S("8", "Convessità") + S("8", "Studio di funzione") + S("8", "Estremi con la derivata seconda")),
        ("Taylor e limiti", S("8", "Infinitesimi") + S("8", "Polinomi di Taylor")),
        ("Integrale e teorema fondamentale", S("9", "teorema fondamentale")),
        ("Primitive", S("9", "Primitive")),
        ("Funzioni razionali e aree", S("9", "Funzioni razionali")),
        ("Vettori e rette", S("10", "Vettori")),
        ("Piani, matrici, trasformazioni", S("10", "Piani")),
        ("Determinante e Cramer", S("10", "Determinante")),
        ("Rango e Rouché–Capelli", S("10", "Rango")),
        ("Eventi e probabilità", S("11", "Eventi e probabilità") + S("12", "Eventi e valore atteso")),
        ("Indipendenza e probabilità condizionata", S("11", "indipendenti") + S("12", "condizionata")),
        ("Distribuzione e binomiale", S("11", "binomiale") + S("12", "binomiale")),
        ("Media e varianza", S("11", "Media, varianza")),
        ("Contare: urne, lotto e carte", S("12", "Contare")),
        ("Statistica", S("12", "Statistica")),
    ]
    return [
        {"key": "prima-prova", "title": "Prima prova (lezioni 1–21)", "minuti": 120,
         "desc": "Un esercizio per ciascun tipo di quesito della prova dell'11 novembre, nello stesso ordine.",
         "slots": [{"label": a, "pool": b} for a, b in prima]},
        {"key": "seconda-prova", "title": "Seconda prova (lezioni 22–35)", "minuti": 120,
         "desc": "Calcolo differenziale, integrali, algebra lineare, probabilità e statistica.",
         "slots": [{"label": a, "pool": b} for a, b in seconda]},
        {"key": "analisi", "title": "Derivate e integrali", "minuti": 60,
         "desc": "Teoremi del calcolo differenziale, Taylor, primitive, funzioni razionali e aree.",
         "slots": [{"label": seconda[k][0], "pool": seconda[k][1]} for k in (0, 2, 4, 5)]},
        {"key": "algebra-lineare", "title": "Algebra lineare", "minuti": 60,
         "desc": "Vettori e rette, piani e matrici, determinante e Cramer, rango e Rouché–Capelli.",
         "slots": [{"label": a, "pool": b} for a, b in seconda[6:10]]},
        {"key": "probabilita", "title": "Probabilità e statistica", "minuti": 60,
         "desc": "Eventi, indipendenza e probabilità condizionata, binomiale, media e varianza, calcolo combinatorio, statistica descrittiva.",
         "slots": [{"label": a, "pool": b} for a, b in seconda[10:]]},
    ]


# ----------------------------------------------------------------------------

def main():
    principale = open(os.path.join(RADICE, "esercizi.tex"), encoding="utf-8").read()
    principale = togli_commenti(principale)
    nomi = re.findall(r"\\include\{([^}]+)\}", principale)
    os.makedirs(USCITA, exist_ok=True)
    capitoli = []
    totale = 0
    numero = 0
    for nome in nomi:
        if not nome.startswith("scheda"):
            continue
        cap, esercizi = leggi_scheda(nome)
        if cap["num"] is None:
            numero += 1
            cap["num"] = str(numero)
            cap["label"] = "Scheda %d" % numero
        else:
            cap["label"] = "Scheda di recupero " + cap["num"]
        cap["key"] = cap["num"]
        cap["title"] = latex_a_html(cap["title"]).replace("<p>", "").replace("</p>", "")
        cap["count"] = len(esercizi)
        cap["levels"] = [sum(1 for e in esercizi if e["level"] == k) for k in (1, 2, 3)]
        temi = []
        for b in cap["intro"]:
            if b.get("title", "").startswith("Argomenti svolti"):
                temi = re.findall(r"<b>Lezion[ei] [^<]*?—\s*([^<]+)</b>", b["html"])
        cap["topics"] = [t.strip().rstrip(".") for t in temi]
        if not cap["topics"] and cap["num"].startswith("R"):
            cap["topics"] = ["Gli argomenti della prima prova, con l'errore da evitare"]
        for e in esercizi:
            e["id"] = "%s-%d" % (cap["key"], e["n"])
        nv = aggiungi_risposte(nome, cap, esercizi)
        if nv is not None:
            cap["stat"] = statistiche_risposte(cap, esercizi)
            cap["nonverificate"] = nv
        cap["auto"] = sum(1 for e in esercizi if "q" in e)
        cap["mc"] = sum(1 for e in esercizi if e.get("mode") == "mc")
        capitoli.append(cap)
        totale += len(esercizi)
        dati = "capitolo(%s, %s);\n" % (json.dumps(cap["key"]), json.dumps(esercizi, ensure_ascii=False, indent=0))
        with open(os.path.join(USCITA, nome + ".js"), "w", encoding="utf-8") as f:
            f.write("// Generato da strumenti/genera_eserciziario.py: non modificare a mano.\n")
            f.write(dati)
    sims = simulazioni(capitoli)
    indice = {
        "capitoli": [{k: c[k] for k in ("key", "label", "title", "topics", "file", "count", "levels", "auto", "mc", "intro", "sections")} for c in capitoli],
        "simulazioni": sims,
        "totale": totale,
    }
    with open(os.path.join(USCITA, "indice.js"), "w", encoding="utf-8") as f:
        f.write("// Generato da strumenti/genera_eserciziario.py: non modificare a mano.\n")
        f.write("window.INDICE = " + json.dumps(indice, ensure_ascii=False, indent=0) + ";\n")
        f.write("window.FILE_DATI = " + json.dumps([c["file"] for c in capitoli]) + ";\n")
    print("Schede: %d, esercizi: %d" % (len(capitoli), totale))
    for c in capitoli:
        print("  %-22s %3d esercizi  %s   con correzione: %3d (scelta multipla %d, risposta scritta %d)" % (
            c["label"], c["count"], c["levels"], c["auto"], c["mc"], c["auto"] - c["mc"]))
        for si, tot, nm, ns in c.get("stat", []):
            print("      sezione %2d: %2d esercizi, %2d a scelta multipla, %2d a risposta scritta, %2d senza correzione" % (
                si, tot, nm, ns, tot - nm - ns))
        if c.get("nonverificate"):
            print("      parti senza verifica sympy:", " ".join(c["nonverificate"]))
    if AVVISI:
        print("Comandi LaTeX rimasti nel testo (da controllare):")
        for a in sorted(AVVISI):
            print("  ", a)


if __name__ == "__main__":
    main()
