import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {LandingView} from '@/components/landing-view';
import {landingPage,landingPages,trialOffer} from '@/lib/landing-pages';
import {absoluteUrl} from '@/lib/seo';

export const dynamicParams=false;
export function generateStaticParams(){return landingPages.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const{slug}=await params;const p=landingPage(slug);if(!p)return {};
 // Campaign pages: reachable by link and by ads, deliberately not indexed.
 return {title:{absolute:`${trialOffer.label}: ${p.title}`},description:trialOffer.summary.slice(0,158),alternates:{canonical:absoluteUrl(p.path+'free/')},robots:{index:false,follow:true}};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const{slug}=await params;const p=landingPage(slug);if(!p)notFound();
 return <LandingView p={p} offer="trial"/>;
}
