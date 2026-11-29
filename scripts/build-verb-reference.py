"""Generate printable PDF, CSV, and browser data from the same curated JSON.
Development dependency: reportlab; DejaVu Sans fonts installed locally. No network.
"""
from pathlib import Path
import csv, json
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
ROOT=Path(__file__).resolve().parents[1]
DIR=ROOT/'public-materials'
DATA=json.loads((DIR/'irregular-verbs.json').read_text(encoding='utf-8'))
rows=DATA['rows']; assert len(rows)==len({r[0] for r in rows})==200
(ROOT/'verb-reference-data.js').write_text('/* Generated from public-materials/irregular-verbs.json. */\nconst irregularVerbReference = '+json.dumps(DATA,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
with (DIR/'irregular-verbs.csv').open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f,delimiter=';');w.writerow(['V1','V2 (Past Simple)','V3 (Past Participle)','Перевод']);w.writerows(rows)
fontpath=Path('/usr/share/fonts/truetype/dejavu')
pdfmetrics.registerFont(TTFont('Study',str(fontpath/'DejaVuSans.ttf')))
pdfmetrics.registerFont(TTFont('StudyBold',str(fontpath/'DejaVuSans-Bold.ttf')))
width,height=A4
c=canvas.Canvas(str(DIR/'irregular-verbs.pdf'),pagesize=A4)
c.setTitle('SpeakBase — 200 неправильных глаголов');c.setAuthor('SpeakBase')
# 34 rows/page; up to two lines per cell. Core and extended marked per row.
widths=[36,109,117,117,144];x0=36;row_h=19
assert sum(widths)<=width-72

def layout(text,limit,font='Study',size=8.3):
    lines=['']
    for word in text.split():
        trial=(lines[-1]+' '+word).strip()
        if lines[-1] and pdfmetrics.stringWidth(trial,font,size)>limit: lines.append(word)
        else: lines[-1]=trial
    assert len(lines)<=2 and all(pdfmetrics.stringWidth(t,font,size)<=limit for t in lines), text
    return lines
for page in range(6):
    c.setFillColor(HexColor('#215BD5'));c.setFont('StudyBold',12);c.drawString(x0,height-42,'SpeakBase  /  База знаний')
    c.setFillColor(HexColor('#14243C'));c.setFont('StudyBold',19);c.drawString(x0,height-69,'200 неправильных глаголов')
    c.setFont('Study',9);c.drawString(x0,height-87,'1–112: основная подборка. 113–200: дополнительные глаголы и варианты.')
    c.drawString(x0,height-101,'V1 — начальная форма; V2 — Past Simple; V3 — Past Participle.')
    top=height-119
    c.setFillColor(HexColor('#215BD5'));c.rect(x0,top-row_h,sum(widths),row_h,fill=1,stroke=0)
    x=x0
    for col,w in zip(['№','V1','V2','V3','Перевод'],widths):
        c.setFillColor(HexColor('#FFFFFF'));c.setFont('StudyBold',9);c.drawString(x+5,top-row_h+5,col);x+=w
    for i,row in enumerate(rows[page*34:(page+1)*34],page*34+1):
        y=top-(i-page*34+1)*row_h
        c.setFillColor(HexColor('#F0F7FF' if i%2==0 else '#FFFFFF'));c.rect(x0,y,sum(widths),row_h,stroke=0,fill=1)
        x=x0
        for j,(value,w) in enumerate(zip([str(i)]+row,widths)):
            font='StudyBold' if j==1 else 'Study';c.setFont(font,8.3);c.setFillColor(HexColor('#14243C'))
            lines=layout(value,w-10,font)
            for k,line in enumerate(lines):c.drawString(x+5,y+(6 if len(lines)==1 else 11)-k*9,line)
            x+=w
    c.setStrokeColor(HexColor('#D5E2F0'));c.line(x0,45,width-x0,45)
    c.setFillColor(HexColor('#52647D'));c.setFont('Study',8);c.drawString(x0,31,'Учебная подборка, не исчерпывающий частотный словарь. Версия '+DATA['version'])
    c.drawRightString(width-x0,31,f'{page+1} / 6');c.showPage()
c.save()
