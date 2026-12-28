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

test('2027 katalogi: rasmiy havolalar va nominatsiya yo‘li',()=>{
  const ids=['udst-amiri-scholarship','qatar-university','ums-international-priority-scholarship','tias-indonesian-aid','nazarbayev-university-abay-scholarship','ytb-isdb-joint-scholarship'];
  for(const id of ids) {
    const links=officialAdmissionLinks(id);
    assert.ok(links.some(l=>l.kind==='application'),id);
    assert.ok(links.some(l=>l.kind==='scholarship'),id);
    assert.equal(new Set(links.map(l=>l.url)).size,links.length);
    assert.ok(links.every(l=>safeOfficialUrl(l.url)));
  }
  assert.equal(officialAdmissionLinks('udst')[0].url,'https://apply.udst.edu.qa/');
  const kuwait=officialAdmissionLinks('kuwait-university-cultural-scholarship');
  assert.ok(kuwait.some(l=>l.kind==='university'));
  assert.ok(!kuwait.some(l=>l.kind==='application'),'Kuvaytda to‘g‘ridan-to‘g‘ri ariza yo‘li tasdiqlanmagan');
});

test('Brunei exposes the current MFA instructions and separate university application',()=>{
  const links=officialAdmissionLinks('brunei-bdgs');
  assert.ok(links.some(l=>l.kind==='scholarship' && l.url==='https://www.mfa.gov.bn/scholarships/applications'));
  assert.ok(links.some(l=>l.kind==='application' && l.url==='https://apply.utb.edu.bn/'));
  assert.ok(links.some(l=>l.kind==='application' && l.url.includes('apps.katalyst.gov.bn/mfa/BDGS-V3/')));
});
