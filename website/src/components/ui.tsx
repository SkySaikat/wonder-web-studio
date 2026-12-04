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
export function HookTitle({hook,keyword}:{hook:{lead:string;result:string;methods?:string};keyword?:string}){
 // A short headline, with the "how" shown as tags so the hero stays readable.
 const method=hook.methods||'';const last=method.lastIndexOf(' and ');
 const methods=(last>-1?[...method.slice(0,last).split(', '),method.slice(last+5)]:method?[method]:[]).map(m=>m.replace(/^(a|an|your) /,'').trim()).filter(Boolean).map(m=>m[0].toUpperCase()+m.slice(1));
 return <>{keyword?<span className="hook-keyword">{keyword}</span>:null}<h1 className="hook-title">{hook.lead} <em>{hook.result}</em></h1>{methods.length?<ul className="hook-methods" aria-label="How we do it"><li className="hook-methods-label">Using</li>{methods.map(m=><li key={m}>{m}</li>)}</ul>:null}</>;
}
export function PageHero({eyebrow,title,description,crumbs,children,featuredPath,hook}:{eyebrow:string;title:string;description:string;crumbs?:{label:string;href?:string}[];children?:ReactNode;featuredPath?:string;hook?:{lead:string;result:string;methods?:string}}) {
  return <section className={`page-hero ${featuredPath?'page-hero-with-image':''}`}><div className="container">{crumbs?<Breadcrumbs items={crumbs}/>:null}<div className="page-hero-content"><div><Eyebrow>{eyebrow}</Eyebrow>{hook?<HookTitle hook={hook} keyword={title}/>:<h1>{title}</h1>}<p className="hero-description">{description}</p>{children}</div>{featuredPath?<FeaturedImage path={featuredPath} priority/>:null}</div></div></section>;
}
export function CTA({title='Your next chapter starts with a conversation.',text='Tell us where your business is today and where you want it to go. We’ll help you find a useful next step.'}:{title?:string;text?:string}) {
  return <section className="cta-section"><div className="container cta-inner"><div><Eyebrow>LET’S MAKE SOMETHING MATTER</Eyebrow><h2>{title}</h2><p>{text}</p></div><BookCallButton className="cta-circle" icon={false}><ArrowUpRight size={58}/><span>Book a call</span></BookCallButton></div></section>;
}
export function FAQ({items}:{items:[string,string][]}) {
  return <><script type="application/ld+json" data-faq-schema dangerouslySetInnerHTML={{__html:jsonLd({'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))})}}/><div className="faq-list">{items.map(([q,a])=><details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>)}</div></>;
}
export function CheckList({items}:{items:readonly string[]}) { return <ul className="check-list">{items.map(x=><li key={x}><Check size={17}/><span>{x}</span></li>)}</ul>; }
export function TextLink({href,children}:{href:string;children:ReactNode}) { return <Link className="text-link" href={href}>{children}<ArrowRight size={18}/></Link>; }
