import Link from 'next/link';
import Image from './content-image';
import {industryPhotos} from '@/lib/people-photos';
import {AuditOffer} from './audit-offer';
import {PageSchema} from './page-schema';
import {PageHero,Eyebrow,FAQ,CheckList} from './ui';
import {BookCallButton} from './booking';
import type {Industry} from '@/lib/content';
import type {Location} from '@/lib/locations';
import {industryHook} from '@/lib/growth-hooks';
import {cityAngles,industryPlays,placeName,geoIndustriesFor,geoIndustryMeta} from '@/lib/geo-industries';
import {marketBriefs} from '@/lib/location-depth';
import {studioCoverageFaq} from '@/lib/site';

export {geoIndustryMeta};

/** City × industry landing page, e.g. marketing for dentists in Dublin, Ohio. */
export function GeoIndustryPage({location:l,industry:i}:{location:Location;industry:Industry}){
 const path=`/locations/${l.slug}/${i.slug}/`;const place=placeName(l.slug,l.name,l.region);
 const city=cityAngles[l.slug];const play=industryPlays[i.slug];const brief=marketBriefs[l.slug];
 const others=geoIndustriesFor(l.slug).filter(key=>key!==i.slug);
 const faqs:[string,string][]=[
  [`Do you have an office in ${l.name}?`,`No. Wonderweb Studio is a fully remote agency. We work with ${i.audience} in ${place} by video call, shared plans and regular reviews, and we build campaigns around the area you confirm you serve.`],
  [`How soon can a ${play.noun} in ${l.name} expect leads?`,`Paid campaigns and Local Services Ads can produce inquiries within the first weeks once tracking and landing pages are live. Local SEO builds over months. We agree a realistic target for ${play.lead} after reviewing your market, budget and capacity. We do not promise a fixed number.`],
  ...i.questions,
  studioCoverageFaq,
 ];
 return <>
  <PageSchema path={path}/>
  <PageHero featuredPath={path} eyebrow={`${place.toUpperCase()} / ${i.title.toUpperCase()}`} title={`${geoIndustryMeta(l,i).title}`} hook={industryHook(i.slug,place)} description={`${city.market} ${i.intro}`} crumbs={[{label:'Locations',href:'/locations/'},{label:l.name,href:`/locations/${l.slug}/`},{label:i.title}]}>
   <BookCallButton>Plan your {l.name} marketing</BookCallButton>
   <p className="scope-note">A remote team for {place}. Clear scope, regular reviews, no long lock-in.</p>
  </PageHero>
  <section className="section cream"><div className="container content-layout"><div className="prose">
   {industryPhotos[i.slug]?<figure className="people-photo"><Image src={industryPhotos[i.slug].src} alt={`${industryPhotos[i.slug].alt}`} width={1200} height={900} sizes="(max-width:750px) 92vw,700px"/></figure>:null}<h2>What {i.audience} in {l.name} are up against</h2>
   <p>{city.market} {city.radius}</p>
   <p>For a {play.noun}, that means your marketing has to make two things obvious within seconds: that you serve the person’s part of {l.name}, and that you are the credible choice for what they need. Nearby areas such as {city.neighbors} may or may not belong in your plan. We agree that with you before any page or campaign is built.</p>
   {i.needs.map(n=><div key={n.title}><h2>{n.title}</h2><p>{n.body}</p></div>)}
   <h2>{brief.title}</h2><p>{brief.scenario}</p><p>{brief.decision}</p>
  </div><aside className="detail-sidebar"><Eyebrow>YOUR FIRST 90 DAYS</Eyebrow><h2>{l.name}<br/>{i.title}</h2><CheckList items={play.included}/><BookCallButton>Plan the work</BookCallButton><p className="scope-note">Management, production and ad spend are listed separately in your proposal.</p></aside></div></section>
  <section className="section"><div className="container"><Eyebrow>HOW WE GET YOU {play.lead.toUpperCase()}</Eyebrow><h2>Three channels.<br/><em>One plan for {l.name}.</em></h2><div className="service-steps">{play.channels.map(([title,body],n)=><article key={title}><span>0{n+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>{play.proof?<p className="geo-proof"><strong>From our case studies:</strong> {play.proof.text} <Link href={play.proof.href}>Read the case study ↗︎</Link></p>:null}<p className="geo-proof">See how this approach performed for other local businesses in our <Link href="/results/">campaign case studies ↗︎</Link>. Results differ by market, budget and offer.</p></div></section>
  <section className="section cream"><div className="container faq-layout"><h2>Before we begin.</h2><FAQ items={faqs}/></div></section>
  <section className="section"><div className="container location-crosslinks"><Link href={`/locations/${l.slug}/`}>All {l.name} marketing services ↗︎</Link><Link href={`/industries/${i.slug}/`}>Marketing for {i.title.toLowerCase()} ↗︎</Link>{others.map(key=><Link key={key} href={`/locations/${l.slug}/${key}/`}>{l.name} marketing for {key.replaceAll('-',' ')} ↗︎</Link>)}<Link href="/pricing/">Prices and scope ↗︎</Link></div></section>
  <AuditOffer context={`${l.slug} ${i.slug}`}/>
 </>;
}
