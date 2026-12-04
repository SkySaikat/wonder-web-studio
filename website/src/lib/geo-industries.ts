/**
 * City × industry pages at /locations/[city]/[industry]/.
 * Kept to a focused set of priority markets. Each page combines a city-specific angle with
 * industry-specific needs, so pages are not copies of one another with the place name swapped.
 */
export const geoIndustryUpdated='2026-12-05';
const cities=['miami','dallas','houston','charlotte','atlanta','phoenix'] as const;
const trades=['dentists','law-firms','real-estate','med-spas','roofing','bathroom-remodeling'] as const;
export const geoIndustries=cities.flatMap(location=>trades.map(industry=>({location,industry})));
export const isGeoIndustry=(location:string,industry:string)=>geoIndustries.some(g=>g.location===location&&g.industry===industry);
export const geoIndustriesFor=(location:string)=>geoIndustries.filter(g=>g.location===location).map(g=>g.industry);
/** How the place reads in a sentence. */
export const placeName=(_slug:string,name:string,_region:string)=>name;

/** What is different about each city for a local practice. */
export const cityAngles:Record<string,{market:string;neighbors:string;radius:string}>={
 miami:{market:'Miami is a high-value, bilingual market where Brickell, Coral Gables, Doral and Miami Beach each have their own competitors.',neighbors:'Coral Gables, Doral and Miami Beach',radius:'Decide which neighborhoods and which languages you are marketing in before setting targeting.'},
 dallas:{market:'Dallas is a large, competitive market where one search can return providers from Uptown to Plano and Frisco.',neighbors:'Plano, Frisco and Richardson',radius:'Choosing the neighborhoods and suburbs you really serve matters more here than a bigger budget.'},
 houston:{market:'Houston is spread over a huge area, and people rarely cross it for a routine appointment or meeting.',neighbors:'Katy, Sugar Land and The Woodlands',radius:'Campaigns work best when they are built around a part of the metro, not the whole of it.'},
 charlotte:{market:'Charlotte keeps adding new residents who have no existing provider and choose from the map and reviews.',neighbors:'Matthews, Huntersville and Concord',radius:'A complete, current Google Business Profile is often the fastest win in this market.'},
 atlanta:{market:'Metro Atlanta is one of the more competitive markets in the Southeast, and traffic shapes how far people will travel.',neighbors:'Marietta, Alpharetta and Decatur',radius:'Pick your side of the perimeter first, then expand deliberately.'},
 phoenix:{market:'Phoenix and the East Valley function as several connected markets, each with its own competitors.',neighbors:'Scottsdale, Tempe and Chandler',radius:'Decide whether you are marketing to Phoenix, the East Valley or both before setting targeting.'},
};

/** What the first 90 days look like, per industry. */
export const industryPlays:Record<string,{noun:string;lead:string;channels:[string,string][];included:string[];proof?:{text:string;href:string}}>={
 'med-spas':{noun:'med spa',lead:'consultation bookings',channels:[
   ['Meta campaigns by treatment','Lead ads and landing pages for each priority treatment, written to pass aesthetic advertising rules.'],
   ['Google Ads for high-intent searches','Capture people searching for a treatment near them, with call and form tracking.'],
   ['Treatment pages and follow-up','Pages that answer the real questions, plus instant replies and reminders so enquiries become appointments.'],
  ],included:['Treatment-level Meta and Google campaigns','Compliant ad creative and landing pages','Google Business Profile and review routine','Monthly review of consultations and bookings by treatment']},
 roofing:{noun:'roofing company',lead:'roof inspections and replacement jobs',proof:{text:'A regional roofing contractor recorded 53 confirmed appointments in a three-month local search campaign.',href:'/results/roofing-local-search/'},channels:[
   ['Local Services Ads','Google Guaranteed placement at the top of search, paid per lead, with disputes and lead quality reviewed for you.'],
   ['Google Ads for replacement and storm work','Separate campaigns for replacement, repair and insurance-claim searches, limited to the areas you want.'],
   ['An inspection-first website','Service pages, real project photos, financing information and a fast inspection request on every page.'],
  ],included:['Local Services Ads setup and lead review','Search campaigns by job type with call tracking','Roof replacement and repair landing pages','Monthly review of inspections and signed jobs']},
 'bathroom-remodeling':{noun:'bathroom remodeling company',lead:'in-home estimates',proof:{text:'One bathroom remodeling campaign moved from 4 to 21 recorded conversions and lowered cost per lead by 43.66% between its launch and optimized phases.',href:'/results/bathroom-paid-search-efficiency/'},channels:[
   ['Google Ads for project searches','Campaigns for tub-to-shower conversions, walk-in showers and full remodels, with tight geographic targeting.'],
   ['Meta campaigns with real projects','Before-and-after project creative shown to homeowners in your service area, with a simple estimate request.'],
   ['Landing pages built for quotes','One page per offer with photos, financing, reviews and a short form that reaches your team immediately.'],
  ],included:['Search and Meta campaigns for priority projects','Quote-focused landing pages with tracking','Project gallery and review content','Monthly review of estimates and sold jobs']},
 dentists:{noun:'dental practice',lead:'new-patient appointments',channels:[
   ['Google Ads for the treatments you want','Separate campaigns for implants, aligners, cosmetic and emergency visits, each with its own page and call tracking.'],
   ['Local Services Ads and the map listing','Where Google offers Local Services Ads for dentists, we manage setup and leads. Either way, your Google Business Profile is rebuilt to win “dentist near me”.'],
   ['A website patients trust','Clear treatment pages, insurance and financing information, real team photos and a one-minute appointment request.'],
  ],included:['Treatment-level Google Ads campaigns','Google Business Profile optimization and review routine','New-patient landing pages with call and form tracking','Monthly review of booked patients with your front desk']},
 'law-firms':{noun:'law firm',lead:'qualified case inquiries',channels:[
   ['Local Services Ads for eligible practice areas','Screened, pay-per-lead placements at the top of Google, managed with your intake team’s feedback.'],
   ['Google Ads by case type','Tightly themed campaigns limited to the counties you serve, with negative keywords that remove the wrong searches.'],
   ['Practice-area pages that convert','One page per practice area with process, attorney experience, approved reviews and fast contact options.'],
  ],included:['Local Services Ads setup and lead review where eligible','Practice-area search campaigns and landing pages','Call, form and after-hours tracking tied to intake','Copy prepared for attorney approval under your bar rules']},
 'real-estate':{noun:'real estate business',lead:'seller and buyer leads',channels:[
   ['Meta campaigns built for housing rules','Area-based lead ads with a valuation or buyer-guide offer, inside the special ad category requirements.'],
   ['Google Ads for agent searches','Capture people searching for an agent or a home value in your farm area.'],
   ['Neighborhood pages','Pages for the communities you work, with recent sales, local insight and a simple way to reach you.'],
  ],included:['Housing-compliant Meta lead campaigns','Google Ads for valuation and agent searches','Neighborhood and home-value landing pages','Instant lead replies and a simple follow-up sequence']},
};

const short:Record<string,string>={'med-spas':'Med Spa Marketing',roofing:'Roofing Marketing','bathroom-remodeling':'Bathroom Remodeling Marketing',dentists:'Dental Marketing','law-firms':'Law Firm Marketing','real-estate':'Real Estate Marketing'};
export function geoIndustryMeta(l:{slug:string;name:string;region:string},i:{slug:string;title:string;audience:string}){
 const place=placeName(l.slug,l.name,l.region);
 return {title:`${short[i.slug]||`${i.title} Marketing`} in ${place}`,description:`Marketing for ${i.audience} in ${place}: paid ads, local SEO and a website built to bring in ${industryPlays[i.slug].lead}. Delivered remotely by Wonderweb Studio.`};
}
