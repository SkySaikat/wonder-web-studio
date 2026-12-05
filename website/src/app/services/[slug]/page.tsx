import {LeadGuarantee} from '@/components/studio-confidence';
import {guaranteeServices,leadGuaranteeFaq} from '@/lib/studio-commitment';
import {ServiceProcess} from '@/components/service-process';
import {Sparkles,ArrowUpRight} from 'lucide-react';
import {ServiceHeroImage,ServiceDemo,InvestmentPlanner,BenefitVisual} from '@/components/service-experience';
import {GuideBanner,ServiceProof} from '@/components/service-proof';
import {FeaturedImage} from '@/components/featured-image';
import {ServiceReading} from '@/components/service-reading';
import {servicePrices,customServicePrices,websiteProjects,formatPrice} from '@/lib/pricing';
import {PageSchema} from '@/components/page-schema';
import Link from 'next/link';
import Image from '@/components/content-image';
import {notFound} from 'next/navigation';
import type {CSSProperties} from 'react';
import {services} from '@/lib/content';
import {serviceDetails} from '@/lib/service-details';
import {clientProjects} from '@/lib/projects';
import {metadata as makeMetadata} from '@/lib/seo';
import {CTA,FAQ,CheckList,Eyebrow,Breadcrumbs,HookTitle} from '@/components/ui';
import {serviceHook} from '@/lib/growth-hooks';
import {servicePhotos} from '@/lib/people-photos';
import {BookCallButton} from '@/components/booking';
import {autoLinkGroups} from '@/lib/auto-links';
import {AutoLinked} from '@/components/auto-linked';

const tones:Record<string,string>={lilac:'#2310d5',blue:'#2310d5',mint:'#b8ed52',lime:'#dcff64',orange:'#ff8a24',pink:'#ff694a'};
/** Keyword-led H1s for the services buyers search for most; other services keep their plain title. */
const serviceHeading:Record<string,string>={
 'web-design':'Website Design for Contractors & Small Businesses',
 'web-development':'Web Development for Small Businesses',
 'website-management':'Website Management & Maintenance',
 'seo':'SEO Services for Contractors & Small Businesses',
 'local-seo':'Local SEO for Home-Service Businesses',
 'google-ads':'Google Ads Management for Contractors',
 'local-services-ads':'Google Local Services Ads Management',
 'meta-ads':'Facebook & Instagram Ads Management',
 'landing-page-design':'Landing Page Design for Lead Generation',
 'lead-generation':'Lead Generation for Contractors',
};
export const dynamicParams=false;
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const{slug}=await params;const s=services.find(x=>x.slug===slug);return s?makeMetadata(`${s.title} Services`,s.description,`/services/${s.slug}/`):{}}
export default async function ServicePage({params}:{params:Promise<{slug:string}>}){
 const{slug}=await params;const s=services.find(x=>x.slug===slug);const d=serviceDetails[slug];if(!s||!d)notFound();const project=clientProjects.find(p=>p.slug===d.project);const price=servicePrices.find(p=>p.service===slug);const web=slug==='web-design'?websiteProjects[0]:undefined;const customPrice=customServicePrices.find(p=>p.service===slug);const hook=serviceHook(slug);const photo=servicePhotos[slug];const linked=autoLinkGroups([[d.fit,d.outcome],...s.sections.map(x=>[x.body])],`/services/${slug}/`,5);
 return <div className={`service-detail service-${slug}`} style={{'--service-accent':tones[d.tone]} as CSSProperties}><PageSchema path={`/services/${slug}/`}/>
 <section className="service-hero section"><div className="container"><Breadcrumbs items={[{label:'Services',href:'/services/'},{label:s.title}]}/><div className="service-hero-grid"><div><Eyebrow>{s.category} / {s.title}</Eyebrow>{hook?<HookTitle hook={hook} keyword={serviceHeading[s.slug]||s.title} currentPath={`/services/${slug}/`}/>:<h1>{serviceHeading[s.slug]||s.title}<br/><em>{s.headline}</em></h1>}<p>{s.headline} {s.intro}</p><div className="service-hero-actions"><BookCallButton service={s.title}>Book a call</BookCallButton><a className="quiet-link" href="#service-results">See our work ↗</a></div><p className="service-hero-links">For <Link href="/industries/">US home-service businesses</Link>. Connected with <Link href={`/services/${s.related[0]}/`}>{services.find(r=>r.slug===s.related[0])?.title.toLowerCase()}</Link>.</p><span className="service-hero-note">A clear brief. A considered approach. Your next chapter.</span></div><ServiceHeroImage title={s.title} detail={d} slug={slug}/></div></div></section>
 <nav className="service-jump" aria-label="Service page sections"><div className="container"><a href="#service-results">Our work</a><a href="#fit">Is it for you?</a><a href="#approach">Our approach</a><a href="#deliverables">What you get</a><a href="#workflow">How it works</a><a href="#measurement">What we measure</a><a href="#service-guides">Guides</a><a href="#questions">FAQs</a></div></nav>
 <GuideBanner service={slug}/>
 <section className="section" id="fit"><div className="container service-fit"><div><Eyebrow>A GOOD PLACE TO START</Eyebrow><h2>Built around the<br/><em>right problem.</em></h2>{photo?<figure className="people-photo"><Image src={photo.src} alt={photo.alt} width={1200} height={900} sizes="(max-width:750px) 90vw,42vw"/></figure>:null}</div><div><p className="service-lead"><AutoLinked segments={linked[0][0]}/></p><h3>The work you can expect</h3><p><AutoLinked segments={linked[0][1]}/></p></div></div></section>
 <ServiceDemo title={s.title} detail={d} slug={slug}/><ServiceProof slug={slug}/>
 <section className="section cream" id="approach"><div className="container"><div className="service-featured-row"><FeaturedImage path={`/services/${slug}/`}/><div className="section-heading"><div><Eyebrow>OUR {s.title.toUpperCase()} APPROACH</Eyebrow><h2>More thought.<br/><em>Better foundations.</em></h2></div><p className="heading-aside">Here’s how we connect the details of {s.title.toLowerCase()} with the people you want to reach.</p></div></div><div className={`service-editorial editorial-${d.visual}`}>{s.sections.map((section,i)=><article key={section.title}><span className="editorial-number">0{i+1}</span><div><h3>{section.title}</h3><p><AutoLinked segments={linked[i+1][0]}/></p></div></article>)}</div></div></section>
 <section className="section" id="deliverables"><div className="container service-scope"><div className="scope-card"><Eyebrow>THE DELIVERABLES</Eyebrow><h2>A scope you<br/>can <em>see.</em></h2><CheckList items={s.deliverables}/><div className="service-price-summary">{price?<><strong>From {formatPrice(price.price)} USD / {price.cadence}</strong><p>{price.description}</p><p>{price.excludes}</p><Link href={`/pricing/#price-${price.id}`}>See the starting allowance and pricing</Link></>:web?<><strong>Projects from {formatPrice(web.price)} USD</strong><p>Pay in full or discuss twelve payments from {formatPrice(web.installment)} USD, totaling {formatPrice(web.installment*web.months)} USD.</p><Link href="/pricing/#websites">Compare website scopes and payment options</Link></>:customPrice?<><strong>Scoped quote</strong><p>{customPrice.scope}</p><Link href={`/pricing/#price-${slug}`}>Review the scope and discuss a quote</Link></>:null}</div></div><div className="service-checks"><article className="scope-conversation"><div className="scope-conversation-top"><span><Sparkles size={25}/></span><small>YOUR BUSINESS. YOUR STARTING POINT.</small><ArrowUpRight size={22}/></div><h3>A proposal built<br/><em>around your business.</em></h3><p>Bring your priorities, current setup and the people you want to reach. We’ll turn the conversation into a practical plan.</p><dl className="scope-agreement"><div><dt>01 / Focus</dt><dd>The problem worth solving first.</dd></div><div><dt>02 / Scope</dt><dd>Clear deliverables, owners and milestones.</dd></div><div><dt>03 / Review</dt><dd>A useful way to judge the work.</dd></div></dl><BookCallButton service={s.title}>Discuss your scope</BookCallButton><p className="scope-note">Deliverables, review rounds and third-party costs are agreed before work starts.</p></article></div></div></section>
 <section className="section service-workflow" id="workflow"><div className="container"><Eyebrow>FROM THE FIRST CONVERSATION</Eyebrow><h2>Good work has<br/><em>a clear process.</em></h2><ServiceProcess steps={d.steps}/></div></section>
 {project?<section className="section"><div className="container service-project"><Link href={`/work/${project.slug}/`}><Image src={project.image} alt={`${project.label} project example`} width={900} height={650} sizes="(max-width:750px) 90vw,50vw"/></Link><div><Eyebrow>SELECTED PROJECT EXPERIENCE</Eyebrow><h2>{project.label}</h2><p>Explore the documented website work, its brief and the contribution behind the project. We use relevant experience to inform the next brief while designing around your own business.</p><Link href={`/work/${project.slug}/`} className="button">Explore this project ↗︎</Link><p className="scope-note">Portfolio reference. This is not a claim of measured results for every service listed here.</p></div></div></section>:null}
 <section className="section service-value"><div className="container"><Eyebrow>MAKE THE INVESTMENT COUNT</Eyebrow><h2>More clarity.<br/><em>More purpose in every move.</em></h2><div className="value-grid">{d.checks.map(([title,body],i)=><article key={title}><BenefitVisual index={i}/><span>0{i+1} ↗</span><h3>{title}</h3><p>{body}</p></article>)}<article><BenefitVisual index={2}/><span>03 ↗</span><h3>Keep the business in view.</h3><p>{d.metrics.join('. ')}. We agree on useful measures and review them with you.</p></article></div>{['google-ads','microsoft-ads','meta-ads','lead-generation','digital-media-buying'].includes(slug)?<InvestmentPlanner/>:null}</div></section>
 <section className="section cream" id="measurement"><div className="container service-fit"><div><Eyebrow>MAKE THE WORK REVIEWABLE</Eyebrow><h2>Clear inputs.<br/><em>Useful measures.</em></h2><p>We agree on the starting point and review the work against its purpose. More activity is useful when it helps the business, not simply when a report gets longer.</p></div><div className="measurement-pair"><article><h3>What we need from you</h3><CheckList items={d.inputs}/></article><article><h3>What we review together</h3><CheckList items={d.metrics}/></article></div></div></section>
 <ServiceReading service={slug} title={s.title}/>{guaranteeServices.has(slug)?<LeadGuarantee/>:null}
 <section className="section" id="questions"><div className="container faq-layout"><div><Eyebrow>USEFUL TO KNOW</Eyebrow><h2>Your questions.<br/><em>Clear answers.</em></h2><p>Still comparing options? Bring your current website and goals to a short introductory call.</p><BookCallButton>Ask the studio</BookCallButton></div><FAQ items={[...s.faq,...d.faq,...(guaranteeServices.has(slug)?[leadGuaranteeFaq]:[])].filter(([question],index,items)=>items.findIndex(([candidate])=>candidate===question)===index)}/></div></section>
 <section className="section cream"><div className="container"><Eyebrow>BETTER TOGETHER</Eyebrow><h2>Connect the next piece.</h2><div className="related-grid">{s.related.map(slug=>services.find(x=>x.slug===slug)!).map(r=><Link className="directory-card" href={`/services/${r.slug}/`} key={r.slug}><span className="small-label">{r.category}</span><h3>{r.title}</h3><p>{r.intro}</p></Link>)}</div><p className="service-region-link">Looking for support in your market? <Link href="/locations/">Explore our location guides ↗︎</Link></p></div></section><CTA/>

 </div>
}
