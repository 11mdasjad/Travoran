#!/usr/bin/env python3
"""Create two-page holiday descriptions and itineraries without pricing.
Usage: python scripts/build-package-pdfs.py [--date YYYY-MM-DD]
Requires reportlab and pymupdf; uses Arial on macOS or DejaVu Sans on Linux.
"""
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
from xml.sax.saxutils import escape
import argparse
import hashlib
import io
import json
import subprocess
import pymupdf
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.lib.utils import ImageReader

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'dist/downloads/packages'
ARTIFACTS = ROOT / 'output/pdf'
W, H = A4
M = 34
CW = W - 2 * M
NAVY = colors.HexColor('#202c46')
BLUE = colors.HexColor('#23578b')
ORANGE = colors.HexColor('#ff8200')
PALE = colors.HexColor('#eaf2fb')
LINE = colors.HexColor('#cbd5e3')
MUTED = colors.HexColor('#52627b')

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--date', default=datetime.now(ZoneInfo('Asia/Kolkata')).strftime('%Y-%m-%d'))
args = parser.parse_args()
issued = datetime.strptime(args.date, '%Y-%m-%d').strftime('%d %b %Y')
fonts = [
    (Path('/System/Library/Fonts/Supplemental/Arial.ttf'), Path('/System/Library/Fonts/Supplemental/Arial Bold.ttf')),
    (Path('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'), Path('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')),
]
for regular, bold in fonts:
    if regular.exists() and bold.exists():
        pdfmetrics.registerFont(TTFont('PackageSans', str(regular)))
        pdfmetrics.registerFont(TTFont('PackageSans-Bold', str(bold)))
        break
else:
    raise SystemExit('Install Arial or DejaVu Sans regular and bold fonts to generate package PDFs.')
pdfmetrics.registerFontFamily('PackageSans', normal='PackageSans', bold='PackageSans-Bold')
styles = {
    'body': ParagraphStyle('body', fontName='PackageSans', fontSize=8.5, leading=12.5, textColor=NAVY),
    'small': ParagraphStyle('small', fontName='PackageSans', fontSize=7.6, leading=10.8, textColor=NAVY),
    'label': ParagraphStyle('label', fontName='PackageSans', fontSize=8, leading=12, textColor=NAVY, spaceAfter=7),
    'heading': ParagraphStyle('heading', fontName='PackageSans-Bold', fontSize=12, leading=16, textColor=NAVY),
    'th': ParagraphStyle('th', fontName='PackageSans-Bold', fontSize=7.5, leading=10, textColor=BLUE),
    'right': ParagraphStyle('right', fontName='PackageSans', fontSize=8, leading=12, textColor=NAVY, alignment=TA_RIGHT),
}

def clean(text):
    return str(text).replace('–', '-').replace('—', '-').replace('‑', '-')

def p(text, style='body'):
    return Paragraph(clean(text), styles[style])

def e(text):
    return escape(clean(text))

def table(rows, widths, header=True, padding=7):
    t = Table(rows, colWidths=widths, hAlign='LEFT', repeatRows=1 if header else 0)
    commands = [('VALIGN',(0,0),(-1,-1),'TOP'), ('GRID',(0,0),(-1,-1),.5,LINE),
                ('LEFTPADDING',(0,0),(-1,-1),padding), ('RIGHTPADDING',(0,0),(-1,-1),padding),
                ('TOPPADDING',(0,0),(-1,-1),padding), ('BOTTOMPADDING',(0,0),(-1,-1),padding)]
    if header: commands += [('BACKGROUND',(0,0),(-1,0),PALE)]
    t.setStyle(TableStyle(commands))
    return t

def columns(left, right, widths):
    t = Table([[left, right]], colWidths=widths, hAlign='LEFT')
    t.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'), ('LEFTPADDING',(0,0),(-1,-1),0),
                          ('RIGHTPADDING',(0,0),(-1,-1),0), ('TOPPADDING',(0,0),(-1,-1),0),
                          ('BOTTOMPADDING',(0,0),(-1,-1),0)]))
    return t

svg = (ROOT / 'dist/assets/travoran-mark.svg').read_text()
svg = svg.replace('<path', '<rect x="0" y="0" width="64" height="64" rx="10" fill="#0643a9"/><path', 1)
logo_doc = pymupdf.open(stream=svg.encode(), filetype='svg')
logo = ImageReader(io.BytesIO(logo_doc[0].get_pixmap(matrix=pymupdf.Matrix(3, 3), alpha=True).tobytes('png')))

def page_frame(c, doc, item):
    c.saveState()
    c.setTitle(item['name'] + ' | TRAVORUN Holiday Package')
    c.setAuthor('TRAVORUN')
    c.drawImage(logo, M, H-94, 52, 52, mask='auto')
    c.setFillColor(BLUE)
    c.setFont('PackageSans',7.5)
    c.saveState()
    text = c.beginText(M+74, H-43); text.setCharSpace(1.2); text.textOut('PERSONALIZED TRAVEL PLANNING'); c.drawText(text)
    c.restoreState()
    c.setFillColor(NAVY); c.setFont('PackageSans-Bold',15)
    c.drawString(M+74,H-65,'TRAVORUN')
    c.setFont('PackageSans',8)
    c.drawString(M+74,H-83,'Discover more. Travel better.')
    c.drawString(M+74,H-96,'India holidays | Private & customizable journeys')
    c.drawString(M+74,H-109,'Contact: +91 75799 21702 | +91 92584 45457')
    c.setFont('PackageSans',12)
    c.drawRightString(W-M,H-48,'HOLIDAY PACKAGE' if doc.page == 1 else 'ITINERARY')
    c.setFont('PackageSans',8); c.setFillColor(BLUE)
    c.drawRightString(W-M,H-67,'Journey overview' if doc.page == 1 else item['reference'])
    c.setStrokeColor(ORANGE); c.setLineWidth(2); c.line(M,H-128,W-M,H-128)
    c.setStrokeColor(LINE); c.setLineWidth(.5); c.line(M,42,W-M,42)
    c.setFont('PackageSans',7); c.setFillColor(MUTED)
    c.drawString(M,29,'TRAVORUN | ' + item['reference'] + ' | Suggested itinerary; booking subject to confirmation.')
    c.drawRightString(W-M,29,f'{doc.page} / 2')
    c.restoreState()

def package_story(item):
    left = [p('YOUR HOLIDAY','label'), p(e(item['name']),'heading'), Spacer(1,5), p(e(item['route'])),
            p(f"{item['days']-1} nights / {item['days']} days | Private itinerary",'small')]
    meta = Table([[p('<b>Reference</b>','small'),p(item['reference'],'right')],
                  [p('<b>Prepared on</b>','small'),p(issued,'right')],
                  [p('<b>Travel dates</b>','small'),p('To be confirmed','right')]],colWidths=[75,155])
    meta.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
    story = [columns(left,meta,[CW-230,230]),Spacer(1,24),p('ABOUT THIS HOLIDAY','label'),p(e(item['description'])),Spacer(1,20),p('MOMENTS TO LOOK FORWARD TO','label')]
    for highlight in item['highlights']:
        story += [p('• '+e(highlight)),Spacer(1,7)]
    story += [Spacer(1,13),p('TRAVEL SUMMARY','label'),table([
        [p('Duration','th'),p('Starts / ends','th'),p('Trip style','th')],
        [p(f"{item['days']-1} nights / {item['days']} days"),p(e(item['start'])+' / '+e(item['end'])),p('Private & customizable')]
    ],[CW/3,CW/3,CW/3]),Spacer(1,20),p('YOUR PLANNED STAYS','label')]
    for city,nights in item['overnights']:
        story += [p(e(city)+f" - {nights} {'night' if nights == 1 else 'nights'}"),Spacer(1,5)]
    story += [Spacer(1,15),p('PLAN YOUR JOURNEY','label')]
    for note in [
        'Share your preferred dates, traveler count, hotel preference and special requirements to personalize this holiday.',
        'The route and stays are suggested arrangements. Hotels, services and availability will be confirmed when planning your trip.',
        'An enquiry does not reserve a booking. Final arrangements and cancellation terms are shared before confirmation.'
    ]: story += [p(e(note)),Spacer(1,7)]
    story += [PageBreak(),p(e(item['name']),'heading'),Spacer(1,5),p(e(item['route'])+f" | {item['days']-1} nights / {item['days']} days"),Spacer(1,15),p(e('Stays: ' + '; '.join(f"{city}: {nights} {'night' if nights == 1 else 'nights'}" for city,nights in item['overnights'])),'small'),Spacer(1,8),p('DAY-BY-DAY ITINERARY','label')]
    rows = [[p('Day','th'),p('Suggested experience','th')]]
    rows += [[p(f'<b>{i+1:02}</b>','small'),p(e(day),'small')] for i,day in enumerate(item['itinerary'])]
    story += [table(rows,[40,CW-40],padding=5),Spacer(1,17)]
    incs = [p('PLANNED INCLUSIONS','label')]+[p('• '+e(x),'small') for x in item['inclusions']]
    excs = [p('NOT INCLUDED','label')]+[p('• '+e(x),'small') for x in item['exclusions']]
    coverage = columns(incs,excs,[CW/2+8,CW/2-8])
    story += [coverage,Spacer(1,17),p('MAKE THIS JOURNEY YOURS','label'),p(e(' '.join(item.get('notes', []))) if item.get('notes') else 'Share your dates, traveler count, hotel preference and special requirements. Final arrangements are confirmed when planning your trip.','small'),Spacer(1,17)]
    bottom = columns([p('CONTACT & BOOKING','label'),p('<b>TRAVORUN</b>'),p('Phone / WhatsApp: +91 75799 21702'),p('Additional contact: +91 92584 45457'),p('<link href="https://wa.me/917579921702" color="#23578b">Start a WhatsApp enquiry</link>','small')],
                     [p('<b>For TRAVORUN</b>','right'),Spacer(1,25),p('Travel planning team','right'),p('Booking subject to written confirmation','right')],[CW*.55,CW*.45])
    story += [KeepTogether(bottom)]
    return story

raw = subprocess.check_output(['node',str(ROOT/'scripts/package-pdf-data.mjs')])
data = json.loads(raw)
OUT.mkdir(parents=True,exist_ok=True); ARTIFACTS.mkdir(parents=True,exist_ok=True)
combined = pymupdf.open()
for item in data:
    target = OUT / (item['slug']+'.pdf')
    doc = BaseDocTemplate(str(target), pagesize=A4, title=item['name']+' | TRAVORUN', author='TRAVORUN', pageCompression=1)
    frame = Frame(M,55,CW,H-198,leftPadding=0,rightPadding=0,topPadding=0,bottomPadding=0)
    doc.addPageTemplates(PageTemplate(id='package',frames=frame,onPage=lambda c,d: page_frame(c,d,item)))
    doc.build(package_story(item))
    pdf = pymupdf.open(target)
    if len(pdf) != 2: raise RuntimeError(f'{target.name}: expected 2 pages; got {len(pdf)}. Adjust layout before delivery.')
    combined.insert_pdf(pdf)
    print(f'Generated {target.relative_to(ROOT)} ({len(pdf)} pages)')
combined.set_metadata({'title':'TRAVORUN | Holiday Packages','author':'TRAVORUN','subject':f'{len(data)} holiday descriptions and itineraries'})
combined.save(ARTIFACTS/'travorun-holiday-packages.pdf',garbage=4,deflate=True)
manifest = {'preparedOn':args.date,'sourceHash':hashlib.sha256(raw).hexdigest(),'files':[x['slug']+'.pdf' for x in data]}
(OUT/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Generated output/pdf/travorun-holiday-packages.pdf')
