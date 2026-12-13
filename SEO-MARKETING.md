# Local Plumbing Services | US search and marketing plan

## Launch decision

Hold promotion until the site resolves and callers can reach a provider. On December 13, 2026, Google Public DNS returned no [IPv4 address](https://dns.google/resolve?name=localplumbingservices.cv&type=A) or [IPv6 address](https://dns.google/resolve?name=localplumbingservices.cv&type=AAAA) at the root. The [www lookup](https://dns.google/resolve?name=www.localplumbingservices.cv&type=A) returned NXDOMAIN. Recheck before changing DNS. The repository contains both Netlify and Cloudflare configuration. Confirm the actual host and attach the custom domain there using that host's records. Set one permanent redirect from the alternate hostname. Avoid guessing an IP address.

The US audience also warrants a domain decision before buying ads or building links. Google treats most country-code domains as geographic signals. Review [.cv against Google's generic exceptions](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) and compare an available neutral domain against any existing search traffic and backlinks. No domain migration was made.

## What customers are comparing

These are qualitative findings from three US markets. They do not establish search volume, actual dispatch capacity, lead costs or current rankings. Test only where service is confirmed.

| Search and target page | Evidence | What to verify and test |
| --- | --- | --- |
| Emergency plumber Dallas | [Roto-Rooter](https://www.rotorooter.com/dallas/emergency-plumber/) advertises no night or holiday surcharge. [Total Plumbing](https://totalplumbing.net/plumbing-services/emergency-plumber/) discloses an after-hours fee. | Ask dispatch for the actual fee policy. Compare calls booked during business hours and overnight. Route emergency searches to /services/emergency-drain-cleaning/. |
| Drain cleaning cost Houston | [Angi's Houston guide](https://www.angi.com/articles/how-much-does-drain-cleaning-cost/tx/houston) distinguishes fixture clogs from main-line work. | Use /services/drain-cleaning-services/ for general clogs. Record affected fixtures, access and quoted diagnostic charge separately. Route main-line repair inquiries to /services/sewer-line-cleaning-repair/. |
| Sewer camera inspection Chicago | [Angi](https://www.angi.com/articles/sewer-camera-inspection-cost/il/chicago) addresses inspection costs. [HT Strenger](https://www.htstrenger.com/plumbing-cost-pricing-guide/) lists camera work separately in its North Shore pricing guide. | Use /services/sewer-line-cleaning-repair/. Confirm whether a recording or report is included and whether inspection fees apply toward repairs. Track inspections separately from repair jobs. |

## Search intent across 24 service categories

[Open the US query map](./US-PLUMBING-QUERIES.csv) for 24 target pages with four proposed searches each. Each row separates the service request, symptom, price comparison and question answered on the page. These are editorial targets. Use Search Console after launch to validate demand and refine wording.

Use the homepage for broad searches such as "plumber near me", the state directory for discovery, and a city page for "plumber in [city], [state]". Match specialist queries to the most relevant service guide. For example, "no hot water" belongs on the water heater repair page at /services/water-heater-repair/, while "tankless heater runs hot and cold" belongs on /services/tankless-water-heaters/. Avoid generating a separate URL for every city and service combination.

The directory has 48 states and Washington, DC. Alaska and Hawaii have no location dataset. Their map links go to the contact page. The directory includes 30,396 distinct city routes. A ZIP code indicates a location in the supplied dataset and does not establish dispatch coverage.

The expanded categories reflect common US service offerings such as pumps, backflow testing and garbage disposal work listed by [Mr. Rooter](https://www.mrrooter.com/twin-cities-north/residential-services/). Technical references include the [Department of Energy tankless sizing guide](https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_tanklesswh.pdf), [EPA septic maintenance guide](https://www.epa.gov/septic/how-care-your-septic-system), [CDC filter selection guide](https://www.cdc.gov/drinking-water/prevention/about-choosing-home-water-filters.html) and [PHMSA emergency guidance](https://www.phmsa.dot.gov/safety-awareness/pipeline/pipeline-leak-recognition-and-what-do). Confirm which services the business can actually accept before running ads.

## Example booking questions

| Query theme | Page below /services/ | Qualification question |
| --- | --- | --- |
| Hidden water leak, water line repair | leak-detection-water-line-repair/ | Is the customer requesting diagnosis or a quoted repair? |
| Hydro jetting service | hydro-jetting-services/ | Has a technician recommended jetting or is this an undiagnosed clog? |
| Kitchen sink drain blocked | sink-drain-unclogging/ | Is only the sink affected? |
| Toilet clogged or replacement | clogged-toilet-repair/ | Does the caller want clearing, repair or replacement? |
| Gas valve installation | gas-shut-off-valve-service/ | Confirm qualified coverage before advertising this service. |

## First 30 days

1. **Before launch** verify coverage, phone routing, licensing, hours, estimate terms and testimonials. Sample calls replaced the location-specific testimonial pool. Keep genuine customer reviews separate from examples. Related city links use county matches and do not represent driving distance. Check ZIP data against actual dispatch records. Review the terms and privacy policy with the business owner, including warranty language, the contact form processor and analytics tools.
2. **Week 1** run npm run build and npm run audit:seo. Publish the verified _site folder. Check HTTPS, status 200 for the homepage and sitemap, real 404 responses for missing pages, and a single canonical host. Submit /sitemap.xml in Search Console. [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) explains why submission alone cannot guarantee indexing.
3. **Week 2** prioritize markets with completed jobs and reliable dispatch. For each, collect one permissioned job example, dated service notes, verified coverage boundaries and pricing terms. Review 30,396 city routes for overlap. Consolidate unsupported pages only after checking traffic and backlinks. Avoid publishing more interchangeable location pages under [Google's doorway and scaled content policies](https://developers.google.com/search/docs/essentials/spam-policies).
4. **Week 3** maintain accurate hours, services and real customer reviews for eligible operations. [Google excludes lead generation companies](https://support.google.com/business/answer/13762416). Do not create a profile for every city. [Relevance, distance and prominence](https://support.google.com/business/answer/7091) matter for local visibility. Seek referrals from actual property managers and service partners.
5. **Week 4** compare queries and landing pages by market and device using [Search Console metrics](https://developers.google.com/search/blog/2024/12/recent-data-search-console). Investigate high impressions with weak click-through first. For pages with clicks but few bookings, review call answer rates, coverage and fees before changing titles again.

## Measurement and paid search pilot

Use a weekly sheet with market, service, landing URL, impressions, clicks, answered calls, qualified calls, booked jobs, completed jobs, gross profit and spend. Keep personal caller details out of analytics. A phone tap is an intent signal. Count a qualified call only when the requested work, location and timing are serviceable.

Start with one staffed market and separate emergency and scheduled campaigns. Use exact and phrase matches for the themes above. Review search terms for unrelated traffic such as jobs, training, tools and rentals. Test ad copy such as "Drain cleaning in [city] | Call for availability and pricing" only after checking coverage. No campaigns were launched.

Calculate cost per completed job as spend divided by completed jobs. Estimate break-even cost per qualified call as average gross profit per completed job multiplied by the share of qualified calls that become completed jobs. Use a lower target to retain profit. Where no jobs have closed, report the raw counts and investigate before increasing spend.
