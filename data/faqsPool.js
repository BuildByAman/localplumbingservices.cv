export function getFaqsPool(city, state, brand, phone) {
  const cityName = city ? city.name : state.name;
  const stateName = state.name;
  const location = city ? (city.name + ', ' + state.name) : state.name;

  return [
    {
      q: 'How quickly can a drain cleaning technician in ' + location + ' arrive at my home?',
      a: 'When you are dealing with a severe clog or sewage backup in ' + location + ', ' + brand + ' prioritizes your service call. Our local technicians respond immediately for emergency calls, typically arriving on-site within 45 to 60 minutes. Call ' + phone + ' to schedule immediate dispatch.'
    },
    {
      q: 'What is hydro jetting and when is it needed in ' + location + '?',
      a: 'Hydro jetting uses highly pressurized water to scrub the inside of your pipes. It is the most effective method for clearing heavy grease buildup, scale, and invasive tree roots in sewer lines. If snaking doesn\'t solve your recurring clogs, hydro jetting is the solution.'
    },
    {
      q: 'How much does professional drain cleaning cost in ' + location + '?',
      a: 'The cost depends on the location and severity of the clog. A simple sink unblocking is very affordable, while main sewer line hydro jetting or camera inspections cost more. With ' + brand + ', you always receive a clear, upfront written estimate before any work begins.'
    },
    {
      q: 'Why does my home smell like sewage or rotten eggs in ' + location + '?',
      a: 'Sewer gas smells are typically caused by a dried-out P-trap, a clogged vent pipe, or a damaged sewer line. Our technicians in ' + location + ' can quickly inspect your plumbing to find the source and eliminate the hazard.'
    },
    {
      q: 'What should I do immediately if my toilet or floor drain is backing up in ' + location + '?',
      a: 'Stop using all water fixtures in the house immediately to prevent further flooding. Do not flush any toilets. If you have a cleanout cap, do not open it yourself if water is under pressure. Immediately call ' + phone + ' for emergency drain dispatch in ' + location + '.'
    },
    {
      q: 'Can you unclog drains that other plumbers couldn\'t fix in ' + location + '?',
      a: 'Yes! We specialize in stubborn clogs. We carry heavy-duty industrial augers, camera inspection equipment, and hydro jetting machines that many standard plumbers don\'t carry. ' + brand + ' is equipped to handle any drain issue.'
    },
    {
      q: 'Do you offer commercial drain cleaning services in ' + location + '?',
      a: 'Absolutely. We service restaurants, retail stores, office buildings, and industrial facilities in ' + location + '. From heavy grease trap blockages to large-scale sewer line jetting, we have the commercial-grade equipment required.'
    },
    {
      q: 'How do I know if tree roots have invaded my sewer line in ' + location + '?',
      a: 'Common signs include frequent clogs in multiple fixtures simultaneously, gurgling sounds from your toilets, and sewage backups in your bathtubs. We perform high-definition camera inspections to pinpoint exactly where tree roots have breached the pipe.'
    },
    {
      q: 'Are your drain cleaning technicians licensed and insured in ' + location + '?',
      a: 'Yes, every technician dispatched by ' + brand + ' is fully certified, licensed, and insured for your peace of mind. We ensure all work complies with the local plumbing codes in ' + location + '.'
    },
    {
      q: 'Is chemical drain cleaner safe for my pipes?',
      a: 'No, we strongly advise against using chemical drain cleaners. They generate intense heat that can warp PVC pipes and corrode older metal pipes. It is much safer and more effective to have a professional physically remove the blockage.'
    },
    {
      q: 'What is a sewer camera inspection, and is it worth it?',
      a: 'A camera inspection involves pushing a waterproof camera down your drain line to visually inspect the interior of the pipe. It takes the guesswork out of plumbing by instantly revealing bellied pipes, root intrusions, or collapsed lines.'
    },
    {
      q: 'Why does my sink gurgle when the washing machine drains?',
      a: 'Gurgling indicates a venting problem or a partial blockage in the shared drain line. As the washing machine pumps water out rapidly, it creates a vacuum that pulls air through your sink trap. Our technicians can easily clear the line and restore proper venting.'
    },
    {
      q: 'Do you provide warranties on your drain clearing services in ' + location + '?',
      a: 'Yes, we stand behind our workmanship. Depending on the service provided (such as hydro jetting or trenchless sewer repair), we offer various warranties to guarantee your drains remain clear.'
    },
    {
      q: 'What causes recurring clogged toilets?',
      a: 'If a toilet clogs constantly, it could be due to flushing non-flushable items (like wipes or feminine products), a blockage further down the main sewer line, or an older low-flow toilet design that lacks flushing power.'
    },
    {
      q: 'Are you available on weekends and holidays in ' + location + '?',
      a: 'Yes! Plumbing emergencies don\'t take days off, and neither do we. ' + brand + ' provides 24/7 emergency dispatch in ' + location + ', including nights, weekends, and holidays.'
    },
    {
      q: 'Can hydro jetting damage my old pipes?',
      a: 'Before we hydro jet, our technicians perform a camera inspection to assess the structural integrity of your pipes. If the pipes are severely degraded, we will recommend alternative, gentler clearing methods or pipe repair.'
    },
    {
      q: 'How often should I have my drains professionally cleaned?',
      a: 'For average households, a professional preventative drain cleaning every 1-2 years helps avoid emergency backups. Commercial properties, especially restaurants, should schedule maintenance much more frequently.'
    },
    {
      q: 'What is trenchless sewer repair?',
      a: 'Trenchless repair allows us to fix or replace underground sewer lines without digging up your entire yard or driveway. We use epoxy pipe lining or pipe bursting techniques to restore your drains with minimal disruption to your property.'
    }
  ];
}
