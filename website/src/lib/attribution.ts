/**
 * Where a lead came from. Captured in the visitor's own browser session (sessionStorage, no cookie)
 * the first time a page loads, then attached to any form they submit so the lead email says which
 * ad, page and offer produced it. Nothing here identifies a person; it describes the visit.
 */
const KEY='ww-attribution';
const utmKeys=['utm_source','utm_medium','utm_campaign','utm_term','utm_content'] as const;
const clickKeys=['gclid','gbraid','wbraid','fbclid','msclkid'] as const;
export type Attribution={landingPage?:string;referrer?:string;utm:Record<string,string>;clickIds:Record<string,string>};

const fromUrl=(search:string)=>{const p=new URLSearchParams(search);const utm:Record<string,string>={},clickIds:Record<string,string>={};
 for(const k of utmKeys){const v=p.get(k);if(v)utm[k]=v.slice(0,120)}
 for(const k of clickKeys){const v=p.get(k);if(v)clickIds[k]=v.slice(0,200)}
 return {utm,clickIds}};

/** Call once per page load. Keeps the first page, referrer and campaign tags of the session. */
export function captureAttribution(){
 try{
  const current=fromUrl(window.location.search);const stored=sessionStorage.getItem(KEY);
  if(stored){
   // A later click on a tagged link (a second ad, say) replaces the earlier tags; an untagged page view never erases them.
   if(Object.keys(current.utm).length||Object.keys(current.clickIds).length){const first=JSON.parse(stored) as Attribution;sessionStorage.setItem(KEY,JSON.stringify({...first,utm:{...first.utm,...current.utm},clickIds:{...first.clickIds,...current.clickIds}}));}
   return;
  }
  const referrer=document.referrer&&!document.referrer.startsWith(window.location.origin)?document.referrer.slice(0,300):'';
  sessionStorage.setItem(KEY,JSON.stringify({landingPage:window.location.pathname.slice(0,250),referrer,...current}));
 }catch{/* private mode or storage disabled: the form still works without it */}
}
export function readAttribution():Attribution{
 const current=fromUrl(window.location.search);
 try{const stored=JSON.parse(sessionStorage.getItem(KEY)||'null') as Attribution|null;
  if(stored)return {landingPage:stored.landingPage,referrer:stored.referrer,utm:{...stored.utm,...current.utm},clickIds:{...stored.clickIds,...current.clickIds}};
 }catch{/* fall through */}
 return {landingPage:window.location.pathname.slice(0,250),referrer:'',...current};
}
