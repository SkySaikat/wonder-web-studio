/**
 * Contextual internal links inside body copy.
 * A phrase that names something we have a page for becomes a link to that page, in the sentence where it occurs.
 * Rules keep it natural: one link per paragraph, each destination once per page, never the page itself.
 */
export type LinkSegment=string|{text:string;href:string};

/** Order matters only for overlapping phrases: the earliest match in a paragraph wins, longer phrases break ties. */
const rules:[RegExp,string][]=[
 // Guides that answer a specific idea
 [/content calendars?/i,'/resources/social-media-content-calendar/'],
 [/trust signals?/i,'/resources/small-business-website-trust-signals/'],
 [/search terms?(?: report)?/i,'/resources/google-ads-search-term-review/'],
 [/service[- ]area pages?|city pages?/i,'/resources/service-area-pages-without-duplicate-content/'],
 [/wireframes?/i,'/resources/website-wireframes-before-visual-design/'],
 [/design brief/i,'/resources/website-design-brief-business-owner/'],
 [/message match/i,'/resources/google-ads-message-match/'],
 [/retargeting/i,'/resources/meta-retargeting-audience-plan/'],
 [/instant forms?/i,'/resources/meta-instant-forms-vs-website-forms/'],
 [/citations?|business listings/i,'/resources/local-citation-audit/'],
 [/redirects?|URL map(?:ping)?/i,'/resources/seo-migration-url-mapping/'],
 [/project photos?|project photography/i,'/resources/website-project-photo-selection/'],
 [/website redesign|redesign/i,'/resources/website-redesign-checklist/'],
 [/Google Business Profile/i,'/resources/google-business-profile-eligibility-checklist/'],
 [/review requests?/i,'/resources/customer-review-request-workflow/'],
 [/content brief/i,'/resources/business-content-brief-template/'],
 [/brand kit/i,'/resources/small-business-brand-kit-handoff/'],
 [/case stud(?:y|ies)/i,'/results/'],
 [/(?:inquiry|contact|lead|website|quote) forms?/i,'/resources/website-form-email-crm-delivery/'],
 [/service pages?/i,'/resources/contractor-website-pages-checklist/'],
 [/navigation|menu/i,'/resources/website-navigation-service-business/'],
 [/(?:advertising|ad|campaign|monthly) budgets?/i,'/resources/google-ads-budget-by-service/'],
 [/follow[- ]ups?/i,'/resources/meta-lead-follow-up-workflow/'],
 [/testimonials?/i,'/resources/small-business-website-trust-signals/'],
 [/ad creative|creative testing/i,'/resources/meta-ad-creative-testing-matrix/'],
 [/index(?:ing|ed)/i,'/resources/indexing-triage-for-service-websites/'],
 [/SEO audit|audit findings/i,'/resources/seo-priority-backlog/'],
 [/marketing agenc(?:y|ies)|agency/i,'/resources/questions-before-hiring-marketing-agency/'],
 [/pricing|proposals?/i,'/pricing/'],
 // Services
 [/social media management|social (?:media )?(?:posts?|content|calendar|channels?)|social media/i,'/services/social-media-management/'],
 [/Local Services Ads/i,'/services/local-services-ads/'],
 [/Google Ads|paid search|search campaigns?/i,'/services/google-ads/'],
 [/Microsoft Ads|Bing/i,'/services/microsoft-ads/'],
 [/(?:Meta|Facebook|Instagram) (?:ads?|campaigns?|advertising)/i,'/services/meta-ads/'],
 [/LinkedIn (?:ads?|campaigns?)/i,'/services/linkedin-ads/'],
 [/local SEO|local search/i,'/services/local-seo/'],
 [/AI search|AI assistants?|AI answers?|ChatGPT/i,'/services/ai-search-optimization/'],
 [/search engine optimi[sz]ation|technical SEO|organic search|SEO/,'/services/seo/'],
 [/landing pages?/i,'/services/landing-page-design/'],
 [/conversion rates?|conversion tracking|call tracking/i,'/services/conversion-rate-optimization/'],
 [/web(?:site)? design/i,'/services/web-design/'],
 [/web(?:site)? development/i,'/services/web-development/'],
 [/website (?:management|maintenance|updates)/i,'/services/website-management/'],
 [/content management|CMS/,'/services/content-management/'],
 [/content creation|copywriting|blog posts?/i,'/services/content-creation/'],
 [/email marketing|email newsletters?|newsletters?/i,'/services/email-marketing/'],
 [/online reviews|customer reviews|reputation/i,'/services/reputation-management/'],
 [/graphic design|brand graphics/i,'/services/graphic-design/'],
 [/thumbnails?/i,'/services/thumbnail-design/'],
 [/lead generation|qualified (?:leads|inquiries)/i,'/services/lead-generation/'],
 [/automation|automated follow-ups?|CRM/,'/services/ai-workflow-automation/'],
 [/franchises?|multi-location/i,'/services/franchise-marketing/'],
 [/media buying|media spend/i,'/services/digital-media-buying/'],
 [/keywords?|rankings?/i,'/services/seo/'],
 [/analytics|measurement|tracking/i,'/services/conversion-rate-optimization/'],
 [/YouTube/,'/services/thumbnail-design/'],
 [/reviews/i,'/services/reputation-management/'],
 [/photos|photography/i,'/resources/website-project-photo-selection/'],
 [/home-service (?:business(?:es)?|compan(?:y|ies))|contractors?/i,'/industries/'],
 [/small business(?:es)?/i,'/industries/small-business/'],
 // Industries
 [/roofing (?:compan(?:y|ies)|contractors?)|roofers?/i,'/industries/roofing/'],
 [/HVAC (?:compan(?:y|ies)|contractors?|businesses)/i,'/industries/hvac/'],
 [/plumbers?|plumbing compan(?:y|ies)/i,'/industries/plumbing/'],
 [/electricians?/i,'/industries/electricians/'],
 [/kitchen remodel(?:ing|ers?)/i,'/industries/kitchen-remodeling/'],
 [/bathroom remodel(?:ing|ers?)/i,'/industries/bathroom-remodeling/'],
 [/landscap(?:ers?|ing compan(?:y|ies))/i,'/industries/landscaping/'],
 [/pest[- ]control/i,'/industries/pest-control/'],
 [/dentists?|dental practices?/i,'/industries/dentists/'],
 [/law firms?|attorneys?/i,'/industries/law-firms/'],
 [/real estate agents?/i,'/industries/real-estate/'],
 [/med spas?/i,'/industries/med-spas/'],
];
export const autoLinkTargets=[...new Set(rules.map(([,href])=>href))];

const wordChar=/[A-Za-z0-9]/;
function firstMatch(text:string,used:Set<string>){
 let best:{index:number;length:number;href:string}|undefined;
 for(const [pattern,href] of rules){
  if(used.has(href))continue;
  const re=new RegExp(pattern.source,pattern.flags.includes('g')?pattern.flags:pattern.flags+'g');
  for(let m=re.exec(text);m;m=re.exec(text)){
   const before=text[m.index-1],after=text[m.index+m[0].length];
   if((before&&wordChar.test(before))||(after&&wordChar.test(after)))continue;
   if(!best||m.index<best.index||(m.index===best.index&&m[0].length>best.length))best={index:m.index,length:m[0].length,href};
   break;
  }
 }
 return best;
}

/** Links a set of paragraphs that appear on one page. `max` caps the number of links for the whole page. */
export function autoLink(texts:string[],currentPath:string,max=7,exclude:string[]=[]):LinkSegment[][]{
 const used=new Set<string>([currentPath,...exclude]);let count=0;
 return texts.map(text=>{
  if(count>=max||text.length<90)return [text];
  const m=firstMatch(text,used);if(!m)return [text];
  used.add(m.href);count++;
  const out:LinkSegment[]=[text.slice(0,m.index),{text:text.slice(m.index,m.index+m.length),href:m.href}];
  // A long paragraph can carry a second link, kept well away from the first.
  const gap=220,restStart=m.index+m.length+gap,rest=text.slice(restStart);
  const second=count<max&&text.length>520&&rest.length>60?firstMatch(rest,used):undefined;
  if(second){used.add(second.href);count++;out.push(text.slice(m.index+m.length,restStart+second.index),{text:rest.slice(second.index,second.index+second.length),href:second.href},rest.slice(second.index+second.length));}
  else out.push(text.slice(m.index+m.length));
  return out.filter(s=>s!=='');
 });
}
export const segmentsToMarkdown=(segments:LinkSegment[],absolute:(href:string)=>string)=>segments.map(s=>typeof s==='string'?s:`[${s.text}](${absolute(s.href)})`).join('');

/** Same as autoLink for content already grouped into sections of paragraphs; the grouping is preserved. */
export function autoLinkGroups(groups:string[][],currentPath:string,max=7,exclude:string[]=[]):LinkSegment[][][]{
 const flat=autoLink(groups.flat(),currentPath,max,exclude);let i=0;
 return groups.map(g=>g.map(()=>flat[i++]));
}
