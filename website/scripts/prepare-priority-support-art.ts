/** Prepare only the three approved image_gen outputs; leave the originals intact. */
import {readFile,writeFile} from 'node:fs/promises';
import sharp from 'sharp';
import {priorityPagePresentation} from '../src/lib/priority-page-presentation';

async function main(){
 const provenance=JSON.parse(await readFile('scripts/priority-support-art-provenance.json','utf8'));
 const metadata=JSON.parse(await readFile('src/lib/image-metadata.json','utf8'));
 for(const asset of provenance.assets){
  const path=`/editorial/buyer-guides/${asset.name}.webp`;
  const figure=Object.values(priorityPagePresentation).flatMap(p=>p.illustrations).find(i=>i.src===path);
  if(!figure)throw new Error(`Missing presentation for ${path}`);
  await sharp(asset.source).resize(1200,800,{fit:'inside'}).webp({quality:82}).toFile(`public${path}`);
  const info=await sharp(`public${path}`).metadata();
  metadata[path]={title:figure.alt,description:figure.caption,width:info.width,height:info.height,type:'image/webp'};
  console.log(`${path}: ${info.width}x${info.height}`);
 }
 await writeFile('src/lib/image-metadata.json',JSON.stringify(metadata,null,2)+'\n');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
