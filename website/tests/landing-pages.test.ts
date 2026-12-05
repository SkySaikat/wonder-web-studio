import test from 'node:test';
import assert from 'node:assert/strict';
import {landingConfigs,landingPages,trialOffer} from '../src/lib/landing-pages';
import {seoByPath} from '../src/lib/seo-pages';

test('every configured landing page resolves with a complete offer',()=>{
 assert.equal(landingPages.length,landingConfigs.length);
 for(const p of landingPages){
  assert.ok(p.hook.lead.startsWith('My team and I'),p.slug);
  assert.ok(p.bullets.length>=3&&p.cards.length>=3&&p.steps.length===3&&p.faqs.length>=3,p.slug);
  assert.ok(!/\bbest\b|guarantee[ds]? (?:leads|results|rankings)|#1/i.test(JSON.stringify([p.hook,p.intro,p.bullets])),`${p.slug} makes an unsupported claim`);
  if(p.place)assert.ok(p.faqs.some(([q])=>q.includes('office')),`${p.slug} must state there is no local office`);
  if(p.proof)assert.ok(seoByPath.has(p.proof.href),p.slug);
 }
});
test('landing pages stay out of the indexed page registry and sitemap',()=>{
 for(const p of landingPages)assert.ok(!seoByPath.has(p.path),p.path);
});
test('the 15-day offer never promises a number of leads and always carries its terms',()=>{
 const text=JSON.stringify(trialOffer);
 assert.ok(!/guaranteed|\b\d+ leads\b|#1|\bbest\b/i.test(text));
 assert.ok(trialOffer.terms.includes('New clients')&&trialOffer.terms.includes('ad spend'));
});
