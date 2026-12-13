import states from '../_data/states.js';
import { locationFaqs, callExamples } from '../../data/locationContent.js';

// Keep links within the county. Rotate through its directory so later entries
// get links too, and give preference to places sharing a postal code.
const counties = new Map();
for (const state of states) {
  for (const city of state.cities) {
    if (!city.county) continue;
    const key = state.slug + '/' + city.county;
    if (!counties.has(key)) counties.set(key, []);
    counties.get(key).push(city);
  }
}

function relatedCities({ state, city }) {
  const group = counties.get(state.slug + '/' + city.county) || [];
  const index = group.findIndex(entry => entry.slug === city.slug);
  if (index < 0 || group.length < 2) return [];
  const others = group.slice(index + 1).concat(group.slice(0, index));
  const zips = new Set(city.zipCodes || []);
  const shared = others.filter(entry => entry.zipCodes?.some(zip => zips.has(zip)));
  return [...new Set([others[0], ...shared, ...others])].slice(0, 14);
}

export default {
  callExamples,
  eleventyComputed: {
    faqs: ({ item }) => {
      const questions = locationFaqs(item.state, item.city);
      if (item.guide) questions[0] = { q: item.guide.q, a: item.guide.a };
      return questions;
    },
    nearbyCities: ({ item }) => relatedCities(item)
  }
};
