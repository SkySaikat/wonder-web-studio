import downloadGuides from '../data/download-guides.json';
import {guideLandingBySlug,guidePath} from './guide-landings';
import {featuredImagePath} from './featured-path';
import {site} from './site';
import {absoluteUrl} from './seo';
import {seoByPath, seoImagePath, type SeoPage} from './seo-pages';
import imageMetadata from './image-metadata.json';
import {articles} from './articles';
import {pricingOffers,pricingCurrency} from './pricing';

type Node=Record<string,unknown>;
const orgId=`${site.url}/#organization`;
const websiteId=`${site.url}/#website`;
const ref=(id:string)=>({'@id':id});
export function imageSchema(path:string):Node{
 const image=imageMetadata[path as keyof typeof imageMetadata];
 if(!image)throw new Error(`Missing image metadata: ${path}`);
 const url=absoluteUrl(path);
 return {'@type':'ImageObject','@id':`${url}#image`,url,contentUrl:url,name:image.title,caption:image.description,description:image.description,encodingFormat:image.type,width:image.width,height:image.height};
}
export function organizationGraph(){return {'@context':'https://schema.org','@graph':[
 {'@type':'Organization','@id':orgId,name:site.name,legalName:site.legal.name,url:`${site.url}/`,description:site.description,areaServed:site.serviceAreas,knowsAbout:['Web design','SEO','Paid advertising','Social media marketing','US small-business marketing'],email:site.email,logo:ref(`${absoluteUrl('/brand/wonderweb-studio.svg')}#image`),sameAs:site.socials.map(s=>s.url),founder:ref(`${site.url}/#founder`),...(site.phone?{telephone:site.phone}:{}),contactPoint:{'@type':'ContactPoint',contactType:'sales inquiries',email:site.email,...(site.phone?{telephone:site.phone,areaServed:'US'}:{}),url:absoluteUrl('/contact/'),availableLanguage:'English'}},
 {'@type':'Person','@id':`${site.url}/#founder`,name:'Saikat Chowdhury',jobTitle:'Founder & CEO',worksFor:ref(orgId),url:absoluteUrl('/about/'),image:absoluteUrl('/work/saikat.webp'),sameAs:['https://saikatchowdhury.com/'],knowsAbout:['Web design','Web development','E-commerce','Digital marketing']},
 imageSchema('/brand/wonderweb-studio.svg'),
 {'@type':'WebSite','@id':websiteId,url:`${site.url}/`,name:site.name,description:site.description,publisher:ref(orgId),inLanguage:'en'},
 ]};}
export function pageGraph(path:string){
 const page=seoByPath.get(path);if(!page)throw new Error(`No SEO entry for ${path}`);
 const url=absoluteUrl(path);const pageId=`${url}#webpage`;const entityId=`${url}#main-entity`;
 const imagePaths=[...new Set([featuredImagePath(path),...(page.images||[]),seoImagePath(path)])];
 const pageNode:Node={'@type':page.type,'@id':pageId,url,name:page.title,description:page.description,isPartOf:ref(websiteId),publisher:ref(orgId),inLanguage:'en',audience:{'@type':'BusinessAudience',audienceType:page.area?`Businesses in ${page.area.name}`:'US small businesses and home-service companies, with services available worldwide'},primaryImageOfPage:ref(`${absoluteUrl(imagePaths[0])}#image`),image:imagePaths.map(p=>ref(`${absoluteUrl(p)}#image`))};
 if(page.modified)pageNode.dateModified=page.modified;
 if(page.published)pageNode.datePublished=page.published;
 const nodes:Node[]=[pageNode,...imagePaths.map(imageSchema)];
 if(path!=='/'){
  const parts=path.split('/').filter(Boolean);
  const breadcrumbs=['/',...parts.map((_,i)=>`/${parts.slice(0,i+1).join('/')}/`)].filter(p=>seoByPath.has(p));
  pageNode.breadcrumb=ref(`${url}#breadcrumb`);
  nodes.push({'@type':'BreadcrumbList','@id':`${url}#breadcrumb`,itemListElement:breadcrumbs.map((p,i)=>({'@type':'ListItem',position:i+1,name:seoByPath.get(p)?.label||page.label,item:absoluteUrl(p)}))});
 }
 if(page.entity){pageNode.mainEntity=ref(entityId);nodes.push(mainEntity(page,entityId,pageId));}
 else if(page.type==='AboutPage')pageNode.mainEntity=ref(orgId);
 else if(page.type==='ContactPage')pageNode.about=ref(orgId);
 if(path==='/'||path==='/about/'){
  const videoId=`${site.url}/#studio-introduction`;
  pageNode.video=ref(videoId);
  nodes.push({'@type':'VideoObject','@id':videoId,name:'Wonder Web Studio',description:'The original Wonderweb Studio introduction, showing the studio’s creative roots.',thumbnailUrl:'https://i.ytimg.com/vi/vi4cH6cD3Sg/hqdefault.jpg',embedUrl:'https://www.youtube-nocookie.com/embed/vi4cH6cD3Sg',url:'https://www.youtube.com/watch?v=vi4cH6cD3Sg',uploadDate:'2023-11-05T08:08:25-08:00',duration:'PT1M15S',creator:ref(orgId)});
 }
 if(path==='/guides/'){
  const listId=`${url}#guides`;pageNode.mainEntity=ref(listId);
  nodes.push({'@type':'ItemList','@id':listId,name:'Free marketing guides',numberOfItems:downloadGuides.length,itemListElement:downloadGuides.map((g,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'DigitalDocument','@id':`${absoluteUrl(guidePath(g.slug))}#guide`,name:g.title,description:g.description,url:absoluteUrl(guidePath(g.slug)),inLanguage:'en',encodingFormat:'application/pdf',isAccessibleForFree:true,conditionsOfAccess:'Business signup is required before downloading.',publisher:ref(orgId),image:ref(`${absoluteUrl(g.cover)}#image`)}}))});
 }
 const guidePage=path.startsWith('/guides/')?guideLandingBySlug.get(path.split('/')[2]):undefined;
 if(guidePage){
  const g=guidePage.guide;const guideId=`${url}#guide`;
  pageNode.hasPart=ref(guideId);
  nodes.push({'@type':'DigitalDocument','@id':guideId,name:g.title,description:g.description,url:`${url}#free-guide`,inLanguage:'en',encodingFormat:'application/pdf',isAccessibleForFree:true,conditionsOfAccess:'Complete the business-details form and consent to contact to unlock the download.',publisher:ref(orgId),about:ref(entityId),image:ref(`${absoluteUrl(g.cover)}#image`)});
 }
 if(page.children){
  pageNode.mainEntity=ref(`${url}#list`);
  nodes.push({'@type':'ItemList','@id':`${url}#list`,name:page.title,numberOfItems:page.children.length,itemListElement:page.children.map((p,i)=>({'@type':'ListItem',position:i+1,name:seoByPath.get(p)?.label,url:absoluteUrl(p)}))});
 }
 return {'@context':'https://schema.org','@graph':nodes};
}
function mainEntity(page:SeoPage,id:string,pageId:string):Node{
 const base:Node={'@type':page.entity,'@id':id,name:page.label,description:page.description,url:absoluteUrl(page.path),mainEntityOfPage:ref(pageId),image:ref(`${absoluteUrl(featuredImagePath(page.path))}#image`)};
 if(page.entity==='Service')return {...base,name:page.title,serviceType:page.serviceType,provider:ref(orgId),...(page.area?{areaServed:{'@type':page.area.kind,name:page.area.name,containedInPlace:{'@type':page.area.kind==='City'?'State':'Country',name:page.area.region}}}:{areaServed:site.serviceAreas}),...(page.audience?{audience:{'@type':'BusinessAudience',audienceType:page.audience}}:{})};
 if(page.entity==='BlogPosting'||page.entity==='Article'){
  const a=articles.find(a=>page.path===`/resources/${a.slug}/`);
  return {...base,headline:page.label,inLanguage:'en',author:ref(orgId),publisher:ref(orgId),...(page.modified?{dateModified:page.modified}:{}),...(page.published?{datePublished:page.published}:{}),...(a?{articleSection:a.category,...(a.sources?{citation:a.sources.map(s=>s.url)}:{})}:{})};
 }
 if(page.entity==='CreativeWork')return {...base,creator:ref(orgId),inLanguage:'en',image:page.images?.map(p=>ref(`${absoluteUrl(p)}#image`))};
 if(page.entity==='OfferCatalog')return {...base,name:'Website projects, standalone services and monthly partnerships',itemListElement:pricingOffers().map(p=>({'@type':'Offer','@id':`${absoluteUrl('/pricing/')}#offer-${p.id}`,name:p.name,description:`${p.description} ${p.price===undefined?'Tailored quote after discovery.':'Starting price; final scope and quote agreed before purchase.'}`,url:absoluteUrl('/pricing/'),seller:ref(orgId),...(p.price===undefined?{}:{priceSpecification:{'@type':'UnitPriceSpecification',minPrice:p.price,priceCurrency:pricingCurrency,unitText:p.cadence,...(p.months?{billingDuration:p.months,unitCode:'MON'}:{})}}),itemOffered:{'@type':'Service',name:p.name,provider:ref(orgId),...(p.service?{url:absoluteUrl(`/services/${p.service}/`)}:{}),description:p.description}}))};
 return base;
}
