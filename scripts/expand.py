from pathlib import Path
import re
p=Path('travoran/dist')
s=(p/'app.js').read_text()
s=s.replace('`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`','`/assets/${id}.jpg`')
s=s.replace("$('#destinations-grid').innerHTML=", "if($('#destinations-grid')) $('#destinations-grid').innerHTML=")
s=s.replace("$('#destination').innerHTML+=", "if($('#destination')) $('#destination').innerHTML+=")
s=s.replace("function renderTours(filter=''){", "function renderTours(filter=''){if(!$('#packages-grid'))return;")
s=s.replace("renderTours();$('#experiences-grid').innerHTML=", "renderTours();if($('#experiences-grid')) $('#experiences-grid').innerHTML=")
s=s.replace(";$('#stories-grid').innerHTML=", ";if($('#stories-grid')) $('#stories-grid').innerHTML=")
s=s.replace("$('#finder').addEventListener", "$('#finder')?.addEventListener")
s=s.replace("if(b.closest('nav'))$('nav').classList.remove('open')", "if(b.closest('nav')){$('nav').classList.remove('open');$('.menu')?.setAttribute('aria-expanded','false')}")
s=s.replace("function destination(i){", "function destination(i){location.href='/destinations/'+slug(destinations[i][0])+'/';return;")
s=s.replace("function tour(i){", "function tour(i){location.href='/tours/'+slug(tours[i][0])+'/';return;")
s=s.replace("if(b.hasAttribute('data-story')){let", "if(b.hasAttribute('data-story')){location.href='/guides/'+slug(stories[b.dataset.story][0])+'/';return;let")
s=s.replace("if(b.hasAttribute('data-info')){let", "if(b.hasAttribute('data-info')){location.href='/'+({services:'services',about:'about',faq:'faq',privacy:'privacy'}[b.dataset.info])+'/';return;let")
s=s.replace("if(b.hasAttribute('data-all')){let type=", "if(b.hasAttribute('data-all')){location.href='/'+({packages:'tours',destinations:'destinations',experiences:'experiences',stories:'guides'}[b.dataset.all])+'/';return;let type=")
s=s.replace("if(b.hasAttribute('data-search')){$('#destinations').scrollIntoView();$('[data-all=\"destinations\"]').click()}","if(b.hasAttribute('data-search'))location.href='/destinations/'")
s=s.replace("favorites=JSON.parse(localStorage.getItem('travoran-favorites')||'[]')", "favorites=JSON.parse(localStorage.getItem('travoran-favorites')||'[]');if(!Array.isArray(favorites))favorites=[]")
s+='''\nfunction slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
if(document.querySelector('#plan-page-start')){draft={destination:new URLSearchParams(location.search).get('destination')||''};document.querySelector('#plan-page-start').onclick=()=>plan()}
document.addEventListener('click', e=>{const filter=e.target.closest('[data-gallery-filter]');if(filter){document.querySelectorAll('[data-gallery-filter]').forEach(b=>{b.classList.toggle('selected',b===filter);b.setAttribute('aria-pressed',b===filter)});document.querySelectorAll('[data-gallery-category]').forEach(c=>c.hidden=filter.dataset.galleryFilter!=='all'&&c.dataset.galleryCategory!==filter.dataset.galleryFilter)}const item=e.target.closest('[data-gallery-photo]');if(item)open('<img class="gallery-large" src="'+item.querySelector('img').src+'" alt="'+escapeHTML(item.querySelector('img').alt)+'"><h2>'+escapeHTML(item.querySelector('img').alt)+'</h2>');});
if(document.querySelector('#saved-journeys')){const list=document.querySelector('#saved-journeys');list.innerHTML=favorites.length?favorites.filter(i=>tours[i]).map(i=>'<a class="saved-item" href="/tours/'+slug(tours[i][0])+'/"><img src="'+photo(images[tours[i][4]])+'" alt=""><div><h3>'+tours[i][0]+'</h3><p>'+tours[i][1]+' days · '+tours[i][2]+'</p></div><span>→</span></a>').join(''):'<p>No saved journeys yet. Tap a heart on a tour card to build your shortlist.</p><a class="gold" href="/#packages">Explore Journeys →</a>'}
'''
# Keep previous form choices on going back.
s=s.replace("<option>4–6 days</option><option>7–10 days</option><option>11–14 days</option><option>More than 14 days</option>","${['4–6 days','7–10 days','11–14 days','More than 14 days'].map(x=>`<option ${draft.duration===x?'selected':''}>${x}</option>`).join('')}")
s=s.replace("<option>Boutique / Comfortable</option><option>Luxury</option><option>Budget-friendly</option><option>Help me choose</option>","${['Boutique / Comfortable','Luxury','Budget-friendly','Help me choose'].map(x=>`<option ${draft.hotel===x?'selected':''}>${x}</option>`).join('')}")
s=s.replace('name="budget" placeholder=', 'name="budget" value="${escapeHTML(draft.budget)}" placeholder=')
(p/'app.js').write_text(s)
css=(p/'style.css').read_text()
css=re.sub(r'https://images.unsplash.com/(photo-[\w-]+)\?[^\)\']+',r'/assets/\1.jpg',css)
(p/'style.css').write_text(css)
html=(p/'index.html').read_text().replace('href="style.css"','href="/style.css"').replace('src="app.js"','src="/app.js"')
html=html.replace('href="#"','href="/"').replace('href="#destinations"','href="/#destinations"').replace('href="#packages"','href="/#packages"').replace('href="#experiences"','href="/#experiences"').replace('href="#stories"','href="/#stories"')
html=html.replace('<main>','<a class="skip-link" href="#main-content">Skip to content</a><main id="main-content">')
html=html.replace('<button data-info="privacy">Privacy</button>','<button data-info="privacy">Privacy</button><a href="/gallery/">Gallery</a><a href="/saved/">Saved Journeys</a>')
html=html.replace('<meta name="theme-color"', '<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color"')
(p/'index.html').write_text(html)
(p/'favicon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#103c2e"/><path d="m8 45 17-24 9 13 8-18 15 29M16 45l9-14 9 14" fill="none" stroke="#d9b875" stroke-width="3"/></svg>')
