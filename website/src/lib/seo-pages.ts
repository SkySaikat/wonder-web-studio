import {geoIndustries,geoIndustryUpdated,geoIndustryMeta} from './geo-industries';
import {growthLocations,localWebBriefByLocation,localGrowthUpdated} from './local-growth-content';
import {studioPartners,guaranteeServices} from './studio-commitment';
import {serviceVisual} from './service-visuals';
import downloadGuides from '../data/download-guides.json';
import {guideLandings} from './guide-landings';
import {featuredImagePath} from './featured-path';
import consolidation from '../data/seo-consolidation.json';
import {migratedEntries,migrationPageSize,migrationLibraryPath,isReleased,migrationSeoTitle} from './migrated-content';
import {priorityPagePresentation} from './priority-page-presentation';
import {editorialImages,caseImage} from './editorial-images';
import {services, industries, work} from './content';
import {articles} from './articles';
import {campaignStories, clientProjects} from './projects';
import {locations, locationServices} from './locations';
import {industryDetails} from './industry-details';
import {serviceDetails} from './service-details';

export type SeoPage = {
 path:string; title:string; description:string; label:string; category:string;
 type:'WebPage'|'AboutPage'|'ContactPage'|'CollectionPage';
 entity?:'Service'|'BlogPosting'|'Article'|'CreativeWork'|'OfferCatalog';
 serviceType?:string; area?:{name:string;kind:'City'|'State';region:string};
 audience?:string; images?:string[]; children?:string[]; index?:boolean;
 modified?:string; published?:string; availableAt?:string;
};
// Editorial update date, not the date of each build. No invented first-publication dates.
export const contentUpdated='2026-11-07';
const serviceCopyUpdated=new Set(['ai-search-optimization','local-services-ads','microsoft-ads','linkedin-ads','reputation-management','conversion-rate-optimization','ai-workflow-automation','web-design','web-development','website-management','seo','local-seo','google-ads','meta-ads','social-media-management','content-creation','content-management','thumbnail-design','landing-page-design']);
const core:SeoPage[]=[
 {path:'/guides/',modified:'2026-11-16',title:'Free Contractor SEO & Google Ads Guides',description:'Get SEO and Google Ads field guides, lead checklists and campaign worksheets for your trade. Free with business signup, from Wonderweb Studio.',label:'Free guides',category:'Resources',type:'CollectionPage',images:downloadGuides.map(g=>g.cover)},
 {path:'/',modified:'2026-11-21',title:'Web Design & Digital Marketing Agency',description:'Web design, SEO, ads and social media for US small businesses and home-service companies. A fully remote agency focused on US clients and serving worldwide.',label:'Home',category:'The studio',type:'WebPage',images:[...studioPartners.map(p=>p.src),'/art/wonder-blue-pink-grain.webp','/art/wonder-color-flow.webp','/art/wonder-citrus-flow.webp',...campaignStories.slice(0,2).map(s=>caseImage(s.slug).src),...clientProjects.slice(0,6).map(p=>p.image)]},
 {path:'/about/',modified:'2026-11-21',title:'About Wonderweb Studio',description:'Meet Wonderweb Studio, a remote web and marketing agency focused primarily on US small businesses, with creative and digital services available worldwide.',label:'About the studio',category:'The studio',type:'AboutPage',images:[]},
 {path:'/contact/',modified:'2026-11-13',title:'Contact Wonderweb Studio',description:'Contact our US-focused remote agency for websites, SEO, ads and social media. We serve clients worldwide, with intro calls arranged in your time zone.',label:'Contact',category:'The studio',type:'ContactPage'},
 {path:'/services/',title:'Web Design & Digital Marketing Services',description:'Web design, SEO, Google Ads, Meta campaigns, social media and creative services for US small businesses and home-service companies, available worldwide.',label:'Services',category:'Services',type:'CollectionPage',children:services.map(s=>`/services/${s.slug}/`)},
 {path:'/industries/',title:'Home Service & Small Business Marketing',description:'Explore digital marketing for roofing, HVAC, plumbing, electricians, remodelers and small businesses. Find a website and marketing plan for your industry.',label:'Industries',category:'Industries',type:'CollectionPage',children:industries.map(i=>`/industries/${i.slug}/`)},
 {path:'/locations/',title:'Digital Marketing Locations',description:'Website design, SEO, paid advertising and social media support for US service markets. Explore our local marketing guides and remote studio approach.',label:'Locations',category:'Locations',type:'CollectionPage',children:locations.map(l=>`/locations/${l.slug}/`)},
 {path:'/pricing/',modified:'2026-11-18',title:'Website & Digital Marketing Pricing',description:'Growth programs from $3,000/month, with full agency partnerships up to $25,000. Compare SEO, ads, social content, websites and our qualified-lead guarantee.',label:'Pricing',category:'The studio',type:'WebPage',entity:'OfferCatalog',images:['/art/wonder-color-flow.webp','/art/wonder-citrus-flow.webp']},
 {path:'/work/',modified:'2026-11-21',title:'Website Design & Development Portfolio',description:'Explore client websites, e-commerce projects, web platforms and creative studies from Wonderweb Studio and our founder’s selected portfolio.',label:'Our work',category:'Portfolio',type:'CollectionPage',children:[...campaignStories.map(s=>`/results/${s.slug}/`),...work.map(w=>`/work/${w.slug}/`)],images:[...campaignStories.map(s=>caseImage(s.slug).src),...work.map(w=>w.image)]},
 {path:'/results/',title:'Digital Marketing Case Studies & Results',description:'Explore Wonderweb client case studies in roofing, remodeling and home services, with campaign strategies, measured outcomes and reporting context.',label:'Campaign results',category:'Results',type:'CollectionPage',children:campaignStories.map(s=>`/results/${s.slug}/`),images:campaignStories.map(s=>caseImage(s.slug).src)},
 {path:'/resources/',modified:'2026-11-13',title:'Small Business Marketing Blog & Guides',description:'Practical guides to website design, SEO budgets, Google Ads, social media content and ongoing website management for small and home-service businesses.',label:'Blog & guides',category:'Blog',type:'CollectionPage',children:articles.map(a=>`/resources/${a.slug}/`),images:articles.map(a=>editorialImages[a.slug].src)},
 {path:'/privacy-policy/',modified:'2026-11-11',title:'Privacy Policy',description:'Learn how Wonderweb Studio handles inquiry details, optional analytics, embedded media and your privacy choices when you use this website.',label:'Privacy policy',category:'Policies',type:'WebPage'},
 {path:'/terms/',title:'Website Terms',description:'Read Wonderweb Studio’s website terms, pricing context and project information. Service scope and payment terms are confirmed in a separate written proposal.',label:'Website terms',category:'Policies',type:'WebPage'},
 {path:'/payments/',index:false,title:'Client Payments',description:'Payment information for approved Wonderweb Studio proposals and invoices. Contact the studio to confirm your scope and payment arrangements.',label:'Client payments',category:'Client information',type:'WebPage'},
];
const shortService=(slug:string,title:string)=>slug==='seo'?'SEO':title;
const conciseGuideTitles:Record<string,string>={
 'electrician-free-report':'Electrician Leads & Free Checklist',
 'electrician-google-ads-scorecard':'Electrician Google Ads Scorecard',
 'electrician-negative-keyword-vault':'Electrician Negative Keyword Workbook',
 'electrician-seo-guide':'Electrician SEO & Free Guide',
 'general-contractor-free-report':'Contractor Leads & Free Checklist',
 'general-contractor-google-ads-guide':'Contractor Google Ads & Free Guide',
 'general-contractor-google-ads-scorecard':'Contractor Google Ads Scorecard',
};
const articleTitles:Record<string,string>={
  'home-service-marketing-ideas':'9 Home Service Marketing Ideas',
 'google-ads-cost-home-services':'Google Ads Costs for Home Services',
 'roofing-seo-cost':'Roofing SEO Costs & Proposal Checklist',
 'website-management-vs-maintenance':'Website Management vs. Maintenance',
 'social-media-content-calendar':'Small Business Social Content Calendar',
 'website-redesign-checklist':'Business Website Redesign Checklist',
 'google-ads-vs-meta-ads':'Google Ads vs. Meta Ads for Small Business',
 'small-business-website-trust-signals':'11 Small Business Website Trust Signals',
 'social-media-post-ideas-small-business':'8 Social Media Post Ideas for Businesses',
 'questions-before-hiring-marketing-agency':'9 Questions to Ask a Marketing Agency',
 'website-conversion-checklist':'Website Conversion Checklist',
};
const migrationLibraries:SeoPage[]=['resources','solutions'].flatMap(kind=>Array.from({length:Math.ceil(migratedEntries.filter(e=>e.kind===kind).length/migrationPageSize)},(_,i)=>({path:migrationLibraryPath(kind,i+1),title:`${kind==='resources'?'Marketing Resource Library':'Industry Service Guides'}${i?` - Page ${i+1}`:''}`,description:`Browse practical ${kind==='resources'?'marketing resources':'industry service guides'} from Wonderweb Studio. Explore websites, search, advertising and content. Page ${i+1}.`,label:`${kind==='resources'?'Resources':'Industry guides'} · ${i+1}`,category:'Guide library',type:'CollectionPage' as const,modified:'2026-11-11'})));
const baseSeoPages:SeoPage[]=[...core,...migrationLibraries,
 ...guideLandings.map(p=>({path:p.path,title:conciseGuideTitles[p.guide.slug]||p.title,description:p.description,label:p.guide.title,category:'Free marketing guides',type:'WebPage' as const,entity:'Service' as const,serviceType:p.serviceLabel,audience:p.trade.audience,modified:conciseGuideTitles[p.guide.slug]?'2026-11-25':'2026-11-16',images:[p.guide.artwork,p.guide.cover]})),
 ...migratedEntries.map(e=>{const presentation=priorityPagePresentation[e.path];return {path:e.path,title:migrationSeoTitle(e),description:e.summary,label:e.title,category:e.category,type:'WebPage' as const,entity:(presentation?.intent==='service'?'Service':e.kind==='resources'?'BlogPosting':'Article') as 'Service'|'BlogPosting'|'Article',...(presentation?{serviceType:presentation.serviceType,audience:presentation.audience}:{}),modified:e.updated>e.published.slice(0,10)?e.updated:e.published,published:e.published,availableAt:e.published,images:presentation?.illustrations.map(i=>i.src)||[]};}),
 ...services.map(s=>({modified:['web-design','google-ads'].includes(s.slug)?'2026-11-21':guaranteeServices.has(s.slug)?'2026-11-18':serviceCopyUpdated.has(s.slug)?'2026-11-17':'2026-11-16',path:`/services/${s.slug}/`,title:`${shortService(s.slug,s.title)} Services`,description:s.description,label:s.title,category:s.category,type:'WebPage' as const,entity:'Service' as const,serviceType:s.title,images:[serviceVisual(s.slug).src,...clientProjects.filter(p=>p.slug===serviceDetails[s.slug]?.project).map(p=>p.image)]})),
 ...industries.map(i=>({...(i.slug==='roofing'?{modified:'2026-11-17'}:{}),path:`/industries/${i.slug}/`,title:`${i.title} Marketing Agency`,description:`Websites, SEO, ads and content for ${i.audience}. Explore a connected plan, clear deliverables and inquiry support from Wonderweb Studio.`,label:i.title,category:'Industry marketing',type:'WebPage' as const,entity:'Service' as const,serviceType:`${i.title} digital marketing`,audience:i.audience})),
 ...Object.keys(industryDetails).flatMap(slug=>['seo','web-design'].map(key=>{const i=industries.find(i=>i.slug===slug)!;const s=services.find(s=>s.slug===key)!;return {path:`/industries/${slug}/${key}/`,title:`${i.title} ${shortService(key,s.title)} Services`,description:`${s.title} for ${i.audience}. Explore deliverables, our process and a focused plan for your website and inquiries with Wonderweb Studio.`,label:s.title,category:`${i.title} marketing`,type:'WebPage' as const,entity:'Service' as const,serviceType:s.title,audience:i.audience};})),
 ...locations.map(l=>({modified:growthLocations.some(g=>g.slug===l.slug)?localGrowthUpdated:'2026-11-17',path:`/locations/${l.slug}/`,title:`${l.name} Web Design & Digital Marketing`,description:`Web design, SEO, paid ads and social media for ${l.name} small businesses. Explore a connected marketing plan delivered remotely by Wonderweb Studio.`,label:l.name,category:'Local marketing',type:'WebPage' as const,entity:'Service' as const,serviceType:'Web design and digital marketing',area:{name:l.name,kind:(l.kind==='city'?'City':'State') as 'City'|'State',region:l.region}})),
 ...locationServices.map(x=>{const l=locations.find(l=>l.slug===x.location)!;const s=services.find(s=>s.slug===x.service)!;const brief=x.service==='web-design'?localWebBriefByLocation.get(x.location):undefined;return {modified:brief?localGrowthUpdated:serviceCopyUpdated.has(x.service)?'2026-11-17':'2026-11-11',path:`/locations/${x.location}/${x.service}/`,title:brief?.title||`${l.name} ${shortService(s.slug,s.title)} Services`,description:brief?.description||`${shortService(s.slug,s.title)} for ${l.name} businesses, with clear scope, relevant landing pages and inquiry measurement. Plan your next step with Wonderweb Studio.`,label:s.title,category:`${l.name} marketing`,type:'WebPage' as const,entity:'Service' as const,serviceType:s.title,area:{name:l.name,kind:l.kind==='state'?'State' as const:'City' as const,region:l.region}};}),
 ...geoIndustries.map(g=>{const l=locations.find(l=>l.slug===g.location)!;const i=industries.find(i=>i.slug===g.industry)!;const m=geoIndustryMeta(l,i);return {modified:geoIndustryUpdated,path:`/locations/${g.location}/${g.industry}/`,title:m.title,description:m.description,label:`${i.title} in ${l.name}`,category:`${l.name} marketing`,type:'WebPage' as const,entity:'Service' as const,serviceType:`${i.title} digital marketing`,audience:i.audience,area:{name:l.name,kind:'City' as const,region:l.region}};}),
 ...work.map(w=>({...(w.slug==='dococlock'?{modified:'2026-11-11'}:{}),path:`/work/${w.slug}/`,title:`${w.label} - ${'challenge' in w?'Website Project':'Design Study'}`,description:'challenge' in w?w.description:`Explore ${w.label.toLowerCase()} from Wonderweb Studio’s creative portfolio. See the visual direction and discuss a design brief for your business.`,label:w.label,category:w.category,type:'WebPage' as const,entity:'CreativeWork' as const,images:[w.image]})),
 ...articles.map(a=>({path:`/resources/${a.slug}/`,title:a.seoTitle||articleTitles[a.slug]||a.title,description:a.summary,label:a.title,category:a.category,type:'WebPage' as const,entity:'BlogPosting' as const,modified:a.updated||contentUpdated,...(a.published?{published:a.published}:{}),images:[editorialImages[a.slug].src]})),
 ...campaignStories.map(s=>({modified:'2026-11-18',path:`/results/${s.slug}/`,title:({'roofing-local-search':'Roofing SEO: 53 Booked Appointments','bathroom-paid-search-efficiency':'Bathroom Ads: 43.66% Lower Cost per Lead','remodeling-lower-lead-cost':'Remodeling Ads: 59.19% Lower Lead Costs','remodeling-search-two-year-results':'Bathroom Marketing: Two-Year Lead Results','remodeling-search-reach':'Bathroom Ads: More Reach, Lower Lead Cost','residential-glass-bookings':'Glass Company Ads: 32.8% More Bookings'} as Record<string,string>)[s.slug],description:s.description,label:s.title,category:'Campaign case study',type:'WebPage' as const,entity:'Article' as const,images:[caseImage(s.slug).src]})),
];
/** Pages kept live but removed from the index (noindex, follow) or redirected; see src/data/seo-consolidation.json. */
export const consolidatedPaths=new Set([...consolidation.noindex,...Object.keys(consolidation.redirects)]);
const outOfIndex=(path:string)=>consolidatedPaths.has(path)
 ||/^\/(resources\/library|solutions\/page)\/\d+\/$/.test(path)&&!/\/1\/$/.test(path)
 ||/^\/work\/(flow-web-design|ecommerce-experience|interface-exploration|thumbnail-creative)\/$/.test(path);
export const seoPages:SeoPage[]=baseSeoPages.map(page=>({...page,...(outOfIndex(page.path)?{index:false}:{}),images:[...new Set([featuredImagePath(page.path),...(page.images||[])])]}));
export const seoByPath=new Map(seoPages.map(p=>[p.path,p]));
export function getPublicSeoPages(now:Date|number=new Date()){return seoPages.filter(p=>p.index!==false&&(!p.availableAt||isReleased({published:p.availableAt},now)));}
export const publicSeoPages=getPublicSeoPages();
export const seoImagePath=(path:string)=>`/seo/${path==='/'?'home':path.replace(/^\//,'').replace(/\/$/,'').replaceAll('/','--')}.png`;
