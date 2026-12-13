export function getTestimonialsPool(city, state, brand) {
  const cityName = city ? city.name : state.name;
  
  return [
    {
      author: "Michael R.",
      location: cityName,
      text: "Our main sewer line backed up into the basement on a Sunday. " + brand + " sent a technician out within an hour. They used a camera to find a massive tree root and hydro jetted it away. Fantastic service."
    },
    {
      author: "Sarah T.",
      location: cityName,
      text: "I had a stubbornly clogged kitchen sink that DIY liquids wouldn't fix. The plumber arrived on time, was very polite, and snaked the drain in 20 minutes. Pricing was fair and upfront."
    },
    {
      author: "David L.",
      location: cityName,
      text: "Called them for an emergency toilet overflow at my business. They showed up incredibly fast and fixed the commercial drain issue without disrupting my customers. Highly recommend!"
    },
    {
      author: "Jessica M.",
      location: cityName,
      text: "Very professional and clean. They wore shoe covers and left my bathroom spotless after fixing a severe shower drain clog. Great experience with " + brand + "."
    },
    {
      author: "Robert K.",
      location: cityName,
      text: "I've used other plumbers before, but " + brand + " is by far the best. They didn't just unclog the drain, they took the time to show me the camera footage of the pipe interior so I understood the real issue."
    },
    {
      author: "Emily C.",
      location: cityName,
      text: "Absolute lifesavers! We had a sewage backup the night before hosting a huge family dinner. They arrived at 11 PM and worked tirelessly until the main line was completely clear. Worth every penny."
    },
    {
      author: "James W.",
      location: cityName,
      text: "Honest and transparent pricing. The technician gave me a flat-rate quote before touching any tools, and didn't try to upsell me on unnecessary repairs. They cleared the tub drain and were on their way."
    },
    {
      author: "Amanda H.",
      location: cityName,
      text: "The hydro jetting service is incredible. Our restaurant's kitchen drains were constantly running slow due to grease buildup. " + brand + " blasted the pipes clean and they've been flowing perfectly ever since."
    },
    {
      author: "Daniel B.",
      location: cityName,
      text: "Fast, reliable, and knowledgeable. The dispatcher was friendly, and the plumber arrived exactly when promised. They fixed our recurring clogged toilet in under an hour. I won't call anyone else."
    },
    {
      author: "Michelle F.",
      location: cityName,
      text: "We suspected our old clay sewer pipes were collapsing. " + brand + " did a full video inspection and clearly explained our options. We ended up getting trenchless repair and the process was smooth and painless."
    },
    {
      author: "Steven P.",
      location: cityName,
      text: "It is so rare to find contractors who actually respect your home. The technician put down drop cloths, wore boot covers, and meticulously cleaned the work area after clearing our utility sink. Five stars!"
    },
    {
      author: "Lauren S.",
      location: cityName,
      text: "Our toddler flushed a toy car down the toilet, and it was completely jammed. The guy from " + brand + " managed to extract it without having to remove the entire toilet fixture. Amazing skill!"
    },
    {
      author: "Thomas E.",
      location: cityName,
      text: "I manage several rental properties, and " + brand + " is my go-to for all drain emergencies. They are prompt, communicative with my tenants, and always provide detailed invoices for my records."
    },
    {
      author: "Karen D.",
      location: cityName,
      text: "Woke up to a flooded laundry room floor. I was panicking, but the operator at " + brand + " calmed me down and dispatched someone immediately. They quickly unclogged the floor drain and helped me clean up."
    },
    {
      author: "William G.",
      location: cityName,
      text: "I highly recommend their preventative maintenance plan. After having them snake our main line, we signed up for annual check-ups. We haven't had a single drain issue in over three years!"
    }
  ];
}
