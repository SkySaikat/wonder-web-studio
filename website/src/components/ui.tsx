import {FeaturedImage} from './featured-image';
import Link from 'next/link';
import {BookCallButton} from './booking';
import { ArrowUpRight, ArrowRight, Plus, Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { jsonLd } from '@/lib/site';

export function Button({href,children,secondary=false,className=''}:{href:string;children:ReactNode;secondary?:boolean;className?:string}) {
  return <Link href={href} className={`button ${secondary?'button-secondary':''} ${className}`}>{children}<ArrowUpRight size={18}/></Link>;
}
export function Eyebrow({children}:{children:ReactNode}) { return <div className="eyebrow"><span/>{children}</div>; }
export function Breadcrumbs({items}:{items:{label:string;href?:string}[]}) {
  const list=[{label:'Home',href:'/'},...items];
  return <><nav aria-label="Breadcrumb" className="breadcrumbs">{list.map((item,i)=><span key={i}>{i>0?<span aria-hidden="true">/</span>:null}{item.href?<Link href={item.href}>{item.label}</Link>:<span aria-current="page">{item.label}</span>}</span>)}</nav></>;
}
/** The "Me and my team…" first line. The outcome is emphasized; an optional keyword line keeps the search phrase above it. */
/** Which service page a hero method tag points to. First match wins, so specific phrases come before general ones. */
const methodLinks:[RegExp,string][]=[
 [/local services ads/,'local-services-ads'],[/landing page/,'landing-page-design'],[/local seo|google business profile|city pages|neighborhood pages|map listing/,'local-seo'],
 [/google ads|search campaign/,'google-ads'],[/meta|facebook|instagram/,'meta-ads'],[/review/,'reputation-management'],[/email|follow-up|reminder/,'email-marketing'],
 [/tracking|testing|page fixes/,'conversion-rate-optimization'],[/structured data|ai tools|clear answers/,'ai-search-optimization'],[/automation|lead routing|reporting that run/,'ai-workflow-automation'],
 [/posting|social/,'social-media-management'],[/creative|artwork|consistent look|design/,'graphic-design'],[/content|technical fixes|seo/,'seo'],[/website|service pages|pages|photos/,'web-design'],
];
const methodHref=(label:string)=>{const slug=methodLinks.find(([test])=>test.test(label.toLowerCase()))?.[1];return slug?`/services/${slug}/`:undefined};
export function HookTitle({hook,keyword,currentPath}:{hook:{lead:string;result:string;methods?:string};keyword?:string;currentPath?:string}){
 // A short headline, with the "how" shown as tags that link to the matching service page.
 const method=hook.methods||'';const last=method.lastIndexOf(' and ');
 const methods=(last>-1?[...method.slice(0,last).split(', '),method.slice(last+5)]:method?[method]:[]).map(m=>m.replace(/^(a|an|your) /,'').trim()).filter(Boolean).map(m=>m[0].toUpperCase()+m.slice(1));
 return <>{keyword?<span className="hook-keyword">{keyword}</span>:null}<h1 className="hook-title">{hook.lead} <em>{hook.result}</em></h1>{methods.length?<ul className="hook-methods" aria-label="How we do it"><li className="hook-methods-label">Using</li>{methods.map(m=>{const href=methodHref(m);return <li key={m}>{href&&href!==currentPath?<Link href={href}>{m}<ArrowUpRight size={13} aria-hidden="true"/></Link>:<span>{m}</span>}</li>})}</ul>:null}</>;
}
export function PageHero({eyebrow,title,description,crumbs,children,featuredPath,hook}:{eyebrow:string;title:string;description:string;crumbs?:{label:string;href?:string}[];children?:ReactNode;featuredPath?:string;hook?:{lead:string;result:string;methods?:string}}) {
  return <section className={`page-hero ${featuredPath?'page-hero-with-image':''}`}><div className="container">{crumbs?<Breadcrumbs items={crumbs}/>:null}<div className="page-hero-content"><div><Eyebrow>{eyebrow}</Eyebrow>{hook?<HookTitle hook={hook} keyword={title} currentPath={featuredPath}/>:<h1>{title}</h1>}<p className="hero-description">{description}</p>{children}</div>{featuredPath?<FeaturedImage path={featuredPath} priority/>:null}</div></div></section>;
}
export function CTA({title='Your next chapter starts with a conversation.',text='Tell us where your business is today and where you want it to go. We’ll help you find a useful next step.'}:{title?:string;text?:string}) {
  return <section className="cta-section"><div className="container cta-inner"><div><Eyebrow>LET’S MAKE SOMETHING MATTER</Eyebrow><h2>{title}</h2><p>{text}</p></div><BookCallButton className="cta-circle" icon={false}><ArrowUpRight size={58}/><span>Book a call</span></BookCallButton></div></section>;
}
/** A calm, single-purpose strip between long sections so the next step is never far away. */
export function BookingBand({title='Want this working for your business?',text='Start with a free 30-minute call. We look at your website and your market, and you leave with a clear next step.'}:{title?:string;text?:string}){
  return <section className="booking-band"><div className="container booking-band-inner"><div><h2>{title}</h2><p>{text}</p></div><div className="booking-band-actions"><BookCallButton className="button book-primary">Book a free call</BookCallButton><Link className="quiet-link" href="/contact/#message">Or send us a message</Link></div></div></section>;
}
export function FAQ({items}:{items:[string,string][]}) {
  return <><script type="application/ld+json" data-faq-schema dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))})}}/><div className="faq-list">{items.map(([q,a])=><details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>)}</div></>;
}
export function CheckList({items}:{items:readonly string[]}) { return <ul className="check-list">{items.map(x=><li key={x}><Check size={17}/><span>{x}</span></li>)}</ul>; }
export function TextLink({href,children}:{href:string;children:ReactNode}) { return <Link className="text-link" href={href}>{children}<ArrowRight size={18}/></Link>; }
