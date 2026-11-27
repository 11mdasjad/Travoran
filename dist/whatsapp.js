/* All enquiry links use the company number supplied by the site owner. */
const TRAVORUN_WHATSAPP_NUMBER = '917579021702';
function createWhatsAppLink(details = {}) {
  const fields = [
    ['name', 'Name'], ['email', 'Email'], ['country', 'Country'],
    ['phone', 'Phone / WhatsApp'], ['destination', 'Destination / experience'],
    ['date', 'Preferred date'], ['travelers', 'Travelers'], ['duration', 'Trip duration'],
    ['style', 'Travel style'], ['hotel', 'Hotel preference'], ['budget', 'Budget per person'],
    ['requests', 'Special requests']
  ];
  const lines = ['Hello TRAVORUN! I would like to plan a trip.', '', '*My travel enquiry*'];
  for (const [key, label] of fields) {
    const value = String(details[key] ?? '').trim();
    if (value && !(key === 'style' && value === 'Any')) lines.push(`${label}: ${value}`);
  }
  lines.push('', 'Please help me with a suitable itinerary, availability and quotation.');
  return `https://wa.me/${TRAVORUN_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
