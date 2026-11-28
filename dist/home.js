/* Homepage discovery and service enquiry flows. Shared data lives in app.js. */
(() => {
  const form = document.querySelector('#holiday-search');
  if (!form) return;

  const serviceConfig = {
    holidays: ['Find your perfect holiday', 'Handpicked journeys across India', 'SEARCH HOLIDAYS'],
    hotels: ['Find a stay that feels like you', 'Hotel assistance with a personalized quotation', 'PLAN MY STAY'],
    transport: ['Make the journey part of the holiday', 'Request private transport and airport transfers', 'PLAN MY TRANSFER'],
    guides: ['See a place through local eyes', 'Request a guide for your destination and dates', 'FIND A LOCAL GUIDE'],
    custom: ['Let’s create your kind of holiday', 'Your destinations, your pace, your preferences', 'BUILD MY TRIP']
  };
  const tabs = [...document.querySelectorAll('[data-service]')];
  let service = 'holidays';
  function selectService(tab) {
    service = tab.dataset.service;
    tabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    document.querySelector('#travel-search-panel').setAttribute('aria-labelledby', tab.id);
    const [heading, helper, button] = serviceConfig[service];
    document.querySelector('#search-heading').textContent = heading;
    document.querySelector('#search-helper').textContent = helper;
    document.querySelector('#search-button-label').textContent = button;
    form.action = service === 'holidays' ? '/tours/' : '/plan-your-trip/';
    form.elements.destination.required = service !== 'holidays';
    document.querySelector('#destination-hint').textContent = service === 'holidays' ? 'Where do you want to go?' : 'Select your destination to continue';
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectService(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      selectService(tabs[next]);
      tabs[next].focus();
    });
  });

  const today = new Date();
  form.elements.date.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  document.querySelectorAll('[data-destination]').forEach(button => {
    button.addEventListener('click', () => {
      form.elements.destination.value = button.dataset.destination;
      form.elements.destination.focus();
    });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const preferences = Object.fromEntries(new FormData(form));
    preferences.service = service;
    try { sessionStorage.setItem('travoran-trip-preferences', JSON.stringify(preferences)); } catch {}
    const query = new URLSearchParams(preferences);
    location.assign(`${service === 'holidays' ? '/tours/' : '/plan-your-trip/'}?${query}`);
  });

  const destinationOrder = ['shimla', 'manali', 'kashmir', 'goa', 'kerala', 'rajasthan'];
  document.querySelector('#home-destinations').innerHTML = destinationOrder.map(key => {
    const destination = destinations.find(item => item[2] === key);
    return `<a class="destination-tile" href="/destinations/${slug(destination[0])}/"><div><img src="${photo(images[key])}" alt="${escapeHTML(destination[0])}" loading="lazy" width="300" height="360"></div><h3>${destination[0]}</h3><small>${destination[1]}</small></a>`;
  }).join('');

  function renderTrips(filter) {
    const indices = tours.map((tour, index) => ({tour, index})).filter(({tour}) => filter === 'all' || packageDetails[tour[4]].category === filter).sort((a,b) => packageRank(a.tour)-packageRank(b.tour)).map(({index}) => index);
    document.querySelector('#home-packages').innerHTML = indices.map(index => tourCard(tours[index], index)).join('');
    document.querySelector('#home-trip-count').textContent = `${indices.length} journeys to explore`;
    document.querySelectorAll('[data-trip-filter]').forEach(button => {
      const active = button.dataset.tripFilter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }
  document.querySelectorAll('[data-trip-filter]').forEach(button => button.addEventListener('click', () => renderTrips(button.dataset.tripFilter)));
  renderTrips('all');
})();
