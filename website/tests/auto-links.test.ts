import test from 'node:test';
import assert from 'node:assert/strict';
import {autoLinkTargets,autoLinkGroups} from '../src/lib/auto-links';
import {seoByPath} from '../src/lib/seo-pages';
import {articles} from '../src/lib/articles';
import {editorialImages} from '../src/lib/editorial-images';

test('in-text links only point at published pages',()=>{
 for(const target of autoLinkTargets)assert.ok(seoByPath.get(target),`missing page for ${target}`);
});
test('every article carries contextual links, never to itself or twice to one page',()=>{
 for(const a of articles){
  const path=`/resources/${a.slug}/`;
  const links=autoLinkGroups(a.sections.map(s=>s.body.split(/\n\n+/)),path,7).flat(2).filter(s=>typeof s!=='string') as {href:string}[];
  assert.ok(links.length>=1&&links.length<=7,`${a.slug}: ${links.length} links`);
  assert.ok(!links.some(l=>l.href===path),`${a.slug} links to itself`);
  assert.equal(new Set(links.map(l=>l.href)).size,links.length,`${a.slug} repeats a destination`);
 }
});
test('every article has its own listing image',()=>{
 const sources=articles.map(a=>editorialImages[a.slug].src);
 assert.equal(new Set(sources).size,sources.length);
});
