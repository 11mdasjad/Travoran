import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {packagePDFData} from './package-pdf-data.mjs';
const app=fs.readFileSync(new URL('../dist/app.js',import.meta.url),'utf8');
const dataContext={URLSearchParams};vm.createContext(dataContext);
vm.runInContext(app.split('const $=')[0]+';this.data={tours,destinations,packageDetails,packageEnquiryURL}',dataContext);
const {tours,destinations,packageDetails,packageEnquiryURL}=dataContext.data;
assert.deepEqual(Array.from(tours.slice(0,5),t=>t[0]),['Golden Triangle Tour','Royal Rajasthan Tour','Spiritual Varanasi Experience','Kerala Backwaters Escape','Himalayan Adventure'],'Existing saved-tour indices must stay stable');
assert.equal(new Set(packagePDFData.map(t=>t.slug)).size,tours.length);
for(const t of tours){
 const details=packageDetails[t[4]];
 assert.equal(t[5].length,t[1],`${t[0]}: itinerary days`);
 assert.equal(details.overnights.reduce((n,stay)=>n+stay[1],0),t[1]-1,`${t[0]}: hotel nights`);
 assert.ok(details.price>0 && details.start && details.end);
 const url=new URL(packageEnquiryURL(t),'https://example.test');
 assert.equal(url.searchParams.get('package'),t[0]);
 assert.equal(url.searchParams.get('destination'),t[2]);
 assert.ok(packagePDFData.find(p=>p.name===t[0]).exclusions.length>=4);
}
function element(value='') {return {value,innerHTML:'',textContent:'',listeners:{},addEventListener(type,fn){this.listeners[type]=fn;},change(value){this.value=value;this.listeners.change?.();}};}
function listing(query=''){
 const nodes=Object.fromEntries(['tour-list','tour-destination','tour-budget','tour-sort','result-count'].map(id=>['#'+id,element()]));
 nodes['#tour-sort'].value='recommended';
 const context={URLSearchParams,location:{pathname:'/tours/',search:query},localStorage:{getItem:()=>null},sessionStorage:{getItem:()=>null,setItem(){}},document:{querySelector:s=>nodes[s]||null,querySelectorAll:()=>[],addEventListener(){}},window:{matchMedia:()=>({addEventListener(){}})}};
 vm.createContext(context);vm.runInContext(app,context);
 return nodes;
}
function names(nodes){return [...nodes['#tour-list'].innerHTML.matchAll(/<h3><a[^>]*>([^<]+)<\/a><\/h3>/g)].map(m=>m[1]);}
let nodes=listing();assert.equal(names(nodes).length,tours.length);assert.equal(names(nodes)[0],'Shimla & Kufri Holiday');
for(const destination of destinations){nodes=listing('?destination='+encodeURIComponent(destination[0]));assert.ok(names(nodes).length>0,`Missing package for ${destination[0]}`);}
nodes=listing('?destination=Kashmir');assert.deepEqual(names(nodes),['Kashmir Valley Holiday']);
nodes=listing('?destination=Goa');assert.deepEqual(names(nodes),['Goa Beach & Heritage Holiday']);
nodes=listing('?destination=Manali&style=Family%20Holidays');assert.equal(names(nodes).length,3);
nodes['#tour-budget'].change('20000');assert.deepEqual(names(nodes),['Manali & Solang Valley Escape']);
nodes['#tour-budget'].change('15000');assert.equal(names(nodes).length,0);assert.match(nodes['#tour-list'].innerHTML,/Customize My Trip/);
nodes=listing();nodes['#tour-sort'].change('price-low');
let prices=names(nodes).map(name=>packageDetails[tours.find(t=>t[0]===name)[4]].price);assert.deepEqual(prices,[...prices].sort((a,b)=>a-b));
nodes['#tour-sort'].change('price-high');prices=names(nodes).map(name=>packageDetails[tours.find(t=>t[0]===name)[4]].price);assert.deepEqual(prices,[...prices].sort((a,b)=>b-a));
nodes['#tour-sort'].change('duration');const days=names(nodes).map(name=>tours.find(t=>t[0]===name)[1]);assert.deepEqual(days,[...days].sort((a,b)=>a-b));
console.log(`PASS: ${tours.length} packages, ${destinations.length} destinations, hotel nights, itinerary days, stable favorites, enquiry links, combined filters and sorting.`);
// Execute the real homepage rendering and filter listeners with a minimal DOM.
{
 const nodes={};
 for(const id of ['holiday-search','home-destinations','home-packages','home-trip-count']) nodes['#'+id]=element();
 nodes['#holiday-search'].elements={date:{}};
 const buttons=['all','heritage','nature','beach','spiritual'].map(tripFilter=>({...element(),dataset:{tripFilter},classList:{toggle(){}},setAttribute(){}}));
 const context={...dataContext,URLSearchParams,Date,location:{},sessionStorage:{setItem(){}},document:{querySelector:s=>nodes[s]||null,querySelectorAll:s=>s==='[data-trip-filter]'?buttons:[]}};
 vm.createContext(context);
 vm.runInContext(app.split('const $=')[0]+";const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');const escapeHTML=s=>s;const tourCard=(t,i)=>`<article data-index=\"${i}\">${t[0]}</article>`;",context);
 vm.runInContext(fs.readFileSync(new URL('../dist/home.js',import.meta.url),'utf8'),context);
 assert.equal((nodes['#home-packages'].innerHTML.match(/<article/g)||[]).length,10);
 assert.ok(nodes['#home-destinations'].innerHTML.includes('/destinations/shimla/'));
 assert.ok(nodes['#home-destinations'].innerHTML.includes('/destinations/manali/'));
 for(const button of buttons){
  button.listeners.click();
  const count=(nodes['#home-packages'].innerHTML.match(/<article/g)||[]).length;
  assert.ok(count>0,button.dataset.tripFilter);
  assert.match(nodes['#home-trip-count'].textContent,new RegExp('^'+count+' journeys'));
  if(button.dataset.tripFilter==='beach') assert.match(nodes['#home-packages'].innerHTML,/Goa Beach/);
 }
 console.log('PASS: homepage shows all packages and each category updates cards and counts.');
}
