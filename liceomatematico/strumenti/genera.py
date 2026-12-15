#!/usr/bin/env python3
"""Genera js/dati.js e index.html dell'atlante a partire dai frammenti in sorgenti/.

    python3 strumenti/genera.py

Ogni frammento comincia con un commento HTML di intestazione, una voce per riga:

    <!--
    id: a1-3
    anno: 1
    ...
    -->

Il resto del file è l'HTML del contenuto. Lo script controlla i collegamenti interni
(incontri, laboratori, PDF, file) e si ferma se qualcosa non torna.
"""
import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
SORG = RADICE / 'sorgenti'
errori, avvisi = [], []

CAMPI_UNITA = ['id', 'anno', 'ordine', 'tipo', 'etichetta', 'titolo', 'breve']


def leggi(p):
    s = p.read_text(encoding='utf-8')
    m = re.match(r'\s*<!--(.*?)-->', s, re.S)
    meta = {}
    if m:
        for riga in m.group(1).splitlines():
            if ':' in riga and riga.strip():
                k, v = riga.split(':', 1)
                meta[k.strip()] = v.strip()
        s = s[m.end():]
    return meta, s.strip()


def testo_semplice(h):
    h = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', h, flags=re.S)
    h = re.sub(r'<[^>]+>', ' ', h)
    h = html.unescape(h)
    return re.sub(r'\s+', ' ', h).strip()


class Bilancio(HTMLParser):
    """Controlla che i tag di blocco si chiudano nell'ordine giusto."""
    VUOTI = {'br', 'img', 'hr', 'input', 'meta', 'link', 'source', 'col', 'wbr', 'area', 'base', 'embed', 'track', 'param'}
    FACOLTATIVI = {'p', 'li', 'dt', 'dd', 'tr', 'td', 'th', 'thead', 'tbody', 'option'}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.pila, self.problemi = [], []

    def handle_starttag(self, tag, attrs):
        if tag not in self.VUOTI:
            self.pila.append((tag, self.getpos()[0]))

    def handle_endtag(self, tag):
        if tag in self.VUOTI:
            return
        while self.pila and self.pila[-1][0] != tag and self.pila[-1][0] in self.FACOLTATIVI:
            self.pila.pop()
        if self.pila and self.pila[-1][0] == tag:
            self.pila.pop()
        else:
            self.problemi.append(f'</{tag}> inatteso alla riga {self.getpos()[0]}')

    def fine(self):
        resto = [t for t in self.pila if t[0] not in self.FACOLTATIVI]
        for t, r in resto:
            self.problemi.append(f'<{t}> aperto alla riga {r} e mai chiuso')
        return self.problemi


def controlla_html(nome, h):
    b = Bilancio()
    b.feed(h)
    for pr in b.fine():
        errori.append(f'{nome}: {pr}')
    # la matematica deve avere delimitatori bilanciati
    if h.count('\\(') != h.count('\\)'):
        errori.append(f'{nome}: \\( e \\) non bilanciati ({h.count(chr(92)+"(")} contro {h.count(chr(92)+")")})')
    if h.count('\\[') != h.count('\\]'):
        errori.append(f'{nome}: \\[ e \\] non bilanciati')
    if '$' in re.sub(r'\\\$', '', h):
        avvisi.append(f'{nome}: c\'è un $ (la matematica si scrive fra \\( \\) o \\[ \\])')


def main():
    labs = {}
    for p in sorted((RADICE / 'js' / 'lab').glob('*.js')):
        m = re.search(r"registraLab\(\{\s*id:\s*'([^']+)'", p.read_text(encoding='utf-8'))
        if m:
            labs[m.group(1)] = p.name
        else:
            errori.append(f'js/lab/{p.name}: manca registraLab({{ id: ... }})')

    anni = []
    for n in range(1, 5):
        p = SORG / 'anni' / f'anno{n}.html'
        if not p.exists():
            errori.append(f'manca {p.relative_to(RADICE)}')
            continue
        meta, corpo = leggi(p)
        controlla_html(p.name, corpo)
        anni.append({
            'n': n, 'titolo': meta.get('titolo', ''), 'titoloBreve': meta.get('titoloBreve', ''),
            'domanda': meta.get('domanda', ''), 'ponte': meta.get('ponte', ''),
            'meta': {k: meta.get(k, '') for k in ['classe', 'durata', 'matematica', 'esperienze', 'prodotto', 'discipline', 'allegato', 'prerequisiti']},
            'html': corpo,
        })

    unita = []
    for p in sorted((SORG / 'unita').glob('*.html')):
        meta, corpo = leggi(p)
        for c in CAMPI_UNITA:
            if c not in meta:
                errori.append(f'{p.name}: manca il campo «{c}»')
        if meta.get('id') and meta['id'] != p.stem:
            errori.append(f'{p.name}: id «{meta["id"]}» diverso dal nome del file')
        controlla_html(p.name, corpo)
        u = {
            'id': meta.get('id', p.stem), 'anno': int(meta.get('anno', 0) or 0), 'ordine': float(meta.get('ordine', 0) or 0),
            'tipo': meta.get('tipo', 'incontro'), 'dopo': meta.get('dopo', ''), 'etichetta': meta.get('etichetta', ''),
            'titolo': meta.get('titolo', ''), 'corto': meta.get('corto', ''), 'breve': meta.get('breve', ''),
            'durata': meta.get('durata', ''), 'percorso': meta.get('percorso', ''), 'prerequisiti': meta.get('prerequisiti', ''),
            'lab': [x.strip() for x in meta.get('lab', '').split(',') if x.strip()], 'parole': meta.get('parole', ''),
            'html': corpo,
        }
        if u['ordine'] == int(u['ordine']):
            u['ordine'] = int(u['ordine'])
        u['testo'] = testo_semplice(corpo)[:6000]
        unita.append(u)
    ids = [u['id'] for u in unita]
    for i in set(ids):
        if ids.count(i) > 1:
            errori.append(f'id ripetuto: {i}')
    for u in unita:
        if u['tipo'] == 'opzione' and u['dopo'] not in ids:
            errori.append(f'{u["id"]}: «dopo: {u["dopo"]}» non è un incontro esistente')
        for l in u['lab']:
            if l not in labs:
                avvisi.append(f'{u["id"]}: laboratorio «{l}» non ancora scritto')

    pagine = {}
    for p in sorted((SORG / 'pagine').glob('*.html')):
        meta, corpo = leggi(p)
        controlla_html(p.name, corpo)
        pagine[p.stem] = {'titolo': meta.get('titolo', p.stem), 'html': corpo, 'testo': testo_semplice(corpo)[:8000]}

    labinfo = {}
    for p in sorted((SORG / 'lab').glob('*.html')) if (SORG / 'lab').exists() else []:
        meta, corpo = leggi(p)
        controlla_html('lab/' + p.name, corpo)
        labinfo[p.stem] = {'html': corpo}
        if p.stem not in labs:
            avvisi.append(f'sorgenti/lab/{p.name}: non c\'è js/lab con id «{p.stem}»')

    glossario = []
    if 'glossario' in pagine:
        for m in re.finditer(r'<dt id="([^"]+)">(.*?)</dt>\s*<dd>(.*?)</dd>', pagine['glossario']['html'], re.S):
            glossario.append({'id': m.group(1), 'voce': testo_semplice(m.group(2)), 'testo': testo_semplice(m.group(3))[:400]})

    # collegamenti
    tutto = [(u['id'], u['html']) for u in unita] + [(k, v['html']) for k, v in pagine.items()] + \
            [('anno%d' % a['n'], a['html']) for a in anni] + [('lab/' + k, v['html']) for k, v in labinfo.items()]
    for nome, h in tutto:
        for href in re.findall(r'href="([^"]+)"', h):
            if href.startswith('#/u/'):
                if href[4:].split('#')[0] not in ids:
                    errori.append(f'{nome}: collegamento a incontro inesistente {href}')
            elif href.startswith('#/lab/'):
                if href[6:] not in labs:
                    avvisi.append(f'{nome}: collegamento a laboratorio non ancora scritto {href}')
            elif href.startswith('#/p/'):
                if href[4:].split('?')[0] not in pagine:
                    avvisi.append(f'{nome}: collegamento a pagina non ancora scritta {href}')
            elif href.startswith('#/anno/') or href in ('#/', '#/lab', '#/esercizi') or href.startswith('#/esercizi'):
                pass
            elif href.startswith('#'):
                pass
            elif re.match(r'https?://|mailto:', href):
                pass
            else:
                f = RADICE / href.split('#')[0]
                if not f.exists():
                    errori.append(f'{nome}: file inesistente {href}')

    dati = {'anni': anni, 'unita': unita, 'pagine': pagine, 'labinfo': labinfo, 'glossario': glossario}
    js = '/* Generato da strumenti/genera.py: non modificare a mano. */\nwindow.ATLANTE = ' + \
         json.dumps(dati, ensure_ascii=False, separators=(',', ':')) + ';\n'
    (RADICE / 'js' / 'dati.js').write_text(js, encoding='utf-8')

    modello = (RADICE / 'strumenti' / 'modello.html').read_text(encoding='utf-8')
    script_lab = '\n'.join(f'<script src="js/lab/{f}"></script>' for f in sorted(labs.values()))
    (RADICE / 'index.html').write_text(modello.replace('<!--LAB-->', script_lab), encoding='utf-8')

    print(f'{len(unita)} incontri, {len(pagine)} pagine, {len(labs)} laboratori, {len(glossario)} voci di glossario; '
          f'dati.js: {len(js) // 1024} kB')
    for a in avvisi:
        print('avviso:', a)
    for e in errori:
        print('ERRORE:', e)
    if errori:
        sys.exit(1)


if __name__ == '__main__':
    main()
