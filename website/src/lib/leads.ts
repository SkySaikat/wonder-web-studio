import { z } from 'zod';
import {validBookingDate,validTimeZone} from './booking';
import guides from '@/data/download-guides.json';

const bookingSchema=z.object({
  date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time:z.string().regex(/^(?:[01]\d|2[0-3]):(?:00|30)$/),
  timeZone:z.string().max(100).refine(validTimeZone),
  durationMinutes:z.literal(30),
}).refine(value=>validBookingDate(value.date,value.timeZone),{message:'Choose a date from tomorrow through the next 90 days.'});

export const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  website: z.string().trim().max(300).default(''),
  service: z.string().trim().min(2).max(100),
  budget: z.string().trim().max(80).default(''),
  message: z.string().trim().min(15).max(4000),
  consent: z.literal(true),
  companyFax: z.string().max(200).default(''),
  token: z.string().max(4096).default(''),
  requestId: z.uuid(),
  booking: bookingSchema.optional(),
  guide: z.object({
    slug:z.string().refine(value=>guides.some(guide=>guide.slug===value)),
    businessName:z.string().trim().min(2).max(150),
    phone:z.string().trim().max(40).refine(value=>/^\+?[\d\s().-]+$/.test(value)&&value.replace(/\D/g,'').length>=7&&value.replace(/\D/g,'').length<=15),
    market:z.string().trim().min(2).max(150),
    goal:z.string().trim().min(2).max(150),
  }).optional(),
  source: z.string().max(250).default('/contact/'),
  utm: z.record(z.string(),z.string().max(120)).refine(v=>Object.keys(v).every(k=>['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].includes(k))).default({}),
  /** Visit and campaign context, so each lead says which page, offer and ad produced it. */
  meta: z.object({
    campaign:z.string().max(120),topic:z.string().max(160),offer:z.string().max(80),pageTitle:z.string().max(200),
    landingPage:z.string().max(250),referrer:z.string().max(300),device:z.enum(['mobile','tablet','desktop']),
    gclid:z.string().max(200),gbraid:z.string().max(200),wbraid:z.string().max(200),fbclid:z.string().max(200),msclkid:z.string().max(200),
  }).partial().default({}),
});
export type Lead = z.infer<typeof leadSchema>;
const clickLabels:Record<string,string>={gclid:'Google Ads click ID',gbraid:'Google Ads click ID (iOS app)',wbraid:'Google Ads click ID (iOS web)',fbclid:'Meta click ID',msclkid:'Microsoft Ads click ID'};
/** The "where did this lead come from" block of the notification email. */
export function leadOrigin(lead:Lead){
  const m=lead.meta;const channel=m.gclid||m.gbraid||m.wbraid?'Google Ads':m.fbclid?'Meta (Facebook / Instagram)':m.msclkid?'Microsoft Ads':lead.utm.utm_source?`${lead.utm.utm_source}${lead.utm.utm_medium?` / ${lead.utm.utm_medium}`:''}`:m.referrer?'Referral or search (see referrer)':'Direct or unknown';
  return ['Where this lead came from:',`Likely channel: ${channel}`,
    ...(m.campaign?[`Landing page campaign: ${m.campaign}`]:[]),...(m.topic?[`Page topic: ${m.topic}`]:[]),...(m.offer?[`Offer shown: ${m.offer}`]:[]),
    `Form submitted on: ${lead.source}`,...(m.pageTitle?[`Page title: ${m.pageTitle}`]:[]),
    ...(m.landingPage?[`First page of the visit: ${m.landingPage}`]:[]),...(m.referrer?[`Came from: ${m.referrer}`]:[]),...(m.device?[`Device: ${m.device}`]:[]),
    ...Object.entries(lead.utm).map(([k,v])=>`${k}: ${v}`),
    ...Object.entries(clickLabels).flatMap(([k,label])=>m[k as keyof typeof m]?[`${label}: ${m[k as keyof typeof m]}`]:[]),''];
}
export function leadText(lead: Lead){
  return [lead.guide?'New Wonderweb Studio guide lead':lead.booking?'New Wonderweb Studio call request':'New Wonderweb Studio inquiry', `Name: ${lead.name}`, `Email: ${lead.email}`, `Business website: ${lead.website || 'Not supplied'}`, `Service: ${lead.service}`, `Budget: ${lead.budget || 'Not supplied'}`, ...(lead.guide?[`Requested guide: ${guides.find(g=>g.slug===lead.guide?.slug)?.title}`,`Business: ${lead.guide.businessName}`,`Phone: ${lead.guide.phone}`,`Service area: ${lead.guide.market}`,`Marketing goal: ${lead.guide.goal}`]:[]), ...(lead.booking?['',`Preferred date: ${lead.booking.date}`,`Preferred time: ${lead.booking.time}`,`Time zone: ${lead.booking.timeZone}`,`Duration: ${lead.booking.durationMinutes} minutes`,'Status: REQUESTED - confirm availability and send the meeting details by email. No calendar reservation has been created.']:[]), '', 'Project details:', lead.message, '', ...leadOrigin(lead), `Reference: ${lead.requestId}`, 'Contact consent: given for this inquiry.'].join('\n');
}
export const leadSubject=(lead:Lead)=>(lead.guide?'New guide lead - Wonderweb Studio':lead.booking?'New call request - Wonderweb Studio':'New website inquiry - Wonderweb Studio')+(lead.meta.campaign?` [${lead.meta.campaign}${lead.meta.offer?` · ${lead.meta.offer}`:''}]`:'');
export async function deliverLead(lead: Lead, config:{key:string;from:string;to:string}, transport:typeof fetch=fetch){
  const response=await transport('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${config.key}`,'Content-Type':'application/json','Idempotency-Key':`lead-${lead.requestId}`},body:JSON.stringify({from:config.from,to:[config.to],reply_to:lead.email,subject:leadSubject(lead),text:leadText(lead)}),signal:AbortSignal.timeout(12000)});
  if(!response.ok) throw new Error('Email provider did not accept the inquiry');
  const result=await response.json();
  if(typeof result.id!=='string'||!result.id)throw new Error('Missing email receipt');
  return result.id as string;
}
