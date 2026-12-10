// Carica i file dei dati, uno per scheda, nell'ordine dell'indice.
// Ogni file chiama capitolo(chiave, esercizi).
window.ESERCIZI = {};
function capitolo(chiave, esercizi) { window.ESERCIZI[chiave] = esercizi; }

window.DATI_PRONTI = new Promise(function (ok, ko) {
  var file = window.FILE_DATI || [];
  var mancanti = file.length;
  if (!mancanti) { ok(); return; }
  file.forEach(function (nome) {
    var s = document.createElement("script");
    s.src = "data/" + nome + ".js";
    s.onload = function () { if (--mancanti === 0) ok(); };
    s.onerror = function () { ko(new Error("Non riesco a caricare " + s.src)); };
    document.head.appendChild(s);
  });
});
