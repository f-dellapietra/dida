#!/bin/sh
# Controlla la sintassi di tutti i file JavaScript del sito con JavaScriptCore (incluso in macOS).
#   sh strumenti/controlla-js.sh
cd "$(dirname "$0")/.."
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc
T=$(mktemp -t ctrljs).js
{
  echo 'var ok=true; function prova(f){ try { new Function(read(f)); } catch(e){ ok=false; print("ERRORE in "+f+": "+e); } }'
  for f in js/*.js js/lab/*.js; do echo "prova('$f');"; done
  echo 'print(ok ? "JavaScript: sintassi corretta" : "JavaScript: ci sono errori");'
} > "$T"
"$JSC" "$T"; rm -f "$T"
