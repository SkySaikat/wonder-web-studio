import Link from 'next/link';
import {Check,ShieldCheck,ArrowUpRight} from 'lucide-react';
import Image from '@/components/content-image';
import {BookCallButton} from '@/components/booking';
import {InquiryForm} from '@/components/inquiry-form';
import {PartnerStrip,LeadGuarantee} from '@/components/studio-confidence';
import {FAQ} from '@/components/ui';
import {trialOffer,type LandingPage,type LandingOffer} from '@/lib/landing-pages';
import {site} from '@/lib/site';
import '@/app/landing.css';

/** One landing page, in either offer version. The data attributes on the root travel with every lead from this page. */
export function LandingView({p,offer}:{p:LandingPage;offer:LandingOffer}){
 const trial=offer==='trial';const offerLabel=trial?trialOffer.label:p.guarantee?'90-day lead guarantee':'Free audit';
 const cta=trial?'Claim my 15 free days':'Book a free 30-minute call';
 const faqs:[string,string][]=trial?[...trialOffer.faqs,...p.faqs]:p.faqs;
 const methods=p.hook.methods?.split(/, | and /).map(m=>m.trim()).filter(Boolean).map(m=>m[0].toUpperCase()+m.slice(1))||[];
 return <div className="lp-page" data-lead-campaign={p.slug} data-lead-topic={p.keyword} data-lead-offer={offerLabel}>
  <header className="lp-header"><div className="container lp-header-inner"><Link href="/" aria-label="Wonderweb Studio home"><Image src="/brand/wonderweb-studio.svg" alt="Wonderweb Studio" width={157} height={45} priority/></Link><BookCallButton className="button book-primary lp-header-cta" service={p.formService}>{trial?'Claim 15 free days':'Book a free call'}</BookCallButton></div></header>

  <section className="lp-hero"><div className="container lp-hero-grid">
   <div className="lp-hero-copy">
    <p className="lp-keyword">{p.keyword}</p>
    <h1 className="hook-title">{p.hook.lead} <em>{p.hook.result}</em></h1>
    {methods.length?<ul className="lp-methods" aria-label="How we do it">{methods.map(m=><li key={m}>{m}</li>)}</ul>:null}
    {trial?<p className="lp-offer-chip"><strong>15 days free.</strong> No leads, you owe us nothing.</p>:null}<p className="lp-intro">{p.intro}</p>
    <ul className="lp-bullets">{p.bullets.map(b=><li key={b}><Check size={18} aria-hidden="true"/>{b}</li>)}</ul>
    <div className="lp-actions"><BookCallButton className="button book-primary" service={p.formService}>{cta}</BookCallButton><a className="lp-text-link" href="#lp-form">{trial?'Or claim it by email':'Or get a free audit by email'}</a></div>
    <p className="lp-reassure"><ShieldCheck size={16} aria-hidden="true"/> No lock-in. A written scope before you pay anything.{p.place?` Remote team serving ${p.place}.`:''}</p>
   </div>
   <aside className="lp-form-card" id="lp-form" aria-label="Request a free audit">
    {trial?<><h2>Claim your 15 free days</h2><p>Tell us your website. We reply by email to confirm your place and what we would build first.</p><InquiryForm variant="audit" request={{service:`15 days free: ${p.formService}`.slice(0,100),message:`Request for the 15-days-free offer (${p.keyword}). Please confirm availability and next steps.`,button:'Claim my 15 free days'}}/></>
    :<><h2>Get a free audit of your {p.place?`${p.place} `:''}marketing</h2><p>Tell us your website. We reply by email with what we would fix first. No call needed.</p><InquiryForm variant="audit"/></>}
   </aside>
  </div></section>

  <PartnerStrip/>

  <section className="lp-section"><div className="container">
   <div className="lp-split">{p.photo?<figure className="lp-photo"><Image src={p.photo.src} alt={p.photo.alt} width={1200} height={900} sizes="(max-width:800px) 92vw,44vw"/></figure>:null}
    <div><h2>What we do, <em>in plain terms.</em></h2><div className="lp-cards">{p.cards.map(([title,body],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></div>
   </div>
  </div></section>

  {p.proof?<section className="lp-proof"><div className="container lp-proof-inner"><div><strong>{p.proof.metric}</strong><span>{p.proof.label}</span></div><div><h2>{p.proof.title}</h2><p>A documented campaign from our case studies. Results differ by market, budget and offer.</p><Link className="lp-text-link" href={p.proof.href}>Read the case study<ArrowUpRight size={16} aria-hidden="true"/></Link></div></div></section>:null}

  <section className="lp-section lp-steps-section"><div className="container"><h2>How it works. <em>Three steps.</em></h2><ol className="lp-steps">{p.steps.map(([title,body],i)=><li key={title}><span>{i+1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol><div className="lp-center"><BookCallButton className="button book-primary" service={p.formService}>{cta}</BookCallButton></div></div></section>

  {trial?<section className="lp-trial"><div className="container lp-trial-inner"><div><p className="lp-trial-kicker">OUR OFFER</p><h2>{trialOffer.headline[0]} <em>{trialOffer.headline[1]}</em></h2><p className="lp-trial-summary">{trialOffer.summary}</p><BookCallButton className="button book-button" service={p.formService}>{cta}</BookCallButton></div><ul>{trialOffer.points.map((point,i)=><li key={point}><span>{i+1}</span>{point}</li>)}</ul><p className="lp-trial-terms">{trialOffer.terms}</p></div></section>:p.guarantee?<LeadGuarantee/>:null}

  <section className="lp-section"><div className="container lp-faq"><h2>Questions, <em>answered.</em></h2><FAQ items={faqs}/></div></section>

  <section className="lp-final"><div className="container"><h2>{trial?'Start with 15 free days.':'Ready when you are.'}</h2><p>{trial?'We do the work first. You decide after you see the leads.':'One free call. A clear next step. No obligation.'}</p><div className="lp-actions lp-center"><BookCallButton className="button book-button" service={p.formService}>{cta}</BookCallButton><a className="lp-text-link" href="#lp-form">{trial?'Or claim it by email':'Or get a free audit by email'}</a></div></div></section>

  <footer className="lp-footer"><div className="container"><span>© {new Date().getFullYear()} {site.legal.name}. Wonderweb Studio is a remote agency.</span><span><Link href="/privacy-policy/">Privacy</Link><Link href="/terms/">Terms</Link><Link href="/">Main website</Link></span></div></footer>
 </div>;
}
