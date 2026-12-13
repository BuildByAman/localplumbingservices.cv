import statesData from '../../data/states.js';

let exportedStates = statesData;

// If we are in dev mode (no BUILD_TYPE), restrict to 1 state to keep hot-reload fast
if (!process.env.BUILD_TYPE) {
    exportedStates = statesData.slice(0, 1);
}

// If we are building a specific state chunk
if (process.env.BUILD_STATE && process.env.BUILD_STATE !== 'none') {
  exportedStates = statesData.filter(s => s.slug === process.env.BUILD_STATE);
}

// Match city pagination and avoid duplicate directory links and counts.
export default exportedStates.map(state => {
  const seen = new Set();
  return {
    ...state,
    cities: state.cities.filter(city => {
      if (seen.has(city.slug)) return false;
      seen.add(city.slug);
      return true;
    })
  };
});
