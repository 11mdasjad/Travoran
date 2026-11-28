// Read the same package data used by the website without running browser code.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = fs.readFileSync(path.join(root, 'dist/app.js'), 'utf8');
const context = { URLSearchParams };
vm.createContext(context);
vm.runInContext(app.split('const $=')[0] + ';this.data={tours,packageDetails,packageInclusions,packageExclusionsFor,packagePriceNote};', context);
const { tours, packageDetails, packageInclusions, packageExclusionsFor, packagePriceNote } = context.data;
export const packagePDFData = tours.map((tour, index) => ({
  slug: tour[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  reference: `TRV-PKG-${String(index + 1).padStart(3, '0')}`,
  name: tour[0], days: tour[1], route: tour[2], description: tour[3], itinerary: tour[5],
  ...packageDetails[tour[4]], inclusions: packageInclusions(tour), exclusions: packageExclusionsFor(tour),
  priceNote: packagePriceNote
}));
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.stdout.write(JSON.stringify(packagePDFData));
}
