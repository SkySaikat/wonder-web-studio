import Link from 'next/link';
import type {LinkSegment} from '@/lib/auto-links';

/** Renders body copy whose key phrases link to the page that covers them. */
export function AutoLinked({segments}:{segments:LinkSegment[]}){
 return <>{segments.map((s,i)=>typeof s==='string'?s:<Link className="inline-link" key={i} href={s.href}>{s.text}</Link>)}</>;
}
