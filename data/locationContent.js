export function locationFaqs(state, city) {
  const place = city ? city.name + ', ' + state.abbr : state.name;
  const zip = city?.zipCodes?.filter(z => /^\d{5}$/.test(z)).slice(0, 3).join(', ');
  return [
    {
      q: 'How do I find a plumber near me in ' + place + '?',
      a: (zip ? 'ZIP codes listed for this area include ' + zip + '. ' : 'Start with the city and five-digit ZIP code of the property. ') +
        'Call to confirm coverage for the exact address, the type of repair and the earliest appointment. A city listing does not guarantee availability.'
    },
    {
      q: 'How much does a plumber charge in ' + place + '?',
      a: 'Ask for the service call fee, minimum labor charge and cost of parts. For a clog, access to the drain and the distance to the blockage can change the price. Request a written estimate before work begins.'
    },
    {
      q: 'Can I get a same-day or emergency plumber in ' + place + '?',
      a: 'Same-day service depends on the address, the repair and who is available. Call with your ZIP code and explain whether water is spreading or a drain is overflowing. Ask when a plumber can arrive and whether an after-hours fee applies.'
    },
    {
      q: 'Why are several drains backing up at once?',
      a: 'A shared drain or main sewer line may be blocked. Tell the plumber which fixture backs up when another one drains. For recurring problems, ask whether a camera inspection would help locate the cause.'
    },
    {
      q: 'What should I check before hiring a plumber in ' + state.name + '?',
      a: 'Ask for the name of the business performing the work, proof of insurance and any license required for the job. Confirm who will arrange permits and what the warranty covers.'
    }
  ];
}

export const callExamples = [
  { topic: 'Kitchen sink', request: 'Both sides of my sink fill up when the dishwasher drains. Can you check the shared drain and quote the clearing cost?', category: 'Drain cleaning' },
  { topic: 'Hot water', request: 'The showers run cold after a few minutes. What information do you need from the water heater label before a visit?', category: 'Water heater repair' },
  { topic: 'Water bill', request: 'Our water use went up without a change in routine. Does the diagnostic charge cover locating a hidden leak?', category: 'Leak detection' }
];
