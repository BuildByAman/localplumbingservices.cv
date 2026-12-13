import statesData from './states.js';
import localGuides from '../../data/localGuides.js';

const allCities = [];
const seen = new Set();

for (const state of statesData) {
  const countyCounts = new Map();
  for (const city of state.cities) {
    countyCounts.set(city.county, (countyCounts.get(city.county) || 0) + 1);
  }
  // Where no county peer can link to a listing, also expose it from its
  // alphabetical neighbors in the state directory, without implying proximity.
  const directory = [...state.cities].sort((a, b) => a.name.localeCompare(b.name, 'en-US'));
  const neighbors = new Map();
  for (const [index, city] of directory.entries()) {
    if (countyCounts.get(city.county) !== 1) continue;
    for (const source of [directory[index - 1], directory[index + 1]]) {
      if (!source) continue;
      if (!neighbors.has(source.slug)) neighbors.set(source.slug, []);
      neighbors.get(source.slug).push({ name: city.name, slug: city.slug });
    }
  }
  for (const city of state.cities) {
    const key = `${state.slug}/${city.slug}`;
    if (seen.has(key)) continue;
    seen.add(key);
    
    // We only need basic state info to avoid duplicating massive arrays
    const stateMeta = {
      name: state.name,
      slug: state.slug,
      abbr: state.abbr
    };
    
    allCities.push({
      directoryLinks: neighbors.get(city.slug) || [],
      guide: localGuides[key],
      city: city,
      state: stateMeta
    });
  }
}

export default allCities;
