#!/usr/bin/env python3
"""Create two-page package PDFs using the supplied quotation's visual style.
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
import re
import pymupdf
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_RIGHT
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
currency_font = 'PackageSans'
if 0x20b9 not in pdfmetrics.getFont('PackageSans').face.charToGlyph:
    pdfmetrics.registerFont(TTFont('PackageCurrency', '/System/Library/Fonts/Helvetica.ttc'))
    currency_font = 'PackageCurrency'
if 0x20b9 not in pdfmetrics.getFont(currency_font).face.charToGlyph:
    raise SystemExit('The currency font must include the Indian rupee symbol.')

styles = {
    'body': ParagraphStyle('body', fontName='PackageSans', fontSize=8.5, leading=12.5, textColor=NAVY),
    'small': ParagraphStyle('small', fontName='PackageSans', fontSize=7.6, leading=10.8, textColor=NAVY),
    'label': ParagraphStyle('label', fontName='PackageSans', fontSize=8, leading=12, textColor=NAVY, spaceAfter=7),
    'heading': ParagraphStyle('heading', fontName='PackageSans-Bold', fontSize=12, leading=16, textColor=NAVY),
    'th': ParagraphStyle('th', fontName='PackageSans-Bold', fontSize=7.5, leading=10, textColor=BLUE),
    'right': ParagraphStyle('right', fontName='PackageSans', fontSize=8, leading=12, textColor=NAVY, alignment=TA_RIGHT),
    'total': ParagraphStyle('total', fontName='PackageSans-Bold', fontSize=13, leading=18, textColor=NAVY, alignment=TA_RIGHT),
}

def clean(text):
    return str(text).replace('–', '-').replace('—', '-').replace('‑', '-')

def p(text, style='body'):
    return Paragraph(clean(text).replace('₹', f'<font name="{currency_font}">₹</font>'), styles[style])

def e(text):
    return escape(clean(text))

def money(n):
    s = str(int(n))
    if len(s) > 3:
        s = re.sub(r'(\d)(?=(\d{2})+$)', r'\1,', s[:-3]) + ',' + s[-3:]
    return '₹' + s + '.00'

def words(n):
    ones = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
    tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
    if n < 20: return ones[n]
    if n < 100: return tens[n // 10] + (' ' + words(n % 10) if n % 10 else '')
    for base, unit in [(10000000, 'Crore'), (100000, 'Lakh'), (1000, 'Thousand'), (100, 'Hundred')]:
        if n >= base: return words(n // base) + ' ' + unit + (' ' + words(n % base) if n % base else '')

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
    c.setTitle(item['name'] + ' | TRAVORUN Package Estimate')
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
    c.drawRightString(W-M,H-48,'QUOTATION' if doc.page == 1 else 'ITINERARY')
    c.setFont('PackageSans',8); c.setFillColor(BLUE)
    c.drawRightString(W-M,H-67,'Indicative estimate' if doc.page == 1 else item['reference'])
    c.setStrokeColor(ORANGE); c.setLineWidth(2); c.line(M,H-128,W-M,H-128)
    c.setStrokeColor(LINE); c.setLineWidth(.5); c.line(M,42,W-M,42)
    c.setFont('PackageSans',7); c.setFillColor(MUTED)
    c.drawString(M,29,'TRAVORUN | ' + item['reference'] + ' | Illustrative pricing; booking subject to confirmation.')
    c.drawRightString(W-M,29,f'{doc.page} / 2')
    c.restoreState()

def package_story(item):
    total = item['price']*2
    left = [p('PACKAGE QUOTATION','label'), p(e(item['name']),'heading'), Spacer(1,5), p(e(item['route'])),
            p(f"{item['days']-1} nights / {item['days']} days | Private itinerary",'small')]
    meta = Table([[p('<b>Reference</b>','small'),p(item['reference'],'right')],
                  [p('<b>Prepared on</b>','small'),p(issued,'right')],
                  [p('<b>Travel dates</b>','small'),p('To be confirmed','right')],
                  [p('<b>Travelers</b>','small'),p('2 adults | twin sharing','right')]],colWidths=[75,155])
    meta.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
    story = [columns(left,meta,[CW-230,230]),Spacer(1,17),p('Pricing basis: per adult, based on 2 adults sharing one room.','small'),Spacer(1,4),p('Flights, taxes and optional activities are extra. Final quote depends on dates and availability.','small'),Spacer(1,9)]
    desc = [p('<b>'+e(item['name'].upper())+'</b>','small'), Spacer(1,5),p(e(item['description']),'small'),Spacer(1,7)]
    for inc in item['inclusions']: desc.append(p('• '+e(inc),'small'))
    desc += [Spacer(1,7),p('<b>Highlights:</b> '+e('; '.join(item['highlights'])),'small')]
    story += [table([[p('#','th'),p('Package / description','th'),p('Qty','th'),p('Unit','th'),p('Rate (excl. tax)<br/>(₹)','th'),p('Amount (₹)','th')],
                     [p('1','small'),desc,p('2','right'),p('Adult','small'),p(money(item['price']),'right'),p(money(total),'right')]], [21, CW-21-32-38-78-80,32,38,78,80]),Spacer(1,8),p('Planned services are assumptions for this estimate; exact hotels and inclusions require confirmation.','small'),Spacer(1,18)]
    summary = [p('TRAVEL SUMMARY','label'),table([[p('Duration','th'),p('Occupancy','th'),p('Trip style','th')],[p(f"{item['days']-1} nights<br/>{item['days']} days",'small'),p('2 adults<br/>Twin sharing','small'),p('Private<br/>Customizable','small')]], [82,85,83])]
    totals = Table([[p('Package subtotal'),p('<b>'+money(total)+'</b>','right')],
                    [p('Flights / trains'),p('Not included','right')],
                    [p('Taxes'),p('Extra; quoted separately','right')],
                    [p('Optional activities'),p('Not included','right')],
                    [p('<b>Estimated total*</b>'),p(money(total),'total')]],colWidths=[125,CW-275-125])
    totals.setStyle(TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),7),('LINEABOVE',(0,4),(-1,4),1.2,ORANGE)]))
    story += [columns(summary,totals,[275,CW-275]),Spacer(1,17),p('<b>Amount in words (before taxes and extras)</b>','small'),Spacer(1,4),p(words(total)+' Rupees Only'),Spacer(1,17),p('QUOTATION NOTES','label')]
    for note in [
        '* The total covers the planned package for 2 adults only. Taxes, travel to the starting city and other exclusions are additional.',
        'This is an illustrative planning estimate, not a tax invoice, confirmed offer or booking. Prices and availability must be reconfirmed for your dates.',
        'Hotel category, room requirements, group size and itinerary changes may change the price. Child and solo-traveler rates are quoted separately.',
        'The final quotation will specify payment and cancellation terms before you confirm. No payment is collected through the website.'
    ]: story += [p(e(note),'small'),Spacer(1,5)]
    story += [PageBreak(),p(e(item['name']),'heading'),Spacer(1,5),p(e(item['route'])+f" | {item['days']-1} nights / {item['days']} days"),Spacer(1,15),p(e('Stays: ' + '; '.join(f"{city}: {nights} {'night' if nights == 1 else 'nights'}" for city,nights in item['overnights'])),'small'),Spacer(1,8),p('DAY-BY-DAY ITINERARY','label')]
    rows = [[p('Day','th'),p('Suggested experience','th')]]
    rows += [[p(f'<b>{i+1:02}</b>','small'),p(e(day),'small')] for i,day in enumerate(item['itinerary'])]
    story += [table(rows,[40,CW-40],padding=5),Spacer(1,17)]
    incs = [p('PLANNED INCLUSIONS','label')]+[p('• '+e(x),'small') for x in item['inclusions']]
    excs = [p('NOT INCLUDED','label')]+[p('• '+e(x),'small') for x in item['exclusions']]
    coverage = columns(incs,excs,[CW/2+8,CW/2-8])
    story += [coverage,Spacer(1,17),p('MAKE THIS JOURNEY YOURS','label'),p(e(' '.join(item.get('notes', []))) if item.get('notes') else 'Share your dates, traveler count, hotel preference and special requirements. Final arrangements are confirmed in your quotation.','small'),Spacer(1,17)]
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
combined.set_metadata({'title':'TRAVORUN | Holiday Package Quotations','author':'TRAVORUN','subject':f'{len(data)} illustrative holiday package estimates and itineraries'})
combined.save(ARTIFACTS/'travorun-holiday-packages.pdf',garbage=4,deflate=True)
manifest = {'preparedOn':args.date,'sourceHash':hashlib.sha256(raw).hexdigest(),'files':[x['slug']+'.pdf' for x in data]}
(OUT/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Generated output/pdf/travorun-holiday-packages.pdf')
