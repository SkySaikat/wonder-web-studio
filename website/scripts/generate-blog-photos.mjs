/** One realistic, text-free people photograph per blog guide that previously shared topic artwork. AI-generated; never presented as real clients or staff. */
import {writeFile,mkdir,access,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const key=process.env.GEMINI_API_KEY;if(!key)throw new Error('GEMINI_API_KEY is not configured.');
const model='gemini-3.1-flash-image';
const style='Photorealistic editorial photograph, natural light, shallow depth of field, shot on a 35mm lens, warm and genuine, candid not posed, modern American small-business setting, soft neutral colour palette with a subtle cobalt blue accent in clothing or props. Landscape 16:9. Absolutely no text, letters, numbers, signage, logos, brand names, watermarks or readable screens anywhere in the image; any screen, paper or sticky note shows only blank areas or soft abstract shapes. Realistic hands and faces.';
export const photos={
 'business-website-page-architecture':'A business owner and a designer standing at a wall of blank coloured sticky notes arranged like a site map, one pointing at a note.',
 'website-wireframes-before-visual-design':'A woman reviewing large printed page layouts made only of grey boxes spread on a table, pen in hand, thoughtful.',
 'website-project-photo-selection':'A remodeling contractor and a colleague choosing between printed project photographs laid out on a workbench.',
 'website-design-feedback-review-rounds':'Two people on a video call seen from behind a laptop, one gesturing while giving feedback, relaxed home office.',
 'website-navigation-service-business':'A plumber in a work shirt using a phone one-handed beside his van, scrolling with a focused expression, screen not visible.',
 'website-form-email-crm-delivery':'An office coordinator at a front desk glancing at a phone notification with a smile while a laptop sits open, screens turned away.',
 'cms-content-model-service-business':'A small business employee typing on a laptop at a tidy desk while a colleague leans in to watch and learn.',
 'website-migration-url-inventory':'A man at a desk carefully checking a long printed list with a ruler and highlighter, coffee beside him, no readable text.',
 'website-integration-scope-questions':'Three colleagues in a bright meeting room, one drawing connected boxes and arrows on a whiteboard with no words.',
 'website-development-handoff-acceptance':'A business owner testing a website on a phone and a tablet side by side at a desk, checking items off a clipboard.',
 'website-incident-response-business-owner':'A worried shop owner on the phone behind the counter, laptop open, hand on forehead, early morning light.',
 'quarterly-website-review-priorities':'A business owner and an advisor seated at a round table reviewing printed charts made of plain bars, calm and focused.',
 'website-management-report-what-to-read':'A woman reading a printed report with simple unlabeled charts at a kitchen table, glasses on, relaxed.',
 'website-account-ownership-access-register':'A business owner holding a set of keys and a small notebook at an office desk, organising things carefully.',
 'seasonal-website-updates-service-business':'An HVAC business owner at a desk beside a window showing autumn leaves, planning on a blank wall calendar.',
 'landing-page-lead-qualification-fields':'A homeowner on a sofa filling in something on a tablet with one finger, calm, living room background.',
 'landing-page-traffic-no-inquiries':'A contractor in an office chair looking puzzled at a laptop, chin on hand, screen turned away from camera.',
 'service-page-or-campaign-landing-page':'Two marketers comparing two printed page mock-ups made of blank blocks, each holding one up side by side.',
 'landing-page-test-plan-small-budget':'A small business owner sketching two simple alternatives in a notebook at a cafe table, laptop closed beside.',
 'landing-page-google-meta-message-match':'A woman holding a phone in one hand and looking at a laptop, comparing the two, screens not visible.',
 'thumbnail-title-pairing-guide':'A video creator at an editing desk leaning back and considering, no computer visible in frame, headphones around neck, a camera on the desk.',
 'thumbnail-series-brand-system':'A designer pinning a neat row of small colourful blank cards to a corkboard in a consistent pattern.',
 'refresh-old-video-thumbnails':'A creator sitting on a studio floor sorting older printed photographs into two piles.',
 'thumbnail-testing-brief-and-review':'Two creators holding up two different printed photos side by side and debating which works better, smiling.',
 'thumbnail-production-batch-workflow':'A small content team at a shared table, one with a camera, one with a laptop, one with a tablet, working in flow.',
 'service-page-keyword-overlap':'A roofer and an office manager looking at two near-identical printed pages side by side on a desk, deciding.',
 'seo-reporting-business-decisions':'A business owner in a workshop office pointing at a simple unlabeled upward line chart on a printed sheet.',
 'seo-migration-url-mapping':'A woman drawing lines between two columns of blank cards on a large table, mapping old to new.',
 'refresh-merge-or-retire-content':'An editor sorting printed pages into three trays on a desk, one page in hand.',
 'indexing-triage-for-service-websites':'A technician-minded man at a standing desk with a laptop and notepad, methodically checking, screen turned away.',
 'multi-location-local-seo-structure':'A business owner placing coloured pins on a large plain wall map with no labels, several locations marked.',
 'customer-review-request-workflow':'A smiling technician handing a small blank card to a happy homeowner at the front door after a job.',
 'local-citation-audit':'An office manager on a landline phone ticking a checklist on a clipboard, storefront window light behind.',
 'service-area-pages-with-real-evidence':'A contractor photographing a finished deck with a phone in a suburban backyard on a sunny day.',
 'seasonal-local-seo-planning':'A landscaper and a colleague planning at a tailgate with a blank calendar pad, early spring garden behind.',
 'qualified-lead-tracking-google-ads':'A receptionist with a headset writing a note during a customer call at a bright front desk.',
 'google-ads-budget-by-service':'A business owner dividing small stacks of coins into three groups on a desk next to a calculator with a blank display.',
 'google-search-campaign-launch-checklist':'A marketer and a business owner giving a quick confident handshake over an open laptop, screen away from camera.',
 'google-ads-experiment-log':'A man writing in a lined notebook beside a laptop in a quiet office, methodical and calm.',
 'google-ads-message-match':'A homeowner standing in a kitchen with a leaking tap in the background, urgently searching on a phone.',
 'meta-ad-creative-testing-matrix':'A creative team arranging a grid of printed lifestyle photographs on a studio wall, one stepping back to look.',
 'meta-lead-follow-up-workflow':'A remodeling salesperson in a truck cab returning a call with a smile, notepad on the dash.',
 'meta-ad-fatigue-diagnosis':'A young woman on a train scrolling a phone with a bored, uninterested expression.',
 'meta-retargeting-audience-plan':'A couple on a sofa in the evening, one showing the other something on a phone, curious.',
 'meta-campaign-offer-planning':'A kitchen remodeler and an office manager discussing at a showroom counter with material samples.',
 'social-media-monthly-report-decisions':'A cafe owner and a social media manager reviewing a tablet together at a counter, screen away from camera.',
 'social-media-agency-handover-checklist':'Two professionals handing over a slim folder across a desk, friendly, laptops closed.',
 'social-community-management-response-playbook':'A bakery owner replying on a phone with a smile during a quiet moment behind the counter.',
 'social-platform-selection-small-business':'A boutique owner thinking with a phone in hand, standing among shelves, deciding.',
 'social-media-project-photo-collection':'A painter in overalls taking a phone photo of a freshly painted bright room.',
 'business-content-brief-template':'A writer and a business owner at a table, the writer taking notes on a pad as the owner explains.',
 'content-map-customer-decisions':'A strategist arranging blank index cards in a path across a large table, colleague watching.',
 'repurpose-guide-into-content-assets':'A content creator at a desk with a printed booklet, a phone on a small tripod and a microphone.',
 'editorial-fact-checking-business-content':'An editor with a red pen reviewing printed pages at a desk, reference books beside her.',
 'case-study-content-evidence-brief':'A contractor showing before-and-after printed photos to a writer in a site office.',
 'cms-editorial-roles-permissions':'A manager handing a laptop to a new team member at a shared desk, welcoming gesture.',
 'content-migration-editorial-quality-checks':'A woman comparing two printed pages side by side on a desk, finger tracing one of them, no laptop or devices in frame.',
 'refresh-combine-retire-website-content':'A man sorting old binders on an office shelf, holding two and choosing between them.',
 'multilingual-content-publishing-workflow':'Two colleagues of different backgrounds collaborating warmly at one laptop in a bright office, screen away.',
 'website-content-request-queue':'A team lead moving a plain blank coloured card across a wooden board with three empty unlabeled columns on an office wall, no writing of any kind.',
 'graphic-design-brief-business-project':'A cafe owner explaining an idea with hand gestures to a designer who is sketching simple shapes.',
 'constructive-design-feedback-process':'A designer and a client looking at printed colour layouts with abstract shapes, the client pointing kindly.',
 'design-files-digital-print-handoff':'A print shop worker and a designer checking a large colour proof sheet of abstract shapes at a counter.',
 'campaign-creative-asset-matrix':'A marketer laying out blank cards of different sizes and shapes in rows on a table.',
 'readable-accessible-brand-graphics':'An older man with glasses reading a colourful blank-shaped brochure held at arm’s length, daylight.',
};
await mkdir('public/photos/blog',{recursive:true});
const queue=Object.entries(photos).filter(([slug])=>!process.argv[2]||process.argv[2].split(',').includes(slug));const failed=[];
await Promise.all(Array.from({length:4},async()=>{while(queue.length){const [slug,scene]=queue.shift();const file=`public/photos/blog/${slug}.webp`;
 if(!process.argv[2]){try{await access(file);continue}catch{}}
 for(let attempt=1;attempt<=3;attempt++){try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:`${style}\nSubject: ${scene}`}]}],generationConfig:{responseModalities:['IMAGE'],imageConfig:{aspectRatio:'16:9',imageSize:'1K'}}}),signal:AbortSignal.timeout(180000)});
  if(!r.ok)throw new Error(`Gemini HTTP ${r.status}`);const image=(await r.json()).candidates?.[0]?.content?.parts?.find(p=>p.inlineData)?.inlineData;if(!image)throw new Error('no image');
  await sharp(Buffer.from(image.data,'base64')).resize(1440,810,{fit:'cover'}).webp({quality:82}).toFile(file);console.log(`Generated: ${slug}`);break;
 }catch(e){if(attempt===3){failed.push(slug);console.error(`${slug}: ${e.message}`);}else await new Promise(r=>setTimeout(r,4000*attempt));}}}}));
const assets=[];for(const [slug,scene] of Object.entries(photos)){try{const b=await readFile(`public/photos/blog/${slug}.webp`);assets.push({slug,file:`/photos/blog/${slug}.webp`,scene,sha256:createHash('sha256').update(b).digest('hex')});}catch{}}
await writeFile('scripts/blog-photos-provenance.json',JSON.stringify({model,provider:'Google Gemini API',generated:'2026-12-05',note:'AI-generated illustrative photography. Not real clients, staff or projects.',style,assets},null,2)+'\n');
console.log(JSON.stringify({completed:assets.length,failed}));if(failed.length)process.exitCode=1;
