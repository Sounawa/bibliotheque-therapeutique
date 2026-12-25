#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Kit de lancement « L'Instant » — corps du PDF (ReportLab, palette Template 07 Crystal Blue).
La pochette (HTML/Playwright) est fusionnée ensuite en page 1 via pypdf."""
import os, sys
sys.path.insert(0, '/home/z/my-project/skills/pdf/scripts')
from pdf import install_font_fallback

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_JUSTIFY, TA_CENTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
                                Image, KeepTogether, HRFlowable)
from PIL import Image as PILImage

FONT_DIR = '/usr/share/fonts'
pdfmetrics.registerFont(TTFont('NotoSerifSC', f'{FONT_DIR}/truetype/noto-serif-sc/NotoSerifSC-Regular.ttf'))
pdfmetrics.registerFont(TTFont('NotoSerifSC-Bold', f'{FONT_DIR}/truetype/noto-serif-sc/NotoSerifSC-Bold.ttf'))
pdfmetrics.registerFont(TTFont('FreeSerif', f'{FONT_DIR}/truetype/freefont/FreeSerif.ttf'))
pdfmetrics.registerFont(TTFont('FreeSerif-Bold', f'{FONT_DIR}/truetype/freefont/FreeSerifBold.ttf'))
pdfmetrics.registerFont(TTFont('FreeSerif-Italic', f'{FONT_DIR}/truetype/freefont/FreeSerifItalic.ttf'))
pdfmetrics.registerFont(TTFont('FreeSerif-BoldItalic', f'{FONT_DIR}/truetype/freefont/FreeSerifBoldItalic.ttf'))
registerFontFamily('NotoSerifSC', normal='NotoSerifSC', bold='NotoSerifSC-Bold')
registerFontFamily('FreeSerif', normal='FreeSerif', bold='FreeSerif-Bold',
                   italic='FreeSerif-Italic', boldItalic='FreeSerif-BoldItalic')
install_font_fallback()

# ─── Palette Template 07 Crystal Blue (cover.md, valeurs documentées) ───
PAGE_BG      = colors.HexColor('#f5f8fc')
CARD_BG      = colors.HexColor('#e4ecf5')
TABLE_STRIPE = colors.HexColor('#eef3fa')
HEADER_FILL  = colors.HexColor('#1a4a7a')
BORDER       = colors.HexColor('#c0d0e2')
ACCENT       = colors.HexColor('#2d7ab3')
TEXT_PRIMARY = colors.HexColor('#142840')
TEXT_MUTED   = colors.HexColor('#5a7a96')

BASE = '/home/z/my-project/download/podcast-social'
OUT_BODY = f'{BASE}/kit/kit-body.pdf'
MARGIN = 0.95 * inch
AVAIL = A4[0] - 2 * MARGIN

# ─── Styles ───
h1 = ParagraphStyle('H1', fontName='FreeSerif', fontSize=17, leading=22, textColor=HEADER_FILL,
                    spaceBefore=16, spaceAfter=4)
h2 = ParagraphStyle('H2', fontName='FreeSerif', fontSize=13, leading=18, textColor=TEXT_PRIMARY,
                    spaceBefore=12, spaceAfter=6)
body = ParagraphStyle('Body', fontName='FreeSerif', fontSize=10.5, leading=16.5,
                      textColor=TEXT_PRIMARY, alignment=TA_JUSTIFY, spaceAfter=8)
lead = ParagraphStyle('Lead', parent=body, fontSize=11, leading=17.5, textColor=TEXT_PRIMARY)
quote = ParagraphStyle('Quote', fontName='FreeSerif-Italic', fontSize=10.5, leading=16.5,
                       textColor=TEXT_PRIMARY, leftIndent=24, spaceAfter=8)
bullet = ParagraphStyle('Bullet', parent=body, leftIndent=16, bulletIndent=4, spaceAfter=5)
caption = ParagraphStyle('Caption', fontName='FreeSerif', fontSize=8.5, leading=12,
                         textColor=TEXT_MUTED, alignment=TA_CENTER, spaceBefore=3, spaceAfter=6)
cell = ParagraphStyle('Cell', fontName='FreeSerif', fontSize=9.5, leading=13.5,
                      textColor=TEXT_PRIMARY, alignment=TA_LEFT)
cell_c = ParagraphStyle('CellC', parent=cell, alignment=TA_CENTER)
cell_h = ParagraphStyle('CellH', fontName='FreeSerif', fontSize=9.5, leading=13.5,
                        textColor=colors.white, alignment=TA_CENTER)

def safe_keep(elements, max_ratio=0.4):
    total = 0
    for el in elements:
        w, h = el.wrap(AVAIL, A4[1])
        total += h
    if total <= A4[1] * max_ratio:
        return [KeepTogether(elements)]
    if len(elements) >= 2:
        return [KeepTogether(elements[:2])] + list(elements[2:])
    return list(elements)

def fit_image(path, max_w, max_h):
    im = PILImage.open(path)
    ow, oh = im.size
    ratio = min(max_w / ow if ow > max_w else 1.0, max_h / oh if oh > max_h else 1.0)
    return Image(path, width=ow * ratio, height=oh * ratio)

def styled_table(head, rows, ratios, aligns=None):
    data = [[Paragraph(f'<b>{c}</b>', cell_h) for c in head]]
    for r in rows:
        line = []
        for i, c in enumerate(r):
            st = cell_c if (aligns and aligns[i] == 'c') else cell
            line.append(Paragraph(str(c), st))
        data.append(line)
    widths = [x * AVAIL for x in ratios]
    assert sum(widths) <= AVAIL + 0.5
    t = Table(data, colWidths=widths, hAlign='CENTER', repeatRows=1)
    style = [
        ('BACKGROUND', (0, 0), (-1, 0), HEADER_FILL),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('GRID', (0, 0), (-1, -1), 0.5, BORDER),
        ('LEFTPADDING', (0, 0), (-1, -1), 7),
        ('RIGHTPADDING', (0, 0), (-1, -1), 7),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
    ]
    for i in range(1, len(data)):
        if i % 2 == 0:
            style.append(('BACKGROUND', (0, i), (-1, i), TABLE_STRIPE))
    t.setStyle(TableStyle(style))
    return t

def h1_block(num, title, first_para):
    return safe_keep([
        Paragraph(f'<b>{num}. {title}</b>', h1),
        HRFlowable(width='100%', color=ACCENT, thickness=1.2, spaceBefore=0, spaceAfter=8),
        first_para,
    ])

def callout(text):
    p = Paragraph(text, ParagraphStyle('Callout', parent=body, alignment=TA_LEFT))
    t = Table([[p]], colWidths=[AVAIL])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), CARD_BG),
        ('LINEBEFORE', (0, 0), (0, -1), 3, ACCENT),
        ('LEFTPADDING', (0, 0), (-1, -1), 12),
        ('RIGHTPADDING', (0, 0), (-1, -1), 10),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
    ]))
    return t

def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(BORDER)
    canvas.setLineWidth(0.5)
    canvas.line(MARGIN, 0.62 * inch, A4[0] - MARGIN, 0.62 * inch)
    canvas.setFont('FreeSerif', 7.5)
    canvas.setFillColor(TEXT_MUTED)
    canvas.drawString(MARGIN, 0.45 * inch, "Sounawa — Kit de lancement « L'Instant »")
    canvas.drawRightString(A4[0] - MARGIN, 0.45 * inch, f'{doc.page + 1}')
    canvas.restoreState()

story = []

# ═══ 1. Le concept ═══
story += h1_block('1', "Le concept — un pas concret, deux voies, 90 secondes",
    Paragraph("« L'Instant » est le micro-podcast officiel de Sounawa, pensé pour les réseaux sociaux. "
              "Chaque épisode dure entre 90 et 120 secondes : exactement le temps d'une pause. La promesse est simple — "
              "une histoire vraie tirée de la Bibliothèque Thérapeutique, une leçon qui tient en une phrase, "
              "et un pas concret à poser dans la semaine. Pas de théorie, pas de sermon : une scène, un déclic, une action.", lead))
story.append(Paragraph("La collection se décline en <b>deux voies jumelles</b>, comme l'ensemble du site. La voie musulmane "
              "s'adresse aux auditeurs qui veulent ancrer leur développement personnel dans le Coran, le dhikr et le tawakkul ; "
              "la voie universelle dit la même vérité avec un vocabulaire accessible à toutes les convictions. "
              "Même structure, même durée, même exigence de concret : l'auditeur choisit sa porte, le contenu reste le même "
              "dans le fond. C'est exactement la logique des paires musulman/universel déjà en place sur le site "
              "(54 masterclasses jumelées), ce qui garantit une cohérence totale entre le podcast et la bibliothèque.", body))
story.append(Spacer(1, 4))
story.append(callout("<b>La signature sonore — le silence avant la parole.</b> Chaque épisode s'ouvre sur quatre secondes de "
              "silence, la marque sonore reprise des podcasts de la bibliothèque. Dans un feed qui crie, commencer par "
              "le silence est le meilleur filtre d'audience : ceux qui restent sont ceux pour qui le contenu existe."))
story.append(Spacer(1, 6))
story.append(Paragraph("Le rythme proposé est <b>hebdomadaire, le vendredi matin</b> — le moment de plus d'écoute spirituelle de "
              "la semaine — avec une publication simultanée sur les deux voies. Chaque épisode se termine par une action datée "
              "et un appel au partage en une phrase, conçu pour le transfert privé (WhatsApp, messageries), canal n°1 "
              "de l'écoute audio dans les publics visés.", body))

# ═══ 2. Les épisodes pilotes ═══
story += h1_block('2', "Les épisodes pilotes — scripts prêts, sons de démonstration",
    Paragraph("Deux fichiers audio de <b>démonstration technique</b> sont déjà générés : le même épisode 01, décliné pour "
              "chaque voie. La chaîne de production est opérationnelle de bout en bout (texte, voix, assemblage, fichiers). "
              "Point d'attention assumé : la voix de synthèse testée prononce mal le français (mesure en section 7) — "
              "la publication demandera un enregistrement humain, directement sur les scripts verbatim ci-dessous, "
              "issus d'une scène vraie du podcast « La Route des Étapes » de la bibliothèque (épisode E0, « Bienvenue ») : "
              "un homme de la quarantaine qui, après quatre ans de lecture quotidienne, ne se souvient d'aucun verset "
              "qui l'ait arrêté.", lead))

cov_w = (AVAIL - 20) / 2
img1 = fit_image(f'{BASE}/pochette-voie-musulmane.png', cov_w, 250)
img2 = fit_image(f'{BASE}/pochette-voie-universelle.png', cov_w, 250)
t_img = Table([[img1, img2]], colWidths=[cov_w + 10, cov_w + 10], hAlign='CENTER')
t_img.setStyle(TableStyle([('ALIGN', (0, 0), (-1, -1), 'CENTER'), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                           ('TOPPADDING', (0, 0), (-1, -1), 4), ('BOTTOMPADDING', (0, 0), (-1, -1), 4)]))
story += safe_keep([t_img, Paragraph("Visuels d'épisode 1080 × 1080 — voie musulmane (croissant) et voie universelle (pleine lune)", caption)])

story.append(Paragraph('<b>2.1 Les fichiers</b>', h2))
story.append(styled_table(
    ['Fichier', 'Voie', 'Durée', 'Thème'],
    [['DEMO-E01-voie-musulmane-Lire-sans-etre-touche.mp3', 'Musulmane', '1 min 45', 'Lire sans être touché'],
     ['DEMO-E01-voie-universelle-La-routine-qui-a-mange-ton-rituel.mp3', 'Universelle', '1 min 57', 'La routine qui a mangé ton rituel']],
    [0.42, 0.14, 0.12, 0.32], aligns=['l', 'c', 'c', 'l']))
story.append(Spacer(1, 10))

story.append(Paragraph('<b>2.2 Script — voie musulmane (verbatim)</b>', h2))
story.append(Paragraph("« Quatre secondes de silence. Prends le temps de poser ta journée. Si tu récites le Coran depuis des années, "
              "sans que ton cœur tremble jamais, cet épisode est pour toi. Un homme de la quarantaine m'a dit un jour, près de la "
              "fenêtre de la salle de prière : ça fait quatre ans que je lis un hizb par jour. Tout le Coran, deux fois par an. "
              "Et j'ai réalisé que pas un seul verset ne m'avait arrêté. Pas un. Il pleurait en le disant. Pas de grosses larmes. "
              "Cette pluie fine qui vient quand on met enfin des mots sur ce qu'on porte depuis des années. »", quote))
story.append(Paragraph("« Voilà ce que j'ai compris. Le Coran n'est pas un dossier qu'on dépose à la fin de la journée. C'est une adresse. "
              "La quantité n'a jamais fabriqué la présence. Un verset qui t'arrête vaut mieux que trente pages qui te traversent. "
              "Alors demain, fais plus petit. Lis un seul verset. Puis demande-toi : qu'est-ce que ça change pour ma journée, "
              "maintenant ? Si la réponse est rien, relis-le. Jusqu'à ce que quelque chose bouge. Ici, chaque semaine, un pas "
              "concret vers un cœur vivant. C'est Sounawa. Le lien est en bio. Et partage cet épisode à celui qui lit sans être touché. »", quote))

story.append(Paragraph('<b>2.3 Script — voie universelle (verbatim)</b>', h2))
story.append(Paragraph("« Quatre secondes de silence. Cette pause, c'est ta place. Une histoire vraie, sans nom. Tous les matins, "
              "pendant quatre ans, le même homme ouvre le même livre, au même endroit. Il connaît chaque page par cœur. "
              "Et un jour, il l'avoue : je ne me souviens pas d'une seule ligne qui m'ait arrêté. Pas une. Quatre ans de fidélité, "
              "et rien qui ne reste. Tu te reconnais ? Le sport coché chaque matin, mais plus aucune force dedans. La prière, "
              "la méditation, le journal, la lecture. Les gestes sont là. La présence, elle, est partie en douce. »", quote))
story.append(Paragraph("« Ce n'est pas de la discipline. C'est de l'absence déguisée en discipline. Et la solution n'est pas d'en faire "
              "plus. C'est de faire plus petit, mais tout entier dedans. Cette semaine, choisis une seule pratique quotidienne. "
              "Une seule. Et coupe-la de moitié. Moitié du temps, mais toi tout entier : sans téléphone à côté, sans penser à la suite. "
              "La profondeur ne se mesure pas au volume. Ici, chaque semaine, un pas concret pour redevenir présent à ta propre vie. "
              "C'est Sounawa. Le lien est en bio. Partage ce son à quelqu'un qui tourne à vide. »", quote))

# ═══ 3. Guide de publication ═══
story += h1_block('3', "Guide de publication par plateforme",
    Paragraph("Le même MP3 se publie partout, mais l'emballage change. Le tableau ci-dessous donne le réglage optimal "
              "par plateforme ; les légendes complètes prêtes à copier sont en section 4. Règle d'or : publier d'abord "
              "en statut WhatsApp et en vidéo Reel Instagram le vendredi entre 7 h et 9 h, heure de plus forte écoute "
              "des publics visés, puis relayer TikTok et YouTube dans la journée.", lead))
story.append(styled_table(
    ['Plateforme', 'Format conseillé', 'Réglages', 'Visuel'],
    [['Instagram', 'Reel + carrousel (audio + visuel)', 'Légende 1re ligne accroche, lien en bio', 'pochette épisode 1080 × 1080'],
     ['TikTok', 'Vidéo audio + fond statique', 'Sous-titres incrustés, son original nommé', 'pochette épisode + profil'],
     ['YouTube Shorts', 'Vidéo statique ou vague animée', 'Titre = question de l\'épisode, balise #Shorts', 'pochette épisode'],
     ['WhatsApp', 'Note vocale / statut + diffusion', 'Message court + fichier audio joint', 'pochette épisode (1080)'],
     ['Spotify / Podcasts', 'Flux RSS hebdomadaire (2e temps)', 'Après 10 épisodes publiés, ouvrir le flux', 'profil L\'Instant']],
    [0.16, 0.28, 0.34, 0.22]))
story.append(Spacer(1, 6))
story.append(Paragraph("Le sous-titrage est non négociable : la majorité des vidéos de réseaux sont regardées sans le son. "
              "Transcrire le script (section 2) dans l'outil de sous-titres de la plateforme suffit — les textes sont courts "
              "et déjà découpés en phrases courtes.", body))

# ═══ 4. Légendes et mots-dièse ═══
story += h1_block('4', "Légendes et mots-dièse — à copier tel quel",
    Paragraph("Deux légendes complètes, alignées sur la voix de la bibliothèque : phrases courtes, aucune promesse "
              "exagérée, une question en ouverture et le lien en clôture. Le premier mot-dièse est toujours la marque, "
              "les suivants mêlent thème et public.", lead))
story.append(Paragraph('<b>Publication voie musulmane</b>', h2))
story.append(Paragraph("Quatre ans à lire chaque jour. Pas un seul verset qui l'ait arrêté.<br/>"
              "Ce n'est pas un problème de temps. C'est un problème d'adresse.<br/>"
              "90 secondes pour remettre le cœur dans la lecture — et un pas concret pour demain matin.<br/><br/>"
              "#Sounawa #LInstant #Coran #DeveloppementPersonnel #Khushu #FoiEnAction #Spiritualite #Reflechis", body))
story.append(Paragraph('<b>Publication voie universelle</b>', h2))
story.append(Paragraph("Il répétait le même rituel depuis quatre ans. Et rien ne restait.<br/>"
              "Ce n'est pas de la discipline. C'est de l'absence déguisée en discipline.<br/>"
              "90 secondes pour redevenir présent — et couper de moitié ta pratique de la semaine.<br/><br/>"
              "#Sounawa #LInstant #Presence #DeveloppementPersonnel #Habitudes #ClarteMentale #PaixInterieure", body))

# ═══ 5. Plan de lancement ═══
story += h1_block('5', "Plan de lancement — quatre semaines",
    Paragraph("Le lancement suit la règle des séries : publier régulièrement avant d'élargir. Les sujets des semaines 2 à 4 "
              "sont déjà présents dans la bibliothèque (podcasts « Journal de Bord » et « Le Cap Long », masterclass "
              "« Lâcher-prise »), ce qui permet de produire chaque épisode en moins d'une heure avec la chaîne de production décrite "
              "en section 7.", lead))
story.append(styled_table(
    ['Semaine', 'Publication', 'Objectif'],
    [['S1', 'Épisode 01, les deux voies + statut d\'annonce « 4 secondes de silence »', 'Poser la marque, mesurer l\'écoute'],
     ['S2', 'Épisode 02 — « L\'agenda qui vous ment » (d\'après l\'Assise de l\'agenda, F4)', 'Régularité vendredi matin'],
     ['S3', 'Épisode 03 — « Remplir sa tasse d\'abord » (d\'après Se remplir d\'abord, F6)', 'Premier relais par partage privé'],
     ['S4', 'Épisode 04 — « Le feu qui devient lumière » (colère, d\'après la masterclass du même nom)', 'Bilan : doubler ou ajuster la cadence']],
    [0.12, 0.56, 0.32]))
story.append(Spacer(1, 6))
story.append(Paragraph("Indicateur de réussite du pilote : sur quatre épisodes, au moins un dépasse 500 écoutes cumulées ou "
              "génère 20 partages privés déclarés (simple question en statut : « tu l'as partagé à quelqu'un ? »). "
              "Si oui, on ouvre le flux podcast classique et on passe à deux épisodes par semaine.", body))

# ═══ 6. La suite : réservoir de sujets ═══
story += h1_block('6', "La suite — un réservoir de sujets déjà écrit",
    Paragraph("La bibliothèque contient des centaines de pages rédigées : chaque épisode futur n'est donc pas une création "
              "ex nihilo mais un montage. Le tableau ci-dessous donne huit sujets prêts, tous tirés du contenu réel du site, "
              "avec leur source exacte pour la rédaction du script.", lead))
story.append(styled_table(
    ['Épisode', 'Titre pressenti', 'Source dans la bibliothèque'],
    [['05', 'Le silence n\'est pas un vide', 'Masterclass « Silence & présence : la méditation pour débuter »'],
     ['06', 'Le deuil ne se traverse pas seul', 'Podcast « La Route des Étapes » + masterclass « Deuil : traverser la perte »'],
     ['07', 'La colère est un feu qui éclaire', 'Masterclass « Colère : apaiser le feu »'],
     ['08', 'Confier, c\'est agir deux fois', 'Masterclass « Stress au travail : agir, puis confier »'],
     ['09', 'Ton téléphone mange ta prière', 'Masterclass « Écrans sans esclavage » + « Présence numérique »'],
     ['10', 'Quarante jours pour changer une habitude', 'Masterclass « Habitudes baraka : le système des 40 jours »'],
     ['11', 'Le pardon libère celui qui pardonne', 'Masterclass « Pardon : se libérer »'],
     ['12', 'La baraka des petites actions', 'Podcast « Le Journal de Bord » + « Le Cap Long »']],
    [0.12, 0.34, 0.54]))

# ═══ 7. Spécifications techniques ═══
story += h1_block('7', "Spécifications techniques et production",
    Paragraph("Toute la production est scriptée et reproductible : un changement de texte se transforme en nouvel "
              "épisode sans manipulation manuelle. Les scripts sources sont conservés dans le dépôt du site "
              "(scripts/make_podcast_social.mjs et .sh), les visuels dans scripts/make_podcast_covers.py.", lead))
story.append(styled_table(
    ['Élément', 'Réglage utilisé'],
    [['Voix de démonstration', 'xiaochen, vitesse 0,95 — prononciation française insuffisante : cinq voix testées par transcription automatique, de 19 à 33 % de mots reconnus en français contre 100 % en chinois avec le même outil. Aucune n\'atteint le seuil de publication'],
     ['Audio', 'MP3 mono 96 kbit/s, 24 kHz, silence signature de 4 s en ouverture'],
     ['Visuels', 'PNG 1080 × 1080 : fond nuit dégradé, étoiles, croissant (voie musulmane) ou pleine lune (voie universelle)'],
     ['Chaîne audio', 'scripts/make_podcast_social.mjs (génération) + make_podcast_social.sh (assemblage ffmpeg)'],
     ['Chaîne visuelle', 'scripts/make_podcast_covers.py (PIL, identité nuit/or)'],
     ['Prochaine étape', 'Enregistrement humain des scripts verbatim (section 2), ou moteur de synthèse spécialisé en français ; puis sous-titres incrustés + musique de fond libre de droits à −20 dB sous la voix']],
    [0.24, 0.76]))
story.append(Spacer(1, 8))
story.append(Paragraph("Un mot d'éthique, parce que la marque le doit à son public : la voix est de synthèse et cette "
              "transparence est assumée dans la bio (« podcast produit avec les textes de la bibliothèque, voix assistée »). "
              "Les histoires, elles, ne sont jamais inventées : elles viennent des séances et des épisodes réels de la "
              "bibliothèque, anonymisées. C'est la condition pour que la confiance — matière première d'un contenu "
              "spirituel — reste intacte.", body))

doc = SimpleDocTemplate(OUT_BODY, pagesize=A4,
                        leftMargin=MARGIN, rightMargin=MARGIN,
                        topMargin=0.9 * inch, bottomMargin=0.9 * inch,
                        title="Kit de lancement — L'Instant, micro-podcast Sounawa",
                        author='Z.ai', creator='Z.ai',
                        subject="Kit de lancement réseaux sociaux du micro-podcast L'Instant")
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print('body ok:', OUT_BODY)

# Fusion cover + corps → PDF final
from pypdf import PdfReader, PdfWriter
A4_W, A4_H = 595.28, 841.89

def normalize(page):
    w, h = float(page.mediabox.width), float(page.mediabox.height)
    if abs(w - A4_W) > 0.5 or abs(h - A4_H) > 0.5:
        page.scale_to(A4_W, A4_H)
    return page

writer = PdfWriter()
writer.add_page(normalize(PdfReader('/tmp/pochette-linstant.pdf').pages[0]))
for p in PdfReader(OUT_BODY).pages:
    writer.add_page(normalize(p))
writer.add_metadata({'/Title': "Kit de lancement — L'Instant, micro-podcast Sounawa",
                     '/Author': 'Z.ai', '/Creator': 'Z.ai',
                     '/Subject': 'Kit de lancement réseaux sociaux du micro-podcast L\'Instant (voies musulmane et universelle)'})
final = f'{BASE}/Kit-lancement-LInstant-Sounawa.pdf'
with open(final, 'wb') as f:
    writer.write(f)
print('final ok:', final, len(writer.pages), 'pages')
