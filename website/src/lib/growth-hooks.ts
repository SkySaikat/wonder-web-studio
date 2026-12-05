/**
 * First-line hooks for every hero. One formula, written in the founder's voice:
 * "My team and I [do X] for [Y people] [that gets this result]", with the method [Z] shown as tags.
 * The result names an outcome the buyer wants. It never promises a number.
 */
export type Hook={lead:string;result:string;methods?:string};

const defaultAudience='contractors and local businesses';

/** does = the service, method = how, result = what the buyer gets. */
export const serviceHookParts:Record<string,{does:string;method:string;result:string;audience?:string}>={
 'web-design':{does:'design websites',method:'clear service pages, real project photos and a short route to a call',result:'that turn visitors into booked jobs'},
 'web-development':{does:'build fast, reliable websites',method:'clean code, working forms and tracking you can trust',result:'where every click, form and call just works'},
 'website-management':{does:'manage and maintain websites',method:'monthly updates, fixes and fresh pages',result:'so your site keeps winning work while you run the business'},
 'seo':{does:'do SEO',method:'service pages, local content and technical fixes',result:'that puts you in front of people searching for exactly what you sell'},
 'local-seo':{does:'do local SEO',method:'your Google Business Profile, reviews and city pages',result:'that gets you found, and called, by customers nearby'},
 'google-ads':{does:'run Google Ads',method:'tight search campaigns and landing pages built for the click',result:'that turn searches into booked calls, not wasted spend'},
 'local-services-ads':{does:'manage Google Local Services Ads',method:'a verified profile, the right job types and fast lead follow-up',result:'that put you at the top of Google and charge only for real leads'},
 'meta-ads':{does:'run Facebook and Instagram ads',method:'scroll-stopping creative, local targeting and simple lead forms',result:'that get the right local people to reach out'},
 'microsoft-ads':{does:'run Microsoft Ads',method:'your best search campaigns rebuilt for Bing',result:'that reach the buyers your competitors ignore'},
 'linkedin-ads':{does:'run LinkedIn ads',audience:'B2B and professional-service businesses',method:'job-title targeting and offers worth a reply',result:'that get decision-makers to book a conversation'},
 'lead-generation':{does:'build lead generation systems',method:'a high-converting website, Local Services Ads, Google Ads and Meta campaigns',result:'that keep your phone ringing with jobs you actually want'},
 'landing-page-design':{does:'design landing pages',method:'one offer, proof and one clear next step',result:'that turn more ad clicks into leads'},
 'conversion-rate-optimization':{does:'do conversion rate optimization',method:'call and form tracking, testing and page fixes',result:'that gets more leads from the traffic you already pay for'},
 'ai-search-optimization':{does:'do AI search optimization',method:'clear answers, structured data and content AI tools can quote',result:'so ChatGPT, Gemini and Google recommend your business'},
 'reputation-management':{does:'manage online reviews and reputation',method:'review requests, replies and a profile that earns trust',result:'so new customers choose you over the next listing'},
 'email-marketing':{does:'run email marketing',method:'follow-ups, reminders and seasonal offers',result:'that brings past customers back and earns referrals'},
 'social-media-management':{does:'manage social media',method:'your real work, a steady posting rhythm and on-brand design',result:'that gets people to see you, trust you and message you'},
 'content-creation':{does:'create content',method:'your expertise turned into pages, posts and videos',result:'that answers buyers’ questions and brings them to you'},
 'content-management':{does:'manage website content',method:'a simple publishing plan and regular updates',result:'so your site always sells what you offer today'},
 'graphic-design':{does:'do graphic design',method:'a consistent look across ads, social and print',result:'that makes your brand look like the one to call'},
 'thumbnail-design':{does:'design YouTube thumbnails',audience:'creators and businesses on YouTube',method:'bold, readable artwork made for small screens',result:'that earn the click'},
 'digital-media-buying':{does:'plan and buy digital media',method:'the right channels, budgets and creative for your market',result:'so every ad dollar has a job to do'},
 'franchise-marketing':{does:'do marketing',audience:'franchises and multi-location brands',method:'location pages, local ads and one shared plan',result:'that wins leads for every location'},
 'ai-workflow-automation':{does:'build AI workflows and automation',method:'lead routing, follow-ups and reporting that run on their own',result:'so no lead waits and your team gets hours back'},
};

export const industryHookParts:Record<string,{who:string;method:string;result:string}>={
 roofing:{who:'roofing companies',method:'Local Services Ads, Google Ads and a website built around inspections',result:'that books more roof inspections and replacements'},
 hvac:{who:'HVAC companies',method:'Local Services Ads, Google Ads and service pages for repair, install and maintenance',result:'that brings in more service calls and system installs'},
 plumbing:{who:'plumbers',method:'Local Services Ads, local SEO and a click-to-call website',result:'that brings in more emergency calls and booked jobs'},
 electricians:{who:'electricians',method:'local SEO, Google Ads and clear service pages',result:'that wins more panel, wiring and EV-charger jobs'},
 'kitchen-remodeling':{who:'kitchen remodelers',method:'a project-led website, Google Ads and Meta campaigns',result:'that books more design consultations'},
 'bathroom-remodeling':{who:'bathroom remodelers',method:'Google Ads, Meta campaigns and landing pages built for quotes',result:'that books more in-home estimates'},
 landscaping:{who:'landscaping companies',method:'local SEO, photo-led pages and seasonal ad campaigns',result:'that wins more design, install and maintenance contracts'},
 'pest-control':{who:'pest-control companies',method:'Local Services Ads, Google Ads and pest-specific pages',result:'that books more inspections and recurring plans'},
 'small-business':{who:'small businesses',method:'a high-converting website, SEO, Google Ads and Meta campaigns',result:'that brings in more customers without wasting budget'},
 'med-spas':{who:'med spas',method:'Meta campaigns, Google Ads and treatment pages that build confidence',result:'that books more consultations'},
 dentists:{who:'dentists',method:'Google Ads, Local Services Ads and a website patients trust',result:'that fills the schedule with new patients'},
 'law-firms':{who:'law firms',method:'Local Services Ads, Google Ads and practice-area pages',result:'that brings in more qualified case inquiries'},
 'real-estate':{who:'real estate agents',method:'Meta campaigns, Google Ads and neighborhood pages',result:'that brings in more seller and buyer leads'},
};

const hook=(lead:string,result:string,methods?:string):Hook=>({lead,result:`${result}.`,...(methods?{methods}:{})});

export const homeHook:Hook=hook('My team and I do web design and digital marketing for local businesses','that keeps your phone ringing with booked jobs','a high-converting website, Local Services Ads, Google Ads and Meta campaigns');

export function serviceHook(slug:string,audience?:string):Hook|undefined{
 const p=serviceHookParts[slug];if(!p)return undefined;
 return hook(`My team and I ${p.does} for ${audience||p.audience||defaultAudience}`,p.result,p.method);
}
export function industryHook(slug:string,place?:string):Hook|undefined{
 const p=industryHookParts[slug];if(!p)return undefined;
 return hook(`My team and I do marketing for ${p.who}${place?` in ${place}`:''}`,p.result,p.method);
}
/** Local Services Ads are not offered for every category outside North America, so these markets get a search-and-social line. */
const international=new Set(['Dublin','London','Sydney']);
export function locationHook(name:string):Hook{
 if(international.has(name))return hook(`My team and I do web design and marketing for ${name} businesses`,'that brings in better-quality enquiries','a high-converting website, local SEO, Google Ads and Meta campaigns');
 return hook(`My team and I do web design and marketing for ${name} businesses`,'that turns local searches into calls and booked jobs','a high-converting website, local SEO, Local Services Ads and Google Ads');
}
export function locationServiceHook(name:string,service:string):Hook|undefined{return serviceHook(service,`${name} businesses`)}
export const hookText=(h:Hook)=>`${h.lead} ${h.result}${h.methods?` We use ${h.methods}.`:''}`;
