from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
root=Path(__file__).resolve().parents[1]/'dist'
errors=[]
class Page(HTMLParser):
 def __init__(self):super().__init__();self.h1=0;self.urls=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='h1':self.h1+=1
  if tag=='img' and 'alt' not in a:errors.append('Image without alternative text')
  for k in ['href','src']:
   if k in a:self.urls.append(a[k])
for file in root.rglob('*.html'):
 p=Page();p.feed(file.read_text())
 if p.h1!=1:errors.append(f'{file}: expected one H1, got {p.h1}')
 for url in p.urls:
  u=urlsplit(url)
  if u.scheme or u.netloc or not u.path:continue
  target=root/unquote(u.path).lstrip('/') if u.path.startswith('/') else file.parent/unquote(u.path)
  if target.is_dir():target=target/'index.html'
  if not target.exists():errors.append(f'{file.relative_to(root)}: missing {url}')
assert not errors,'\n'.join(errors)
print(f'PASS: all {len(list(root.rglob("*.html")))} pages have one H1, image alt text, and valid local links/assets.')
