import { locationFaqs, callExamples } from '../../data/locationContent.js';

export default {
  callExamples,
  eleventyComputed: {
    faqs: ({ state }) => locationFaqs(state)
  }
};
