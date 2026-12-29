# -*- coding: utf-8 -*-
"""Audit structurel et stylistique de tous les scripts podcasts.
Détecte : phrases coupées entre paragraphes (pas raccord), espaces manquantes,
tirets cadratins, marqueurs IA, coquilles connues."""
import json, re, sys, html

SRC = '/home/z/my-project/repo/data-source/podcasts.json'

def strip_tags(s):
    s = re.sub(r'<span class="stage-note">(.*?)</span>', '[NOTE]', s, flags=re.S)
    s = re.sub(r'<[^>]+>', ' ', s)
    return html.unescape(s)

def paragraphs(script):
    # split on </p> boundaries
    parts = re.findall(r'<p[^>]*>(.*?)</p>', script, flags=re.S)
    return parts

def sentence_end_ok(text):
    """Le texte finit-il par une fin de phrase complète ?"""
    t = strip_tags(text).strip()
    if not t:
        return True, ''
    # finir par . ! ? … » ) : guillemets fermants après ponctuation = ok
    t2 = t.rstrip()
    if re.search(r'[.!?…]["»\)\]]?\s*$', t2):
        return True, t2[-60:]
    if re.search(r'[:;]\s*$', t2):
        return True, t2[-60:]  # deux-points = annonce, acceptable
    return False, t2[-80:]

def lowercase_start(text):
    t = strip_tags(text).strip()
    t = re.sub(r'^\[NOTE\]\s*', '', t)
    if not t:
        return False
    first = t[0]
    return first.islower()

def main():
    with open(SRC) as f:
        data = json.load(f)
    report = {}
    for show, eps in data['episodes'].items():
        for e in eps:
            issues = []
            paras = paragraphs(e['script'])
            texts = [strip_tags(p).strip() for p in paras]
            # 1) phrase coupée : paragraphe précédent non terminé + suivant en minuscule
            for i in range(len(texts) - 1):
                t1, t2 = texts[i], texts[i+1]
                if not t1 or not t2:
                    continue
                ok, tail = sentence_end_ok(paras[i])
                if not ok and lowercase_start(paras[i+1]):
                    issues.append(('PHRASE_COUPÉE', f'...« {tail} » || « {t2[:60]}... »', i))
                elif not ok:
                    # fin sans ponctuation mais début par majuscule → peut être OK (annonce)
                    issues.append(('FIN_SUSPECTE', f'...« {tail} »', i))
            # 2) espaces manquantes après ponctuation
            full = e['script']
            for m in re.finditer(r'[a-zà-ÿ][,:;](?=[A-Za-zÀ-ÿ])', full):
                ctx = full[max(0,m.start()-40):m.end()+40]
                if 'stage-note' in ctx: continue
                issues.append(('ESPACE_MANQUANTE', ctx.replace('\n',' '), m.start()))
            for m in re.finditer(r'\)(?=[A-ZÀ-Þa-zà-ÿ])', full):
                ctx = full[max(0,m.start()-40):m.end()+40]
                if 'stage-note' in ctx: continue
                issues.append(('PARENTESE_COLLÉE', ctx.replace('\n',' '), m.start()))
            # 3) tirets cadratins
            n_dash = full.count('—')
            # 4) marqueurs IA
            ai_marks = []
            for pat in ['En conclusion', 'il est important de', 'il convient de', 'Plongeons',
                        'Deuxièmement', 'nous allons explorer', 'cet article']:
                if pat.lower() in strip_tags(full).lower():
                    ai_marks.append(pat)
            # 5) coquilles connues
            plain = strip_tags(full)
            typos = []
            for pat in ['La remède', 'demième', 'vous regardait ailleurs', 'un a un',
                        'au jour d’hui', 'sa l’', 'qu’ a', ' ”', ' “']:
                if pat in plain:
                    typos.append(pat)
            if issues or n_dash > 0 or ai_marks or typos:
                report[f"{show}/{e['code']}"] = {
                    'issues': issues, 'dashes': n_dash, 'ai': ai_marks, 'typos': typos}
    with open('/tmp/audit_podcasts.json', 'w') as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    # synthèse
    n_break = sum(1 for v in report.values() for i in v['issues'] if i[0] == 'PHRASE_COUPÉE')
    n_fin = sum(1 for v in report.values() for i in v['issues'] if i[0] == 'FIN_SUSPECTE')
    n_sp = sum(1 for v in report.values() for i in v['issues'] if i[0] in ('ESPACE_MANQUANTE','PARENTESE_COLLÉE'))
    n_dash = sum(v['dashes'] for v in report.values())
    n_ai = sum(1 for v in report.values() if v['ai'])
    n_typ = sum(1 for v in report.values() if v['typos'])
    n_eps = sum(len(x) for x in data['episodes'].values())
    print(f"Épisodes: {n_eps}")
    print(f"PHRASES COUPÉES (pas raccord): {n_break} épisodes touchés: {sum(1 for v in report.values() for i in v['issues'] if i[0]=='PHRASE_COUPÉE')}")
    eps_break = sorted(set(k for k, v in report.items() for i in v['issues'] if i[0] == 'PHRASE_COUPÉE'))
    print('Épisodes avec phrase coupée:', ', '.join(eps_break))
    print(f"FINS SUSPECTES: {n_fin}")
    print(f"ESPACES/COLLÉES: {n_sp}")
    print(f"TIRETS CADRATINS: {n_dash}")
    print(f"MARQUEURS IA: {n_ai} épisodes")
    print(f"COQUILLES: {n_typ} épisodes")
    eps_typ = sorted(set(k for k, v in report.items() if v['typos']))
    print('Épisodes avec coquilles:', ', '.join(eps_typ[:40]))

if __name__ == '__main__':
    main()
