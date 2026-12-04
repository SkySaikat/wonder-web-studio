/** Realistic, text-free people photography for conversion sections. AI-generated; never presented as real clients or team. */
import {writeFile,mkdir,access,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const key=process.env.GEMINI_API_KEY;if(!key)throw new Error('GEMINI_API_KEY is not configured.');
const model='gemini-3.1-flash-image';
const style='Photorealistic editorial photograph, natural light, shallow depth of field, shot on a 35mm lens, warm and genuine, candid not posed, modern American setting, soft neutral colour palette with a subtle cobalt blue accent in clothing or props. Landscape 4:3. Absolutely no text, letters, numbers, signage, logos, brand names, watermarks or screens with readable content anywhere in the image. Realistic hands and faces.';
export const photos={
 'journey-discovery':'A homeowner in her thirties sitting on a sofa at home, looking at her phone with a focused expression, as if searching for a local service.',
 'journey-confidence':'A couple at a kitchen table looking at a laptop together and nodding, comparing a service provider online, relaxed and reassured.',
 'journey-connection':'A friendly contractor in a clean work shirt standing beside a white work van, smiling while talking on a mobile phone.',
 'journey-momentum':'A small business owner and a colleague in a bright workshop office reviewing results on a tablet together, pleased and engaged.',
 dentists:'A smiling dentist in scrubs talking with a relaxed adult patient seated in a modern dental chair in a bright clinic.',
 'law-firms':'An attorney in smart business attire listening attentively to a client across a desk in a bright modern office.',
 'real-estate':'A real estate agent handing house keys to a happy couple on the front porch of a suburban home.',
 'med-spas':'An aesthetician in a clean uniform consulting warmly with a client in a calm, minimalist treatment room.',
 roofing:'A roofer wearing a safety harness and gloves installing shingles on a residential roof on a clear day.',
 hvac:'An HVAC technician in uniform servicing an outdoor air-conditioning unit beside a house, tools in hand.',
 plumbing:'A plumber kneeling under a kitchen sink fixing a pipe with a wrench, homeowner blurred in the background.',
 electricians:'An electrician in safety glasses working carefully on a residential electrical panel with insulated tools.',
 'bathroom-remodeling':'A tradesperson installing large-format tile in a bright, newly remodeled bathroom with a walk-in shower.',
 'kitchen-remodeling':'A carpenter fitting cabinet doors in a bright newly remodeled kitchen with a stone island.',
 landscaping:'A landscaper planting shrubs in a neat front garden of a suburban home on a sunny morning.',
 'pest-control':'A pest-control technician in a clean uniform inspecting the exterior foundation of a house with a flashlight.',
 'svc-dev':'A web developer working at a laptop in a tidy home office with a second monitor turned away from the camera, concentrating.',
 'svc-ads':'A contractor in a work shirt sitting in the cab of a truck, glancing at a phone with a pleased expression as a new enquiry arrives, phone screen not visible.',
 'svc-social':'A tradesperson holding up a phone to film a finished kitchen renovation for social media, seen from the side.',
 'svc-reviews':'A homeowner shaking hands with a smiling tradesperson at the front door after a finished job.',
 'svc-content':'A photographer with a camera capturing a newly finished living room renovation while the contractor watches.',
 'svc-design':'A graphic designer at a desk arranging colour swatches and printed layouts with abstract shapes only, no text.',
 'svc-email':'A small business owner at a cafe table typing on a laptop with a coffee, relaxed and focused, screen turned away.',
 'svc-automation':'An office manager wearing a headset at a bright front desk, smiling while taking a customer call.',
 'svc-team':'Three colleagues around a table in a bright studio discussing plans, one gesturing, laptops turned away from the camera.',
 'svc-voice':'A homeowner standing in a kitchen speaking a question to a phone held near her mouth, as if asking an AI assistant.',
 'svc-creator':'A video creator adjusting a camera on a tripod in a small home studio with soft lights.',
 'small-business':'A small shop owner in an apron standing proudly at the counter of a bright independent store, smiling at a customer.',
};
await mkdir('public/photos',{recursive:true});
const queue=Object.entries(photos).filter(([slug])=>!process.argv[2]||process.argv[2].split(',').includes(slug));const failed=[];
await Promise.all(Array.from({length:4},async()=>{while(queue.length){const [slug,scene]=queue.shift();const file=`public/photos/${slug}.webp`;
 if(!process.argv[2]){try{await access(file);continue}catch{}}
 try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:`${style}\nSubject: ${scene}`}]}],generationConfig:{responseModalities:['IMAGE'],imageConfig:{aspectRatio:'4:3',imageSize:'1K'}}}),signal:AbortSignal.timeout(180000)});
  if(!r.ok)throw new Error(`Gemini HTTP ${r.status}`);const image=(await r.json()).candidates?.[0]?.content?.parts?.find(p=>p.inlineData)?.inlineData;if(!image)throw new Error('no image');
  await sharp(Buffer.from(image.data,'base64')).resize(1200,900,{fit:'cover'}).webp({quality:82}).toFile(file);console.log(`Generated: ${slug}`);
 }catch(e){failed.push(slug);console.error(`${slug}: ${e.message}`);}}}));
const assets=[];for(const [slug,scene] of Object.entries(photos)){try{const b=await readFile(`public/photos/${slug}.webp`);assets.push({slug,file:`/photos/${slug}.webp`,scene,sha256:createHash('sha256').update(b).digest('hex')});}catch{}}
await writeFile('scripts/people-photos-provenance.json',JSON.stringify({model,provider:'Google Gemini API',generated:'2026-12-05',note:'AI-generated illustrative photography. Not real clients, staff or projects.',style,assets},null,2)+'\n');
console.log(JSON.stringify({completed:assets.length,failed}));if(failed.length)process.exitCode=1;
