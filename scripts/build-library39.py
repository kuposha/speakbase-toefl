"""Build package39 public PDF guides and practice workbooks, preserving package38 files.
Requires Node, ReportLab, and DejaVu Sans. Run after build-library38.py if rebuilding the whole library.
"""
from pathlib import Path
import json, re, subprocess, csv, html, collections
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'public-materials'; SRC=ROOT/'materials/library'
font=Path('/usr/share/fonts/truetype/dejavu')
for name,filename in [('Study','DejaVuSans.ttf'),('StudyBold','DejaVuSans-Bold.ttf'),('StudyItalic','DejaVuSans-Oblique.ttf'),('StudyBoldItalic','DejaVuSans-BoldOblique.ttf')]:pdfmetrics.registerFont(TTFont(name,str(font/filename)))
pdfmetrics.registerFontFamily('Study',normal='Study',bold='StudyBold',italic='StudyItalic',boldItalic='StudyBoldItalic')
navy=HexColor('#162D4A'); blue=HexColor('#2458A7'); gray=HexColor('#536479'); pale=HexColor('#EDF3FA'); line=HexColor('#DCE4EF')
styles={
 'title':ParagraphStyle('Title',fontName='StudyBold',fontSize=24,leading=30,textColor=navy,spaceAfter=12),
 'h1':ParagraphStyle('H1',fontName='StudyBold',fontSize=17,leading=22,textColor=navy,spaceBefore=10,spaceAfter=8,keepWithNext=True),
 'h2':ParagraphStyle('H2',fontName='StudyBold',fontSize=13,leading=18,textColor=blue,spaceBefore=9,spaceAfter=6,keepWithNext=True),
 'body':ParagraphStyle('Body',fontName='Study',fontSize=10.4,leading=15,textColor=navy,spaceAfter=6,splitLongWords=True),
 'small':ParagraphStyle('Small',fontName='Study',fontSize=9,leading=12.8,textColor=gray,spaceAfter=5,splitLongWords=True),
 'cell':ParagraphStyle('Cell',fontName='Study',fontSize=9.0,leading=12.6,textColor=navy,splitLongWords=True),
 'th':ParagraphStyle('TH',fontName='StudyBold',fontSize=9,leading=12.6,textColor=HexColor('#FFFFFF'),splitLongWords=True),
 'answer':ParagraphStyle('Answer',fontName='Study',fontSize=10.1,leading=14,textColor=navy,spaceAfter=7),
}
W=A4[0]-88
manifest=[]; audit=[]
def fmt(s):
 s=html.escape(str(s).replace('\u200b','').replace('\t',' '),quote=False)
 s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s)
 s=re.sub(r'(?<!\*)\*([^*\n]+)\*(?!\*)',r'<i>\1</i>',s)
 s=re.sub(r'`([^`]+)`',r'\1',s)
 return s.replace('\n','<br/>')
def p(s,kind='body'):return Paragraph(fmt(s),styles[kind])
def chapter(s,key):
 f=p(s,'h1');f.library_bookmark=key;f.library_title=s;return f
def toc(s,key):return Paragraph('<link href="#'+key+'" color="#2458A7">'+fmt(s)+'</link>',styles['small'])
class LibraryDoc(SimpleDocTemplate):
 def afterFlowable(self,flowable):
  key=getattr(flowable,'library_bookmark',None)
  if key:
   self.canv.bookmarkPage(key);self.canv.addOutlineEntry(flowable.library_title,key,level=0,closed=False)

def table(rows):
 n=max(map(len,rows)); assert n>=2
 data=[[p(x,'th' if i==0 else 'cell') for x in r+['']*(n-len(r))] for i,r in enumerate(rows)]
 widths=[W/n]*n
 if n==3:widths=[W*.23,W*.38,W*.39]
 t=Table(data,colWidths=widths,repeatRows=1,splitByRow=1,splitInRow=1,hAlign='LEFT')
 t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),blue),('ROWBACKGROUNDS',(0,1),(-1,-1),[HexColor('#FFFFFF'),pale]),('VALIGN',(0,0),(-1,-1),'TOP'),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),('LINEBELOW',(0,0),(-1,0),.5,blue),('LINEBELOW',(0,1),(-1,-1),.3,line)]));return t

def md(text):
 result=[]; lines=text.splitlines(); i=0
 while i<len(lines):
  l=lines[i].strip();i+=1
  if not l or l in ['---','***']:continue
  if l.startswith('|') and l.endswith('|'):
   rows=[]
   while True:
    cells=[x.strip() for x in l.strip('|').split('|')]
    if not all(re.fullmatch(r'[:\- ]+',x) for x in cells):rows.append(cells)
    if i>=len(lines) or not(lines[i].strip().startswith('|') and lines[i].strip().endswith('|')):break
    l=lines[i].strip();i+=1
   if len(rows)>1 and max(map(len,rows))>=2: result.extend([table(rows),Spacer(1,8)])
   else:result.extend(p(' / '.join(r)) for r in rows)
  elif re.match(r'^#{1,6}\s',l):result.append(p(re.sub(r'^#+\s+','',l),'h2'))
  elif l.startswith('- '):result.append(p('• '+l[2:]))
  else:result.append(p(l))
 return result

def write_pdf(meta,story):
 file=OUT/(meta['id']+'.pdf')
 def footer(c,doc):
  c.saveState();w,h=A4;c.setStrokeColor(line);c.line(44,h-34,w-44,h-34);c.setFont('StudyBold',9);c.setFillColor(blue);c.drawString(44,h-26,'SPEAKBASE  /  БИБЛИОТЕКА');c.setFont('Study',8);c.setFillColor(gray);c.drawRightString(w-44,h-26,meta['level']);c.line(44,37,w-44,37);c.drawString(44,23,'Учебные материалы  •  Редакция 39');c.drawRightString(w-44,23,str(doc.page));c.restoreState()
 doc=LibraryDoc(str(file),pagesize=A4,leftMargin=44,rightMargin=44,topMargin=49,bottomMargin=50,title=meta['title'],author='SpeakBase',allowSplitting=1)
 doc.build(story,onFirstPage=footer,onLaterPages=footer)
 meta.update(path='public-materials/'+file.name,pages=doc.page,bytes=file.stat().st_size);manifest.append(meta); print(file.name,doc.page,flush=True)

def start(meta):return [p(meta['category']+'  /  '+meta['level'],'small'),p(meta['title'],'title'),p(meta['description']),Spacer(1,5)]
# Original new guides, with keys separate from practice.
for guide in json.loads((SRC/'supplementary39.json').read_text()):
 meta={k:guide[k] for k in ['id','title','category','level','description']};meta['collection']='Расширенная';meta['tasks']=len(guide['tasks']);story=start(meta)
 story.extend([p('Содержание','h2'),*[toc(section['title'],f'guide-{i}') for i,section in enumerate(guide['sections'])],toc('Практический лист','guide-practice'),toc('Ответы и объяснения','guide-answers')])
 for i,section in enumerate(guide['sections']):
  story.append(chapter(section['title'],f'guide-{i}'))
  if section.get('table'):story.extend([table(section['table']),Spacer(1,7)])
  story.extend(p(x) for x in section.get('body',[]))
 story.extend([PageBreak(),chapter('Практический лист','guide-practice'),p('Выполни задания без подсказок. Открытые ответы могут отличаться от модели.','small')])
 for i,(q,a) in enumerate(guide['tasks'],1):story.append(KeepTogether([p(f'{i}. {q}'),p('____________________________________________________________','small')]))
 story.extend([PageBreak(),chapter('Ответы и объяснения','guide-answers')]);story.extend(p(f'{i}. {a}','answer') for i,(q,a) in enumerate(guide['tasks'],1))
 story.append(p('Авторский справочник SpeakBase. Внутренний учебный материал; не официальный материал ETS. Независимая редакторская и источниковая проверка ещё открыта.','small'));write_pdf(meta,story)
# Existing lesson practice: exact source prompts/options/keys/explanations/rubrics.
lessons=json.loads(subprocess.check_output(['node',str(ROOT/'scripts/export-grammar39.cjs')],text=True));assert len(lessons)==94
for level in ['A1','A2','B1','B2','C1']:
 selected=[l for l in lessons if l['id'].startswith(level+'-')];items=[q for l in selected for q in l['items']];closed=sum(not q.get('open') for q in items);opened=len(items)-closed
 meta={'id':'practice-'+level.lower(),'title':'Практическая грамматика '+level+' — рабочая тетрадь','category':'Практика по уровням','level':level,'description':f'{len(selected)} тем, {closed} закрытых заданий с ключами и {opened} открытых заданий с критериями самопроверки. Экспорт существующего курса.','collection':'Расширенная','practiceTopics':len(selected),'exportedTasks':len(items),'closed':closed,'open':opened}
 story=start(meta)+[p('Как использовать','h2'),p('Сначала изучи конспект нужной темы. Выполняй задания по порядку, без просмотра ключей. Для выбора ответа обведи нужную букву; для ввода впиши свою версию. Открытые задания оценивай по критериям, а не по единственному образцу. При необходимости используй отдельный лист. Задания, варианты, ключи и объяснения перенесены из действующей программы без нового независимого языкового аудита. Работа на бумаге не изменяет прогресс на сайте.'),p('Содержание заданий','h2')]
 story.extend(toc(l['id']+'  '+l['title'],l['id']+'-practice') for l in selected);story.append(p('Ключи и объяснения','h2'));story.extend(toc(l['id']+'  '+l['title'],l['id']+'-keys') for l in selected)
 for l in selected:
  story.extend([PageBreak(),chapter(l['id']+'  '+l['title'],l['id']+'-practice')]);group=None
  for q in l['items']:
   block=[]
   if q['group']!=group:
    group=q['group'];block.append(p(group,'h2'))
   block.append(p('Задание '+q['id']+'. '+q['prompt']))
   if q.get('options'):
    # Separate options on long questions; short alternatives fit on one or two lines.
    opts=[f'{chr(65+i)}. {o}' for i,o in enumerate(q['options'])]
    if sum(map(len,opts))<=110:block.append(p('   /   '.join(opts),'small'))
    else:block.extend(p(o,'small') for o in opts)
   elif q.get('open'):block.extend(p('____________________________________________________________','small') for _ in range(5))
   else:block.append(p('____________________________________________________________','small'))
   block.append(Spacer(1,4));story.append(KeepTogether(block))
 for l in selected:
  story.extend([PageBreak(),chapter(l['id']+'  Ключи и самопроверка',l['id']+'-keys')]);group=None
  for q in l['items']:
   block=[]
   if q['group']!=group:group=q['group'];block.append(p(group,'h2'))
   if q.get('open'):
    block.append(p('Задание '+q['id']+'. Открытый ответ: критерии самопроверки','h2'));block.extend(p('• '+r,'small') for r in q['rubric']);story.append(KeepTogether(block));continue
   key=q['answer'];option=q.get('options',[]);letter=(chr(65+option.index(key))+'. ') if key in option else ''
   alts=[a for a in q.get('accepted',[]) if a!=key]
   block.append(p(f'Задание {q["id"]}. **{letter}{key}** — {q["why"]}','answer'))
   if alts:block.append(p('Другие предусмотренные варианты: '+' / '.join(alts),'small'))
   story.append(KeepTogether(block))
 write_pdf(meta,story)
base=json.loads((ROOT/'library-manifest38.json').read_text());combined=base+manifest;assert len({x['id'] for x in combined})==len(combined)
(ROOT/'library-manifest39.json').write_text(json.dumps(combined,ensure_ascii=False,indent=2)+'\n')
(ROOT/'library-data.js').write_text('/* Generated by scripts/build-library39.py; includes package38 catalog. */\nconst studyLibrary38 = '+json.dumps(combined,ensure_ascii=False,separators=(',',':'))+';\n')
# Hardcoded allowlist stays explicit; no arbitrary recursive public directory copy.
f=ROOT/'scripts/public-assets.cjs';s=f.read_text();files=[x[k] for x in combined for k in ['path','csv'] if k in x];s=re.sub(r'const studyLibraryFiles=Object\.freeze\(\[.*?\]\);','const studyLibraryFiles=Object.freeze('+json.dumps(files,separators=(',',':'))+');',s,count=1);f.write_text(s)
print('New:',len(manifest),'PDFs,',sum(m['pages'] for m in manifest),'pages; combined:',len(combined),sum(m['pages'] for m in combined),'pages')
