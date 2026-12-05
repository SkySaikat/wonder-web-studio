/**
 * Focused landing pages for paid traffic: one service or one city offer, no site navigation, one action.
 * They are kept out of search results and the sitemap so they never compete with the service and location pages.
 */
import {services,industries} from './content';
import {locations} from './locations';
import {serviceHook,industryHook,type Hook} from './growth-hooks';
import {servicePhotos,industryPhotos,type PeoplePhoto} from './people-photos';
import {cityAngles,industryPlays} from './geo-industries';
import {campaignStories} from './projects';

type Config={slug:string;service?:string;industry?:string;city?:string};
export const landingConfigs:Config[]=[
 {slug:'google-ads',service:'google-ads'},
 {slug:'local-services-ads',service:'local-services-ads'},
 {slug:'web-design',service:'web-design'},
 {slug:'local-seo',service:'local-seo'},
 {slug:'lead-generation',service:'lead-generation'},
 {slug:'dallas-web-design',service:'web-design',city:'dallas'},
 {slug:'houston-google-ads',service:'google-ads',city:'houston'},
 {slug:'phoenix-local-seo',service:'local-seo',city:'phoenix'},
 {slug:'miami-google-ads',service:'google-ads',city:'miami'},
 {slug:'miami-dentist-marketing',industry:'dentists',city:'miami'},
 {slug:'dallas-roofing-marketing',industry:'roofing',city:'dallas'},
 {slug:'houston-law-firm-marketing',industry:'law-firms',city:'houston'},
 {slug:'atlanta-med-spa-marketing',industry:'med-spas',city:'atlanta'},
];

export type LandingPage={
 slug:string;path:string;keyword:string;title:string;description:string;hook:Hook;intro:string;
 bullets:string[];photo?:PeoplePhoto;cards:[string,string][];steps:[string,string][];
 faqs:[string,string][];proof?:{metric:string;label:string;title:string;href:string};
 formService:string;place?:string;guarantee:boolean;
};
const defaultSteps:[string,string][]=[
 ['A free 30-minute call','We look at your website, your market and what you want more of. You leave with a clear next step, whether or not you hire us.'],
 ['A written plan and scope','You get the work, the timeline and the price in writing before anything starts. Ad spend is always listed separately.'],
 ['Launch, then review together','We build, launch and report on calls and form inquiries. You tell us which ones became customers, and the budget follows those.'],
];
const paid=new Set(['google-ads','local-services-ads','lead-generation','meta-ads']);
const proofFor=(service?:string)=>{const s=campaignStories.find(c=>c.service===service)||campaignStories.find(c=>c.service==='google-ads');return s?{metric:s.metric,label:s.metricLabel,title:s.title,href:`/results/${s.slug}/`}:undefined};

export function landingPage(slug:string):LandingPage|undefined{
 const c=landingConfigs.find(c=>c.slug===slug);if(!c)return undefined;
 const l=c.city?locations.find(x=>x.slug===c.city):undefined;const place=l?.name;const path=`/lp/${slug}/`;
 const remote:[string,string]|undefined=place?[`Do you have an office in ${place}?`,`No. Wonderweb Studio is a fully remote agency. We work with ${place} businesses by video call, shared plans and regular reviews, and we build campaigns around the area you actually serve.`]:undefined;
 if(c.service){
  const s=services.find(x=>x.slug===c.service);const hook=serviceHook(c.service,place?`${place} businesses`:undefined);if(!s||!hook)return undefined;
  const keyword=place?`${s.title} in ${place}`:`${s.title} for contractors and local businesses`;
  return {slug,path,keyword,title:`${keyword} | Wonderweb Studio`,description:`${s.headline} ${s.intro}`.slice(0,158),hook,
   intro:place&&cityAngles[c.city!]?`${cityAngles[c.city!].market} ${s.intro}`:`${s.headline} ${s.intro}`,
   bullets:s.deliverables.slice(0,4),photo:servicePhotos[c.service],cards:s.sections.slice(0,3).map(x=>[x.title,x.body]),steps:defaultSteps,
   faqs:[...s.faq.slice(0,4),...(remote?[remote]:[])],proof:proofFor(c.service),formService:s.title,place,guarantee:paid.has(c.service)};
 }
 const i=industries.find(x=>x.slug===c.industry);const play=industryPlays[c.industry!];const hook=industryHook(c.industry!,place);if(!i||!play||!hook||!l)return undefined;
 const keyword=`Marketing for ${i.audience} in ${l.name}`;
 return {slug,path,keyword,title:`Marketing for ${i.title} in ${l.name} | Wonderweb Studio`,description:`${i.headline} ${i.intro}`.slice(0,158),hook,
  intro:`${cityAngles[c.city!].market} ${i.intro}`,bullets:play.included.slice(0,4),photo:industryPhotos[c.industry!],
  cards:i.needs.map(n=>[n.title,n.body]),steps:play.channels,faqs:[...i.questions.slice(0,3),remote!],
  proof:play.proof?undefined:proofFor(i.services[0]),formService:`${i.title} marketing`,place,guarantee:true};
}
export const landingPages=landingConfigs.map(c=>landingPage(c.slug)).filter(Boolean) as LandingPage[];

/** The 15-day offer, worded once here so every landing page and its small print stay identical. Edit the terms in this one place. */
export const trialOffer={
 label:'15 days free',
 headline:['15 days.','Free.'] as const,
 summary:'My team and I work for you for 15 days, free. We build your website and start bringing in leads. If you don’t get any leads, you keep everything we built and you owe us nothing. If the leads come in, we keep going on a monthly plan.',
 points:['We build your website','We start bringing in leads','No leads? Keep it. Owe nothing.'],
 terms:'New clients only, limited places each month. A lead is a call or form inquiry from a potential customer in your service area. If ads are run, ad spend is paid by you directly to the ad platform and is not part of the free work. Nothing is billed automatically after day 15; continuing is your choice, on a written monthly plan.',
 faqs:[
  ['What’s the catch with the 15 free days?','There isn’t one. We do the work first so you can judge it by what comes in. If no leads arrive in 15 days you keep what we built and owe us nothing.'],
  ['What do I pay during the 15 days?','Nothing to us. If we run ads for you, the ad spend goes from your card directly to Google or Meta, and we agree that budget with you before anything launches.'],
  ['What happens after day 15?','We review the leads together. If you want to continue, we agree a monthly plan in writing. If not, we part ways and nothing is billed.'],
 ] as [string,string][],
};
export type LandingOffer='guarantee'|'trial';
