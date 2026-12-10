/* Correzione automatica delle risposte scritte.
 * Tipi:  num   un numero (anche espressione: 3/2, sqrt(2), log(3), pi/4, e^2)
 *        expr  un'espressione in una variabile (derivate, primitive a meno di una costante)
 *        set   un sottoinsieme di R: intervalli e punti, uniti con U ( ]1,4[ U [5,+inf[ , {2,3}, R, vuoto )
 *        fin   un insieme finito di numeri: {2, 3}
 *        tup   una n-upla di numeri: (1, -2, 3)
 *        mat   una matrice: [[1,2],[3,4]] oppure [1,2;3,4]
 * La matematica si valuta con math.js. Il confronto numerico ha una tolleranza relativa di 1e-6,
 * o quella indicata nella risposta (tol).
 */
(function () {
  "use strict";
  var TOL = 1e-6;

  function normalizza(s) {
    s = String(s || "").trim();
    s = s.replace(/[·×]/g, "*").replace(/−/g, "-").replace(/π/g, "pi").replace(/∞/g, "inf")
      .replace(/√\s*\(/g, "sqrt(").replace(/√\s*([0-9a-z.]+)/gi, "sqrt($1)")
      .replace(/²/g, "^2").replace(/³/g, "^3")
      .replace(/\barctg\b/g, "atan").replace(/\barctan\b/g, "atan").replace(/\barcsin\b/g, "asin")
      .replace(/\barccos\b/g, "acos").replace(/\bsen\b/g, "sin").replace(/\btg\b/g, "tan")
      .replace(/\bln\b/g, "log").replace(/\binfinito\b/gi, "inf");
    // |x-1| -> (abs(x-1)) (valori assoluti non annidati)
    for (var k = 0; k < 3 && /\|[^|]+\|/.test(s); k++) s = s.replace(/\|([^|]+)\|/, "(abs($1))");
    // sen^2(x) -> (sin(x))^2,  sen^2 x -> (sin(x))^2
    s = s.replace(/\b(sin|cos|tan|log)\s*\^\s*(\d+)\s*\(([^()]*)\)/g, "($1($3))^$2")
      .replace(/\b(sin|cos|tan|log)\s*\^\s*(\d+)\s*([0-9.]*[a-z])\b/g, "($1($3))^$2");
    // funzione senza parentesi: cos x, ln 3, sen 2x -> cos(x), log(3), sin(2x)
    s = s.replace(/\b(sin|cos|tan|atan|asin|acos|log|exp|sqrt)\s*([0-9.]+[a-z]?|[a-z](?:\^[0-9]+)?)(?![a-z0-9(.])/g, "$1($2)");
    // una lettera seguita da una parentesi è un prodotto, non una funzione: x(x+1) -> x*(x+1)
    s = s.replace(/(^|[^a-zA-Z_])([a-zA-Z])\s*\(/g, "$1$2*(");
    return s;
  }
  function virgolaDecimale(s) {
    // 0,25 -> 0.25 quando la virgola sta fra due cifre e non separa elementi
    return s.replace(/(\d),(\d)/g, "$1.$2");
  }
  function valuta(s, scope) {
    s = normalizza(s);
    if (/^[+-]?\s*inf$/i.test(s)) return /^-/.test(s) ? -Infinity : Infinity;
    var v = math.evaluate(s.replace(/\binf\b/g, "Infinity"), Object.assign({ e: Math.E, pi: Math.PI }, scope || {}));
    if (typeof v === "object" && v !== null && "re" in v) {
      if (Math.abs(v.im) > 1e-12) return NaN;
      v = v.re;
    }
    if (typeof v !== "number") v = Number(v);
    return v;
  }
  function uguali(a, b, tol) {
    if (!isFinite(a) || !isFinite(b)) return a === b;
    var t = tol != null ? tol : TOL * Math.max(1, Math.abs(b));
    return Math.abs(a - b) <= t;
  }

  // ---------------------------------------------------------------- numeri
  function togliUguale(s) {
    s = String(s);
    var k = s.lastIndexOf("=");
    return k >= 0 && !/[<>!]$/.test(s.slice(0, k)) ? s.slice(k + 1) : s;
  }
  function numero(s) { return valuta(virgolaDecimale(togliUguale(s))); }

  // ---------------------------------------------------------------- espressioni in una variabile
  var PUNTI = [0.37, 0.61, 0.93, 1.27, 1.59, 2.13, 2.71, 3.33, 4.41, 5.77, 7.19, -0.43, -1.17, -2.37, -3.61];
  function espressione(s, atteso, opz) {
    var v = opz.var || "x";
    if (opz.cost) s = String(s).replace(/\s*\+\s*[cCkK]\s*$/, "");
    var fs = math.compile(normalizza(togliUguale(s)).replace(/\binf\b/g, "Infinity"));
    var fa = math.compile(normalizza(atteso));
    var punti = opz.punti || PUNTI, cop = [];
    for (var i = 0; i < punti.length; i++) {
      var sc = { e: Math.E, pi: Math.PI }; sc[v] = punti[i];
      var a, b;
      try { a = num(fa.evaluate(sc)); } catch (e) { continue; }
      if (!isFinite(a) || Math.abs(a) > 1e12) continue;
      try { b = num(fs.evaluate(sc)); } catch (e) { return false; }
      if (!isFinite(b)) return false;
      cop.push([a, b]);
    }
    if (cop.length < 3) throw new Error("punti insufficienti");
    function scala(c) { return Math.max(1, Math.abs(c[0]), Math.abs(c[1])); }
    if (opz.cost) {
      var d0 = cop[0][1] - cop[0][0];
      return cop.every(function (c) {
        return Math.abs((c[1] - c[0]) - d0) <= 1e-7 * Math.max(scala(c), scala(cop[0]));
      });
    }
    return cop.every(function (c) { return Math.abs(c[1] - c[0]) <= 1e-7 * scala(c); });
  }
  function num(v) {
    if (typeof v === "object" && v !== null && "re" in v) return Math.abs(v.im) > 1e-12 ? NaN : v.re;
    return Number(v);
  }

  // ---------------------------------------------------------------- sottoinsiemi di R
  function separaVirgola(s) {
    // divide "a, b" alla virgola di primo livello (fuori dalle parentesi)
    var liv = 0, parti = [], cur = "";
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === "(") liv++;
      if (c === ")") liv--;
      if ((c === "," || c === ";") && liv === 0) { parti.push(cur); cur = ""; continue; }
      cur += c;
    }
    parti.push(cur);
    return parti.map(function (x) { return x.trim(); });
  }
  function insiemeR(s) {
    s = String(s).replace(/∞/g, "inf").replace(/−/g, "-").replace(/\s+/g, " ").trim();
    if (/^(r|ℝ|\(-inf,\s*\+?inf\)|\]-inf,\s*\+?inf\[)$/i.test(s)) return [[-Infinity, Infinity, false, false]];
    if (/^(vuoto|∅|\{\s*\}|insieme vuoto|nessuna)$/i.test(s)) return [];
    var pezzi = s.split(/\s*(?:∪|\bU\b|\bu\b)\s*/);
    var out = [];
    pezzi.forEach(function (p) {
      p = p.trim();
      var m;
      if ((m = /^\{(.*)\}$/.exec(p))) {
        separaVirgola(m[1]).forEach(function (x) { var v = valuta(x); out.push([v, v, true, true]); });
        return;
      }
      m = /^([\[\]\(])(.*)([\[\]\)])$/.exec(p);
      if (!m) throw new Error("formato");
      var ab = separaVirgola(m[2]);
      if (ab.length !== 2) throw new Error("formato");
      var a = valuta(ab[0]), b = valuta(ab[1]);
      out.push([a, b, m[1] === "[", m[3] === "]"]);
    });
    return normalizzaInsieme(out);
  }
  function normalizzaInsieme(l) {
    l = l.filter(function (x) { return x[0] < x[1] || (x[0] === x[1] && x[2] && x[3]); });
    l.forEach(function (x) { if (x[0] === -Infinity) x[2] = false; if (x[1] === Infinity) x[3] = false; });
    l.sort(function (p, q) { return p[0] - q[0] || (q[2] - p[2]); });
    var out = [];
    l.forEach(function (x) {
      var u = out[out.length - 1];
      if (u && (x[0] < u[1] || (uguali(x[0], u[1]) && (u[3] || x[2])))) {
        if (x[1] > u[1] || (uguali(x[1], u[1]) && x[3])) { u[1] = x[1]; u[3] = x[3] || (uguali(x[1], u[1]) && u[3]); }
      } else out.push(x.slice());
    });
    return out;
  }
  function insiemiUguali(A, B) {
    if (A.length !== B.length) return false;
    for (var i = 0; i < A.length; i++) {
      if (!uguali(A[i][0], B[i][0]) || !uguali(A[i][1], B[i][1])) return false;
      if (isFinite(A[i][0]) && A[i][2] !== B[i][2]) return false;
      if (isFinite(A[i][1]) && A[i][3] !== B[i][3]) return false;
    }
    return true;
  }

  // ---------------------------------------------------------------- insiemi finiti, n-uple, matrici
  function elenco(s, aperta, chiusa) {
    s = normalizza(s).trim();
    if (s[0] !== aperta || s[s.length - 1] !== chiusa) throw new Error("formato");
    var corpo = s.slice(1, -1).trim();
    if (!corpo) return [];
    var parti = corpo.indexOf(";") >= 0 ? corpo.split(";") : separaVirgola(corpo);
    return parti.map(function (x) { return valuta(virgolaDecimale(x)); });
  }
  function matrice(s) {
    s = normalizza(s).replace(/\s+/g, "");
    var v = math.evaluate(s);
    var a = v.toArray ? v.toArray() : v;
    if (!Array.isArray(a[0])) a = [a];
    return a.map(function (r) { return r.map(num); });
  }

  // ---------------------------------------------------------------- interfaccia
  /* parte: {t, r, tol, var, cost}. Restituisce true / false; lancia un errore se la risposta non si legge. */
  function verifica(parte, risposta) {
    var t = parte.t, tol = parte.tol;
    if (!String(risposta || "").trim()) throw new Error("vuota");
    switch (t) {
      case "num": return uguali(numero(risposta), numero(parte.r), tol);
      case "expr": return espressione(risposta, parte.r, parte);
      case "set": return insiemiUguali(insiemeR(risposta), insiemeR(parte.r));
      case "fin": {
        var a = elenco(risposta, "{", "}").sort(function (p, q) { return p - q; });
        var b = elenco(parte.r, "{", "}").sort(function (p, q) { return p - q; });
        // gli elementi ripetuti contano una volta sola
        a = a.filter(function (x, i) { return i === 0 || !uguali(x, a[i - 1]); });
        return a.length === b.length && a.every(function (x, i) { return uguali(x, b[i], tol); });
      }
      case "tup": {
        var p = elenco(risposta, "(", ")"), q = elenco(parte.r, "(", ")");
        return p.length === q.length && p.every(function (x, i) { return uguali(x, q[i], tol); });
      }
      case "mat": {
        var m = matrice(risposta), n = matrice(parte.r);
        return m.length === n.length && m.every(function (riga, i) {
          return riga.length === n[i].length && riga.every(function (x, j) { return uguali(x, n[i][j], tol); });
        });
      }
    }
    throw new Error("tipo sconosciuto " + t);
  }

  // anteprima: come il sito ha letto la risposta (in LaTeX, per KaTeX)
  function anteprima(parte, risposta) {
    var s = String(risposta || "").trim();
    if (!s) return "";
    try {
      if (parte.t === "num" || parte.t === "expr") {
        return "$" + math.parse(normalizza(parte.t === "num" ? virgolaDecimale(togliUguale(s)) : togliUguale(s)).replace(/\binf\b/g, "Infinity")).toTex({ parenthesis: "auto", implicit: "show" }) + "$";
      }
      if (parte.t === "set") {
        var I = insiemeR(s);
        if (!I.length) return "$\\emptyset$";
        return "$" + I.map(function (x) {
          if (x[0] === x[1]) return "\\{" + fmt(x[0]) + "\\}";
          return (x[2] ? "[" : "]") + fmt(x[0]) + "," + fmt(x[1]) + (x[3] ? "]" : "[");
        }).join("\\cup") + "$";
      }
      if (parte.t === "fin") return "$\\{" + elenco(s, "{", "}").map(fmt).join(",\\ ") + "\\}$";
      if (parte.t === "tup") return "$(" + elenco(s, "(", ")").map(fmt).join(",\\ ") + ")$";
      if (parte.t === "mat") return "$\\begin{pmatrix}" + matrice(s).map(function (r) { return r.map(fmt).join("&"); }).join("\\\\") + "\\end{pmatrix}$";
    } catch (e) { return "<span class=\"nonletto\">Non riesco a leggere la risposta: controllate la scrittura (vedi «Come si usa»).</span>"; }
    return "";
  }
  function fmt(v) {
    if (v === Infinity) return "+\\infty";
    if (v === -Infinity) return "-\\infty";
    var r = Math.round(v * 1e6) / 1e6;
    return String(r).replace(".", "{,}");
  }

  if (typeof module !== "undefined") module.exports = { verifica: verifica, anteprima: anteprima, normalizza: normalizza };
  if (typeof window !== "undefined") window.CHECK = { verifica: verifica, anteprima: anteprima, normalizza: normalizza };
})();
