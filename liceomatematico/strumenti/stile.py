#!/usr/bin/env python3
"""Cerca nei frammenti di sorgenti/ i tic di scrittura da evitare.

    python3 strumenti/stile.py                 # tutti i file
    python3 strumenti/stile.py sorgenti/unita/a1-1.html ...

Non corregge nulla: elenca le frasi sospette, che vanno rilette a mano.
Il criterio è quello dell'autore: testo chiaro e scorrevole, «come lo scriverebbe
un buon docente universitario che sa raccontare», senza formule vuote, «non X ma Y»,
terne automatiche, domande retoriche di passaggio, chiuse a effetto, trattini lunghi,
troppi due punti e grassetti, riassunti e anticipazioni.
"""
import html
import re
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent

FORMULE_VUOTE = [
    r'è importante (sottolineare|notare|ricordare)', r'vale la pena', r'in conclusione', r'in sintesi',
    r'riassumendo', r'^inoltre\b', r'un viaggio', r'affascinante', r'tassello', r'nel panorama',
    r'cruciale', r'straordinari', r'(è|sono|un|una|ruolo|passo|aspetto|di) fondamental', r'davvero sorprendente', r'sorprendentemente',
    r'non a caso', r'in altre parole', r'come abbiamo visto', r'come vedremo', r'vedremo (che|come|più avanti)',
    r'nel prossimo', r'più avanti vedremo', r'ricapitol', r'insomma', r'la bellezza (di|della|del)',
    r'magia', r'magico', r'potente strumento', r'chiave di volta', r'in un certo senso', r'a tutti gli effetti',
    r'possiamo dire che', r'si potrebbe dire', r'è proprio qui che', r'ed è qui che', r'ecco perché',
    r'ecco che', r'il cuore (del|della)', r'emblematic', r'per certi versi', r'a ben vedere', r'senza dubbio',
    r'appassionant', r'coinvolgent', r'stimolant', r'ricc[ao] di', r'di grande (importanza|interesse)',
    r'un ponte tra', r'dialogo tra', r'intreccio', r'a 360', r'sinergi', r'valore aggiunto',
]
SCHEMI = [
    (r'\bnon (è|sono|era|serve|si tratta di)\b[^.;:]{1,80}?,\s*ma\b', '«non X, ma Y»'),
    (r'\bnon solo\b[^.]{1,120}\bma anche\b', '«non solo… ma anche»'),
    (r'\bnon (è|sono) (solo|soltanto)\b', '«non è solo»'),
]


def pulisci(h):
    h = re.sub(r'<!--.*?-->', ' ', h, flags=re.S)
    h = re.sub(r'\\\[.*?\\\]', ' [F] ', h, flags=re.S)
    h = re.sub(r'\\\(.*?\\\)', ' [f] ', h, flags=re.S)
    return h


def paragrafi(h):
    """Paragrafi di prosa: <p> e <li> fuori dalle tabelle e dai testi degli esercizi."""
    h = re.sub(r'<table.*?</table>', ' ', h, flags=re.S)
    h = re.sub(r'(<div class="es">.*?)(<details)', lambda m: '<div class="es">' + m.group(2), h, flags=re.S)
    out = []
    for m in re.finditer(r'<(p|li|dd)\b[^>]*>(.*?)</\1>', h, flags=re.S):
        t = html.unescape(re.sub(r'<[^>]+>', '', m.group(2)))
        t = re.sub(r'\s+', ' ', t).strip()
        if t:
            out.append((m.group(1), t, m.group(2)))
    return out


def frasi(t):
    return [f.strip() for f in re.split(r'(?<=[.!?])\s+(?=[A-ZÀ-Ü«(])', t) if f.strip()]


def esamina(p):
    s = p.read_text(encoding='utf-8')
    s = re.sub(r'^\s*<!--.*?-->', '', s, flags=re.S)
    h = pulisci(s)
    segnala = []
    testo_tutto = html.unescape(re.sub(r'<[^>]+>', ' ', h))
    parole = len(re.findall(r'\w+', testo_tutto))
    # trattini lunghi e trattini usati come inciso
    for m in re.finditer(r'.{0,40}(—| – | -- ).{0,40}', testo_tutto):
        segnala.append(('trattino', m.group(0).strip()))
    for tipo, t, grezzo in paragrafi(h):
        for f in frasi(t):
            fl = f.lower()
            for r in FORMULE_VUOTE:
                if re.search(r, fl if not r.startswith('^') else fl):
                    segnala.append(('formula vuota', f))
                    break
            for r, nome in SCHEMI:
                if re.search(r, fl):
                    segnala.append((nome, f))
            if '!' in f:
                segnala.append(('punto esclamativo', f))
            if f.count(':') >= 2:
                segnala.append(('due punti ripetuti', f))
        # domanda retorica di passaggio: un paragrafo di prosa che finisce o comincia con una domanda
        fr = frasi(t)
        if tipo == 'p' and len(fr) > 1 and (fr[-1].endswith('?') or fr[0].endswith('?')) and 'class="domanda"' not in grezzo:
            segnala.append(('domanda in apertura o chiusura di paragrafo', fr[0] if fr[0].endswith('?') else fr[-1]))
        # terne: tre aggettivi o sostantivi astratti in fila
        for m in re.finditer(r'\b(\w+(?:ale|ante|ente|oso|osa|ivo|iva|ico|ica|ile|ezza|ità|ione)),\s+(\w+(?:ale|ante|ente|oso|osa|ivo|iva|ico|ica|ile|ezza|ità|ione))\s+e\s+(\w+(?:ale|ante|ente|oso|osa|ivo|iva|ico|ica|ile|ezza|ità|ione))\b', t):
            segnala.append(('terna', m.group(0)))
        # riassunto o anticipazione
        if re.match(r'(Abbiamo (visto|dimostrato|scoperto)|Nel(la)? prossim|Vedremo|Ricapitol|Riassum)', t):
            segnala.append(('riassunto o anticipazione', frasi(t)[0]))
    senza_tab = re.sub(r'<table.*?</table>|<h[1-4][^>]*>.*?</h[1-4]>|<summary>.*?</summary>', ' ', h, flags=re.S)
    duepunti = len(re.findall(r':(?!\d)', re.sub(r'<[^>]+>', '', senza_tab)))
    s2 = re.sub(r'<span class="tit">.*?</span>|<b>(Teorema|Proposizione|Lemma|Definizione|Osservazione|Esempio)[^<]*</b>', '', s)
    s2 = re.sub(r'<li><b>|<span class="min">[^<]*</span><div><b>|<p><b>(Essenziale|Con [^<]*)\.</b>', '', s2)
    grassetti = len(re.findall(r'<(b|strong)>', s2))
    return parole, duepunti, grassetti, segnala


def main():
    files = [Path(a) for a in sys.argv[1:]] or sorted((RADICE / 'sorgenti').rglob('*.html'))
    tot = 0
    for p in files:
        parole, dp, gr, seg = esamina(p)
        nome = p.relative_to(RADICE) if p.is_absolute() else p
        dens = 1000 * dp / max(parole, 1)
        intest = f'{nome}: {parole} parole, {dp} due punti ({dens:.0f} ogni 1000 parole), {gr} grassetti'
        avv = []
        if dens > 12:
            avv.append('troppi due punti')
        if gr > max(4, parole // 400):
            avv.append('troppi grassetti')
        print(intest + (f'  ⚠ {", ".join(avv)}' if avv else ''))
        for k, f in seg:
            print(f'   · {k}: {f[:160]}')
        tot += len(seg) + len(avv)
    print(f'\n{tot} segnalazioni' if tot else '\nNessuna segnalazione.')


if __name__ == '__main__':
    main()
