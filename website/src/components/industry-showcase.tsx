'use client';

import Link from 'next/link';
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import Image from './content-image';

export type ShowcaseIndustry={label:string;slug:string;alt:string};

/** Industry list with a photo preview that follows hover and keyboard focus. Thumbnails keep it useful on touch screens. */
export function IndustryShowcase({items}:{items:ShowcaseIndustry[]}){
 const [active,setActive]=useState(0);
 return <div className="industry-showcase">
  <div className="industry-preview" aria-hidden="true">
   {items.map((item,i)=><Image key={item.slug} className={i===active?'is-active':''} src={`/photos/${item.slug}.webp`} alt="" width={1200} height={900} sizes="(max-width:900px) 0px,38vw" loading={i===0?'eager':'lazy'}/>)}
   <span className="industry-preview-label">{items[active].label}</span>
  </div>
  <div className="industry-list">
   {items.map((item,i)=><Link href={`/industries/${item.slug}/`} key={item.slug} className={i===active?'is-active':''} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)}>
    <span className="small-label">{String(i+1).padStart(2,'0')}</span>
    <Image className="industry-thumb" src={`/photos/${item.slug}.webp`} alt={item.alt} width={96} height={72} sizes="56px"/>
    <span>{item.label}</span><ArrowUpRight size={22}/>
   </Link>)}
  </div>
 </div>;
}
