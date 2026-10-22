from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin,urlsplit,urlunsplit,unquote
from concurrent.futures import ThreadPoolExecutor
import subprocess,re,json,hashlib,html
from PIL import Image,ImageOps,ImageDraw
ROOT=Path(__file__).resolve().parents[1]
CACHE=Path('/private/tmp/travoran-import');CACHE.mkdir(exist_ok=True)
OUT=ROOT/'dist/assets/reference';OUT.mkdir(parents=True,exist_ok=True)
BASE='https://www.indiainolvidable.com/'
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.links=[];self.imgs=[];self.css=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='a' and a.get('href'):self.links.append(a['href'])
  if tag=='img':
   url=a.get('data-src') or a.get('src','')
   if url:self.imgs.append((url,a.get('alt','')))
  if tag=='link' and a.get('rel')=='stylesheet':self.css.append(a.get('href',''))
def canonical(url,base=BASE):
 u=urlsplit(urljoin(base,html.unescape(url)))
 if u.hostname not in ['www.indiainolvidable.com','indiainolvidable.com']:return None
 return urlunsplit(('https','www.indiainolvidable.com',u.path,'',''))
def get(url):
 name=hashlib.sha256(url.encode()).hexdigest()[:16]+'.html';f=CACHE/name
 if not f.exists():
  r=subprocess.run(['curl','-fLsS','--max-time','25',url,'-o',str(f)],capture_output=True)
  if r.returncode:return url,None
 return url,f.read_text(errors='replace')
pending={BASE};seen=set();assets={};css=set();failed=[]
while pending and len(seen)<100:
 batch=sorted(pending-seen)[:8];pending-=set(batch)
 if not batch:break
 seen.update(batch)
 with ThreadPoolExecutor(max_workers=4) as pool:res=list(pool.map(get,batch))
 for page,content in res:
  if not content:failed.append(page);continue
  parser=Parser();parser.feed(content)
  for raw,alt in parser.imgs:
   url=canonical(raw,page)
   if url and '/uploads/' in url:assets.setdefault(url,{'url':url,'alt':alt,'pages':[]})['pages'].append(page)
  for raw in re.findall(r'https?[^\s<>"\)]+\.(?:jpg|jpeg|png|webp)',html.unescape(content).replace('\\/','/'),re.I):
   url=canonical(raw,page)
   if url and '/uploads/' in url:
    # Collapse WordPress generated sizes; original URLs retain naturally named dimensions.
    url=re.sub(r'-\d{2,4}x\d{2,4}(?=\.(?:jpg|jpeg|png|webp)$)','',url)
    assets.setdefault(url,{'url':url,'alt':'','pages':[]})['pages'].append(page)
  for raw in parser.links:
   url=canonical(raw,page)
   if not url:continue
   if '/uploads/' in url:
    if re.search(r'\.(jpg|jpeg|png|webp)$',url,re.I):assets.setdefault(url,{'url':url,'alt':'','pages':[]})['pages'].append(page)
   elif not re.search(r'\.(xml|pdf|zip|css|js|png|jpg|svg)$',url,re.I) and not any(x in url for x in ['/feed/','wp-json','wp-admin','wp-login','/author/','/category/','/tag/']):
    if url not in seen:pending.add(url)
  for raw in parser.css:
   url=canonical(raw,page)
   if url and '/uploads/' in url:css.add(url)
 print('Scanned',len(seen),'pages;',len(assets),'image URLs',flush=True)
with ThreadPoolExecutor(max_workers=4) as pool:
 for page,content in pool.map(get,sorted(css)):
  if not content:continue
  for raw in re.findall(r'url\([\'\"]?([^\)\'\"]+)',content):
   url=canonical(raw,page)
   if url and '/uploads/' in url and re.search(r'\.(jpg|jpeg|png|webp)$',url,re.I):assets.setdefault(url,{'url':url,'alt':'','pages':[]})['pages'].append(page)
# Prefer the original file over resized copies.
for url in list(assets):
 original=re.sub(r'-\d{2,4}x\d{2,4}(?=\.(?:jpg|jpeg|png|webp)$)','',url)
 if original!=url and original in assets:assets[original]['pages']+=assets.pop(url)['pages']
def download(item):
 key=hashlib.sha256(item['url'].encode()).hexdigest()[:12];ext=Path(urlsplit(item['url']).path).suffix.lower();f=OUT/(key+ext)
 if not f.exists():
  r=subprocess.run(['curl','-fLsS','--retry','1','--max-time','30',item['url'],'-o',str(f)],capture_output=True)
  if r.returncode:return {**item,'error':'download failed'}
 try:
  with Image.open(f) as im:
   w,h=im.size
   if w<220 or h<180:return {**item,'excluded':'small decorative image','width':w,'height':h}
   digest=hashlib.sha256(im.convert('RGB').tobytes()).hexdigest()
   thumb=OUT/(key+'-thumb.webp');ImageOps.fit(im.convert('RGB'),(680,510)).save(thumb,'WEBP',quality=82)
  return {**item,'id':key,'src':'/assets/reference/'+f.name,'thumb':'/assets/reference/'+thumb.name,'width':w,'height':h,'digest':digest,'pages':sorted(set(item['pages']))}
 except Exception as e:return {**item,'error':str(e)}
with ThreadPoolExecutor(max_workers=5) as pool:downloaded=list(pool.map(download,assets.values()))
photos=[];digests=set();excluded=[]
for x in downloaded:
 if x.get('error') or x.get('excluded'):excluded.append(x);continue
 if x['digest'] in digests:excluded.append({**x,'excluded':'duplicate pixels'});continue
 digests.add(x['digest']);photos.append(x)
photos.sort(key=lambda x:x['url'])
(ROOT/'reference-images.json').write_text(json.dumps({'source':BASE,'pages_scanned':sorted(seen),'failed_pages':failed,'pending_pages':sorted(pending),'photos':photos,'excluded':excluded},indent=2))
for start in range(0,len(photos),30):
 chunk=photos[start:start+30];sheet=Image.new('RGB',(1200,((len(chunk)+4)//5)*180),'white');draw=ImageDraw.Draw(sheet)
 for j,x in enumerate(chunk):
  xx=j%5*240;yy=j//5*180
  with Image.open(ROOT/'dist'/x['src'].lstrip('/')) as im:sheet.paste(ImageOps.fit(im.convert('RGB'),(235,150)),(xx,yy))
  draw.text((xx+3,yy+152),str(start+j)+' '+x['id'],fill='black')
 sheet.save(CACHE/f'contact-{start//30}.jpg')
print(json.dumps({'pages':len(seen),'photos':len(photos),'excluded':len(excluded),'failed_pages':failed,'pending':len(pending),'sheets':(len(photos)+29)//30}),flush=True)
