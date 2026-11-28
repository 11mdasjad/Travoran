const photo=(id,w=600)=>`/assets/${id}.jpg`;
const images={
  "delhi": "photo-1587474260584-136574528ed5",
  "agra": "photo-1564507592333-c60657eea523",
  "jaipur": "photo-1599661046827-dacff0c0f09a",
  "rajasthan": "photo-1477587458883-47145ed94245",
  "varanasi": "photo-1561359313-0639aad49ca6",
  "kerala": "photo-1602216056096-3b40cc0c9944",
  "kashmir": "photo-1595815771614-ade9d652a65d",
  "goa": "photo-1512343879784-a960bf40e7f2",
  "mountain": "photo-1464822759023-fed622ff2c3b",
  "tiger": "photo-1561731216-c3a4d99437d5",
  "hike": "photo-1551632811-561732d1e306",
  "hotel": "photo-1571896349842-33c89424de2d",
  "family": "photo-1511895426328-dc8714191300",
  "couple": "photo-1516589178581-6cd7833ae3b2",
  "food": "photo-1505253758473-96b7015fcd40",
  "shimla": "shimla-tara-devi",
  "manali": "manali-hadimba",
  "himachal": "shimla-tara-devi"
};
const destinations=[
  [
    "Delhi",
    "History & Modernity",
    "delhi",
    "Explore the lanes of Old Delhi, Mughal landmarks, leafy avenues, and the lively markets of India’s capital.",
    [
      "Humayun’s Tomb",
      "Old Delhi",
      "India Gate"
    ]
  ],
  [
    "Agra",
    "The Taj Mahal",
    "agra",
    "Discover exquisite Mughal architecture and the enduring beauty of the Taj Mahal beside the Yamuna.",
    [
      "Taj Mahal",
      "Agra Fort",
      "Local craft workshops"
    ]
  ],
  [
    "Jaipur",
    "Royal Heritage",
    "jaipur",
    "Step into the Pink City, where ornate palaces, hilltop forts, and colorful bazaars tell Rajasthan’s stories.",
    [
      "Amber Fort",
      "Hawa Mahal",
      "City Palace"
    ]
  ],
  [
    "Rajasthan",
    "Colors of Culture",
    "rajasthan",
    "A journey through royal cities, desert landscapes, traditional crafts, and beautiful lakeside palaces.",
    [
      "Jaipur",
      "Jodhpur",
      "Udaipur"
    ]
  ],
  [
    "Varanasi",
    "Spiritual Journey",
    "varanasi",
    "Experience the riverside ghats, historic lanes, and spiritual traditions of one of India’s oldest cities.",
    [
      "Ganges ghats",
      "Old city walks",
      "Sarnath"
    ]
  ],
  [
    "Kerala",
    "Backwaters & Nature",
    "kerala",
    "Slow down amid tranquil waterways, tea-covered hills, tropical landscapes, and regional cuisine.",
    [
      "Alleppey backwaters",
      "Munnar tea gardens",
      "Kochi"
    ]
  ],
  [
    "Kashmir",
    "Heaven on Earth",
    "kashmir",
    "Discover mountain-framed lakes, alpine valleys, and the quiet beauty of the Himalayan landscape.",
    [
      "Srinagar",
      "Dal Lake",
      "Pahalgam"
    ]
  ],
  [
    "Goa",
    "Beaches & Beyond",
    "goa",
    "Explore palm-lined shores, Portuguese-influenced architecture, coastal food, and relaxed village life.",
    [
      "Coastal villages",
      "Old Goa",
      "Beach time"
    ]
  ],
  [
    "Shimla",
    "Hill Towns & Heritage",
    "shimla",
    "Make time for the Ridge, Mall Road and forested hills, with a day out to Kufri and unhurried evenings in Shimla.",
    [
      "The Ridge & Mall Road",
      "Kufri excursion",
      "Tara Devi Temple"
    ]
  ],
  [
    "Manali",
    "Valleys & Mountain Escapes",
    "manali",
    "Discover Manali’s cedar forests, Hadimba Temple and nearby valleys. Combine local sightseeing with Solang Valley and a heritage outing to Naggar.",
    [
      "Hadimba Temple",
      "Solang Valley",
      "Naggar heritage"
    ]
  ]
];
const tours=[
  [
    "Golden Triangle Tour",
    6,
    "Delhi · Agra · Jaipur",
    "Explore India’s most iconic destinations with rich history and vibrant culture.",
    "agra",
    [
      "Arrive in Delhi; settle in and explore at your own pace.",
      "Discover Old and New Delhi.",
      "Travel to Agra and explore its Mughal heritage.",
      "Visit the Taj Mahal; continue toward Jaipur.",
      "Explore Amber Fort and the Pink City.",
      "Return to Delhi for your onward journey."
    ]
  ],
  [
    "Royal Rajasthan Tour",
    8,
    "Jaipur · Jodhpur · Udaipur",
    "Experience the royal heritage, majestic forts and colorful traditions.",
    "rajasthan",
    [
      "Arrive in Jaipur.",
      "Explore Jaipur’s palaces and bazaars.",
      "Discover Amber and local craft traditions.",
      "Travel to Jodhpur.",
      "Explore Mehrangarh and the old city.",
      "Continue to Udaipur.",
      "Enjoy Udaipur’s lakes and palaces.",
      "Depart from Udaipur."
    ]
  ],
  [
    "Spiritual Varanasi Experience",
    4,
    "Varanasi · Sarnath",
    "A soulful journey through spiritual heritage and timeless traditions.",
    "varanasi",
    [
      "Arrive in Varanasi.",
      "Explore the riverside ghats and old city.",
      "Discover Sarnath and local craft traditions.",
      "Enjoy a relaxed morning before departure."
    ]
  ],
  [
    "Kerala Backwaters Escape",
    6,
    "Kochi · Alleppey · Munnar",
    "Serene backwaters, lush greenery and a refreshing retreat.",
    "kerala",
    [
      "Arrive in Kochi.",
      "Discover historic Fort Kochi.",
      "Travel to Munnar’s green hills.",
      "Explore the tea country.",
      "Continue to Alleppey’s backwaters.",
      "Return to Kochi for departure."
    ]
  ],
  [
    "Himalayan Adventure",
    7,
    "Shimla · Manali · Dharamshala",
    "Majestic mountains, adventure activities and breathtaking views.",
    "mountain",
    [
      "Arrive in Shimla.",
      "Explore Shimla at a relaxed pace.",
      "Travel through mountain scenery to Manali.",
      "Discover Manali and nearby valleys.",
      "Enjoy a flexible day in the mountains.",
      "Continue toward Dharamshala.",
      "Explore locally before your onward journey."
    ]
  ],
  [
    "Shimla & Kufri Holiday",
    4,
    "Chandigarh · Shimla · Kufri · Chandigarh",
    "A relaxed hill break with Shimla’s heritage walks, a Kufri outing and private transfers from Chandigarh.",
    "shimla",
    [
      "Chandigarh to Shimla — Meet your driver in Chandigarh and travel to Shimla. Check in and rest; enjoy a short local walk if arrival time permits.",
      "Shimla heritage & local sights — Explore the Ridge, Christ Church surroundings and Mall Road on foot. Leave time for cafes and local shopping.",
      "Kufri excursion — Drive to Kufri for hill views and a relaxed outing, subject to road conditions. Optional activities are paid separately; return to Shimla.",
      "Shimla to Chandigarh — Breakfast, check-out and return transfer to Chandigarh. Plan your onward departure with enough time for the hill-road journey."
    ]
  ],
  [
    "Manali & Solang Valley Escape",
    5,
    "Chandigarh · Manali · Solang Valley · Naggar · Chandigarh",
    "A mountain holiday balancing a Solang Valley outing, Manali’s local sights and Naggar’s heritage with time to unwind.",
    "manali",
    [
      "Chandigarh to Manali — Begin early for the full-day road transfer. Check in at your Manali hotel and rest after the journey.",
      "Manali local discovery — Visit Hadimba Temple and explore Old Manali and the local market. Keep the afternoon flexible for a cafe stop or a gentle walk.",
      "Solang Valley excursion — Head to Solang Valley if roads are accessible. Enjoy the views; adventure activities and any special local transport cost extra.",
      "Naggar & valley views — Take a day outing to Naggar for heritage and valley scenery. Return to Manali for your final evening.",
      "Manali to Chandigarh — Check out after an early breakfast and begin the full-day return transfer. Arrange a late onward departure or an extra night separately."
    ]
  ],
  [
    "Shimla Manali Holiday",
    7,
    "Chandigarh · Shimla · Kufri · Manali · Solang Valley · Chandigarh",
    "Two favourite hill destinations in one private journey, with six hotel nights and dedicated days for Kufri, Manali and Solang Valley.",
    "himachal",
    [
      "Chandigarh to Shimla — Meet your driver and transfer to Shimla. Check in and enjoy an easy evening after the journey.",
      "Kufri & Shimla — Visit Kufri, subject to road conditions, then return for a walk around the Ridge and Mall Road. Overnight in Shimla.",
      "Shimla to Manali — Set aside the day for the scenic road transfer. Take rest stops en route and check in at your Manali hotel.",
      "Manali local sights — Discover Hadimba Temple, Old Manali and the local market, with time to explore at your own pace.",
      "Solang Valley day trip — Enjoy a valley excursion when accessible. Optional adventure activities and special local vehicles are charged separately.",
      "Naggar & a relaxed afternoon — Explore Naggar’s heritage and valley views, then return to Manali for a leisurely final evening.",
      "Manali to Chandigarh — Start early for the full-day return transfer. Allow generous time before your onward travel."
    ]
  ],
  [
    "Kashmir Valley Holiday",
    6,
    "Srinagar · Gulmarg · Pahalgam · Srinagar",
    "A Kashmir journey through lakeside Srinagar, a Gulmarg day excursion and two restful nights in Pahalgam.",
    "kashmir",
    [
      "Arrive in Srinagar — Airport pickup and hotel check-in. Settle in with a relaxed evening by Dal Lake; a shikara ride can be quoted as an extra.",
      "Gulmarg excursion — Travel to Gulmarg for mountain scenery, subject to local access. Gondola tickets and special local transport are extra; return to Srinagar.",
      "Srinagar to Pahalgam — Check out and travel to Pahalgam. Check in and spend the afternoon at a relaxed pace near the town.",
      "Pahalgam at your pace — Enjoy local scenery and leisure time. Optional valley outings require separate confirmation, entry fees and any required local vehicle.",
      "Return to Srinagar — Travel back to Srinagar and visit a Mughal garden if timing allows. Entry tickets are extra. Overnight in Srinagar.",
      "Srinagar departure — Breakfast and check-out, followed by an airport transfer arranged around your confirmed flight time."
    ]
  ],
  [
    "Goa Beach & Heritage Holiday",
    5,
    "Goa · North Goa · Panaji · Old Goa · South Goa",
    "A coastal break with beach time, North Goa sightseeing and the heritage of Panaji and Old Goa, based at one comfortable hotel.",
    "goa",
    [
      "Arrive in Goa — Pickup at your confirmed Goa airport or railway station and transfer to your hotel. Enjoy a relaxed evening nearby.",
      "North Goa coast — Visit Fort Aguada and selected North Goa beaches. Enjoy time by the coast; water sports and entry tickets are extra.",
      "Panaji & Old Goa — Explore Panaji’s heritage streets and the churches of Old Goa, allowing time for local food and independent browsing.",
      "South Goa or leisure — Choose a planned South Goa coastal outing or a relaxed hotel day before the quotation is finalized. Optional cruises and activities cost extra.",
      "Departure from Goa — Breakfast, check-out and transfer to your confirmed Goa airport or railway station."
    ]
  ]
];
const experiences=[['Cultural & Heritage','Monuments, forts and traditions','rajasthan'],['Spiritual & Pilgrimage','Sacred sites and soulful journeys','varanasi'],['Wildlife & Nature','National parks and natural wonders','tiger'],['Adventure & Trekking','Mountains, trails and outdoor thrills','hike'],['Luxury Escapes','Beautiful stays and relaxed experiences','hotel'],['Family Holidays','Time together for all ages','family'],['Honeymoon Getaways','Romantic destinations and memories','couple'],['Culinary Experiences','Local flavors and food trails','food']];
const stories=[['Best Time to Visit Rajasthan','Travel Guide','1 min read','rajasthan','Planning Rajasthan around your interests','Start with the places you most want to experience: Jaipur’s architecture, Jodhpur’s old town, Udaipur’s lakes, or the desert. Build in time between cities so travel days feel unhurried. Before confirming dates, check local weather, festivals, opening days, and conditions with your travel coordinator.'],['Top 10 Things to Do in Kerala','Destination Guide','1 min read','kerala','A slower journey through Kerala','Explore Fort Kochi, discover regional food, walk through tea country, photograph hill landscapes, spend time beside the backwaters, visit local markets, browse craft studios, enjoy a coastal afternoon, learn about regional traditions, and leave a day open for discoveries. Choose a few experiences rather than rushing through them all.'],['A Complete Guide to Varanasi','Travel Guide','1 min read','varanasi','Exploring Varanasi thoughtfully','Allow time for the ghats, old city lanes, local craft traditions, and a visit to Sarnath. Ask permission before photographing people or ceremonies, dress respectfully at religious sites, and arrange local guidance for a richer understanding of the city. Confirm any boat outing based on current river conditions.'],['Himalayan Trekking Guide','Adventure','1 min read','hike','Choose the journey that suits you','Select walks according to your experience and fitness, and discuss the route, altitude, weather, equipment, and emergency arrangements with a qualified local operator. Leave flexible days in your itinerary. Mountain conditions can change, so confirm current access before setting out.'],['Travel Tips for First Time Travelers','Travel Tips','1 min read','couple','Make space for the unexpected','Keep your first journey focused on a few destinations. Allow rest after arrival, save copies of essential documents, and confirm transport and accommodation details before departure. Share dietary needs and accessibility requirements early so your itinerary can be planned around them.']];
// Illustrative planning estimates in INR, not supplier-confirmed selling rates.
// Keep pricing here so homepage cards and generated itinerary pages stay in sync.
const packageDetails = {
  "agra": {
    "price": 24999,
    "theme": "Culture & heritage",
    "highlight": "Three iconic cities, one unforgettable journey",
    "highlights": [
      "Taj Mahal & Agra Fort",
      "Old Delhi & the Pink City"
    ],
    "stay": "5 nights in comfortable hotels",
    "category": "heritage",
    "styles": [
      "Cultural & Heritage",
      "Family Holidays"
    ],
    "start": "Delhi",
    "end": "Delhi",
    "overnights": [
      [
        "Delhi",
        2
      ],
      [
        "Agra",
        1
      ],
      [
        "Jaipur",
        2
      ]
    ],
    "notes": []
  },
  "rajasthan": {
    "price": 34999,
    "theme": "Royal escapes",
    "highlight": "Palaces, blue lanes and lakeside evenings",
    "highlights": [
      "Jaipur & Mehrangarh Fort",
      "Udaipur’s lakes and palaces"
    ],
    "stay": "7 nights in comfortable hotels",
    "category": "heritage",
    "styles": [
      "Cultural & Heritage",
      "Family Holidays",
      "Luxury Escapes"
    ],
    "start": "Jaipur",
    "end": "Udaipur",
    "overnights": [
      [
        "Jaipur",
        3
      ],
      [
        "Jodhpur",
        2
      ],
      [
        "Udaipur",
        2
      ]
    ],
    "notes": []
  },
  "varanasi": {
    "price": 12999,
    "theme": "Spiritual escapes",
    "highlight": "Slow mornings and timeless riverside rituals",
    "highlights": [
      "Ganges ghats & old city walks",
      "Sarnath heritage excursion"
    ],
    "stay": "3 nights in a comfortable hotel",
    "category": "spiritual",
    "styles": [
      "Spiritual & Pilgrimage",
      "Cultural & Heritage"
    ],
    "start": "Varanasi",
    "end": "Varanasi",
    "overnights": [
      [
        "Varanasi",
        3
      ]
    ],
    "notes": []
  },
  "kerala": {
    "price": 27999,
    "theme": "Nature & relaxation",
    "highlight": "Tea country meets the peaceful backwaters",
    "highlights": [
      "Munnar tea gardens",
      "Fort Kochi & Alleppey backwaters"
    ],
    "stay": "5 nights in comfortable hotels",
    "category": "nature",
    "styles": [
      "Family Holidays",
      "Luxury Escapes"
    ],
    "start": "Kochi",
    "end": "Kochi",
    "overnights": [
      [
        "Kochi",
        2
      ],
      [
        "Munnar",
        2
      ],
      [
        "Alleppey",
        1
      ]
    ],
    "notes": []
  },
  "mountain": {
    "price": 29999,
    "theme": "Mountain escapes",
    "highlight": "Fresh mountain air and days at your own pace",
    "highlights": [
      "Shimla & Manali valleys",
      "Dharamshala local discoveries"
    ],
    "stay": "6 nights in comfortable hotels",
    "category": "nature",
    "styles": [
      "Adventure & Trekking",
      "Family Holidays"
    ],
    "start": "Shimla",
    "end": "Dharamshala",
    "overnights": [
      [
        "Shimla",
        2
      ],
      [
        "Manali",
        3
      ],
      [
        "Dharamshala",
        1
      ]
    ],
    "notes": []
  },
  "shimla": {
    "price": 15999,
    "theme": "Hill station getaway",
    "highlight": "Heritage walks, cedar hills and a Kufri day out",
    "highlights": [
      "The Ridge & Mall Road",
      "Kufri hill excursion"
    ],
    "stay": "3 nights in a comfortable Shimla hotel",
    "category": "nature",
    "styles": [
      "Family Holidays"
    ],
    "start": "Chandigarh",
    "end": "Chandigarh",
    "overnights": [
      [
        "Shimla",
        3
      ]
    ],
    "notes": [
      "Hill excursions depend on road access and weather. Snowfall is not guaranteed; special vehicles and optional activities are quoted separately."
    ],
    "extras": [
      "Kufri activity fees, pony rides and any special local vehicle"
    ]
  },
  "manali": {
    "price": 18999,
    "theme": "Mountain escapes",
    "highlight": "Cedar forests, Solang views and valley discoveries",
    "highlights": [
      "Hadimba Temple & Old Manali",
      "Solang Valley & Naggar"
    ],
    "stay": "4 nights in a comfortable Manali hotel",
    "category": "nature",
    "styles": [
      "Adventure & Trekking",
      "Family Holidays"
    ],
    "start": "Chandigarh",
    "end": "Chandigarh",
    "overnights": [
      [
        "Manali",
        4
      ]
    ],
    "notes": [
      "Hill excursions depend on road access and weather. Snowfall is not guaranteed; special vehicles and optional activities are quoted separately.",
      "Rohtang Pass and Atal Tunnel excursions are not part of this itinerary. Ask for a separate quote and current access requirements."
    ],
    "extras": [
      "Adventure activities, permits and any snow or local vehicle charges"
    ]
  },
  "himachal": {
    "price": 27999,
    "theme": "Himachal favourites",
    "highlight": "Shimla’s charm and Manali’s valleys in one holiday",
    "highlights": [
      "Shimla & Kufri sightseeing",
      "Manali, Solang Valley & Naggar"
    ],
    "stay": "2 nights in Shimla and 4 nights in Manali",
    "category": "nature",
    "styles": [
      "Adventure & Trekking",
      "Family Holidays"
    ],
    "start": "Chandigarh",
    "end": "Chandigarh",
    "overnights": [
      [
        "Shimla",
        2
      ],
      [
        "Manali",
        4
      ]
    ],
    "notes": [
      "Hill excursions depend on road access and weather. Snowfall is not guaranteed; special vehicles and optional activities are quoted separately.",
      "The Shimla–Manali and Manali–Chandigarh drives occupy most of a day. Rohtang Pass and Atal Tunnel are not included."
    ],
    "extras": [
      "Adventure activities, permits and any snow or local vehicle charges"
    ]
  },
  "kashmir": {
    "price": 32999,
    "theme": "Lakes & valleys",
    "highlight": "Dal Lake evenings and beautiful mountain valleys",
    "highlights": [
      "Srinagar & Gulmarg excursion",
      "Two nights in Pahalgam"
    ],
    "stay": "3 nights in Srinagar and 2 nights in Pahalgam",
    "category": "nature",
    "styles": [
      "Family Holidays",
      "Luxury Escapes"
    ],
    "start": "Srinagar airport",
    "end": "Srinagar airport",
    "overnights": [
      [
        "Srinagar",
        3
      ],
      [
        "Pahalgam",
        2
      ]
    ],
    "notes": [
      "Excursions depend on current local access, weather and availability. Confirm the final route before booking.",
      "Gulmarg Gondola, shikara rides, houseboat upgrades and Pahalgam valley outings are optional extras."
    ],
    "extras": [
      "Gondola tickets, shikara rides and locally required sightseeing or snow vehicles"
    ]
  },
  "goa": {
    "price": 17999,
    "theme": "Beach & heritage",
    "highlight": "Coastal mornings, colourful lanes and easy evenings",
    "highlights": [
      "North Goa beaches & Fort Aguada",
      "Panaji & Old Goa heritage"
    ],
    "stay": "4 nights in a comfortable Goa hotel",
    "category": "beach",
    "styles": [
      "Family Holidays",
      "Cultural & Heritage",
      "Luxury Escapes"
    ],
    "start": "Confirmed Goa airport / station",
    "end": "Confirmed Goa airport / station",
    "overnights": [
      [
        "Goa",
        4
      ]
    ],
    "notes": [
      "Confirm your airport or station and hotel area when requesting a quote. Transfers and sightseeing are scheduled, not a vehicle at disposal.",
      "Water sports and cruises are optional, subject to local operating conditions and separate charges."
    ],
    "extras": [
      "Water sports, cruises and additional unscheduled transfers"
    ]
  }
};
const featuredPackageKeys = ['shimla', 'manali', 'kashmir', 'himachal', 'goa', 'kerala', 'agra', 'rajasthan', 'varanasi', 'mountain'];
const packageRank = t => { const rank=featuredPackageKeys.indexOf(t[4]); return rank<0?featuredPackageKeys.length:rank; };
const formatINR = amount => '₹' + Number(amount).toLocaleString('en-IN');
const packagePriceNote = 'Illustrative estimate per adult on twin sharing for 2 adults. Flights, taxes and optional activities extra. Final quote depends on dates, stays and availability.';
const packageInclusions = t => [packageDetails[t[4]].stay + ' on twin sharing', 'Daily breakfast at the hotel', 'Private vehicle for the planned route', 'Sightseeing transfers as per itinerary'];
const packageExclusions = ['Flights, trains and travel to the starting city', 'Taxes, monument tickets and local guide fees', 'Lunch, dinner and personal expenses', 'Optional activities, boat rides and travel insurance'];
const packageExclusionsFor = t => [...packageExclusions, ...(packageDetails[t[4]].extras || [])];
const packageEnquiryURL = t => '/plan-your-trip/?' + new URLSearchParams({destination:t[2], package:t[0], service:'holidays'});
const $=s=>document.querySelector(s);
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const escapeHTML=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let favorites=[];try{const saved=JSON.parse(localStorage.getItem('travoran-favorites')||'[]');if(Array.isArray(saved))favorites=saved.filter(i=>Number.isInteger(i)&&tours[i]);}catch{}
function imageCard(name,sub,key,href){return `<a class="image-card" href="${href}"><img src="${photo(images[key])}" alt="${escapeHTML(name)}" loading="lazy" width="600" height="440"><span class="caption"><b>${name}</b><small>${sub}</small><span class="arrow">↗</span></span></a>`}
function tourCard(t,i){
  const detail = packageDetails[t[4]];
  const href = `/tours/${slug(t[0])}/`;
  return `<article class="package"><a class="package-photo" href="${href}"><img src="${photo(images[t[4]])}" alt="${t[0]}" loading="lazy" width="600" height="400"><span class="package-theme">${detail.theme}</span><span class="package-duration">${t[1]-1} nights / ${t[1]} days</span></a><button class="favorite" data-favorite="${i}" aria-label="Save ${t[0]}" aria-pressed="${favorites.includes(i)}">${favorites.includes(i)?'♥':'♡'}</button><div class="package-body"><div class="meta">PRIVATE &amp; CUSTOMIZABLE</div><h3><a href="${href}">${t[0]}</a></h3><div class="tour-route">${t[2]}</div><p class="package-description">${detail.highlight}.</p><ul class="package-highlights">${detail.highlights.map(item=>`<li>${item}</li>`).join('')}</ul><div class="package-inclusions" aria-label="Services assumed in this estimate"><span>Hotel stay</span><span>Breakfast</span><span>Transfers</span><span>Sightseeing</span></div><div class="package-price"><span>Indicative starting price</span><div><strong>${formatINR(detail.price)}</strong><span> / person</span></div><small>Twin sharing · flights &amp; taxes extra</small></div><div class="package-actions"><a href="${href}" aria-label="View details for ${t[0]}">View details</a><a class="gold" href="${packageEnquiryURL(t)}" aria-label="Get a quote for ${t[0]}">Get a quote</a></div></div></article>`;
}
if($('#destinations-grid'))$('#destinations-grid').innerHTML=destinations.slice(0,4).map(d=>imageCard(...d.slice(0,3),'/destinations/'+slug(d[0])+'/')).join('');
if($('#destination'))$('#destination').innerHTML+=destinations.map(d=>`<option>${d[0]}</option>`).join('');
if($('#packages-grid'))$('#packages-grid').innerHTML=tours.slice(0,3).map(tourCard).join('');
if($('#experiences-grid'))$('#experiences-grid').innerHTML=experiences.slice(0,4).map(d=>imageCard(...d,'/experiences/'+slug(d[0])+'/')).join('');
if($('#stories-grid'))$('#stories-grid').innerHTML=stories.slice(0,3).map(s=>`<a class="story" href="/guides/${slug(s[0])}/"><img src="${photo(images[s[3]])}" alt="${s[0]}" loading="lazy" width="600" height="400"><div><small>${s[1]}</small><h3>${s[0]}</h3><span>Read the guide</span></div></a>`).join('');
if($('#year'))$('#year').textContent=new Date().getFullYear();
const current=location.pathname;
document.querySelectorAll('nav a').forEach(a=>{const route=a.getAttribute('href');const active=route==='/'?current==='/':current.startsWith(route);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');});
const menuButton=$('.menu'), siteNav=$('#site-nav');
function setMenuOpen(open){siteNav?.classList.toggle('open',open);menuButton?.setAttribute('aria-expanded',String(open));menuButton?.setAttribute('aria-label',open?'Close navigation':'Open navigation');}
menuButton?.addEventListener('click',()=>setMenuOpen(!siteNav?.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&siteNav?.classList.contains('open')){setMenuOpen(false);menuButton?.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.travel-header')||e.target.closest('#site-nav a'))setMenuOpen(false);});
window.matchMedia('(min-width: 961px)').addEventListener('change',e=>{if(e.matches)setMenuOpen(false);});
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2400);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-favorite]');if(b){const i=Number(b.dataset.favorite);favorites=favorites.includes(i)?favorites.filter(x=>x!==i):[...favorites,i];try{localStorage.setItem('travoran-favorites',JSON.stringify(favorites));}catch{}b.setAttribute('aria-pressed',favorites.includes(i));b.textContent=favorites.includes(i)?'♥':'♡';toast(favorites.includes(i)?'Saved to your journeys':'Removed from saved journeys');}
 const filter=e.target.closest('[data-gallery-filter]');if(filter){document.querySelectorAll('[data-gallery-filter]').forEach(x=>{x.classList.toggle('selected',x===filter);x.setAttribute('aria-pressed',x===filter);});}
});
if($('#saved-journeys'))$('#saved-journeys').innerHTML=favorites.length?`<div class="package-grid">${favorites.map(i=>tourCard(tours[i],i)).join('')}</div>`:'<div class="empty-state"><span>♡</span><h2>Your next journey is waiting.</h2><p>Save a tour with the heart button to keep your favorite ideas together.</p><a class="gold" href="/tours/">Explore Tours →</a></div>';
const params=new URLSearchParams(location.search);
if ($('#tour-list')) {
  const filter = $('#tour-destination');
  filter.value = params.get('destination') || '';
  const requestedStyle = params.get('style');
  const style = Object.values(packageDetails).some(detail => detail.styles.includes(requestedStyle)) ? requestedStyle : null;
  const budget = $('#tour-budget');
  const sort = $('#tour-sort');
  function update() {
    const term = filter.value.toLowerCase();
    const matches = tours.map((t, i) => ({t, i})).filter(({t}) =>
      (!term || t.join(' ').toLowerCase().includes(term)) && (!style || packageDetails[t[4]].styles.includes(style)) && (!budget.value || packageDetails[t[4]].price <= Number(budget.value))
    );
    if (!sort.value || sort.value === 'recommended') matches.sort((a,b) => packageRank(a.t)-packageRank(b.t));
    if (sort.value === 'price-low') matches.sort((a,b) => packageDetails[a.t[4]].price - packageDetails[b.t[4]].price);
    if (sort.value === 'price-high') matches.sort((a,b) => packageDetails[b.t[4]].price - packageDetails[a.t[4]].price);
    if (sort.value === 'duration') matches.sort((a,b) => a.t[1] - b.t[1]);
    $('#tour-list').innerHTML = matches.map(({t, i}) => tourCard(t, i)).join('') ||
      '<div class="empty-state"><h2>A journey made just for you.</h2><p>There is no suggested package for this selection yet. Create a custom trip request instead.</p><a class="gold" href="/plan-your-trip/?destination=' + encodeURIComponent(filter.value) + '">Customize My Trip</a></div>';
    $('#result-count').textContent = matches.length + (matches.length === 1 ? ' suggested journey' : ' suggested journeys') + (style ? ' · ' + params.get('style') : '');
    try {
      const preferences = JSON.parse(sessionStorage.getItem('travoran-trip-preferences') || '{}');
      if (preferences && typeof preferences === 'object' && !Array.isArray(preferences)) {
        preferences.destination = filter.value;
        sessionStorage.setItem('travoran-trip-preferences', JSON.stringify(preferences));
      }
    } catch {}
  }
  [filter, budget, sort].forEach(control => control.addEventListener('change', update));
  update();
}
if($('#site-search')){const items=[...destinations.map(d=>[d[0],d[3],'/destinations/'+slug(d[0])+'/']),...tours.map(t=>[t[0],t[3],'/tours/'+slug(t[0])+'/']),...experiences.map(x=>[x[0],x[1],'/experiences/'+slug(x[0])+'/']),...stories.map(x=>[x[0],x[4],'/guides/'+slug(x[0])+'/'])];const input=$('#site-search');function search(){const q=input.value.trim().toLowerCase();const matches=q?items.filter(x=>x.join(' ').toLowerCase().includes(q)):[];$('#search-results').innerHTML=q?(matches.length?matches.map(x=>`<a class="search-result" href="${x[2]}"><h2>${x[0]} <span>→</span></h2><p>${x[1]}</p></a>`).join(''):'<p class="empty-state">No matching journeys. Try a destination, tour name, or experience.</p>'):'<p class="search-hint">Try “Kerala”, “heritage”, or “Golden Triangle”.</p>';$('#search-count').textContent=q?matches.length+' results':'';}input.value=params.get('q')||'';input.addEventListener('input',search);search();}
const planner=$('#trip-planner');if(planner){const dest=planner.elements.destination;dest.value=params.get('destination')||'';const date=planner.elements.date;const now=new Date();date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');let step=1;const sections=[...planner.querySelectorAll('fieldset')];function showStep(n){step=n;sections.forEach((s,i)=>s.hidden=i!==n-1);document.querySelectorAll('[data-step]').forEach(x=>{x.classList.toggle('current',+x.dataset.step===n);x.classList.toggle('complete',+x.dataset.step<n);});$('#planner-status').textContent=`Step ${n} of 2`;sections[n-1].querySelector('input,select')?.focus();}$('#planner-next').addEventListener('click',()=>{for(const control of sections[0].querySelectorAll('input,select,textarea')){if(!control.reportValidity())return;}showStep(2);});$('#planner-back').addEventListener('click',()=>showStep(1));planner.addEventListener('submit',e=>{e.preventDefault();if(step!==2)return;for(const control of planner.querySelectorAll('input,select,textarea')){if(!control.checkValidity()){showStep(control.closest('fieldset')===sections[0]?1:2);control.reportValidity();return;}}const data=Object.fromEntries(new FormData(planner));const url=createWhatsAppLink(data);$('#whatsapp-reopen').href=url;$('#request-complete').hidden=false;location.assign(url);});}
// Carry the trip finder's preferences into the dedicated planner.
$('#finder')?.addEventListener('submit',e=>{try{sessionStorage.setItem('travoran-trip-preferences',JSON.stringify(Object.fromEntries(new FormData(e.target))));}catch{}});
if (planner) {
  let preferences = {};
  try {
    const stored = JSON.parse(sessionStorage.getItem('travoran-trip-preferences') || '{}');
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) preferences = stored;
  } catch {}
  for (const key of ['destination', 'date', 'travelers', 'style', 'service']) {
    if (params.has(key)) preferences[key] = params.get(key);
  }
  if (!planner.elements.destination.value) planner.elements.destination.value = preferences.destination || '';
  if (preferences.date && preferences.date >= planner.elements.date.min) planner.elements.date.value = preferences.date;
  if ([...planner.elements.travelers.options].some(option => option.value === preferences.travelers)) planner.elements.travelers.value = preferences.travelers;
  const requests = [];
  const serviceNames = {hotels: 'Hotel assistance', transport: 'Private transport / airport transfer', guides: 'Local tour guide', custom: 'Custom itinerary'};
  if (serviceNames[preferences.service]) requests.push('Requested service: ' + serviceNames[preferences.service]);
  if (preferences.style && preferences.style !== 'Any') requests.push('Preferred travel style: ' + preferences.style);
  const selectedPackage = tours.find(t => t[0] === params.get('package'));
  if (selectedPackage) {
    const detail = packageDetails[selectedPackage[4]];
    planner.elements.duration.value = selectedPackage[1] <= 6 ? '4–6 days' : '7–10 days';
    requests.unshift(`Package: ${selectedPackage[0]} (${selectedPackage[1]-1} nights / ${selectedPackage[1]} days). Website estimate: ${formatINR(detail.price)} per adult, twin sharing; flights and taxes extra. Please confirm the final quote and inclusions.`);
    const summary = document.createElement('div');
    summary.className = 'selected-package-summary';
    summary.textContent = `${selectedPackage[0]} · ${selectedPackage[1]-1} nights / ${selectedPackage[1]} days · Indicative ${formatINR(detail.price)} / person`;
    planner.before(summary);
  }
  planner.elements.requests.value = requests.join('\n');
  planner.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA' && !planner.querySelector('fieldset').hidden) {
      event.preventDefault();
      $('#planner-next').click();
    }
  });
}
// Paginate the image collection without loading a crowded wall of full-size photographs.
if($('#reference-gallery')){const cards=[...document.querySelectorAll('#reference-gallery [data-gallery-category]')];let category='all',limit=12;function updateGallery(){const matches=cards.filter(c=>category==='all'||c.dataset.galleryCategory===category);cards.forEach(c=>c.hidden=true);matches.slice(0,limit).forEach(c=>c.hidden=false);$('#gallery-result-count').textContent=`Showing ${Math.min(limit,matches.length)} of ${matches.length} photographs`;$('#gallery-load-more').hidden=limit>=matches.length;}document.querySelectorAll('[data-gallery-filter]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.galleryFilter;limit=12;updateGallery();}));$('#gallery-load-more').addEventListener('click',()=>{limit+=12;updateGallery();});updateGallery();}

$('#finder')?.addEventListener('submit',e=>{e.preventDefault();const details=Object.fromEntries(new FormData(e.target));location.assign(createWhatsAppLink(details));});
