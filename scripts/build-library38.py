"""Build public PDF/CSV study resources from existing SpeakBase authored notes and new handouts.
No account data, no copyrighted source PDF copied. Requires ReportLab and DejaVu Sans.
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
  c.saveState();w,h=A4;c.setStrokeColor(line);c.line(44,h-34,w-44,h-34);c.setFont('StudyBold',9);c.setFillColor(blue);c.drawString(44,h-26,'SPEAKBASE  /  БИБЛИОТЕКА');c.setFont('Study',8);c.setFillColor(gray);c.drawRightString(w-44,h-26,meta['level']);c.line(44,37,w-44,37);c.drawString(44,23,'Учебные материалы  •  Редакция 38');c.drawRightString(w-44,23,str(doc.page));c.restoreState()
 doc=LibraryDoc(str(file),pagesize=A4,leftMargin=44,rightMargin=44,topMargin=49,bottomMargin=50,title=meta['title'],author='SpeakBase',allowSplitting=1)
 doc.build(story,onFirstPage=footer,onLaterPages=footer)
 meta.update(path='public-materials/'+file.name,pages=doc.page,bytes=file.stat().st_size);manifest.append(meta); print(file.name,doc.page,flush=True)

def start(meta):return [p(meta['category']+'  /  '+meta['level'],'small'),p(meta['title'],'title'),p(meta['description']),Spacer(1,5)]
for guide in json.loads((SRC/'supplementary38.json').read_text()):
 meta={k:guide[k] for k in ['id','title','category','level','description']};meta['collection']='Расширенная';meta['tasks']=len(guide['tasks']);story=start(meta)
 for section in guide['sections']:
  story.append(p(section['title'],'h2'))
  if section.get('table'):story.extend([table(section['table']),Spacer(1,7)])
  story.extend(p(x) for x in section.get('body',[]))
 if guide['tasks']:
  story.extend([PageBreak(),p('Практический лист','h1'),p('Выполни задания без подсказок. Открытые ответы могут отличаться от модели.','small')])
  for i,(q,a) in enumerate(guide['tasks'],1):story.extend([p(f'{i}. {q}'),p('____________________________________________________________','small')])
  story.extend([PageBreak(),p('Ответы и самопроверка','h1')]);story.extend(p(f'{i}. {a}','answer') for i,(q,a) in enumerate(guide['tasks'],1))
 story.append(p('Авторский материал SpeakBase. Не является официальным пособием или шкалой ETS.','small'));write_pdf(meta,story)
# Existing lesson source: same full theory as app, not an invented replacement.
bulk=json.JSONDecoder().raw_decode((ROOT/'grammar-curriculum-bulk-data.js').read_text().split(' = ',1)[1])[0]
chapters={}
for lesson in bulk:
 mid=lesson['markdown'];startat=mid.index('\n## 4.');endat=mid.index('\n'+lesson['theoryEnd'],startat);theory=mid[startat:endat].strip();assert len(theory)>1000
 chapters[lesson['id']]={'title':lesson['title'],'theory':theory,'refs':', '.join(lesson['sourceRefs']),'status':lesson['sourceVerification'],'items':lesson['items']}
for id,name,title,end in [('A1-01','grammar-a1-05.js','Sentence building and basic word order','## 7.'),('A1-02','grammar-a1-02.js','Subject pronouns and verb be — affirmative','## 7.'),('A1-05','grammar-a1-05.js','Present Simple: affirmative','## 6.')]:
 src=(ROOT/name).read_text();variable='grammar'+id.replace('-','')+'Markdown';text=json.JSONDecoder().raw_decode(src.split('window.'+variable+' = ',1)[1])[0];i=text.index('\n## 4.');j=text.find('\n'+end,i)
 if j<0: # A1-05 section 6 is named with markup; stop at controlled practice explicitly.
  j=text.find('\n## 7.',i)
  for marker in ['\n**G1.', '\n## 6.', '\n## 6 ']:
   x=text.find(marker,i)
   if x>=0:j=min(j,x) if j>=0 else x
 assert j>i; theory=text[i:j].strip()
 # Include the pilot's exact source section, kept separate from full theory.
 sources=text[text.index('\n## 2.'):text.index('\n## 3.')].strip()
 chapters[id]={'title':title,'theory':theory,'refs':None,'source_section':sources,'status':'Сведения о сверке перенесены из действующего урока; новый независимый аудит страниц не проводился.','items':[]}
assert len(chapters)==94
for level in ['A1','A2','B1','B2','C1']:
 ids=sorted(k for k in chapters if k.startswith(level+'-'));meta={'id':'grammar-'+level.lower(),'title':'Грамматика '+level+' — полный конспект','category':'Грамматика','level':level,'description':f'{len(ids)} тем действующего курса: правила, модели, сравнения, ограничения, примеры и типичные ошибки.','collection':'Расширенная','topics':len(ids)}
 story=start(meta)+[p('Как использовать','h2'),p('Сначала прочитай полный конспект, затем переходи к практике в соответствующем уроке SpeakBase. Номера тем совпадают с постоянными ID курса. Это экспорт текущего авторского содержания, а не переиздание учебников; часть источниковой и пользовательской проверки ещё открыта.'),p('Содержание','h2')]
 story.extend(toc(k+'  '+chapters[k]['title'],k) for k in ids)
 for k in ids:
  ch=chapters[k];story.extend([PageBreak(),chapter(k+'  '+ch['title'],k)]);story.extend(md(ch['theory']))
  story.append(p('Источники и статус','h2'))
  if ch.get('source_section'):story.extend(md(ch['source_section']))
  else:story.extend([p('Навигация по зарегистрированным источникам: '+ch['refs'],'small'),p(ch['status'],'small')])
  audit.append({'id':k,'title':ch['title'],'theoryChars':len(ch['theory']),'refs':ch['refs'],'status':ch['status']})
 write_pdf(meta,story)
# Full printable base vocabulary; excludes private words, progress and user notes.
rows=json.loads(subprocess.check_output(['node',str(ROOT/'scripts/export-vocab38.cjs')],text=True));assert len(rows)==1840 and all(r['example'] for r in rows)
meta={'id':'vocabulary-full','title':'Английская лексика — полный справочник','category':'Словарь','level':'A1–B2+','description':'1 840 стандартных карточек по 23 категориям: перевод, пример употребления и 44 заметки. Без личных слов и прогресса.','collection':'Расширенная','cards':len(rows)}
with (OUT/'vocabulary-full.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f,delimiter=';');w.writerow(['Категория','Английский','Перевод','Контекст','Употребление']);w.writerows([r['category'],r['en'],r['ru'],r['example'],r['note']] for r in rows)
meta['csv']='public-materials/vocabulary-full.csv';groups=collections.defaultdict(list)
for r in rows:groups[r['category']].append(r)
story=start(meta)+[p('Как учить','h2'),p('Закрывай перевод и вспоминай значение; затем закрывай английскую часть и вспоминай выражение. Прочитай контекст, составь собственное предложение. Словарь отражает текущую базу: перевод может зависеть от контекста, независимый полный аудит ещё открыт.'),p('Категории','h2')]+[toc(f'{i}. {k} — {len(v)}',f'vocab-{i}') for i,(k,v) in enumerate(groups.items(),1)]
for i,(k,v) in enumerate(groups.items(),1):
 story.extend([PageBreak(),chapter(k+'  /  '+str(len(v)),f'vocab-{i}'),table([['Слово и перевод','Контекст и употребление']]+[[r['en']+'\n'+r['ru'],r['example']+('\n'+r['note'] if r['note'] else '')] for r in v])])
write_pdf(meta,story)
# Expanded irregular list. The set is curated, not an exhaustive inventory of all compounds or dialect forms.
base=json.loads((OUT/'irregular-verbs.json').read_text())['rows'];extra=json.loads((SRC/'irregular-extension38.json').read_text());assert len(base)==200 and len(extra)==60 and len({r[0] for r in base+extra})==260
meta={'id':'irregular-verbs-extended','title':'Неправильные глаголы — расширенный справочник','category':'Грамматика','level':'A2–C1','description':'260 глаголов: исходные 200 и 60 дополнительных форм, включая производные и варианты. Не исчерпывающий список английского языка.','collection':'Расширенная','verbs':260,'csv':'public-materials/irregular-verbs-extended.csv'}
with (OUT/'irregular-verbs-extended.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f,delimiter=';');w.writerow(['V1','V2','V3','Перевод']);w.writerows(base+extra)
story=start(meta)+[p('V1 — начальная форма. V2 — Past Simple. V3 — Past Participle. BrE — британский вариант, AmE — американский вариант. Сначала учи наиболее употребительные формы. Производные обычно сохраняют чередование исходного глагола, но не выводи автоматически незнакомые слова по аналогии. Независимая словарная сверка расширения остаётся открытой.'),p('Три формы — три разных задачи','h2'),table([['Форма','Пример','Когда использовать'],['V1','I write every day.','Present Simple, после модальных и do/does/did.'],['V2','I wrote yesterday.','Утвердительный Past Simple.'],['V3','I have written the report.','Perfect; в пассиве: The report was written.']]),Spacer(1,10),p('Сравни: Did you write? / Have you written? В вопросе с did нужна V1, а не V2. У глаголов read и reread формы одинаковы на письме, но произносятся по-разному: /riːd/ в V1, /red/ в V2/V3 (в reread аналогично меняется корень).'),p('Группы для повторения: cut–cut–cut (без изменения), buy–bought–bought (V2 = V3), sing–sang–sung (все различаются). Закрывай второй и третий столбец, произноси формы, затем сверяй.'),p('Перейти к разделу','h2'),toc('200 базовых и дополнительных глаголов','verbs-base'),toc('60 дополнительных глаголов','verbs-extra'),PageBreak(),chapter('200 базовых и дополнительных глаголов','verbs-base'),table([['V1','V2','V3','Перевод']]+base),PageBreak(),chapter('60 дополнительных глаголов','verbs-extra'),table([['V1','V2','V3','Перевод']]+sorted(extra))]
write_pdf(meta,story)
(ROOT/'library-manifest38.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(ROOT/'library-data.js').write_text('/* Generated by scripts/build-library38.py */\nconst studyLibrary38 = '+json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+';\n')
(ROOT/'qa/package38-grammar-export-audit.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n')
