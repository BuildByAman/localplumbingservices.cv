import services from './services.js';

const featured = new Set([
  'emergency-drain-cleaning', 'drain-cleaning-services',
  'leak-detection-water-line-repair', 'sewer-line-cleaning-repair',
  'water-heater-repair', 'pipe-repair-repiping',
  'clogged-toilet-repair', 'faucet-repair-installation'
]);

export default services.filter(service => featured.has(service.slug));
