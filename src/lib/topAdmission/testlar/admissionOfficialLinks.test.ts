import { test } from 'node:test';
import assert from 'node:assert/strict';
import { safeOfficialUrl, officialAdmissionLinks, officialLinkLabel } from '../admissionOfficialLinks.ts';
import { STARTER_PROGRAMS } from '../admissionTrackerPrograms.ts';
test('starter programs expose explicit application entry points',()=>{
  for (const p of STARTER_PROGRAMS) {
    const links=officialAdmissionLinks(p.id,p.source);
    assert.ok(links.some(l=>l.kind==='application'),p.id);
    assert.ok(links.some(l=>l.kind!=='application'),p.id);
    assert.equal(new Set(links.map(l=>l.url)).size,links.length);
    assert.ok(links.every(l=>safeOfficialUrl(l.url)));
  }
});
test('unknown routes are source-only; hostile links never render as official',()=>{
  assert.deepEqual(officialAdmissionLinks('unknown','https://example.org'),[{kind:'source',name:'',url:'https://example.org/'}]);
  assert.deepEqual(officialAdmissionLinks('unknown','javascript:alert(1)',[{nom:'bad',url:'https://user:pw@example.org'}]),[]);
  assert.equal(safeOfficialUrl('http://example.org'),'');
  assert.deepEqual(officialAdmissionLinks('constructor'),[]);
  const links=officialAdmissionLinks('taibah-university');
  assert.equal(links[0].kind,'application');
  assert.equal(links[0].url,'https://studyinsaudi.sa/en');
  assert.match(officialLinkLabel(links[0]),/Ariza portali/);
});
