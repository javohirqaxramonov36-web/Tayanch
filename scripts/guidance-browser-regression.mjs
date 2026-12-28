// Hosted local-build keyboard regression for optional educational guidance.
// Fresh contexts only; no answers, recordings, account state, or external navigation.
import assert from 'node:assert/strict';
const WIDTHS=[390,1280],TIMEOUT=8000,LIMIT=20000,CLOSE_LIMIT=3000;
const RAVON='/uz/ravon-nutq/';
const SAT='/uz/sat/qollanma/reading-writing/';
const IELTS='/uz/ielts/qollanma/writing-task-2/';
const SPEAKING_GUIDE='/uz/ielts/qollanma/speaking/';
const BLUEBOOK='/uz/sat/qollanma/qayerdan-boshlash/';
const TASK1='/uz/ielts/writing/';
const TASK1_OTHER=Object.freeze(['/uz/ielts/listening/','/uz/ielts/reading/','/uz/ielts/speaking/']);
const PORTFOLIO='/uz/loyiha-portfeli/';
const PLANNER='/uz/ielts/vosita/reja/';
const READING='/uz/ielts/qollanma/reading/';
const MATH_DESMOS='/uz/sat/qollanma/math-desmos/';
const AU_CATALOG='/uz/top-admission/grantlar/';
const COUNTRY_COMPARE='/uz/top-admission/davlatlar/';
const UNIVERSITY_MATCHER='/uz/top-admission/universitetlar/';
const STATISTICS='/uz/sat/qollanma/math/statistika/';
const BEAM_LAB='/uz/loyiha-portfeli/balka/';
const GRAPH_LAB='/uz/sat/qollanma/math/grafik/';
const UNIT_CIRCLE='/uz/sat/qollanma/math/birlik-aylana/';
const LADDER_DEMO='/uz/top-admission/qollanma/ariza-zinapoyasi/';
const APPLICATION_PATH='/uz/top-admission/vosita/topshirish-yoli/';
const EXAM_CENTRAL='/uz/top-admission/imtihonlar/';
const EXAM_COURSE=EXAM_CENTRAL+'kfupm-math/';
const EXAM_MOCK=EXAM_COURSE+'mock/';
const EXTRA_EXAMS=Object.freeze([{"id":"debrecen-math-physics","title":"University of Debrecen Mathematics & Physics","grant":"stipendium-hungaricum","groups":3,"topics":7,"questions":[["de-numbers",[1,2,0,0,0,1,2,3,0,0,2]],["de-equations",[3,1,2,0,3,1,2,0,1,3,1,3]],["de-graphs",[3,2,0,2]],["de-geometry",[2,0,3,1,0,1,2,1,3]],["de-discrete",[2,0,3,1,2,2,1,3]],["de-motion",[1,2,0,3,0,1,2,3,0,1,0,1,3,0,0,2]],["de-energy",[1,2,3,0,1,2,3,0,1,2,1,1,3]]],"mock":[2,1,0,3,1,0,3,2,1,0,3,2],"sources":["https://edu.unideb.hu/p/civil-engineering-bsc","https://edu.unideb.hu/p/exam-topics-and-sample-tests","https://edu.unideb.hu/tartalom/downloads/Examtopics/Mathematics/Admission%20Requirements-Mathematics.pdf","https://edu.unideb.hu/tartalom/dok/physics-szakirodalom_1_1.pdf","https://edu.unideb.hu/tartalom/dok/mathematics_1_1.pdf","https://edu.unideb.hu/tartalom/dok/physics_1_1.pdf"]},{"id":"bme-math-physics","title":"BME Mathematics & Physics","grant":"stipendium-hungaricum","groups":2,"topics":5,"questions":[["bme-algebra",[0,2,1,0,3,1,1,3,0]],["bme-geometry",[3,0,2,1,2,0,2,1,3]],["bme-functions",[2,3,0,2,1]],["bme-matter",[3,0,3,0,2]],["bme-physics",[1,2,3,1,3,0]]],"mock":[1,2,0,3,1,2,0,3,1,2,0,3],"sources":["https://xplore.bme.hu/programme/civil-engineer-bsc/","https://alfa.bme.hu/?lang=en","https://alfa.bme.hu/course/view.php?id=3&lang=en","https://alfa.bme.hu/course/view.php?id=4&lang=en"]},{"id":"turkiye-quantitative","title":"Türkiye Scholarships Quantitative Practice","grant":"turkiye-burslari","groups":2,"topics":4,"questions":[["tr-logic",[1,3,0,2,2,3,1,0,2,3,1,2,0]],["tr-algebra",[0,2,1,3,0,2,1,3,0,3,1,2]],["tr-calculus",[0,2,1,3,0,2,1,3,0,3,1]],["tr-geometry",[0,2,1,2,0,3]]],"mock":[1,0,3,1,2,0,3,1,2,0,3,1],"sources":["https://www.turkiyeburslari.gov.tr/evaluationandselectionprocess","https://tbbsweb.azureedge.net/tbbsweb/Page/TurkiyeScholarhips/EvaluationAndProcess/Sample-Questions.pdf"]},{"id":"csca-math-physics","title":"CSCA Mathematics & Physics","grant":"chinese-government-scholarship","groups":2,"topics":16,"questions":[["cm-sets",[1,2]],["cm-graphs",[0,3]],["cm-powers",[1,2]],["cm-sequences",[0,3]],["cm-calculus",[1,2]],["cm-conics",[0,3]],["cm-vectors",[1,2]],["cm-stat",[0,3]],["cp-motion",[1,2]],["cp-energy",[0,3]],["cp-waves",[1,2]],["cp-electric",[0,3]],["cp-magnet",[1,2]],["cp-thermal",[0,3]],["cp-optics",[1,2]],["cp-modern",[0,3]]],"mock":[0,1,2,3,0,1,2,3,0,1,2,3,0,1,2,3,0,1,2,3,0,1,2,3],"sources":["https://csca.cn/testprep/examsv","https://studyat.nwpu.edu.cn/info/1135/11251.htm","https://eweb.hebut.edu.cn/admission/InternationalStudents/prospectus/d8c8c8690a9941499252df3e506a0934.htm","https://sie.hebut.edu.cn/xzzx/1b030dd5b36d454e949a68345736978d.htm","https://iie-en.gdufs.edu.cn/info/1167/2621.htm"]},{"id":"mext-natural-a","title":"MEXT Natural Sciences A: Math B, Physics & Chemistry","grant":"mext","groups":3,"topics":15,"questions":[["mx-algebra",[1,1]],["mx-sequences",[2,3]],["mx-trig",[0,1]],["mx-conics",[2,2]],["mx-calculus",[0,3]],["mx-motion",[2,1]],["mx-forces",[1,3]],["mx-fields",[0,3]],["mx-thermal",[3,1]],["mx-optics",[1,2]],["mx-atoms",[0,0]],["mx-redox",[1,0]],["mx-stoich",[2,0]],["mx-acids",[0,3]],["mx-organic",[2,3]]],"mock":[3,1,0,2,1,2,3,0,2,3,1,2,0,0,2,3,2,3,1,0,1,1,0,3],"sources":["https://www.studyinjapan.go.jp/en/_mt/2026/04/2027_Guidelines_Undergraduate_E.pdf#page=7","https://www.uz.emb-japan.go.jp/itpr_uz/programMEXT.html","https://www.uz.emb-japan.go.jp/files/101093690.pdf","https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/examination.html","https://www.studyinjapan.go.jp/ja/_mt/2026/10/exam/2025_ga_math%28b%29.pdf","https://www.studyinjapan.go.jp/ja/_mt/2026/10/exam/2025_ga_phy.pdf","https://www.studyinjapan.go.jp/ja/_mt/2026/10/exam/2025_ga_che.pdf"]},{"id":"mbzuai-screening","title":"MBZUAI Undergraduate AI Screening Practice","grant":"mbzuai-undergraduate-scholarship","groups":4,"topics":12,"questions":[["mbz-algebra",[1,3]],["mbz-functions",[0,2]],["mbz-probability",[2,0]],["mbz-statistics",[3,1]],["mbz-vectors",[0,3]],["mbz-calculus",[1,2]],["mbz-discrete",[3,1]],["mbz-logic",[2,0]],["mbz-algorithms",[2,3]],["mbz-syntax",[0,1]],["mbz-structures",[1,0]],["mbz-data-ai",[3,2]]],"mock":[2,0,3,1,1,3,0,2,3,1,2,0,0,2,1,3,1,0,3,2],"sources":["https://mbzuai.ac.ae/admissions/undergraduate-admissions/","https://mbzuai.ac.ae/admissions-aid/","https://mbzuai.ac.ae/academics/undergraduate-program/bachelor-in-artificial-intelligence-engineering"]},{"id":"esat-math-physics","title":"ESAT Mathematics & Physics","grant":"ellison-scholars-undergraduate","groups":3,"topics":12,"questions":[["m1-number",[0,2]],["m1-ratio",[1,3]],["m1-algebra",[2,0]],["m1-geometry-data",[3,1]],["m2-polynomial",[1,3]],["m2-series",[0,2]],["m2-geometry",[3,1]],["m2-calculus",[2,0]],["p-mechanics",[1,2]],["p-energy-matter",[0,3]],["p-circuits-magnetism",[2,3]],["p-waves-atomic",[1,0]]],"mock":[2,0,1,1,3,0,2,3,3,1,0,2],"sources":["https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165424/ESAT_Content_Specification.pdf","https://esat-tmua.ac.uk/about-the-tests/esat-test/","https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/engineering-science","https://eit.org/education-and-scholarships/undergraduate","https://eit.org/education-and-scholarships/faqs"]}]);
const EXTRA_EXAM_ROUTES=Object.freeze(EXTRA_EXAMS.flatMap(e=>[EXAM_CENTRAL+e.id+'/',EXAM_CENTRAL+e.id+'/mock/']));
const EXAM_ROUTES=Object.freeze([EXAM_CENTRAL,EXAM_COURSE,EXAM_MOCK,...EXTRA_EXAM_ROUTES]);
const AU_SLUG='american-university-emerging-global-leader-scholarship';
const AU_DETAIL=AU_CATALOG+AU_SLUG+'/';
export const GUIDANCE_REGRESSION_ROUTES=Object.freeze([RAVON,SAT,IELTS,BLUEBOOK,TASK1,...TASK1_OTHER,PORTFOLIO,READING,PLANNER,MATH_DESMOS,AU_CATALOG,SPEAKING_GUIDE,COUNTRY_COMPARE,UNIVERSITY_MATCHER,STATISTICS,BEAM_LAB,GRAPH_LAB,UNIT_CIRCLE,LADDER_DEMO,APPLICATION_PATH,...EXAM_ROUTES]);
export const GUIDANCE_EXPECTED_CHECKS=WIDTHS.length*GUIDANCE_REGRESSION_ROUTES.length;
const BLUEBOOK_TEXT='In Bluebook, open Practice and Prepare and try Test Preview first to learn the tools (no score or answer feedback). Then choose Full-Length Practice for your first scored diagnostic, a baseline for your study plan.';
function origin(value){
 const u=new URL(value);
 assert(u.protocol==='http:'&&u.hostname==='127.0.0.1'&&u.port&&u.pathname==='/'&&!u.username&&!u.password&&!u.search&&!u.hash&&value===u.origin&&/^http:\/\/127\.0\.0\.1:[1-9][0-9]{0,4}$/.test(value));
 return u.origin;
}
function bounded(promise,ms){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>{const e=Error('Guidance QA deadline');e.code='QA_DEADLINE';reject(e)},ms)})]).finally(()=>clearTimeout(timer));
}
async function noOverflow(page){
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow');
}
async function nativeSummary(details,label){
 assert.equal(await details.count(),1,'disclosure count');
 const summary=details.locator(':scope > summary');
 assert.equal(await summary.count(),1,'summary count');
 assert.equal(await summary.innerText(),label,'visible disclosure label');
 assert.equal(await summary.evaluate(el=>el.tagName==='SUMMARY'&&el.tabIndex===0),true,'native keyboard focusability');
 assert((await summary.ariaSnapshot()).includes(label),'accessible summary name');
 assert.equal(await details.evaluate(el=>el.open),false,'default collapsed');
 return summary;
}
async function toggle(details,summary,key,expected){
 await summary.focus();
 assert.equal(await summary.evaluate(el=>el===document.activeElement),true,'summary focus before key');
 await summary.press(key);
 assert.equal(await details.evaluate(el=>el.open),expected,'native expanded state');
 assert.equal(await summary.evaluate(el=>el===document.activeElement),true,'summary focus retained');
}
async function ravon(page){
 const details=page.locator('#nutq-yordam'),summary=await nativeSummary(details,'Gapda toʻxtab qolsangiz: kichik yordam (ixtiyoriy)');
 const other=page.locator('#nutq-takror');
 assert.equal(await other.count(),1);assert.equal(await other.evaluate(el=>el.open),false);
 const bodies=details.locator(':scope > div[lang="uz"], :scope > div[lang="en"]');
 assert.equal(await bodies.count(),2);
 for(const body of await bodies.all()){
  assert.equal(await body.isVisible(),false);
  assert.equal(await body.locator(':scope > ol > li').count(),3);
 }
 await toggle(details,summary,'Enter',true);
 for(const body of await bodies.all())assert.equal(await body.isVisible(),true);
 assert.match(await details.locator(':scope > div[lang="en"]').innerText(),/I need a moment to organise my thoughts\./);
 assert.equal(await other.evaluate(el=>el.open),false,'other optional guide unaffected');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const body of await bodies.all())assert.equal(await body.isVisible(),false);
}
async function sat(page){
 const all=page.locator('section.rw-examples > details.rw-example');
 assert.equal(await all.count(),16,'sixteen independent original examples');
 for(const d of await all.all())assert.equal(await d.evaluate(el=>el.open),false);
 assert.equal(await page.locator('#rw-examples-h').innerText(),'Sixteen examples: practise the reasoning');
 const details=all.nth(2),summary=await nativeSummary(details,'Command of Evidence: compare changes, not just totals');
 const reasoning=details.locator(':scope > details.rw-reasoning');
 assert.equal(await reasoning.count(),1);
 assert.equal(await reasoning.isVisible(),false,'reasoning hidden until outer opens');
 await toggle(details,summary,'Enter',true);
 const inner=await nativeSummary(reasoning,'Show reasoning');
 assert.equal(await all.nth(0).evaluate(el=>el.open),false);
 assert.equal(await all.nth(1).evaluate(el=>el.open),false);
 assert.equal(await all.nth(3).evaluate(el=>el.open),false);
 assert.equal(await all.nth(4).evaluate(el=>el.open),false);
 await toggle(reasoning,inner,'Space',true);
 const explanation=reasoning.locator(':scope > p').first();
 assert.equal(await explanation.isVisible(),true);
 assert.match(await reasoning.innerText(),/Branch A increased by 36 − 24 = 12 visits/);
 assert.match(await reasoning.innerText(),/Branch B increased by 45 − 38 = 7 visits/);
 await noOverflow(page);
 await toggle(reasoning,inner,'Enter',false);
 assert.equal(await explanation.isVisible(),false);
 await toggle(details,summary,'Space',false);
 assert.equal(await reasoning.isVisible(),false);
 const fourth=all.nth(3),fourthSummary=await nativeSummary(fourth,'Text Structure and Purpose: the job of a sentence');
 const fourthReasoning=fourth.locator(':scope > details.rw-reasoning');
 assert.equal(await fourthReasoning.count(),1);
 assert.equal(await fourthReasoning.evaluate(el=>el.open),false);
 assert.equal(await fourthReasoning.isVisible(),false);
 await toggle(fourth,fourthSummary,'Enter',true);
 for(let index=0;index<3;index++)assert.equal(await all.nth(index).evaluate(el=>el.open),false);
 assert.equal(await all.nth(4).evaluate(el=>el.open),false);
 const target=fourth.locator(':scope > p > strong');
 assert.equal(await target.count(),1);
 assert.equal(await target.isVisible(),true);
 assert.equal(await target.innerText(),'Visitors often struggled to compare maps of the same neighbourhood from different decades.');
 assert.match(await fourth.locator(':scope > p').nth(1).innerText(),/What job does the sentence beginning “Visitors often struggled” do in the passage as a whole\?/);
 const official=fourth.locator(':scope > p.kichik.ikkinchi > a[href="https://satsuite.collegeboard.org/k12-educators/about/alignment/reading"]');
 assert.equal(await official.count(),1);
 assert.equal(await official.isVisible(),true);
 assert.equal(await official.innerText(),'College Board Reading and Writing specifications');
 const fourthInner=await nativeSummary(fourthReasoning,'Show reasoning');
 const fourthAnswer=fourthReasoning.locator(':scope > p');
 assert.equal(await fourthAnswer.count(),1);
 assert.equal(await fourthAnswer.isVisible(),false);
 await toggle(fourthReasoning,fourthInner,'Space',true);
 assert.equal(await fourthAnswer.isVisible(),true);
 assert.equal(await fourthAnswer.innerText(),'It identifies the problem that motivates the change described in the final sentence. The sentence says visitors had difficulty comparing maps, but its role is to explain why the display was reorganised. It does not show that the new arrangement has already worked, since the text gives no result after the change.');
 await noOverflow(page);
 await toggle(fourthReasoning,fourthInner,'Enter',false);
 assert.equal(await fourthAnswer.isVisible(),false);
 await toggle(fourth,fourthSummary,'Space',false);
 assert.equal(await fourthReasoning.isVisible(),false);
 const fifth=all.nth(4),fifthSummary=await nativeSummary(fifth,'Boundaries: match both sides of a supplement');
 assert(await fifthSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'supplement summary touch target');
 const fifthReasoning=fifth.locator(':scope > details.rw-reasoning');
 assert.equal(await fifthReasoning.count(),1);
 assert.equal(await fifthReasoning.isVisible(),false);
 await toggle(fifth,fifthSummary,'Enter',true);
 for(let index=0;index<4;index++)assert.equal(await all.nth(index).evaluate(el=>el.open),false);
 assert.equal(await fifth.locator(':scope > p').nth(0).innerText(),'Text: The repair station—an old shipping container converted into a workshop __ serves cyclists on weekends.');
 assert.equal(await fifth.locator(':scope > p').nth(1).innerText(),'Try: Which punctuation belongs in the blank: a comma, an em dash, a semicolon, or no punctuation?');
 const guide=fifth.locator(':scope > p.kichik.ikkinchi > a[href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Adigital-sat-grammar-practice/x0d47bcec73eb6c4b%3Aboundaries-supplements/a/boundaries-grammar-guide-supplements"]');
 const cb=fifth.locator(':scope > p.kichik.ikkinchi > a[href="https://satsuite.collegeboard.org/k12-educators/about/alignment/reading"]');
 assert.equal(await guide.count(),1);assert.equal(await guide.isVisible(),true);
 assert.equal(await guide.innerText(),'Khan Academy supplements guide');
 assert.equal(await cb.count(),1);assert.equal(await cb.isVisible(),true);
 assert.equal(await cb.innerText(),'College Board Reading and Writing specifications');
 const fifthInner=await nativeSummary(fifthReasoning,'Show reasoning');
 assert(await fifthInner.evaluate(el=>el.getBoundingClientRect().height>=44),'supplement reasoning touch target');
 const fifthAnswer=fifthReasoning.locator(':scope > p');
 assert.equal(await fifthAnswer.count(),1);
 assert.equal(await fifthAnswer.isVisible(),false);
 await toggle(fifthReasoning,fifthInner,'Space',true);
 assert.equal(await fifthAnswer.isVisible(),true);
 assert.equal(await fifthAnswer.innerText(),'The em dash is the answer. Removing the extra description leaves a complete sentence: “The repair station serves cyclists on weekends.” The opening em dash signals the beginning of the supplement; the second em dash closes it. A pair of commas could work if you revised both boundaries, but a comma cannot close this opening dash.');
 await noOverflow(page);
 await toggle(fifthReasoning,fifthInner,'Enter',false);
 assert.equal(await fifthAnswer.isVisible(),false);
 await toggle(fifth,fifthSummary,'Space',false);
 assert.equal(await fifthReasoning.isVisible(),false);
 for(const d of await all.all())assert.equal(await d.evaluate(el=>el.open),false);
 const sixth=all.nth(5),sixthSummary=await nativeSummary(sixth,'Transitions: connect the ideas before choosing a word');
 assert(await sixthSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'transitions summary touch target');
 const sixthReasoning=sixth.locator(':scope > details.rw-reasoning');
 assert.equal(await sixthReasoning.count(),1);
 assert.equal(await sixthReasoning.isVisible(),false);
 await toggle(sixth,sixthSummary,'Enter',true);
 for(let index=0;index<5;index++)assert.equal(await all.nth(index).evaluate(el=>el.open),false);
 assert.equal(await sixth.locator(':scope > p').nth(0).innerText(),'Text: An initial survey suggested that most residents would prefer additional morning buses. __, a later survey found that most residents preferred additional evening buses.');
 assert.equal(await sixth.locator(':scope > p').nth(1).innerText(),'Try: Which transition best completes the passage: However, Therefore, For example, or Similarly?');
 const transitionGuide=sixth.locator('a[href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b%3Atransitions/v/transitions-worked-example"]');
 const transitionCB=sixth.locator('a[href="https://satsuite.collegeboard.org/k12-educators/about/alignment/reading"]');
 assert.equal(await transitionGuide.count(),1);assert.equal(await transitionGuide.isVisible(),true);assert.equal(await transitionGuide.innerText(),'Khan Academy transitions worked example');
 assert.equal(await transitionCB.count(),1);assert.equal(await transitionCB.isVisible(),true);assert.equal(await transitionCB.innerText(),'College Board Reading and Writing specifications');
 const sixthInner=await nativeSummary(sixthReasoning,'Show reasoning');
 assert(await sixthInner.evaluate(el=>el.getBoundingClientRect().height>=44),'transitions reasoning touch target');
 const sixthAnswer=sixthReasoning.locator(':scope > p');
 assert.equal(await sixthAnswer.count(),1);assert.equal(await sixthAnswer.isVisible(),false);
 await toggle(sixthReasoning,sixthInner,'Space',true);
 assert.equal(await sixthAnswer.isVisible(),true);
 assert.equal(await sixthAnswer.innerText(),'However is the answer. First, paraphrase the two ideas: the initial survey points to morning buses; the later survey points to evening buses. The findings contrast. Therefore would signal a result, For example would introduce an illustration, and Similarly would signal agreement. Choose the transition that connects the ideas, not simply the one that sounds formal.');
 await noOverflow(page);
 await toggle(sixthReasoning,sixthInner,'Enter',false);
 assert.equal(await sixthAnswer.isVisible(),false);
 await toggle(sixth,sixthSummary,'Space',false);
 assert.equal(await sixthReasoning.isVisible(),false);
 for(const d of await all.all())assert.equal(await d.evaluate(el=>el.open),false);
 const seventh=all.nth(6),seventhSummary=await nativeSummary(seventh,'Form, Structure, and Sense: find the subject before choosing the verb');
 assert(await seventhSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'agreement summary touch target');
 const seventhReasoning=seventh.locator(':scope > details.rw-reasoning');
 assert.equal(await seventhReasoning.count(),1);assert.equal(await seventhReasoning.isVisible(),false);
 await toggle(seventh,seventhSummary,'Enter',true);
 for(let index=0;index<6;index++)assert.equal(await all.nth(index).evaluate(el=>el.open),false);
 assert.equal(await seventh.locator(':scope > p').nth(0).innerText(),'Text: The inventory of spare parts for the repair stations __ one page.');
 assert.equal(await seventh.locator(':scope > p').nth(1).innerText(),'Try: Which present-tense verb fits: occupies or occupy?');
 const agreementGuide=seventh.locator('a[href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Adigital-sat-grammar-practice/x0d47bcec73eb6c4b%3Afss-sva/a/fss-grammar-guide-subject-verb-agreement"]');
 const agreementCB=seventh.locator('a[href="https://satsuite.collegeboard.org/k12-educators/about/alignment/reading"]');
 assert.equal(await agreementGuide.count(),1);assert.equal(await agreementGuide.isVisible(),true);assert.equal(await agreementGuide.innerText(),'Khan Academy subject-verb agreement guide');
 assert.equal(await agreementCB.count(),1);assert.equal(await agreementCB.isVisible(),true);assert.equal(await agreementCB.innerText(),'College Board Reading and Writing specifications');
 const seventhInner=await nativeSummary(seventhReasoning,'Show reasoning');
 assert(await seventhInner.evaluate(el=>el.getBoundingClientRect().height>=44),'agreement reasoning touch target');
 const seventhAnswer=seventhReasoning.locator(':scope > p');
 assert.equal(await seventhAnswer.count(),1);assert.equal(await seventhAnswer.isVisible(),false);
 await toggle(seventhReasoning,seventhInner,'Space',true);
 assert.equal(await seventhAnswer.isVisible(),true);
 assert.equal(await seventhAnswer.innerText(),'Occupies is the answer. The subject is the inventory, whose main noun is singular. The words of spare parts for the repair stations describe the inventory; the plural nouns parts and stations are not the subject. Reduce the sentence to The inventory occupies one page, then restore the description. With a plural subject, The inventories occupy two pages would be correct instead.');
 await noOverflow(page);
 await toggle(seventhReasoning,seventhInner,'Enter',false);
 assert.equal(await seventhAnswer.isVisible(),false);
 await toggle(seventh,seventhSummary,'Space',false);
 assert.equal(await seventhReasoning.isVisible(),false);
 for(const d of await all.all())assert.equal(await d.evaluate(el=>el.open),false);
 const eighth=all.nth(7),eighthSummary=await nativeSummary(eighth,'Words in Context: use the contrast to predict a precise word');
 assert(await eighthSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'words in context summary touch target');
 const eighthReasoning=eighth.locator(':scope > details.rw-reasoning');
 assert.equal(await eighthReasoning.count(),1);assert.equal(await eighthReasoning.isVisible(),false);
 await toggle(eighth,eighthSummary,'Enter',true);
 for(let index=0;index<7;index++)assert.equal(await all.nth(index).evaluate(el=>el.open),false);
 assert.equal(await eighth.locator(':scope > p').nth(0).innerText(),"Text: An early trial of a classroom scheduling app produced encouraging results. A larger trial found that the app was useful in only two of six classrooms. These later findings __ the team's enthusiasm without eliminating it.");
 assert.equal(await eighth.locator(':scope > p').nth(1).innerText(),'Try: Before choosing a word, predict the meaning the blank needs. Which fits best: strengthened, tempered, erased, or documented?');
 const wordsGuide=eighth.locator('a[href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-craft-and-structure/x0d47bcec73eb6c4b%3Awords-in-context/a/words-in-context-top-tips"]');
 const wordsCB=eighth.locator('a[href="https://satsuite.collegeboard.org/practice/student-question-bank/reading-writing"]');
 assert.equal(await wordsGuide.count(),1);assert.equal(await wordsGuide.isVisible(),true);assert.equal(await wordsGuide.innerText(),'Khan Academy words in context tips');
 assert.equal(await wordsCB.count(),1);assert.equal(await wordsCB.isVisible(),true);assert.equal(await wordsCB.innerText(),'College Board Reading and Writing skills');
 const eighthInner=await nativeSummary(eighthReasoning,'Show reasoning');
 assert(await eighthInner.evaluate(el=>el.getBoundingClientRect().height>=44),'words in context reasoning touch target');
 const eighthAnswer=eighthReasoning.locator(':scope > p');
 assert.equal(await eighthAnswer.count(),1);assert.equal(await eighthAnswer.isVisible(),false);
 await toggle(eighthReasoning,eighthInner,'Space',true);
 assert.equal(await eighthAnswer.isVisible(),true);
 assert.equal(await eighthAnswer.innerText(),'Tempered is the answer: here it means moderated or reduced. The later findings were less encouraging, but the phrase without eliminating it shows that some enthusiasm remained. Strengthened points in the opposite direction, erased is too absolute, and documented does not express a change in enthusiasm. Use both the contrast and the degree of change to choose the most precise word.');
 await noOverflow(page);
 await toggle(eighthReasoning,eighthInner,'Enter',false);
 assert.equal(await eighthAnswer.isVisible(),false);
 await toggle(eighth,eighthSummary,'Space',false);
 assert.equal(await eighthReasoning.isVisible(),false);
 for(const d of await all.all())assert.equal(await d.evaluate(el=>el.open),false);
 const ninth=all.nth(8),ninthSummary=await nativeSummary(ninth,'Central Ideas and Details: separate the main point from a true detail');
 assert(await ninthSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'central ideas summary touch target');
 const ninthReasoning=ninth.locator(':scope > details.rw-reasoning');
 assert.equal(await ninthReasoning.count(),1);assert.equal(await ninthReasoning.isVisible(),false);
 await toggle(ninth,ninthSummary,'Enter',true);
 for(let index=0;index<8;index++)assert.equal(await all.nth(index).evaluate(el=>el.open),false);
 assert.equal(await ninth.locator(':scope > p').nth(0).innerText(),'Text: A town museum moved fragile maps from a bright hall into low-light display cases. To keep fine details accessible, it provided enlarged digital images nearby. Visitors could examine the drawings without exposing the original maps to bright light.');
 assert.equal(await ninth.locator(':scope > p').nth(1).innerText(),'Try: Summarize the passage in one sentence before reading these two statements: A. The museum moved maps into low-light cases. B. The museum combined preservation with continued access to map details. Which is the main idea? Which action helped visitors examine the details?');
 const centralGuide=ninth.locator('a[href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-information-and-ideas/x0d47bcec73eb6c4b%3Acentral-ideas-and-details/a/central-ideas-and-details-top-tips"]');
 const centralCB=ninth.locator('a[href="https://satsuite.collegeboard.org/practice/student-question-bank/reading-writing"]');
 assert.equal(await centralGuide.count(),1);assert.equal(await centralGuide.isVisible(),true);assert.equal(await centralGuide.innerText(),'Khan Academy central ideas and details tips');
 assert.equal(await centralCB.count(),1);assert.equal(await centralCB.isVisible(),true);assert.equal(await centralCB.innerText(),'College Board Reading and Writing skills');
 const ninthInner=await nativeSummary(ninthReasoning,'Show reasoning');
 assert(await ninthInner.evaluate(el=>el.getBoundingClientRect().height>=44),'central ideas reasoning touch target');
 const ninthAnswer=ninthReasoning.locator(':scope > p');
 assert.equal(await ninthAnswer.count(),1);assert.equal(await ninthAnswer.isVisible(),false);
 await toggle(ninthReasoning,ninthInner,'Space',true);
 assert.equal(await ninthAnswer.isVisible(),true);
 assert.equal(await ninthAnswer.innerText(),'B is the main idea. A is accurate, but it covers only the display change. B connects that change with the digital images and explains the overall approach. For the detail question, the passage specifically identifies the enlarged digital images. Do not reject a true statement simply because it is too narrow for a main-idea question; the same statement may answer a different question about a detail.');
 await noOverflow(page);
 await toggle(ninthReasoning,ninthInner,'Enter',false);
 assert.equal(await ninthAnswer.isVisible(),false);
 await toggle(ninth,ninthSummary,'Space',false);
 assert.equal(await ninthReasoning.isVisible(),false);
 for(const d of await all.all())assert.equal(await d.evaluate(el=>el.open),false);
 const tenth=all.nth(9),tenthSummary=await nativeSummary(tenth,'Subject-modifier placement: identify who performs the opening action');
 assert(await tenthSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'modifier summary touch target');
 const tenthReasoning=tenth.locator(':scope > details.rw-reasoning');
 assert.equal(await tenthReasoning.count(),1);assert.equal(await tenthReasoning.isVisible(),false);
 await toggle(tenth,tenthSummary,'Enter',true);
 for(let index=0;index<9;index++)assert.equal(await all.nth(index).evaluate(el=>el.open),false);
 assert.equal(await tenth.locator(':scope > p').nth(0).innerText(),'Text A: After comparing the two drafts, the editor revised the introduction.');
 assert.equal(await tenth.locator(':scope > p').nth(1).innerText(),'Text B: After comparing the two drafts, the introduction was revised by the editor.');
 assert.equal(await tenth.locator(':scope > p').nth(2).innerText(),'Try: Which version makes the actor of the opening phrase grammatically clear, and why?');
 const modifierGuide=tenth.locator('a[href="https://owl.purdue.edu/owl/general_writing/mechanics/dangling_modifiers_and_how_to_correct_them.html"]');
 const modifierCB=tenth.locator('a[href="https://satsuite.collegeboard.org/practice/student-question-bank/reading-writing"]');
 assert.equal(await modifierGuide.count(),1);assert.equal(await modifierGuide.isVisible(),true);assert.equal(await modifierGuide.innerText(),'Purdue OWL dangling modifiers guide');
 assert.equal(await modifierCB.count(),1);assert.equal(await modifierCB.isVisible(),true);assert.equal(await modifierCB.innerText(),'College Board Reading and Writing skills');
 const tenthInner=await nativeSummary(tenthReasoning,'Show reasoning');
 assert(await tenthInner.evaluate(el=>el.getBoundingClientRect().height>=44),'modifier reasoning touch target');
 const tenthAnswer=tenthReasoning.locator(':scope > p');
 assert.equal(await tenthAnswer.count(),1);assert.equal(await tenthAnswer.isVisible(),false);
 await toggle(tenthReasoning,tenthInner,'Space',true);
 assert.equal(await tenthAnswer.isVisible(),true);
 assert.equal(await tenthAnswer.innerText(),'A is correct. Ask who compared the drafts: the editor did. In A, the editor is the subject immediately following the opening phrase. In B, the grammatical subject is the introduction, which cannot compare drafts. Mentioning the editor later does not fix the dangling modifier. Passive voice is not automatically wrong; the problem is the match between this introductory phrase and the following subject.');
 await noOverflow(page);
 await toggle(tenthReasoning,tenthInner,'Enter',false);
 assert.equal(await tenthAnswer.isVisible(),false);
 await toggle(tenth,tenthSummary,'Space',false);
 assert.equal(await tenthReasoning.isVisible(),false);
 for(const d of await all.all())assert.equal(await d.evaluate(el=>el.open),false);
 const eleventh=all.nth(10),eleventhSummary=await nativeSummary(eleventh,'Inferences: choose the conclusion supported by the evidence');
 const inferenceReasoning=eleventh.locator(':scope > details.rw-reasoning');
 assert.equal(await inferenceReasoning.isVisible(),false);
 await toggle(eleventh,eleventhSummary,'Enter',true);
 assert.equal(await eleventh.locator(':scope > ol > li').count(),4);
 assert.match(await eleventh.locator(':scope > p').first().innerText(),/same room/);
 assert.equal(await eleventh.locator('a[href="https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf"]').count(),1);
 assert.equal(await eleventh.locator('a[href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-information-and-ideas/x0d47bcec73eb6c4b%3Ainferences/v/inferences-worked-example"]').count(),1);
 const inferenceInner=await nativeSummary(inferenceReasoning,'Show reasoning');
 await toggle(inferenceReasoning,inferenceInner,'Space',true);
 assert.match(await inferenceReasoning.innerText(),/A is the best inference/);
 assert.match(await inferenceReasoning.innerText(),/does not prove a universal rule/);
 await noOverflow(page);
 await toggle(inferenceReasoning,inferenceInner,'Enter',false);
 await toggle(eleventh,eleventhSummary,'Space',false);
 const twelfth=all.nth(11),twelfthSummary=await nativeSummary(twelfth,'Cross-Text Connections: challenge a causal conclusion');
 await toggle(twelfth,twelfthSummary,'Enter',true);
 assert.equal(await twelfth.locator(':scope > ol > li').count(),4);
 const rebuttal=twelfth.locator(':scope > details.rw-reasoning'),rebuttalSummary=await nativeSummary(rebuttal,'Show reasoning');
 await toggle(rebuttal,rebuttalSummary,'Space',true);
 assert.match(await rebuttal.innerText(),/C is best/);assert.match(await rebuttal.innerText(),/labels alone caused it/);
 await noOverflow(page);
 await toggle(rebuttal,rebuttalSummary,'Enter',false);await toggle(twelfth,twelfthSummary,'Space',false);
 const thirteenth=all.nth(12),thirteenthSummary=await nativeSummary(thirteenth,'Command of Evidence: find the detail that supports the claim');
 await toggle(thirteenth,thirteenthSummary,'Enter',true);
 assert.equal(await thirteenth.locator(':scope > ol > li').count(),4);
 assert.match(await thirteenth.locator(':scope > ol > li').nth(1).innerText(),/handwritten note identified an intermediate stop at Quarry Road station/);
 const evidence=thirteenth.locator(':scope > details.rw-reasoning'),evidenceSummary=await nativeSummary(evidence,'Show reasoning');
 await toggle(evidence,evidenceSummary,'Space',true);
 assert.match(await evidence.innerText(),/B is best/);assert.match(await evidence.innerText(),/specific claim rather than merely discussing the same subject/);
 await noOverflow(page);
 await toggle(evidence,evidenceSummary,'Enter',false);await toggle(thirteenth,thirteenthSummary,'Space',false);
 const claimChecks=[{index:13,title:'Command of Evidence: check both the count and proportion',answer:/C is best/,evidence:/Both conditions must be true for the same two groups/},{index:14,title:'Command of Evidence: a two-part literary claim',answer:/B is best/,evidence:/evidence for just one is insufficient/},{index:15,title:'Pronoun-antecedent agreement: find what owns the feature',answer:/C is correct/,evidence:/search bar belongs to the singular exhibit, not the physical tools/}];
 for(const check of claimChecks){
  const item=all.nth(check.index), summary=await nativeSummary(item,check.title);
  await toggle(item,summary,'Enter',true);
  assert.equal(await item.locator(':scope > ol > li').count(),4);
  const reasoning=item.locator(':scope > details.rw-reasoning'),inner=await nativeSummary(reasoning,'Show reasoning');
  await toggle(reasoning,inner,'Space',true);
  assert.match(await reasoning.innerText(),check.answer);
  assert.match(await reasoning.innerText(),check.evidence);
  await noOverflow(page);
  await toggle(reasoning,inner,'Enter',false);
  await toggle(item,summary,'Space',false);
 }
 for(const d of await all.all())assert.equal(await d.evaluate(el=>el.open),false);
}
async function cohesion(page){
 const wrapper=page.locator('#mezonlar > div.kul:has(details.boglanish-namuna)');
 assert.equal(await wrapper.count(),1);
 const label=wrapper.locator(':scope > p.ustki-yorliq');
 assert.equal(await label.count(),1);
 assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch cohesion example · not scored');
 assert.equal(await label.innerText(),'ORIGINAL TAYANCH COHESION EXAMPLE · NOT SCORED');
 assert.equal(await wrapper.locator(':scope > h3').innerText(),'Make the reference clear');
 const prompt=wrapper.locator(':scope > p[lang="en"]');
 assert.equal(await prompt.count(),1);
 assert.equal(await prompt.isVisible(),true);
 assert.equal(await prompt.innerText(),'A library could install book-return lockers and ask volunteers to help visitors. They could reduce queues.');
 assert.equal(await wrapper.locator(':scope > p.ikkinchi-m').innerText(),'If you mean the lockers, not the volunteers, what would make the connection clearer?');
 const details=wrapper.locator(':scope > details.boglanish-namuna');
 const summary=await nativeSummary(details,'Reveal a clearer connection');
 const rows=details.locator(':scope > p');
 assert.equal(await rows.count(),2);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=wrapper.locator(':scope > p.izoh-m > a[href="https://ielts.org/take-a-test/preparation-resources/writing-test-resources/"]');
 assert.equal(await source.count(),1);
 assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'IELTS guidance on coherence and cohesion');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'The lockers could reduce queues because readers could return books without waiting for a volunteer.');
 assert.equal(await rows.nth(1).innerText(),'A pronoun can avoid repetition only when its reference is clear. Here, repeating the precise noun removes ambiguity, and because links the possible result to its reason. Choose linking words for the relationship you mean, not simply to add more of them.');
 assert.equal(await rows.nth(1).locator(':scope > i').innerText(),'because');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
}
async function lexicalChoice(page){
 const wrapper=page.locator('#mezonlar > div.kul:has(details.lexical-namuna)');
 assert.equal(await wrapper.count(),1);
 const label=wrapper.locator(':scope > p.ustki-yorliq');
 assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch vocabulary example · not scored');
 assert.equal(await label.innerText(),'ORIGINAL TAYANCH VOCABULARY EXAMPLE · NOT SCORED');
 assert.equal(await wrapper.locator(':scope > h3').innerText(),'Choose words that fit together');
 assert.equal(await wrapper.locator(':scope > p[lang="en"]').innerText(),'The council should perform a decision about bus routes after collecting feedback.');
 assert.equal(await wrapper.locator(':scope > p.ikkinchi-m').innerText(),'The meaning is understandable, but which verb naturally goes with decision in this context?');
 const details=wrapper.locator(':scope > details.lexical-namuna');
 const summary=await nativeSummary(details,'Reveal two natural alternatives');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'vocabulary summary touch target');
 const rows=details.locator(':scope > ul > li');
 assert.equal(await rows.count(),2);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=wrapper.locator(':scope > p.izoh-m > a[href="https://takeielts.britishcouncil.org/prepare/writing/tips-lexical-resources"]');
 assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'British Council guidance on lexical resource');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'The council should make a decision about bus routes after collecting feedback.');
 assert.equal(await rows.nth(1).innerText(),'The council should decide what to do about bus routes after collecting feedback.');
 assert.equal(await details.locator(':scope > p.ikkinchi-m').innerText(),'Make a decision is a natural word combination (collocation). Decide is another precise way to express the action. A longer or less common word does not automatically improve the sentence; choose vocabulary that conveys your intended meaning in context.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 assert.equal(await page.locator('#mezonlar details.boglanish-namuna').evaluate(el=>el.open),false);
}
async function ielts(page){
 assert.deepEqual(await page.locator('section.format[aria-label="Format card"] > div:nth-child(2) > .f-qiymat, section.format[aria-label="Format card"] > div:nth-child(2) > .f-izoh').allTextContents(),['About 40 minutes','recommended; both tasks share 60 minutes']);
 await cohesion(page);
 await lexicalChoice(page);
 {
  const section=page.locator('aside[aria-labelledby="position-consistency-h"]'),details=section.locator('details.position-consistency');
  const summary=await nativeSummary(details,'Reveal a consistent argument');
  await toggle(details,summary,'Enter',true);assert.match(await details.innerText(),/B is consistent/);assert.equal(await details.locator('ul > li').count(),2);await noOverflow(page);await toggle(details,summary,'Space',false);
 }
 {
  const wrapper=page.locator('#mezonlar > div.kul:has(details.grammar-namuna)');
  assert.equal(await wrapper.count(),1);
  const label=wrapper.locator(':scope > p.ustki-yorliq');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch grammar example · not scored');
  assert.equal(await label.innerText(),'ORIGINAL TAYANCH GRAMMAR EXAMPLE · NOT SCORED');
  assert.equal(await wrapper.locator(':scope > h3').innerText(),'Complete a dependent clause');
  assert.equal(await wrapper.locator(':scope > p[lang="en"]').innerText(),'Although the new bus route is faster.');
  assert.equal(await wrapper.locator(':scope > p.ikkinchi-m').innerText(),'The fragment gives one side of a contrast, but what is missing? Imagine that the route serves fewer neighbourhoods than before.');
  const details=wrapper.locator(':scope > details.grammar-namuna'),summary=await nativeSummary(details,'Reveal two complete alternatives');
  assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'grammar summary touch target');
  const rows=details.locator(':scope > ul > li'),explanation=details.locator(':scope > p');
  assert.equal(await rows.count(),2);assert.equal(await explanation.count(),1);
  for(const row of [...await rows.all(),explanation])assert.equal(await row.isVisible(),false);
  const official=wrapper.locator('a[href="https://ielts.org/take-a-test/preparation-resources/writing-test-resources/"]');
  const bc=wrapper.locator('a[href="https://takeielts.britishcouncil.org/prepare/writing/tips-grammar"]');
  assert.equal(await official.count(),1);assert.equal(await official.isVisible(),true);assert.equal(await official.innerText(),'IELTS guidance on grammatical range and accuracy');
  assert.equal(await bc.count(),1);assert.equal(await bc.isVisible(),true);assert.equal(await bc.innerText(),'British Council Writing grammar guidance');
  await toggle(details,summary,'Enter',true);
  for(const row of [...await rows.all(),explanation])assert.equal(await row.isVisible(),true);
  assert.deepEqual(await rows.allTextContents(),['Although the new bus route is faster, it serves fewer neighbourhoods than before.','The new bus route is faster. However, it serves fewer neighbourhoods than before.']);
  assert.equal(await explanation.innerText(),'Although introduces a dependent clause here, so it needs an independent clause to complete the contrast. In the first repair, the comma separates the opening dependent clause from the main clause. In the second, two complete sentences communicate the same contrast. Use the structure that expresses your meaning clearly, rather than forcing a longer or more complex sentence.');
  await noOverflow(page);
  await toggle(details,summary,'Space',false);
  for(const row of [...await rows.all(),explanation])assert.equal(await row.isVisible(),false);
  assert.equal(await page.locator('#mezonlar details.boglanish-namuna').evaluate(el=>el.open),false);
  assert.equal(await page.locator('#mezonlar details.lexical-namuna').evaluate(el=>el.open),false);
 }
 const details=page.locator('#turlar > div.kul > details.reja-namuna');
 const summary=await nativeSummary(details,'Reveal one possible plan');
 const label=page.locator('#turlar > div.kul > p.ustki-yorliq');
 assert.equal(await label.count(),1);
 assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch planning example · not scored');
 assert.equal(await label.innerText(),'ORIGINAL TAYANCH PLANNING EXAMPLE · NOT SCORED');
 const rows=details.locator(':scope > ul > li');
 assert.equal(await rows.count(),3);
 assert.equal(await rows.first().isVisible(),false);
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.match(await details.innerText(),/Discuss both sides and explain why one matters more\./);
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 assert.equal(await rows.first().isVisible(),false);
 const twoPart=page.locator('#turlar > aside[aria-labelledby="two-part-prompt-h"]');
 assert.equal(await twoPart.count(),1);
 const twoLabel=twoPart.locator(':scope > p.ustki-yorliq');
 assert.equal(await twoLabel.count(),1);assert.equal(await twoLabel.isVisible(),true);
 assert.equal(await twoLabel.textContent(),'Original Tayanch planning example · not scored');
 assert.equal(await twoLabel.innerText(),'ORIGINAL TAYANCH PLANNING EXAMPLE · NOT SCORED');
 assert.equal(await twoPart.locator(':scope > h3').innerText(),'Answer both direct questions, not just the topic');
 assert.equal(await twoPart.locator(':scope > p[lang="en"]').innerText(),'Some people throw away usable clothes instead of passing them on to others. Why might this happen? What could local organisations do to encourage people to reuse clothes?');
 assert.equal(await twoPart.locator(':scope > p.ikkinchi-m').innerText(),'A plan that only lists reasons would leave the second question unanswered. Can you develop a relevant idea for each question?');
 const twoDetails=twoPart.locator(':scope > details.two-part-plan'),twoSummary=await nativeSummary(twoDetails,'Reveal a plan that covers both questions');
 assert(await twoSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'two-part plan summary touch target');
 const twoRows=twoDetails.locator(':scope > ul > li'),twoNotes=twoDetails.locator(':scope > p.ikkinchi-m');
 assert.equal(await twoRows.count(),2);assert.equal(await twoNotes.count(),2);
 for(const item of [...await twoRows.all(),...await twoNotes.all()])assert.equal(await item.isVisible(),false);
 assert.deepEqual(await twoRows.allTextContents(),['Why it might happen: people may find it inconvenient to donate clothes if collection points are far away or they do not know where to take them.','What local organisations could do: provide clearly marked collection points in accessible places and explain where the clothes will go, making it easier to pass them on.']);
 const twoSource=twoPart.locator('a[href="https://ielts.org/take-a-test/preparation-resources/writing-test-resources"]');
 const twoVideo=twoPart.locator('a[href="https://www.youtube.com/watch?v=9__zM_Q6lM8"]');
 assert.equal(await twoSource.count(),1);assert.equal(await twoSource.isVisible(),true);assert.equal(await twoSource.innerText(),'IELTS Task Response transcript');
 assert.equal(await twoVideo.count(),1);assert.equal(await twoVideo.isVisible(),true);assert.equal(await twoVideo.innerText(),'IDP IELTS Task Response video');
 await toggle(twoDetails,twoSummary,'Enter',true);
 for(const item of [...await twoRows.all(),...await twoNotes.all()])assert.equal(await item.isVisible(),true);
 assert.equal(await twoNotes.nth(0).innerText(),'The first idea addresses a possible reason, while the second proposes an action and explains how it could help. Check that you develop and support both ideas in your response. Do not replace one answer with a general discussion of waste; the number of paragraphs is flexible.');
 assert.equal(await twoNotes.nth(1).innerText(),'This is an original planning exercise, not a full essay or an official IELTS question. Write the actual response in connected prose rather than submitting these notes.');
 for(const old of [details,page.locator('#mezonlar details.boglanish-namuna'),page.locator('#mezonlar details.lexical-namuna'),page.locator('#mezonlar details.grammar-namuna')])assert.equal(await old.evaluate(el=>el.open),false);
 await noOverflow(page);
 await toggle(twoDetails,twoSummary,'Space',false);
 for(const item of [...await twoRows.all(),...await twoNotes.all()])assert.equal(await item.isVisible(),false);
 assert.equal(await details.evaluate(el=>el.open),false);
}
async function task1(page,positive){
 const all=page.locator('.task1-namuna');
 if(!positive){assert.equal(await all.count(),0,'Task 1 example absent outside Writing');return;}
 assert.equal(await all.count(),4,'Writing-only Task 1 examples');
 const example=page.locator('li[aria-labelledby="b-qollanma"] .task1-namuna:not(.task1-data-namuna):not(.task1-map-namuna):not(.task1-share-namuna)');
 assert.equal(await example.count(),1);
 const label=example.locator(':scope > p.ustki');
 assert.equal(await label.count(),1);
 assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch Task 1 example · not scored');
 assert.equal(await example.locator(':scope > h3').innerText(),'Academic Writing: the overview of a process');
 const details=example.locator(':scope > details');
 const summary=await nativeSummary(details,'Reveal an overview and a supporting detail');
 const rows=details.locator(':scope > p');
 assert.equal(await rows.count(),3);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const sources=example.locator(':scope > p.kichik > a');
 assert.equal(await sources.count(),2);
 assert.deepEqual(await sources.evaluateAll(links=>links.map(a=>a.getAttribute('href'))),[
  'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing',
  'https://ielts.org/news-and-insights/preparing-learners-for-task-1-on-the-ielts-academic-writing-test'
 ]);
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'Overview: Overall, physical photographs are turned into a checked digital collection, while the originals are retained.');
 assert.equal(await rows.nth(1).innerText(),'Supporting detail: After scanning, the files are checked for image quality before publication.');
 assert.equal(await rows.nth(2).innerText(),'The overview describes the main change from start to finish. Supporting details explain the stages in order. Do not invent figures or reasons that are not shown in the task.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const data=page.locator('li[aria-labelledby="b-qollanma"] .task1-namuna.task1-data-namuna');
 assert.equal(await data.count(),1);
 const dataLabel=data.locator(':scope > p.ustki');
 assert.equal(await dataLabel.count(),1);assert.equal(await dataLabel.isVisible(),true);
 assert.equal(await dataLabel.textContent(),'Original Tayanch Task 1 data example · not scored');
 assert.equal(await data.locator(':scope > h3').innerText(),'Academic Writing: compare two changing totals');
 const table=data.locator(':scope > table.task1-data-table');
 assert.equal(await table.count(),1);assert.equal(await table.isVisible(),true);
 assert.equal(await table.locator(':scope > caption').innerText(),'Fictional monthly bicycle repairs (number of repairs)');
 assert.deepEqual(await table.locator(':scope > thead > tr > th[scope="col"]').allTextContents(),['Month','Workshop A','Workshop B']);
 assert.deepEqual(await table.locator(':scope > tbody > tr > th[scope="row"]').allTextContents(),['Jan','Feb','Mar']);
 assert.equal(await table.locator('th').count(),6);
 const body=table.locator(':scope > tbody > tr');
 assert.equal(await body.count(),3);
 const values=[['20','60'],['35','45'],['50','30']];
 for(let i=0;i<values.length;i++)assert.deepEqual(await body.nth(i).locator(':scope > td').allTextContents(),values[i]);
 const tree=await table.ariaSnapshot();
 assert(tree.includes('table "Fictional monthly bicycle repairs (number of repairs)"'),'accessible data table caption');
 assert(tree.includes('columnheader "Workshop A"')&&tree.includes('rowheader "Jan"'),'accessible row and column headers');
 const dataDetails=data.locator(':scope > details');
 const dataSummary=await nativeSummary(dataDetails,'Reveal a comparison and supporting figures');
 assert(await dataSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'data summary touch target');
 const dataRows=dataDetails.locator(':scope > p');
 assert.equal(await dataRows.count(),3);
 for(const row of await dataRows.all())assert.equal(await row.isVisible(),false);
 const source=data.locator(':scope > p.kichik > a[href="https://ielts.org/news-and-insights/preparing-learners-for-task-1-on-the-ielts-academic-writing-test"]');
 assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'IELTS Task 1 preparation guidance');
 await toggle(dataDetails,dataSummary,'Enter',true);
 for(const row of await dataRows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await dataRows.nth(0).innerText(),'Overview: Overall, repairs increased at Workshop A but fell at Workshop B; by March, A recorded more repairs than B.');
 assert.equal(await dataRows.nth(1).innerText(),'Supporting detail: The number of repairs at Workshop A rose from 20 in January to 50 in March, whereas the figure for B fell from 60 to 30.');
 assert.equal(await dataRows.nth(2).innerText(),'The overview identifies the main trends and the change in their relative positions. The figures support that comparison. Do not invent reasons for the changes or add opinions that the table does not show.');
 await noOverflow(page);
 await toggle(dataDetails,dataSummary,'Space',false);
 for(const row of await dataRows.all())assert.equal(await row.isVisible(),false);
 assert.equal(await details.evaluate(el=>el.open),false);
 {
  const map=page.locator('li[aria-labelledby="b-qollanma"] .task1-namuna.task1-map-namuna');
  assert.equal(await map.count(),1);
  const label=map.locator(':scope > p.ustki');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch Task 1 map example · not scored');
  assert.equal(await map.locator(':scope > h3').innerText(),'Academic Writing: distinguish an introduction from a map overview');
  const table=map.locator(':scope > table.task1-data-table');
  assert.equal(await table.count(),1);assert.equal(await table.isVisible(),true);
  assert.equal(await table.locator(':scope > caption').innerText(),'Fictional community centre plan facts (2015 and 2025)');
  assert.deepEqual(await table.locator(':scope > thead > tr > th[scope="col"]').allTextContents(),['Position on plan','2015','2025']);
  assert.deepEqual(await table.locator(':scope > tbody > tr > th[scope="row"]').allTextContents(),['North edge','West side','East side']);
  assert.equal(await table.locator('th').count(),6);
  const body=table.locator(':scope > tbody > tr');
  assert.equal(await body.count(),3);
  const values=[['Entrance','Entrance'],['Car park','Garden'],['Grass area','Study pavilion']];
  for(let i=0;i<values.length;i++)assert.deepEqual(await body.nth(i).locator(':scope > td').allTextContents(),values[i]);
  const tree=await table.ariaSnapshot();
  assert(tree.includes('table "Fictional community centre plan facts (2015 and 2025)"'),'accessible plan caption');
  assert(tree.includes('columnheader "2015"')&&tree.includes('rowheader "West side"'),'accessible plan row and column headers');
  const prompts=map.locator(':scope > p.kichik');
  assert.equal(await prompts.count(),3);
  assert.equal(await prompts.nth(0).innerText(),'These fictional plan facts provide a short writing exercise. First introduce what is being compared, then identify the main changes and use the stated locations as supporting details.');
  assert.equal(await prompts.nth(1).innerText(),'This is an original planning exercise, not a full response or an official IELTS question. In the actual Academic Task 1, write connected prose rather than reproducing the table.');
  const sources=prompts.nth(2).locator('a');
  assert.equal(await sources.count(),2);
  assert.deepEqual(await sources.evaluateAll(links=>links.map(a=>a.getAttribute('href'))),['https://ielts.org/take-a-test/preparation-resources/writing-test-resources','https://www.youtube.com/watch?v=3Ct_uwcj_Rg']);
  assert.deepEqual(await sources.allTextContents(),['IELTS Task Achievement transcript','IDP IELTS Academic Task 1 video']);
  for(const source of await sources.all())assert.equal(await source.isVisible(),true);
  const mapDetails=map.locator(':scope > details'),mapSummary=await nativeSummary(mapDetails,'Reveal the introduction, overview and spatial detail');
  assert(await mapSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'map summary touch target');
  const mapRows=mapDetails.locator(':scope > p');
  assert.equal(await mapRows.count(),4);
  for(const row of await mapRows.all())assert.equal(await row.isVisible(),false);
  for(const prior of [details,dataDetails])assert.equal(await prior.evaluate(el=>el.open),false);
  await toggle(mapDetails,mapSummary,'Enter',true);
  for(const row of await mapRows.all())assert.equal(await row.isVisible(),true);
  assert.equal(await mapRows.nth(0).innerText(),'Introduction: The plans show the layout of a community centre site in 2015 and 2025.');
  assert.equal(await mapRows.nth(1).innerText(),'Overview: Overall, the site gained a garden and a study pavilion, while the original entrance was retained.');
  assert.equal(await mapRows.nth(2).innerText(),'Supporting detail: On the west side, the car park was replaced by a garden; on the east side, a study pavilion replaced the grass area.');
  assert.equal(await mapRows.nth(3).innerText(),'The introduction identifies the subject and years, but does not summarise the changes. The overview captures the main differences and continuity; the supporting detail locates the changes. Do not invent a reason for redevelopment, or measurements, if the plans do not provide them.');
  await noOverflow(page);
  await toggle(mapDetails,mapSummary,'Space',false);
  for(const row of await mapRows.all())assert.equal(await row.isVisible(),false);
  for(const prior of [details,dataDetails])assert.equal(await prior.evaluate(el=>el.open),false);
 }
 {
  const share=page.locator('li[aria-labelledby="b-qollanma"] .task1-namuna.task1-share-namuna');
  assert.equal(await share.count(),1);
  const label=share.locator(':scope > p.ustki');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch Task 1 percentage example · not scored');
  assert.equal(await share.locator(':scope > h3').innerText(),'Academic Writing: describe a change in percentages accurately');
  const table=share.locator(':scope > table.task1-data-table');
  assert.equal(await table.count(),1);assert.equal(await table.isVisible(),true);
  assert.equal(await table.locator(':scope > caption').innerText(),'Fictional workshop enrolments completed online (share of all enrolments)');
  assert.deepEqual(await table.locator(':scope > thead > tr > th[scope="col"]').allTextContents(),['Year','Online share']);
  assert.deepEqual(await table.locator(':scope > tbody > tr > th[scope="row"]').allTextContents(),['2024','2025']);
  assert.equal(await table.locator('th').count(),4);
  const body=table.locator(':scope > tbody > tr');
  assert.equal(await body.count(),2);
  assert.deepEqual(await body.nth(0).locator(':scope > td').allTextContents(),['40%']);
  assert.deepEqual(await body.nth(1).locator(':scope > td').allTextContents(),['50%']);
  const tree=await table.ariaSnapshot();
  assert(tree.includes('table "Fictional workshop enrolments completed online (share of all enrolments)"'),'accessible percentage table caption');
  assert(tree.includes('columnheader "Online share"')&&tree.includes('rowheader "2024"'),'accessible percentage row and column headers');
  const prompts=share.locator(':scope > p.kichik');
  assert.equal(await prompts.count(),3);
  assert.equal(await prompts.nth(0).innerText(),'Try describing the change without confusing a percentage with a percentage-point difference.');
  assert.equal(await prompts.nth(1).innerText(),'This is an original short accuracy exercise, not a full response or an official IELTS question.');
  const sources=prompts.nth(2).locator('a');
  assert.equal(await sources.count(),2);
  assert.deepEqual(await sources.evaluateAll(links=>links.map(a=>a.getAttribute('href'))),['https://ielts.org/take-a-test/preparation-resources/writing-test-resources','https://service-manual.ons.gov.uk/content/numbers/percentages']);
  assert.deepEqual(await sources.allTextContents(),['IELTS Task Achievement transcript','Office for National Statistics: percentages and percentage points']);
  for(const source of await sources.all())assert.equal(await source.isVisible(),true);
  const shareDetails=share.locator(':scope > details'),shareSummary=await nativeSummary(shareDetails,'Reveal two accurate descriptions');
  assert(await shareSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'percentage summary touch target');
  const shareRows=shareDetails.locator(':scope > p');
  assert.equal(await shareRows.count(),4);
  for(const row of await shareRows.all())assert.equal(await row.isVisible(),false);
  const earlier=[details,dataDetails,page.locator('li[aria-labelledby="b-qollanma"] .task1-namuna.task1-map-namuna > details')];
  for(const prior of earlier){assert.equal(await prior.count(),1);assert.equal(await prior.evaluate(el=>el.open),false);}
  await toggle(shareDetails,shareSummary,'Enter',true);
  for(const row of await shareRows.all())assert.equal(await row.isVisible(),true);
  assert.equal(await shareRows.nth(0).innerText(),'Direct description: The proportion of workshop enrolments completed online rose from 40% in 2024 to 50% in 2025.');
  assert.equal(await shareRows.nth(1).innerText(),'Difference: The online share increased by 10 percentage points.');
  assert.equal(await shareRows.nth(2).innerText(),'The difference is 50 − 40 = 10 percentage points. A relative increase in the share is 10 ÷ 40 = 25%, not 10%. You do not need to calculate a relative change to describe these figures accurately. If you are unsure, report the two original values.');
  assert.equal(await shareRows.nth(3).innerText(),'The total numbers of enrolments are not given, so this table does not establish whether the number of online enrolments increased. Do not invent missing totals or causes.');
  await noOverflow(page);
  await toggle(shareDetails,shareSummary,'Space',false);
  for(const row of await shareRows.all())assert.equal(await row.isVisible(),false);
  for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
 }
}
async function portfolio(page){
 const details=page.locator('section[aria-labelledby="portfolio-ideas"] > details.portfolio-digital-twin');
 const summary=await nativeSummary(details,'CAD, BIM va Digital Twin: kichik o‘quv loyihasi');
 const stages=details.locator(':scope > ol > li');
 const reasoning=details.locator(':scope > details');
 assert.equal(await stages.count(),3);
 assert.equal(await reasoning.count(),1);
 assert.equal(await reasoning.evaluate(el=>el.open),false);
 assert.equal(await reasoning.isVisible(),false);
 for(const stage of await stages.all())assert.equal(await stage.isVisible(),false);
 await toggle(details,summary,'Enter',true);
 for(const stage of await stages.all())assert.equal(await stage.isVisible(),true);
 assert.match(await details.innerText(),/To‘qima vaziyat:/);
 assert.match(await details.innerText(),/L-07/);
 assert.deepEqual(await stages.locator(':scope > strong').allTextContents(),['CAD (Computer-Aided Design):','BIM (Building Information Modeling):','Digital Twin:']);
 assert.match(await details.innerText(),/12-dekabr soat 09:00 da L-07 yongan, 13-dekabr soat 09:00 da esa yonmagan/);
 const inner=await nativeSummary(reasoning,'Javobni tekshiring');
 const explanation=reasoning.locator(':scope > p');
 assert.equal(await explanation.count(),1);
 assert.equal(await explanation.isVisible(),false);
 await toggle(reasoning,inner,'Space',true);
 assert.equal(await explanation.isVisible(),true);
 assert.match(await explanation.innerText(),/Maʼlumot eskirsa, holat nomaʼlum deb ko‘rsatilishi kerak\./);
 assert.match(await explanation.innerText(),/Haqiqiy fizik aktiv bilan maʼlumot aloqasi bo‘lmagani uchun bu mashq ishlaydigan Digital Twin emas\./);
 assert.match(await details.innerText(),/Hech qanday dastur, hisob, sensor yoki haqiqiy bino maʼlumoti kerak emas\. Bu ekspluatatsiya maʼlumoti tushunchasi, muhandislik tekshiruvi yoki xavfsizlik xulosasi emas\./);
 const source=details.locator('a[href="https://intandem.autodesk.com/resource/how-bim-data-fits-into-your-digital-twins/"]');
 assert.equal(await source.count(),1);
 assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'Autodesk Tandem: BIM maʼlumoti va Digital Twin');
 await noOverflow(page);
 await toggle(reasoning,inner,'Enter',false);
 assert.equal(await explanation.isVisible(),false);
 await toggle(details,summary,'Space',false);
 assert.equal(await reasoning.isVisible(),false);
 for(const stage of await stages.all())assert.equal(await stage.isVisible(),false);
}
async function readingDrill(page){
 const group=page.getByRole('group',{name:'"Most of the library\'s visitors today are school students." According to the extract above, what is this statement?',exact:true});
 assert.equal(await group.count(),1,'statement and question name the answer group');
 const buttons=group.getByRole('button');
 assert.equal(await buttons.count(),3);
 assert.equal(await group.getByRole('radio').count(),0,'answers are immediate actions, not radio selection');
 assert.deepEqual(await buttons.allTextContents(),['True','False','Not Given']);
 const title=page.locator('#j-sarlavha'),result=page.locator('#javob'),retry=result.getByRole('button',{name:'Try again',exact:true});
 const explanation=page.locator('#mini-explanation');
 const focus=async el=>assert.equal(await el.evaluate(n=>n===document.activeElement),true,'logical keyboard focus');
 const enabled=async()=>{
  assert.equal(await result.isVisible(),false);
  assert.deepEqual(await buttons.evaluateAll(nodes=>nodes.map(n=>[n.tagName,n.getAttribute('role'),n.getAttribute('aria-checked'),n.getAttribute('aria-disabled'),n.tabIndex,n.classList.contains('togri'),n.classList.contains('xato'),n.classList.contains('sust')])),Array.from({length:3},()=>['BUTTON',null,null,null,0,false,false,false]));
 };
 const feedback=async choice=>{
  assert.equal(await result.isVisible(),true);
  assert.equal(await title.getAttribute('tabindex'),'-1');
  assert.equal(await title.getAttribute('aria-describedby'),'mini-explanation');
  assert.equal(await explanation.isVisible(),true);
  assert.equal(await explanation.innerText(),'The text says schools sent classes, but says nothing about who most of today\'s visitors are: it neither confirms nor denies it. So the answer is Not Given. For False, the text would need a contradicting sentence such as "most visitors are not students".');
  assert.equal(await title.innerText(),choice===2?'Correct: Not Given':'Not this time. The correct answer: Not Given');
  assert.deepEqual(await buttons.evaluateAll(nodes=>nodes.map(n=>[n.getAttribute('aria-disabled'),n.classList.contains('togri'),n.classList.contains('xato'),n.classList.contains('sust')])),[0,1,2].map(i=>['true',i===2,i===choice&&choice!==2,i!==2&&i!==choice]));
 };
 await enabled();
 await buttons.nth(0).focus();
 await page.keyboard.press('Tab');await focus(buttons.nth(1));
 await page.keyboard.press('Enter');await focus(title);await feedback(1);
 await buttons.nth(2).focus();await page.keyboard.press('Space');await feedback(1);
 await focus(buttons.nth(2));
 await title.focus();await page.keyboard.press('Tab');await focus(retry);
 await page.keyboard.press('Enter');await enabled();await focus(buttons.nth(0));
 await page.keyboard.press('Space');await focus(title);await feedback(0);
 await page.keyboard.press('Tab');await focus(retry);
 await page.keyboard.press('Space');await enabled();await focus(buttons.nth(0));
 await buttons.nth(2).click();await focus(title);await feedback(2);
 await page.keyboard.press('Tab');await focus(retry);
 await page.keyboard.press('Enter');await enabled();await focus(buttons.nth(0));
 await noOverflow(page);
}
async function writerViews(page){
 const section=page.locator('#tfng > div.kul:has(details.ynng-namuna)');
 assert.equal(await section.count(),1);
 assert.equal(await page.locator('#tfng .q-asosiy').innerText(),'Choose False when the text contradicts the statement. Choose Not Given when the relevant text neither confirms nor contradicts it. Not finding the evidence quickly is not proof that it is absent.');
 const label=section.locator(':scope > p.ustki-yorliq');
 assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch Reading example · not scored');
 assert.equal(await label.innerText(),'ORIGINAL TAYANCH READING EXAMPLE · NOT SCORED');
 assert.equal(await section.locator(':scope > h3').innerText(),'Yes, No or Not Given: whose view is it?');
 const passage=section.locator(':scope > p[lang="en"]');
 assert.equal(await passage.count(),1);assert.equal(await passage.isVisible(),true);
 assert.equal(await passage.innerText(),'Fictional passage: In my view, a city should keep its streetlights switched on along walking routes after dark. Turning those lights off to save energy would make those routes less useful.');
 const uz=section.locator(':scope > p[lang="uz"]');
 assert.equal(await uz.count(),1);assert.equal(await uz.isVisible(),true);
 assert.equal(await uz.innerText(),'Bu yerda o‘zingizning fikringizni emas, muallifning bildirgan qarashini tekshiring.');
 const statements=section.locator(':scope > ol[lang="en"] > li');
 assert.deepEqual(await statements.allTextContents(),['The writer supports keeping lights on along walking routes after dark.','The writer recommends turning off those lights after dark.','The writer prefers solar-powered streetlights to other types.']);
 const original=page.locator('#tfng .variantlar button'),originalAnswer=page.locator('#javob');
 const unchanged=async()=>{
  assert.equal(await original.count(),3);
  assert.deepEqual(await original.evaluateAll(nodes=>nodes.map(n=>[n.tagName,n.getAttribute('role'),n.getAttribute('aria-checked'),n.getAttribute('aria-disabled'),n.tabIndex,n.classList.contains('togri'),n.classList.contains('xato'),n.classList.contains('sust')])),Array.from({length:3},()=>['BUTTON',null,null,null,0,false,false,false]));
  assert.equal(await originalAnswer.isVisible(),false);
 };
 await unchanged();
 const details=section.locator(':scope > details.ynng-namuna'),summary=await nativeSummary(details,'Reveal the writer-view answers');
 const rows=details.locator(':scope > p');
 assert.equal(await rows.count(),4);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=section.locator(':scope > p.izoh-m > a[href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading"]');
 assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'the official IELTS explanation of writer-view questions');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.deepEqual(await rows.locator(':scope > b').allTextContents(),['1. Yes:','2. No:','3. Not Given:']);
 assert.deepEqual(await rows.locator(':scope > span[lang="uz"]').allTextContents(),['Muallif bu fikrni qo‘llab-quvvatlaydi.','Bu muallifning fikriga zid.','Bu haqda muallifning fikri berilmagan.']);
 assert.equal(await rows.nth(0).innerText(),'1. Yes: the first sentence supports the statement. Muallif bu fikrni qo‘llab-quvvatlaydi.');
 assert.equal(await rows.nth(1).innerText(),"2. No: the recommendation contradicts the writer's stated view. Bu muallifning fikriga zid.");
 assert.equal(await rows.nth(2).innerText(),'3. Not Given: the writer does not compare types of streetlights. Bu haqda muallifning fikri berilmagan.');
 assert.equal(await rows.nth(3).innerText(),"True/False/Not Given asks about information in the text; Yes/No/Not Given asks about the writer's views or claims. Do not use outside knowledge for either.");
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 await unchanged();
}
async function headingsDrill(page){
 const section=page.locator('[data-headings-drill]');
 assert.equal(await section.count(),1);
 const group=section.getByRole('group');
 assert.equal(await group.count(),1);assert.equal(await group.getAttribute('aria-labelledby'),'headings-drill-h headings-question');
 const options=group.getByRole('button'),title=section.locator('[data-heading-title]'),result=section.locator('[data-heading-result]'),retry=section.locator('[data-heading-retry]');
 assert.equal(await options.count(),4);
 assert.equal(await result.isVisible(),false);
 await options.nth(0).press('Enter');
 assert.equal(await title.innerText(),'Not this time. The correct answer is B');
 assert.equal(await title.evaluate(n=>n===document.activeElement),true);
 assert.equal(await section.locator('#headings-explanations p').count(),4);
 assert.equal(await options.nth(1).getAttribute('aria-disabled'),'true');
 await options.nth(1).press('Space');
 assert.equal(await title.innerText(),'Not this time. The correct answer is B');
 await retry.press('Enter');
 assert.equal(await result.isVisible(),false);
 assert.equal(await options.nth(0).evaluate(n=>n===document.activeElement),true);
 await options.nth(1).press('Enter');
 assert.equal(await title.innerText(),'Correct: B');
 assert.equal(await title.evaluate(n=>n===document.activeElement),true);
 await noOverflow(page);
 await retry.press('Enter');
 assert.equal(await result.isVisible(),false);
}
async function reading(page){
 await headingsDrill(page);
 await writerViews(page);
 await readingDrill(page);
 const wrapper=page.locator('#skim > div.kul:has(details.skim-namuna)');
 assert.equal(await wrapper.count(),1);
 const label=wrapper.locator(':scope > p.ustki-yorliq');
 assert.equal(await label.count(),1);
 assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch reading example · not scored');
 assert.equal(await label.innerText(),'ORIGINAL TAYANCH READING EXAMPLE · NOT SCORED');
 assert.equal(await wrapper.locator(':scope > h3').innerText(),'Specific information or main idea?');
 const passages=wrapper.locator(':scope > p[lang="en"]');
 assert.equal(await passages.count(),2);
 for(const passage of await passages.all())assert.equal(await passage.isVisible(),true);
 assert.match(await passages.nth(0).innerText(),/^Paragraph A\. In July, volunteers measured temperatures/);
 assert.match(await passages.nth(1).innerText(),/^Paragraph B\. Residents planted flowers/);
 assert.equal(await wrapper.locator(':scope > p.ikkinchi-m').innerText(),'Which paragraph mentions the month when temperatures were measured? What heading would describe paragraph A as a whole?');
 const details=wrapper.locator(':scope > details.skim-namuna');
 const summary=await nativeSummary(details,'Reveal the detail and the heading');
 const rows=details.locator(':scope > p');
 assert.equal(await rows.count(),2);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=wrapper.locator(':scope > p.izoh-m > a[href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading"]');
 assert.equal(await source.count(),1);
 assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'the official IELTS explanation of question types');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'Matching information: A. The words “In July” identify the particular detail.');
 assert.equal(await rows.nth(1).innerText(),'Matching headings: Studying shade to improve a walking route. This covers both the measurements and their purpose; “July” alone would be too narrow.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 {
  const example=page.locator('#skim > aside[aria-labelledby="completion-contrast-h"]');
  assert.equal(await example.count(),1);
  const label=example.locator(':scope > p.ustki-yorliq');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch reading example · not scored');
  assert.equal(await label.innerText(),'ORIGINAL TAYANCH READING EXAMPLE · NOT SCORED');
  assert.equal(await example.locator(':scope > h3').innerText(),'Choose an ending or copy words from the text?');
  assert.equal(await example.locator(':scope > p[lang="en"]').innerText(),'A bicycle repair workshop offered daytime and evening classes. The evening class met indoors because the outdoor benches received little light after sunset. Each participant borrowed a tool kit, which had to be returned at the end.');
  const prompts=example.locator(':scope > p.ikkinchi-m');
  assert.equal(await prompts.count(),2);
  assert.equal(await prompts.nth(0).innerText(),'Task A – Matching sentence endings: Choose A, B or C to finish the sentence: The evening class met indoors because …');
  assert.equal(await prompts.nth(1).innerText(),'Task B – Sentence completion: Use no more than two words from the text: Each participant borrowed a ____.');
  const list=example.locator(':scope > ol');
  assert.equal(await list.count(),1);assert.equal(await list.isVisible(),true);
  assert.equal(await list.getAttribute('type'),'A');
  assert.equal(await list.evaluate(el=>getComputedStyle(el).listStyleType),'upper-alpha');
  const choices=list.locator(':scope > li');
  assert.deepEqual(await choices.allTextContents(),['the outdoor work area was poorly lit at night.','participants had to buy their own equipment.','more people registered for the evening class.']);
  for(const choice of await choices.all())assert.equal(await choice.isVisible(),true);
  const contrast=example.locator(':scope > details.completion-contrast'),trigger=await nativeSummary(contrast,'Reveal the answers and the difference');
  assert(await trigger.evaluate(el=>el.getBoundingClientRect().height>=44),'reading completion contrast touch target');
  const answers=contrast.locator(':scope > p');
  assert.equal(await answers.count(),3);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  const official=example.locator('a[href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading/"]');
  const video=example.locator('a[href="https://www.youtube.com/watch?v=m9x9fZCBIMY"]');
  assert.equal(await official.count(),1);assert.equal(await official.isVisible(),true);assert.equal(await official.innerText(),'official IELTS Reading question types');
  assert.equal(await video.count(),1);assert.equal(await video.isVisible(),true);assert.equal(await video.innerText(),'British Council Academic Reading video');
  await toggle(contrast,trigger,'Enter',true);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),true);
  assert.equal(await answers.nth(0).innerText(),'Task A: A. The supplied ending paraphrases the reason in the text. Choose the letter of the best-supported ending, even if its wording differs from the passage.');
  assert.equal(await answers.nth(1).innerText(),'Task B: tool kit. Copy these two words from the passage. A synonym such as “equipment” does not meet this instruction, and “a tool kit” exceeds the two-word limit.');
  assert.equal(await answers.nth(2).innerText(),'In both task types, the questions follow the order of the relevant information in the text. Read the instructions first: matching means choosing an option; sentence completion means selecting the required words from the passage.');
  await noOverflow(page);
  await toggle(contrast,trigger,'Space',false);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  assert.equal(await details.evaluate(el=>el.open),false);
 }
 {
  const example=page.locator('#turlar > aside[aria-labelledby="matching-features-h"]');
  assert.equal(await example.count(),1);
  const label=example.locator(':scope > p.ustki-yorliq');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch reading example · not scored');
  assert.equal(await label.innerText(),'ORIGINAL TAYANCH READING EXAMPLE · NOT SCORED');
  assert.equal(await example.locator(':scope > h3').innerText(),'Matching features: can you use a letter twice?');
  const options=example.locator(':scope > p[lang="en"]');
  assert.equal(await options.count(),3);
  assert.deepEqual(await options.allTextContents(),['A — North team: They measured noise levels beside a road and interviewed residents about their experience.','B — East team: They photographed empty plots of land for an archive.','C — South team: They counted people using a walking path before and after it was widened.']);
  for(const option of await options.all())assert.equal(await option.isVisible(),true);
  assert.equal(await example.locator(':scope > p.ikkinchi-m').innerText(),'Match each statement to A, B or C. For this example, you may use any letter more than once.');
  const list=example.locator(':scope > ol');
  assert.equal(await list.count(),1);assert.equal(await list.isVisible(),true);
  assert.equal(await list.evaluate(el=>getComputedStyle(el).listStyleType),'decimal');
  const statements=list.locator(':scope > li');
  assert.deepEqual(await statements.allTextContents(),["Gathered people's opinions directly.",'Measured how loud an area was.','Recorded the number of pedestrians.']);
  for(const statement of await statements.all())assert.equal(await statement.isVisible(),true);
  const match=example.locator(':scope > details.matching-features'),trigger=await nativeSummary(match,'Reveal the three matches');
  assert(await trigger.evaluate(el=>el.getBoundingClientRect().height>=44),'matching features summary touch target');
  const answers=match.locator(':scope > p');
  assert.equal(await answers.count(),4);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  const official=example.locator('a[href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading/"]');
  assert.equal(await official.count(),1);assert.equal(await official.isVisible(),true);
  assert.equal(await official.innerText(),'official IELTS Reading question types');
  const earlier=[details,page.locator('#skim > aside[aria-labelledby="completion-contrast-h"] > details.completion-contrast'),page.locator('#tfng > div.kul > details.ynng-namuna'),page.locator('details.mundarija-tel')];
  for(const prior of earlier){assert.equal(await prior.count(),1);assert.equal(await prior.evaluate(el=>el.open),false);}
  await toggle(match,trigger,'Enter',true);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),true);
  assert.equal(await answers.nth(0).innerText(),'1. A: the North team interviewed residents.');
  assert.equal(await answers.nth(1).innerText(),'2. A: the same team measured noise levels. There is no need to choose B just because A was already used.');
  assert.equal(await answers.nth(2).innerText(),'3. C: the South team counted people using the path. B is unused in these statements.');
  assert.equal(await answers.nth(3).innerText(),'Check the exact instructions before matching features. Some options may be unused, and reuse is allowed when the instructions say so. Matching headings has a different rule: do not reuse a heading. Follow the evidence instead of trying to use every option exactly once.');
  await noOverflow(page);
  await toggle(match,trigger,'Space',false);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
 }
 {
  const example=page.locator('#skim > aside[aria-labelledby="summary-order-h"]');
  assert.equal(await example.count(),1);
  const label=example.locator(':scope > p.ustki-yorliq');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch summary completion example · not scored');
  assert.equal(await label.innerText(),'ORIGINAL TAYANCH SUMMARY COMPLETION EXAMPLE · NOT SCORED');
  assert.equal(await example.locator(':scope > h3').innerText(),'Summary completion: evidence may appear in a different order');
  const passages=example.locator(':scope > p[lang="en"]');
  assert.equal(await passages.count(),2);
  assert.equal(await passages.nth(0).innerText(),'A research team selected discarded ceramic tiles as a filler. They crushed the tiles into powder before adding it to a mixture. At the end, samples were tested for water absorption.');
  assert.equal(await example.locator(':scope > p.ikkinchi-m').innerText(),'Complete the summary with no more than two words from the passage for each gap.');
  assert.equal(await passages.nth(1).innerText(),'The final samples were tested for (1) ____. The filler was made from discarded (2) ____.');
  assert.deepEqual(await passages.nth(1).locator('strong').allTextContents(),['(1) ____','(2) ____']);
  const order=example.locator(':scope > details.summary-order'),trigger=await nativeSummary(order,'Reveal both answers and their evidence order');
  assert(await trigger.evaluate(el=>el.getBoundingClientRect().height>=44),'summary order touch target');
  const answers=order.locator(':scope > p');
  assert.equal(await answers.count(),3);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  const official=example.locator('a[href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading/"]');
  assert.equal(await official.count(),1);assert.equal(await official.isVisible(),true);assert.equal(await official.innerText(),'official IELTS Reading summary completion guidance');
  const earlier=[details,page.locator('#skim > aside[aria-labelledby="completion-contrast-h"] > details.completion-contrast'),page.locator('#turlar > aside[aria-labelledby="matching-features-h"] > details.matching-features'),page.locator('#tfng > div.kul > details.ynng-namuna'),page.locator('details.mundarija-tel')];
  for(const prior of earlier){assert.equal(await prior.count(),1);assert.equal(await prior.evaluate(el=>el.open),false);}
  await toggle(order,trigger,'Enter',true);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),true);
  assert.equal(await answers.nth(0).innerText(),'1. water absorption: the final sentence gives the test that was performed on the samples.');
  assert.equal(await answers.nth(1).innerText(),'2. ceramic tiles: the first sentence identifies the filler. Do not keep searching only after the evidence for gap 1.');
  assert.equal(await answers.nth(2).innerText(),'In this example, the second answer appears earlier in the passage than the first. In IELTS summary, note, table or flow-chart completion, the answers may not follow the text order and will usually be in one part of the passage. Follow the meaning and word limit for each gap, rather than assuming every completion task uses the same order.');
  await noOverflow(page);
  await toggle(order,trigger,'Space',false);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
 }
}
async function marginError(page){
 const section=page.locator('section[aria-labelledby="margin-error-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Margin of error: interpret an estimated range');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.match(await section.locator(':scope > p').nth(1).innerText(),/62% of registered riders support the change, with a reported margin of error of 4 percentage points\./);
 assert.match(await section.locator(':scope > p').nth(2).innerText(),/which value is within this range: 60% or 68%\?/);
 const probabilityDetails=page.locator('section[aria-labelledby="conditional-probability-h"] > details.conditional-probability');
 assert.equal(await probabilityDetails.count(),1);
 assert.equal(await probabilityDetails.evaluate(el=>el.open),false);
 const details=section.locator(':scope > details.margin-error');
 const summary=await nativeSummary(details,'Show the estimated interval');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),3);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=section.locator(':scope > p.kichik > a[href="https://satsuite.collegeboard.org/practice/student-question-bank/math"]');
 assert.equal(await source.count(),1);
 assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'Official Math skills: inference and margin of error (College Board)');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'Lower end: 62% − 4 percentage points = 58%.');
 assert.equal(await rows.nth(1).innerText(),'Upper end: 62% + 4 percentage points = 66%.');
 assert.equal(await rows.nth(2).innerText(),'Interpretation: 60% is inside 58% to 66%; 68% is outside the reported interval.');
 assert.equal(await details.locator(':scope > p').innerText(),'The margin is measured in percentage points, not 4% of 62%. The interval expresses uncertainty about the proportion among registered riders; it does not guarantee the true value is inside, show the views of every resident, or correct bias in how a survey is run.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 assert.equal(await probabilityDetails.evaluate(el=>el.open),false);
}
async function growthModels(page){
 const section=page.locator('section[aria-labelledby="growth-models-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Linear and exponential growth: compare differences and ratios');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.equal(await section.locator(':scope > p').nth(1).innerText(),'Two fictional training simulators generate virtual tiles each week. Their recorded counts are:');
 assert.match(await section.locator(':scope > p').nth(2).innerText(),/if each pattern continues\?/);
 const table=section.locator(':scope > table.probability-table.growth-table');
 assert.equal(await table.count(),1);
 assert.equal(await table.isVisible(),true);
 assert.equal(await table.locator(':scope > caption').innerText(),'Fictional weekly tile counts');
 assert.deepEqual(await table.locator(':scope > thead > tr > th[scope="col"]').allTextContents(),['Week','Simulator A','Simulator B']);
 assert.deepEqual(await table.locator(':scope > tbody > tr > th[scope="row"]').allTextContents(),['0','1','2','3']);
 assert.equal(await table.locator('th').count(),7);
 const body=table.locator(':scope > tbody > tr');
 assert.equal(await body.count(),4);
 const values=[['80','80'],['120','120'],['160','180'],['200','270']];
 for(let i=0;i<values.length;i++)assert.deepEqual(await body.nth(i).locator(':scope > td').allTextContents(),values[i]);
 const tree=await table.ariaSnapshot();
 assert(tree.includes('table "Fictional weekly tile counts"'),'accessible table caption');
 assert(tree.includes('columnheader "Simulator A"')&&tree.includes('rowheader "0"'),'accessible row and column headers');
 const margin=page.locator('section[aria-labelledby="margin-error-h"] > details.margin-error');
 const probability=page.locator('section[aria-labelledby="conditional-probability-h"] > details.conditional-probability');
 await nativeSummary(margin,'Show the estimated interval');
 await nativeSummary(probability,'Show the three denominators');
 const details=section.locator(':scope > details.growth-models');
 const summary=await nativeSummary(details,'Show the patterns and week 4');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),2);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=section.locator(':scope > p.kichik > a[href="https://satsuite.collegeboard.org/k12-educators/about/alignment/math"]');
 assert.equal(await source.count(),1);
 assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'Official SAT Math specifications (College Board)');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'Simulator A: Equal time steps add 40 tiles each week. The linear model is A(n) = 80 + 40n, so A(4) = 240.');
 assert.equal(await rows.nth(1).textContent(),'Simulator B: Equal time steps multiply by 1.5 each week (a 50% increase): 120 ÷ 80 = 180 ÷ 120 = 270 ÷ 180 = 1.5. The exponential model is B(n) = 80 × 1.5n, so B(4) = 405.');
 assert.equal(await rows.nth(1).locator('sup').innerText(),'n');
 assert.match(await details.locator(':scope > p').innerText(),/Both increase by 40 in the first step\..*week 4 values are mathematical projections only if the patterns continue, not actual forecasts\./);
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 assert.equal(await margin.evaluate(el=>el.open),false);
 assert.equal(await probability.evaluate(el=>el.open),false);
}
async function combinedStudy(page){
 const section=page.locator('section[aria-labelledby="data-claims-h"]');
 assert.equal(await section.count(),1);
 const original=section.locator(':scope > details.data-claims:not(.sampling-assignment)');
 await nativeSummary(original,'Try two study-design examples');
 const outer=section.locator(':scope > details.sampling-assignment');
 const summary=await nativeSummary(outer,'Try a study using both kinds of randomization');
 const label=outer.locator(':scope > p.kichik').first();
 const scenario=outer.locator(':scope > p').nth(1);
 const prompt=outer.locator(':scope > p').nth(2);
 const nested=outer.locator(':scope > details');
 const rows=nested.locator(':scope > ol > li');
 assert.equal(await nested.count(),1);
 assert.equal(await rows.count(),2);
 assert.equal(await label.isVisible(),false);
 assert.equal(await nested.isVisible(),false);
 await toggle(outer,summary,'Enter',true);
 assert.equal(await label.isVisible(),true);
 assert.equal(await label.innerText(),'Tayanch practice · Original illustrative example, not an official test question or scored exercise.');
 assert.match(await scenario.innerText(),/randomly selects 100 members from its full membership list\. All take part\./);
 assert.match(await scenario.innerText(),/randomly assign 50 to each of two practice schedules and keep the other conditions the same\./);
 assert.match(await scenario.innerText(),/In schedule A, 35 members succeed; in schedule B, 25 succeed\./);
 assert.equal(await prompt.innerText(),'Think: What does the difference suggest about the schedules, and to which population might it apply?');
 const nestedSummary=await nativeSummary(nested,'Show the two distinct conclusions');
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=outer.locator(':scope > p.kichik > a[href="https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf#page=201"]');
 assert.equal(await source.count(),1);
 assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'Official Digital SAT assessment framework (College Board)');
 await toggle(nested,nestedSummary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),"Random selection: the sample comes from the workshop's membership, so with a representative sample the results may inform that membership, not all learners everywhere.");
 assert.equal(await rows.nth(1).innerText(),"Random assignment: the success rates are 35 ÷ 50 = 70% and 25 ÷ 50 = 50%, a difference of 20 percentage points. In this well-designed experiment, the difference provides evidence about the effect of the schedule; it is not a guarantee of the effect's size.");
 assert.equal(await nested.locator(':scope > p').innerText(),'The study uses both kinds of randomization, but they answer different questions: whom can we generalize to, and what supports a causal explanation?');
 await noOverflow(page);
 await toggle(nested,nestedSummary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 await toggle(outer,summary,'Space',false);
 assert.equal(await label.isVisible(),false);
 assert.equal(await nested.isVisible(),false);
 assert.equal(await original.evaluate(el=>el.open),false);
 const scope=section.locator(':scope > details.study-scope-quiz');
 const scopeSummary=await nativeSummary(scope,'Choose the supported claim in two observational studies');
 const answers=scope.locator(':scope > details.study-scope-answer');
 assert.equal(await answers.count(),2);
 assert.equal(await scope.locator(':scope > ol > li').count(),8);
 await toggle(scope,scopeSummary,'Enter',true);
 for(const answer of await answers.all()){
   const answerSummary=await nativeSummary(answer,'Reveal the best answer and reasoning');
   assert.equal(await answer.locator(':scope > p').isVisible(),false);
   await toggle(answer,answerSummary,'Enter',true);
   assert.equal(await answer.locator(':scope > p').isVisible(),true);
   await noOverflow(page);
   await toggle(answer,answerSummary,'Space',false);
 }
 assert.match(await answers.nth(0).locator(':scope > p').textContent(),/C\. A suitable random sample supports estimating an association within District A\./);
 assert.match(await answers.nth(1).locator(':scope > p').textContent(),/B\. 15 ÷ 25 = 60% of the surveyed volunteers\./);
 await toggle(scope,scopeSummary,'Space',false);
 assert.equal(await original.evaluate(el=>el.open),false);
 assert.equal(await outer.evaluate(el=>el.open),false);
}
async function radicalCheck(page){
 const section=page.locator('section[aria-labelledby="radical-check-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Radical equations: check the original equation');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.match(await section.locator(':scope > p').nth(1).innerText(),/Solve √\(2x \+ 11\) = x − 2 over the real numbers\./);
 const details=section.locator(':scope > details.radical-check');
 const summary=await nativeSummary(details,'Show the algebra and graph check');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'radical summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),4);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const cb=section.locator(':scope > p.kichik > a[href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/advanced"]');
 const khan=section.locator(':scope > p.kichik > a[href="https://www.khanacademy.org/v/extraneous-solutions-to-radical-equations"]');
 assert.equal(await cb.count(),1);assert.equal(await cb.isVisible(),true);
 assert.equal(await cb.innerText(),'Official SAT Advanced Math topics (College Board)');
 assert.equal(await khan.count(),1);assert.equal(await khan.isVisible(),true);
 assert.equal(await khan.innerText(),'Khan Academy lesson on extraneous solutions');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'Before squaring: the square root is nonnegative, so x − 2 must be nonnegative. This requires x ≥ 2.');
 assert.equal(await rows.nth(1).innerText(),'Square: 2x + 11 = (x − 2)², giving x² − 6x − 7 = 0, or (x − 7)(x + 1) = 0. The candidates are 7 and −1.');
 assert.equal(await rows.nth(2).innerText(),'Check: for x = 7, √25 = 5 and 7 − 2 = 5. For x = −1, √9 = 3 but −1 − 2 = −3. Only x = 7 solves the original equation.');
 assert.equal(await rows.nth(3).innerText(),'Desmos check: enter the two original graphs y = sqrt(2x + 11) and y = x − 2 on separate lines. They intersect at (7, 5). The graph of the squared equation alone would not distinguish the invalid candidate.');
 assert.equal(await details.locator(':scope > p').innerText(),'Squaring can lose information about signs. Use the original equation to verify a graph or algebra result, and enter the value the question actually asks for.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 assert.equal(await page.locator('section[aria-labelledby="circle-coordinates-h"] > details.data-claims').evaluate(el=>el.open),false);
}
async function reversePercent(page){
 const section=page.locator('section[aria-labelledby="percent-reversal-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Percentage change: find the original amount');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.match(await section.locator(':scope > p').nth(1).innerText(),/reduces its stock of paint by 20%\. It now has 96 litres\./);
 const details=section.locator(':scope > details.percent-reversal');
 const summary=await nativeSummary(details,'Show the original amount and reverse change');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'percentage summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),3);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const cb=section.locator(':scope > p.kichik > a[href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/problem-solving"]');
 const khan=section.locator(':scope > p.kichik > a[href="https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7%3Aproblem-solving-and-data-analysis-medium/x0fcc98a58ba3bea7%3Apercentages-medium/a/v2-sat-lesson-percentages"]');
 assert.equal(await cb.count(),1);assert.equal(await cb.isVisible(),true);
 assert.equal(await cb.innerText(),'Official Problem-Solving and Data Analysis topics (College Board)');
 assert.equal(await khan.count(),1);assert.equal(await khan.isVisible(),true);
 assert.equal(await khan.innerText(),'Khan Academy percentages lesson');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'Original amount: after a 20% reduction, 80% remains. If the original stock was x, then 0.8x = 96, so x = 96 ÷ 0.8 = 120 litres.');
 assert.equal(await rows.nth(1).innerText(),'Check: 20% of 120 is 24, and 120 − 24 = 96.');
 assert.equal(await rows.nth(2).innerText(),'Reverse change: to get back to 120, add 24 litres to the current 96. The percentage increase is 24 ÷ 96 × 100 = 25%.');
 assert.equal(await details.locator(':scope > p').innerText(),'Do not add 20% of the reduced amount to undo a 20% reduction. The original and current amounts are different reference values. A 20% increase on 96 would give 115.2, not 120.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 assert.equal(await page.locator('section[aria-labelledby="radical-check-h"] > details.radical-check').evaluate(el=>el.open),false);
}
async function systemModel(page){
 const section=page.locator('section[aria-labelledby="system-model-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Systems of equations: model two constraints');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.match(await section.locator(':scope > p').nth(1).innerText(),/14 items in total for 46 units of currency\./);
 const details=section.locator(':scope > details.system-model'),summary=await nativeSummary(details,'Show the system and check both totals');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'systems summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),4);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const cb=section.locator('a[href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/algebra"]');
 const khan=section.locator('a[href="https://www.youtube.com/watch?v=Q0tTfe2lKIc"]');
 assert.equal(await cb.count(),1);assert.equal(await cb.isVisible(),true);assert.equal(await cb.innerText(),'Official SAT Algebra topics (College Board)');
 assert.equal(await khan.count(),1);assert.equal(await khan.isVisible(),true);assert.equal(await khan.innerText(),'Khan Academy system-of-equations modeling video');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'Define: let n be the number of notebooks and f the number of folders. Both represent counts, so they must be nonnegative whole numbers.');
 assert.equal(await rows.nth(1).innerText(),'Model: the item count gives n + f = 14. The total cost gives 4n + 2f = 46.');
 assert.equal(await rows.nth(2).innerText(),'Eliminate: double the count equation to get 2n + 2f = 28. Subtract it from the cost equation to get 2n = 18, so n = 9 and f = 5.');
 assert.equal(await rows.nth(3).innerText(),'Check: 9 + 5 = 14 items, and 4 × 9 + 2 × 5 = 46 units of currency. Both original constraints hold.');
 assert.equal(await details.locator(':scope > p').innerText(),'Graphing the two linear equations with notebook count on one axis and folder count on the other would show their common point (9, 5), when n is on the horizontal axis. Algebra is another efficient option. Keep the units consistent and check what the question actually asks for.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 assert.equal(await page.locator('section[aria-labelledby="percent-reversal-h"] > details.percent-reversal').evaluate(el=>el.open),false);
}
async function quadraticForms(page){
 const section=page.locator('section[aria-labelledby="quadratic-forms-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Quadratic functions: choose the form that reveals the feature');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.equal(await section.locator(':scope > p').nth(1).innerText(),'Consider three equivalent forms of a function: f(x) = −3(x − 2)(x − 10) = −3x² + 36x − 60 = −3(x − 6)² + 48.');
 assert.equal(await section.locator(':scope > p').nth(2).innerText(),'Think: Which form most directly reveals the zeros, the y-intercept, and the maximum value? Why is the constant in vertex form not the y-intercept?');
 const details=section.locator(':scope > details.quadratic-forms');
 const summary=await nativeSummary(details,'Show the features in all three forms');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'quadratic forms summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),3);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const earlier=page.locator('section.keyingi > details.data-claims:not(.quadratic-forms)');
 assert.equal(await earlier.count(),17,'other Math examples preserved');
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 const cb=section.locator('a[href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/advanced"]');
 const khan=section.locator('a[href="https://www.youtube.com/watch?v=eRbgHCaWQQE"]');
 assert.equal(await cb.count(),1);assert.equal(await cb.isVisible(),true);assert.equal(await cb.innerText(),'Official SAT Advanced Math topics (College Board)');
 assert.equal(await khan.count(),1);assert.equal(await khan.isVisible(),true);assert.equal(await khan.innerText(),'Khan Academy quadratic forms video');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 assert.equal(await rows.nth(0).innerText(),'Factored form: −3(x − 2)(x − 10) = 0 when x = 2 or x = 10. The graph crosses the x-axis at (2, 0) and (10, 0).');
 assert.equal(await rows.nth(1).innerText(),'Standard form: substituting x = 0 into −3x² + 36x − 60 gives −60. The y-intercept is (0, −60).');
 assert.equal(await rows.nth(2).innerText(),'Vertex form: in −3(x − 6)² + 48, the square is smallest at x = 6 and cannot be negative. Because its coefficient is −3, the function has a maximum of 48 at x = 6. The vertex is (6, 48).');
 assert.equal(await details.locator(':scope > p').innerText(),'Check the equivalence by expansion: (x − 2)(x − 10) = x² − 12x + 20; multiplying by −3 gives −3x² + 36x − 60. Expanding −3(x − 6)² + 48 gives the same expression. The 48 in vertex form is the maximum value, not the y-intercept; f(0) = −60.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
}
async function modelPrediction(page){
 const section=page.locator('section[aria-labelledby="data-model-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Models and data: compare a prediction with an observation');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.match(await section.locator(':scope > p').nth(1).innerText(),/y = 3x \+ 2, where x is shift length in hours and y is the predicted number of repairs\./);
 const table=section.locator(':scope > table.probability-table');
 assert.equal(await table.count(),1);assert.equal(await table.isVisible(),true);
 assert.equal(await table.locator(':scope > caption').innerText(),'Fictional shift records');
 assert.deepEqual(await table.locator(':scope > thead > tr > th[scope="col"]').allTextContents(),['Hours (x)','Observed repairs']);
 assert.deepEqual(await table.locator(':scope > tbody > tr > th[scope="row"]').allTextContents(),['2','4','6']);
 const data=table.locator(':scope > tbody > tr > td');
 assert.deepEqual(await data.allTextContents(),['9','11','20']);
 const tree=await table.ariaSnapshot();
 assert(tree.includes('table "Fictional shift records"'),'accessible data caption');
 assert(tree.includes('columnheader "Observed repairs"')&&tree.includes('rowheader "4"'),'accessible row and column headers');
 const prior=page.locator('section[aria-labelledby="quadratic-forms-h"] > details.quadratic-forms');
 const probabilityDetails=page.locator('section[aria-labelledby="conditional-probability-h"] > details.conditional-probability');
 for(const old of [prior,probabilityDetails]){assert.equal(await old.count(),1);assert.equal(await old.evaluate(el=>el.open),false);}
 const details=section.locator(':scope > details.data-model'),summary=await nativeSummary(details,'Show predictions and compare with observations');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'model summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),3);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=section.locator(':scope > p.kichik > a[href="https://satsuite.collegeboard.org/practice/student-question-bank/math"]');
 assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);assert.equal(await source.innerText(),'Official Math skills: models and scatterplots (College Board)');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'Prediction: at x = 4, the model gives 3 × 4 + 2 = 14 repairs. The prediction is not the observed value of 11.');
 assert.equal(await rows.nth(1).innerText(),'Difference: observed − predicted = 11 − 14 = −3 repairs. The workshop completed 3 fewer repairs than predicted for that shift.');
 assert.equal(await rows.nth(2).innerText(),'Rate: the model predicts 3 additional repairs for each additional hour. It does not say every actual shift follows that rate.');
 assert.equal(await details.locator(':scope > p').innerText(),'On a scatterplot of these records, the point for the 4-hour shift would be (4, 11), below the model line at (4, 14). A model is an estimate, not a guarantee; predictions outside the observed range of 2–6 hours need particular caution.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 for(const old of [prior,probabilityDetails])assert.equal(await old.evaluate(el=>el.open),false);
}
async function rationalDomain(page){
 const section=page.locator('section[aria-labelledby="rational-domain-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Rational expressions: simplify without losing the restriction');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.equal(await section.locator(':scope > p').nth(1).innerText(),'Consider the expression (x² + 2x − 35) / (x − 5).');
 assert.equal(await section.locator(':scope > p').nth(2).innerText(),'Think: How can you simplify it for permitted values of x? Which value must still be excluded?');
 const details=section.locator(':scope > details.rational-domain'),summary=await nativeSummary(details,'Show the simplified expression and its restriction');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'rational expression summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),3);
 const earlier=page.locator('section.keyingi > details.data-claims:not(.rational-domain)');
 assert.equal(await earlier.count(),17,'other Math examples preserved');
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const cb=section.locator('a[href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/advanced"]');
 const ka=section.locator('a[href="https://www.khanacademy.org/math/algebra-home/alg-rational-expr-eq-func/alg-simplify-rational-expressions/a/reducing-rational-expressions-to-lowest-terms"]');
 assert.equal(await cb.count(),1);assert.equal(await cb.isVisible(),true);assert.equal(await cb.innerText(),'Official SAT Advanced Math topics (College Board)');
 assert.equal(await ka.count(),1);assert.equal(await ka.isVisible(),true);assert.equal(await ka.innerText(),'Khan Academy rational expression guide');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 assert.equal(await rows.nth(0).innerText(),'Restriction: the original denominator is zero at x = 5. Division by zero is undefined, so x must not equal 5.');
 assert.equal(await rows.nth(1).innerText(),'Factor: x² + 2x − 35 = (x + 7)(x − 5). For x not equal to 5, cancel the common nonzero factor x − 5 to obtain x + 7.');
 assert.equal(await rows.nth(2).innerText(),'Check: at x = 3 the original expression gives (9 + 6 − 35) / (−2) = 10, and x + 7 gives 10. At x = 5, x + 7 gives 12, but the original fraction is undefined. Keep the restriction.');
 assert.equal(await details.locator(':scope > p').innerText(),'If you graph the two expressions, they agree at every permitted input. The original has a missing point at (5, 12), so a graph alone may conceal the restriction. Cancel factors, not individual terms.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
}
async function isolateQuantity(page){
 const section=page.locator('section[aria-labelledby="isolate-quantity-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Isolating a quantity: collect the target variable first');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.equal(await section.locator(':scope > p').nth(1).innerText(),'Consider the equation u = 3v + w(v − 2), where u, v and w are real numbers.');
 assert.equal(await section.locator(':scope > p').nth(2).innerText(),'Think: Express v in terms of u and w. What happens if w = −3?');
 const details=section.locator(':scope > details.isolate-quantity'),summary=await nativeSummary(details,'Show how to isolate v and check the exceptional case');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'isolating quantity summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),3);
 const earlier=page.locator('section.keyingi > details.data-claims:not(.isolate-quantity)');
 assert.equal(await earlier.count(),17,'other Math examples preserved');
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const cb=section.locator('a[href="https://satsuite.collegeboard.org/practice/student-question-bank/math"]');
 const ka=section.locator('a[href="https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7%3Aadvanced-math-harder/x0fcc98a58ba3bea7%3Aisolating-quantities-harder/a/v2-sat-lesson-isolating-quantities"]');
 assert.equal(await cb.count(),1);assert.equal(await cb.isVisible(),true);assert.equal(await cb.innerText(),'Official SAT Math skills (College Board)');
 assert.equal(await ka.count(),1);assert.equal(await ka.isVisible(),true);assert.equal(await ka.innerText(),'Khan Academy isolating quantities guide');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 assert.equal(await rows.nth(0).innerText(),'Expand: u = 3v + wv − 2w. Add 2w to both sides: u + 2w = 3v + wv.');
 assert.equal(await rows.nth(1).innerText(),'Factor: u + 2w = v(3 + w). Now v appears only once. If w is not −3, divide both sides by 3 + w to obtain v = (u + 2w) / (3 + w).');
 assert.equal(await rows.nth(2).innerText(),'Check: with u = 21 and w = 2, the new formula gives v = 25 / 5 = 5. Substitution in the original gives 3 × 5 + 2(5 − 2) = 21.');
 assert.equal(await details.locator(':scope > p').innerText(),'When w = −3, the original equation becomes u = 6, independent of v. If u = 6, every real v works; otherwise no real v works. There is no unique isolated value in that exceptional case. Collect all terms containing the target before dividing, and check the divisor.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
}
async function rateUnits(page){
 const section=page.locator('section[aria-labelledby="rate-units-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Rate conversion: make both units match before comparing');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.equal(await section.locator(':scope > p').nth(1).innerText(),'In a fictional classroom demonstration, dispenser A pours liquid at a constant rate of 1.8 litres per minute. Dispenser B pours at 28 millilitres per second. Use 1 L = 1,000 mL and 1 min = 60 s.');
 assert.equal(await section.locator(':scope > p').nth(2).innerText(),'Think: Which dispenser pours faster, and how many more millilitres does it pour in 45 seconds?');
 const details=section.locator(':scope > details.rate-units'),summary=await nativeSummary(details,'Show the unit cancellation and comparison');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'rate conversion summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),3);
 const earlier=page.locator('section.keyingi > details.data-claims:not(.rate-units)');
 assert.equal(await earlier.count(),17,'other Math examples preserved');
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const cb=section.locator('a[href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/problem-solving"]');
 const ka=section.locator('a[href="https://en.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7%3Aproblem-solving-and-data-analysis-harder/x0fcc98a58ba3bea7%3Aunit-conversion-harder/a/v2-sat-lesson-unit-conversion"]');
 assert.equal(await cb.count(),1);assert.equal(await cb.isVisible(),true);assert.equal(await cb.innerText(),'Official SAT Problem-Solving and Data Analysis topics (College Board)');
 assert.equal(await ka.count(),1);assert.equal(await ka.isVisible(),true);assert.equal(await ka.innerText(),'Khan Academy unit conversion guide');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 assert.equal(await rows.nth(0).innerText(),'Convert: 1.8 L/min × (1,000 mL / 1 L) × (1 min / 60 s) = 30 mL/s. Litres and minutes cancel, leaving millilitres per second.');
 assert.equal(await rows.nth(1).innerText(),'Compare: A delivers 30 mL/s and B delivers 28 mL/s, so A is faster by 2 mL/s. Comparing 1.8 with 28 before converting would be misleading.');
 assert.equal(await rows.nth(2).innerText(),'Use the rate: in 45 seconds, A delivers 30 × 45 = 1,350 mL and B delivers 28 × 45 = 1,260 mL. The difference is 90 mL, also equal to 2 mL/s × 45 s.');
 assert.equal(await details.locator(':scope > p').innerText(),'Choose the direction of each conversion factor by writing the units. If the unwanted unit does not cancel, reverse that factor before calculating.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
}
async function triangleCorrespondence(page){
 const section=page.locator('section[aria-labelledby="triangle-correspondence-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Triangle similarity: match the vertices before setting up a ratio');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.equal(await section.locator(':scope > p').nth(1).innerText(),'Two triangles, JKL and RST, have equal corresponding angles: angle J equals angle T, and angle K equals angle R. In triangle JKL, JK = 9, KL = 12 and JL = 15. In triangle RST, TR = 15.');
 assert.equal(await section.locator(':scope > p').nth(2).innerText(),'Think: Find RS and TS. Are the triangles necessarily congruent?');
 const details=section.locator(':scope > details.triangle-correspondence'),summary=await nativeSummary(details,'Show the vertex matches and side ratios');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'triangle correspondence summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),3);
 const earlier=page.locator('section.keyingi > details.data-claims:not(.triangle-correspondence)');
 assert.equal(await earlier.count(),17,'other Math examples preserved');
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const cb=section.locator('a[href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/geometry-trigonometry"]');
 const ka=section.locator('a[href="https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7%3Ageometry-and-trigonometry-medium/x0fcc98a58ba3bea7%3Acongruence-similarity-and-angle-relationships-medium/a/v2-sat-lesson-congruence-similarity-and-angle-relationships"]');
 assert.equal(await cb.count(),1);assert.equal(await cb.isVisible(),true);assert.equal(await cb.innerText(),'Official SAT Geometry and Trigonometry topics (College Board)');
 assert.equal(await ka.count(),1);assert.equal(await ka.isVisible(),true);assert.equal(await ka.innerText(),'Khan Academy triangle similarity guide');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 assert.equal(await rows.nth(0).innerText(),'Match angles: the third angles must also be equal because each triangle has an angle sum of 180°. The matches are J to T, K to R and L to S, so the triangles are similar by angle-angle similarity.');
 assert.equal(await rows.nth(1).innerText(),'Match sides: JK corresponds to TR, KL to RS and JL to TS. The scale factor from JKL to RST is TR / JK = 15 / 9 = 5 / 3.');
 assert.equal(await rows.nth(2).innerText(),'Calculate: RS = 12 × 5 / 3 = 20 and TS = 15 × 5 / 3 = 25. The triangles are similar but not congruent because their corresponding sides have different lengths.');
 assert.equal(await details.locator(':scope > p').innerText(),'Check all three ratios: 15 / 9 = 20 / 12 = 25 / 15 = 5 / 3. Corresponding endpoints determine which sides match, regardless of the order in which the triangle names were first given or how the triangles are drawn.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
}
async function nonlinearSystem(page){
 const section=page.locator('section[aria-labelledby="nonlinear-system-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Nonlinear systems: count and check graph intersections');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.equal(await section.locator(':scope > p').nth(1).innerText(),'Consider the parabola y = (x − 3)² + 1 and the line y = 2x + k, where k is real.');
 const details=section.locator(':scope > details.nonlinear-system'),summary=await nativeSummary(details,'Show two intersections, tangency and no intersection');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'nonlinear system summary touch target');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),4);
 const earlier=page.locator('section.keyingi > details.data-claims:not(.nonlinear-system)');
 assert.equal(await earlier.count(),17,'other Math examples preserved');
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=section.locator('a[href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/advanced"]');
 assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.match(await rows.nth(0).innerText(),/\(x − 4\)² = k \+ 6/);
 assert.match(await rows.nth(1).innerText(),/\(1, 5\) and \(7, 17\)/);
 assert.match(await rows.nth(2).innerText(),/parabola at \(4, 2\)/);
 assert.match(await rows.nth(3).innerText(),/\(x − 4\)² = −1/);
 assert.match(await details.locator(':scope > p').innerText(),/two intersections when k is greater than −6, one when k = −6 and none when k is less than −6/);
 await noOverflow(page);await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 for(const d of await earlier.all())assert.equal(await d.evaluate(el=>el.open),false);
}
async function probability(page){
 await marginError(page);
 await growthModels(page);
 await combinedStudy(page);
 await radicalCheck(page);
 await reversePercent(page);
 await systemModel(page);
 await quadraticForms(page);
 await modelPrediction(page);
 await rationalDomain(page);
 await isolateQuantity(page);
 await rateUnits(page);
 {
  const section=page.locator('section[aria-labelledby="linear-remaining-h"]'),details=section.locator('details.linear-remaining');
  assert.deepEqual(await section.locator(':scope > ol > li').allTextContents(),['6t','84 + 6t','84 − 6t','6 − 84t']);
  const summary=await nativeSummary(details,'Show the model, units and valid range');
  await toggle(details,summary,'Enter',true);assert.match(await details.innerText(),/30 labels remain/);assert.match(await details.innerText(),/t = 14/);await noOverflow(page);await toggle(details,summary,'Space',false);
 }
 {
  const section=page.locator('section[aria-labelledby="rate-percent-contrast-h"]');
  assert.equal(await section.count(),1);
  assert.equal(await section.locator(':scope > h2').innerText(),'Fixed amount or fixed percentage: compare the next change');
  assert.deepEqual(await section.locator(':scope > ol > li').allTextContents(),['120 L and 135 L','135 L and 120 L','Both 120 L','Both 135 L']);
  const details=section.locator(':scope > details.rate-percent-contrast'),summary=await nativeSummary(details,'Show why one percentage observation does not determine the model');
  assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'rate contrast touch target');
  await toggle(details,summary,'Enter',true);assert.match(await details.innerText(),/120 L and 135 L/);assert.match(await details.innerText(),/12 L per minute/);assert.match(await details.innerText(),/fixed amounts and fixed proportions/);await noOverflow(page);await toggle(details,summary,'Space',false);
 }
 await triangleCorrespondence(page);
 await nonlinearSystem(page);
 const section=page.locator('section[aria-labelledby="conditional-probability-h"]');
 assert.equal(await section.count(),1);
 assert.equal(await section.locator(':scope > h2').innerText(),'Conditional probability: choose the right denominator');
 assert.match(await section.locator(':scope > p').first().innerText(),/Original illustrative example, not an official test question or scored exercise\./);
 assert.match(await section.locator(':scope > p').nth(1).innerText(),/each of 40 participants attends exactly one workshop in one time slot/);
 assert.match(await section.locator(':scope > p').nth(1).innerText(),/all 40 records equally likely/);
 const table=section.locator(':scope > table.probability-table');
 assert.equal(await table.count(),1);
 assert.equal(await table.isVisible(),true);
 assert.equal(await table.locator(':scope > caption').innerText(),'Attendance by workshop and time slot');
 assert.deepEqual(await table.locator(':scope > thead > tr > th[scope="col"]').allTextContents(),['Time','First aid','Teamwork','Total']);
 assert.deepEqual(await table.locator('th[scope="row"]').allTextContents(),['Morning','Afternoon','Total']);
 assert.equal(await table.locator('th').count(),7);
 const body=table.locator(':scope > tbody > tr');
 assert.equal(await body.count(),2);
 assert.deepEqual(await body.nth(0).locator(':scope > td').allTextContents(),['12','8','20']);
 assert.deepEqual(await body.nth(1).locator(':scope > td').allTextContents(),['6','14','20']);
 assert.deepEqual(await table.locator(':scope > tfoot > tr > td').allTextContents(),['18','22','40']);
 const tree=await table.ariaSnapshot();
 assert(tree.includes('table "Attendance by workshop and time slot"'),'accessible table caption');
 assert(tree.includes('columnheader "First aid"')&&tree.includes('rowheader "Morning"'),'accessible row and column headers');
 const study=page.locator('section[aria-labelledby="data-claims-h"] > details.data-claims:not(.sampling-assignment)');
 const circle=page.locator('section[aria-labelledby="circle-coordinates-h"] > details.data-claims');
 await nativeSummary(study,'Try two study-design examples');
 await nativeSummary(circle,'Show midpoint, radius and equation');
 const details=section.locator(':scope > details.conditional-probability');
 const summary=await nativeSummary(details,'Show the three denominators');
 const rows=details.locator(':scope > ol > li');
 assert.equal(await rows.count(),3);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const source=section.locator(':scope > p.kichik > a[href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/problem-solving"]');
 assert.equal(await source.count(),1);
 assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'Official Problem-Solving and Data Analysis topics (College Board)');
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'First aid overall: 18 ÷ 40 = 45%. All 40 records are possible.');
 assert.equal(await rows.nth(1).innerText(),'First aid given morning: 12 ÷ 20 = 60%. Only the 20 morning records are possible.');
 assert.equal(await rows.nth(2).innerText(),'Morning given first aid: 12 ÷ 18 = 2/3. Only the 18 first-aid records are possible.');
 assert.match(await details.locator(':scope > p').innerText(),/Do not reverse the condition or use the grand total for a conditional probability\. The table describes attendance, not what caused someone's choice\./);
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 assert.equal(await study.evaluate(el=>el.open),false);
 assert.equal(await circle.evaluate(el=>el.open),false);
}
async function catalogFilterFocus(page,controls,cards,visible,total){
 const original=page.viewportSize();
 assert(original&&[390,1280].includes(original.width),'known catalog viewport');
 await page.waitForFunction(()=>!document.querySelector('[data-grant-katalog] [data-asboblar]')?.hasAttribute('inert'));
 const disclosure=controls.locator('details[data-qoshimcha]');
 const summary=disclosure.locator(':scope > summary');
 const chip=disclosure.locator('button[data-tur]').first();
 const outside=controls.locator('button[data-daraja]').first();
 assert.equal(await disclosure.count(),1);
 const open=async()=>disclosure.evaluate(el=>el.open);
 const focus=async el=>assert.equal(await el.evaluate(n=>n===document.activeElement),true,'catalog focus retained');
 const resize=async width=>{
  await page.setViewportSize({width,height:original.height});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.equal(await page.evaluate(()=>matchMedia('(max-width: 760px)').matches),width<=760);
 };
 const originalURL=page.url(),count=controls.locator('[data-soni]');
 const unfiltered=async()=>{
  assert.equal(page.url(),originalURL);
  assert.equal(await count.innerText(),total+' ta grant');
  assert.equal(await visible.count(),Math.min(total,20));
  assert.equal(await cards.count(),total);
 };
 assert.equal(await open(),original.width>760);
 await unfiltered();
 await outside.focus();await resize(1280);
 assert.equal(await open(),true);
 await chip.focus();await focus(chip);
 assert.equal(await chip.getAttribute('aria-pressed'),'false');
 await resize(390);
 assert.equal(await open(),true,'resizing must not hide the focused filter');
 assert.equal(await chip.isVisible(),true);await focus(chip);await unfiltered();
 await summary.focus();await page.keyboard.press('Enter');
 assert.equal(await open(),false);await focus(summary);
 await page.keyboard.press('Space');
 assert.equal(await open(),true);await focus(summary);
 await outside.focus();await resize(1280);await resize(390);
 assert.equal(await open(),false,'unselected mobile filters collapse when focus is outside');
 await focus(outside);await unfiltered();
 await summary.focus();await page.keyboard.press('Enter');
 assert.equal(await open(),true);
 const type=await chip.getAttribute('data-tur');
 assert(type);
 await chip.focus();await page.keyboard.press('Space');
 assert.equal(await chip.getAttribute('aria-pressed'),'true');
 assert.equal(new URL(page.url()).searchParams.get('tur'),type);
 const matching=await cards.evaluateAll((nodes,value)=>nodes.filter(n=>n.dataset.turi===value).length,type);
 assert(matching>0&&matching<total);
 assert.equal(await count.innerText(),total+' tadan '+matching+' ta grant');
 assert.equal(await visible.count(),Math.min(matching,20));
 await outside.focus();await resize(1280);await resize(390);
 assert.equal(await open(),true,'active filters remain expanded');
 await focus(outside);
 assert.equal(await chip.getAttribute('aria-pressed'),'true');
 assert.equal(await visible.count(),Math.min(matching,20));
 await chip.focus();await page.keyboard.press('Enter');
 assert.equal(await chip.getAttribute('aria-pressed'),'false');await unfiltered();
 await outside.focus();await resize(1280);await resize(original.width);
 assert.equal(await open(),original.width>760);await focus(outside);
 await unfiltered();await noOverflow(page);
}
async function auGrant(page,base){
 const catalog=page.locator('[data-grant-katalog]');
 assert.equal(await catalog.count(),1);
 const controls=catalog.locator('[data-asboblar]');
 await controls.waitFor({state:'visible'});
 const cards=catalog.locator('ul[data-royxat] > li[data-slug]');
 const visible=catalog.locator('ul[data-royxat] > li[data-slug]:not([hidden])');
 const more=catalog.locator('button[data-yana]');
 assert.equal(await more.count(),1);
 const total=await cards.count();
 assert(total>0&&total<=500,'bounded catalog fixture');
 await catalogFilterFocus(page,controls,cards,visible,total);
 async function revealAll(){
  let prior=await visible.count();
  const maxSteps=Math.ceil(total/20);
  for(let i=0;i<maxSteps&&await more.isVisible();i++){
   await more.click();
   const now=await visible.count();
   assert(now>prior&&now<=total,'pagination must make progress');prior=now;
  }
  assert.equal(await more.isVisible(),false,'pagination exhausted');
  const count=await catalog.locator('[data-soni]').innerText();
  const m=count.match(/^(?:(\d+) tadan )?(\d+) ta grant$/);
  assert(m,'catalog count format');
  if(m[1])assert.equal(Number(m[1]),total);
  assert.equal(await visible.count(),Number(m[2]),'all matching cards revealed');
  return Number(m[2]);
 }
 const card=catalog.locator(`li.gk-karta[data-slug="${AU_SLUG}"]`);
 assert.equal(await card.count(),1);
 assert.equal(await card.getAttribute('data-toliq'),'');
 assert.equal(await card.getAttribute('data-kuzatuv'),'');
 assert.equal(await card.getAttribute('data-daraja'),'bakalavr');
 assert.equal(await card.locator('.gk-karta-nom').innerText(),'American University — Emerging Global Leader Scholarship');
 assert.equal(await card.locator('.gk-belgi-toliq').count(),0);
 assert.equal(await revealAll(),total,'unfiltered catalog complete');
 assert.equal(await card.isVisible(),true);
 assert.equal(await card.evaluate(el=>{
  let prior=el.previousElementSibling;
  while(prior&&!prior.matches('[data-guruh]'))prior=prior.previousElementSibling;
  return prior?.getAttribute('data-guruh')??null;
 }),'2','AU is in other available bachelor grants');
 assert.equal(await catalog.locator('[data-guruh="2"]').innerText(),'Bakalavr — boshqa mavjud grantlar');
 const full=controls.locator('button[data-toliq]');
 assert.equal(await full.count(),1);
 assert.equal(await full.getAttribute('aria-pressed'),'false');
 await full.click();
 assert.equal(await full.getAttribute('aria-pressed'),'true');
 assert.equal(new URL(page.url()).searchParams.get('toliq'),'1');
 assert((await revealAll())<total,'full-only excludes partial records');
 assert.equal(await card.isVisible(),false);
 await noOverflow(page);
 const before=await page.evaluate(()=>globalThis.__guidanceQA);
 assert.equal(before.microphoneCalls+before.mediaPlayCalls,0);
 const response=await page.goto(base+AU_DETAIL,{waitUntil:'load'});
 assert.equal(response?.status(),200);
 assert.equal(page.url(),base+AU_DETAIL);
 assert(await page.evaluate(()=>Boolean(globalThis.__guidanceQA)),'detail context guard installed');
 const hero=page.locator('section[aria-labelledby="gq-sarlavha"]');
 assert.equal(await hero.count(),1);
 const heading=hero.locator('h1#gq-sarlavha');
 assert.equal(await heading.count(),1);
 assert.equal(await heading.isVisible(),true);
 assert.equal(await heading.textContent(),'American University — Emerging Global Leader Scholarship');
 const info=await hero.innerText();
 assert.match(info,/Universitet arizasi 75 USD; xalqaro first-year EGLS nomzodlari uchun toʻlovdan ozodlik individual asosda mumkin, avtomatik yoki kafolatli emas\./);
 assert.match(info,/bank xati va imzolangan AU Declaration of Finances Form \(har ikkisida kamida 4 000 USD mablagʻ tasdiqlanishi\) talab etiladi/);
 assert.match(info,/Bu ariza toʻlovi emas\./);
 assert.match(info,/Common App qabul arizasi va barcha qoʻllab-quvvatlovchi hujjatlar 15-yanvar 2027 dan oldin; EGLS portal arizasi va insholar 15-yanvar 2027 gacha\./);
 assert.match(info,/Alohida grant ochilish kuni va joriy portal holati mustaqil tasdiqlanmagan/);
 const coverage=page.locator('#qoplash');
 assert.equal(await coverage.locator('#qoplash-h').innerText(),'Nimani qoplaydi');
 assert.equal(await coverage.locator('.gq-belgi-toliq').count(),0);
 assert.match(await coverage.innerText(),/Majburiy tibbiy sugʻurta, kitob, aviachipta, soliq va boshqa universitet hisobidan tashqari xarajatlar qoplanmaydi: taxminan 4 000 USD\/yil\./);
 assert.match(await coverage.innerText(),/Qoʻshimcha qisman awardlar 40 000 USD\/yilgacha; ular toʻliq award emas\./);
 const eligibility=page.locator('#kim');
 assert.equal(await eligibility.locator('#kim-h').innerText(),'Kim topshira oladi');
 assert.match(await eligibility.innerText(),/Boshqa mamlakatda oldingi universitet taʼlimi boʻlsa first-year maqomini aniqlashtirish zarur\./);
 assert(!/Civil Engineering/i.test((await eligibility.innerText())+info),'no Civil Engineering program claim');
 assert.equal(await page.locator('#hujjatlar-h').innerText(),'Hujjatlar');
 assert.equal(await page.locator('#bosqichlar-h').innerText(),'Bosqichlar');
 await noOverflow(page);
}
async function countryCompare(page){
 const root=page.locator('[data-davlat-taqqos]'),controls=root.locator('[data-asboblar]');
 assert.equal(await root.count(),1);await controls.waitFor({state:'visible'});
 const list=root.locator('ul[data-royxat]'),cards=list.locator(':scope > li[data-slug]');
 const count=controls.locator('[data-soni]'),status=controls.locator('[data-taqqos-holat]');
 const section=root.locator('[data-taqqos-bolim]'),table=section.locator('[data-jadval]');
 const originalURL=page.url();
 const fixture=await cards.evaluateAll(nodes=>nodes.map(n=>({slug:n.dataset.slug,name:n.dataset.nom,usd:n.dataset.usd?Number(n.dataset.usd):null,flags:(n.dataset.belgilar||'').split(' ').filter(Boolean)})));
 assert(fixture.length>=4&&fixture.length<=100&&new Set(fixture.map(x=>x.slug)).size===fixture.length);
 const total=fixture.length;
 assert.equal(await root.getAttribute('data-maks'),'3');
 const ordered=async price=>page.evaluate(({rows,price})=>rows.slice().sort((a,b)=>{
  const name=()=>a.name.localeCompare(b.name,'uz');
  if(!price||a.usd===null&&b.usd===null)return name();
  if(a.usd===null)return 1;if(b.usd===null)return -1;
  return a.usd-b.usd||name();
 }).map(x=>x.slug),{rows:fixture,price});
 const cardOrder=()=>cards.evaluateAll(nodes=>nodes.map(n=>n.dataset.slug));
 const alphabetical=await ordered(false);
 assert.deepEqual(await cardOrder(),alphabetical);
 assert.equal(await count.innerText(),total+' ta davlat');
 await list.evaluate(el=>{
  const q=globalThis.__guidanceQA;
  q.countryWrites=0;
  for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.countryWrites++;throw new DOMException('QA country storage write blocked','NotAllowedError');}});
  let moves=0;const observer=new MutationObserver(records=>{moves+=records.reduce((n,r)=>n+r.addedNodes.length+r.removedNodes.length,0);});
  observer.observe(el,{childList:true});
  q.countryMoves=()=>{moves+=observer.takeRecords().reduce((n,r)=>n+r.addedNodes.length+r.removedNodes.length,0);const result=moves;moves=0;return result;};
  q.countryCards=[...el.children];
  q.countryCleanup=()=>observer.disconnect();
 });
 const moves=()=>page.evaluate(()=>globalThis.__guidanceQA.countryMoves());
 const unchanged=async()=>{
  assert.equal(await moves(),0,'unchanged ordering must not detach cards');
  assert.deepEqual(await cardOrder(),alphabetical);
  assert.equal(await list.evaluate(el=>[...el.children].every((n,i)=>n===globalThis.__guidanceQA.countryCards[i])),true,'same card nodes');
 };
 const button=slug=>list.locator('li[data-slug="'+slug+'"] button[data-taqqos]');
 const focus=async el=>assert.equal(await el.evaluate(n=>n===document.activeElement),true,'comparison retains keyboard focus');
 const selection=async slugs=>{
  assert.equal(new URL(page.url()).searchParams.get('t'),slugs.length?slugs.join(','):null);
  assert.deepEqual(await cards.evaluateAll(nodes=>nodes.filter(n=>n.querySelector('button[data-taqqos]').getAttribute('aria-pressed')==='true').map(n=>n.dataset.slug)),alphabetical.filter(x=>slugs.includes(x)));
  assert.equal(await section.evaluate(el=>el.hidden),slugs.length===0);
  assert.equal(await table.evaluate(el=>el.hidden),slugs.length<2);
  assert.deepEqual(await section.locator('th[data-ustun]:not([hidden])').evaluateAll(nodes=>nodes.map(n=>n.dataset.ustun)),alphabetical.filter(x=>slugs.includes(x)));
 };
 const chosen=[];
 for(const slug of alphabetical.slice(0,3)){
  const b=button(slug);await b.focus();await page.keyboard.press('Enter');await focus(b);
  chosen.push(slug);await selection(chosen);await unchanged();
 }
 const blocked=button(alphabetical[3]);
 assert.equal(await blocked.getAttribute('aria-disabled'),'true');
 await blocked.focus();await page.keyboard.press('Space');await focus(blocked);
 assert.match(await status.innerText(),/Ko'pi bilan 3 ta davlatni taqqoslash mumkin/);
 await selection(chosen);await unchanged();
 const removed=button(chosen[1]);await removed.focus();await page.keyboard.press('Space');await focus(removed);
 chosen.splice(1,1);await selection(chosen);await unchanged();
 assert.equal(await blocked.getAttribute('aria-disabled'),null);
 for(const slug of chosen.slice()){
  const b=button(slug);await b.focus();await page.keyboard.press('Enter');await focus(b);
  chosen.splice(chosen.indexOf(slug),1);await selection(chosen);await unchanged();
 }
 assert.equal(page.url(),originalURL);
 const filters=controls.locator('button[data-filtr]');
 const filter=await filters.evaluateAll((nodes,rows)=>nodes.map(n=>n.dataset.filtr).find(f=>rows.some(r=>r.flags.includes(f))&&rows.some(r=>!r.flags.includes(f))),fixture);
 assert(filter,'one verified nontrivial catalog filter');
 const f=controls.locator('button[data-filtr="'+filter+'"]');
 await f.focus();await page.keyboard.press('Space');await focus(f);
 const matching=fixture.filter(x=>x.flags.includes(filter)).map(x=>x.slug);
 assert.equal(new URL(page.url()).searchParams.get('f'),filter);
 assert.equal(await count.innerText(),total+' tadan '+matching.length+' ta davlat');
 assert.deepEqual(await list.locator(':scope > li[data-slug]:not([hidden])').evaluateAll(nodes=>nodes.map(n=>n.dataset.slug)),alphabetical.filter(x=>matching.includes(x)));
 await unchanged();
 await page.keyboard.press('Enter');await focus(f);await unchanged();
 assert.equal(page.url(),originalURL);assert.equal(await count.innerText(),total+' ta davlat');
 const price=controls.locator('button[data-saralash="narx"]'),name=controls.locator('button[data-saralash="nom"]');
 if(await root.getAttribute('data-narx')==='1'){
  assert.equal(await price.count(),1);await price.focus();await page.keyboard.press('Enter');await focus(price);
  const expected=await ordered(true);assert.deepEqual(await cardOrder(),expected);
  assert.equal(new URL(page.url()).searchParams.get('s'),'narx');
  const changed=JSON.stringify(expected)!==JSON.stringify(alphabetical);
  assert.equal((await moves())>0,changed,'sort moves cards only when the order changes');
  await name.focus();await page.keyboard.press('Enter');await focus(name);
  assert.deepEqual(await cardOrder(),alphabetical);assert.equal((await moves())>0,changed);
 }else assert.equal(await price.count(),0);
 assert.equal(page.url(),originalURL);
 assert.equal(await list.evaluate(el=>[...el.children].every((n,i)=>n===globalThis.__guidanceQA.countryCards[i])),true);
 await page.evaluate(()=>globalThis.__guidanceQA.countryCleanup());
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.countryWrites),0);
 await noOverflow(page);
}
async function universityBudget(page){
 const root=page.locator('[data-uni-moslik]'),controls=root.locator('[data-asboblar]');
 assert.equal(await root.count(),1);await controls.waitFor({state:'visible'});
 const budget=controls.locator('input[data-byudjet]'),note=controls.locator('[data-byudjet-izoh]');
 assert.equal(await budget.count(),1);assert.equal(await note.count(),1);
 assert.equal(await budget.getAttribute('aria-describedby'),'um-byudjet-izoh');
 assert.equal(await budget.evaluate(el=>el.value),'');
 const originalURL=page.url(),originalNote=await note.innerText();
 assert.match(originalNote,/Hech qayerga saqlanmaydi\./);
 await page.evaluate(()=>{
  const q=globalThis.__guidanceQA;q.matcherWrites=0;
  for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.matcherWrites++;throw new DOMException('QA matcher storage write blocked','NotAllowedError');}});
 });
 const snapshot=()=>root.evaluate(el=>{
  const list=selector=>[...el.querySelectorAll(selector+' > li[data-uni-karta]')].map(n=>{
   const bad=n.querySelector('[data-yetmaydi]'),comparison=n.querySelector('[data-solish-byudjet]');
   return {id:n.dataset.slug,cost:n.dataset.xarajatUsd?Number(n.dataset.xarajatUsd):null,hidden:n.hidden,bad:!bad.hidden,comparison:comparison.hidden?null:comparison.textContent};
  });
  return {main:list('[data-royxat-asosiy]'),review:list('[data-royxat-tekshir]'),count:el.querySelector('[data-soni]').textContent};
 });
 const baseline=await snapshot();
 assert(baseline.main.length>0&&baseline.main.length+baseline.review.length<=500,'bounded public matcher cards');
 assert(baseline.main.every(n=>!n.bad&&n.comparison?.includes('Byudjet: kiritilmagan')),'fresh unspecified budget');
 assert.equal(baseline.count,baseline.main.length+' ta universitet');
 const fill=async value=>{
  await budget.fill(value);
  assert.equal(await budget.evaluate(el=>el.value),value);
  assert.equal(await budget.evaluate(el=>el===document.activeElement),true,'budget focus retained');
  assert.equal(page.url(),originalURL,'matcher criteria must not enter the URL');
 };
 const invalid=async value=>{
  await fill(value);
  assert.equal(await budget.getAttribute('aria-invalid'),'true');
  assert.equal(await note.isVisible(),true);
  assert.equal(await note.innerText(),'Masalan 20000, 20 000 yoki 20,000 shaklida kiriting. Kasr uchun nuqta ishlating.');
  assert.deepEqual(await snapshot(),baseline,'malformed number must not apply a budget');
 };
 await invalid('20,00');
 let valid;
 for(const value of ['20 000','20,000','20000']){
  await fill(value);
  assert.equal(await budget.getAttribute('aria-invalid'),'false');
  assert.equal(await note.innerText(),originalNote);
  const actual=await snapshot();
  assert.deepEqual(actual.review,baseline.review);
  const fits=baseline.main.filter(n=>n.cost<=20000),above=baseline.main.filter(n=>n.cost>20000);
  assert.deepEqual(actual.main.map(n=>n.id),[...fits,...above].map(n=>n.id));
  assert(actual.main.every(n=>n.cost!==null&&n.bad===(n.cost>20000)&&n.comparison?.endsWith('Byudjet: 20 000 USD')));
  assert.equal(actual.count,above.length?baseline.main.length+' ta universitet, '+fits.length+' tasi talabga mos':baseline.count);
  if(valid)assert.deepEqual(actual,valid,'all valid groupings must give identical visible results');
  else valid=actual;
 }
 await invalid('1,5');
 await fill('');
 assert.equal(await budget.getAttribute('aria-invalid'),'false');
 assert.equal(await note.innerText(),originalNote);assert.deepEqual(await snapshot(),baseline);
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.matcherWrites),0);
 await noOverflow(page);
}
async function statisticsAnimation(page){
 const points=page.locator('#s-nuqtalar > g[role="slider"]'),show=page.locator('#anim-boshla'),status=page.locator('#anim-holat');
 const sample=[4,6,7,7,8,9,10,11,12],warning='Animation stopped. Explore the points manually.';
 await points.last().waitFor({state:'visible'});
 assert.equal(await points.count(),9);
 assert.equal(await status.getAttribute('aria-live'),'polite');
 await page.evaluate(()=>{
  const q=globalThis.__guidanceQA;q.statisticsWrites=0;
  for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.statisticsWrites++;throw new DOMException('QA statistics storage write blocked','NotAllowedError');}});
 });
 assert(await page.evaluate(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches));
 await page.clock.pauseAt(new Date((await page.evaluate(()=>Date.now()))+10000));
 const snapshot=()=>page.evaluate(()=>{
  const svg=document.querySelector('#stat');
  return {
   values:[...svg.querySelectorAll('#s-nuqtalar > g')].map(n=>n.getAttribute('aria-valuenow')),
   labels:[...document.querySelectorAll('#s-qiymatlar dt')].map(n=>n.textContent),
   valuesText:[...document.querySelectorAll('#s-qiymatlar dd')].map(n=>n.textContent),
   mean:document.querySelector('#f-ortacha').textContent,median:document.querySelector('#f-mediana').textContent,
   animation:document.querySelector('#anim-holat').textContent,
   geometry:[...svg.querySelectorAll('[cx],[cy],[x1],[x2],[width],[d]')].map(n=>[n.getAttribute('cx'),n.getAttribute('cy'),n.getAttribute('x1'),n.getAttribute('x2'),n.getAttribute('width'),n.getAttribute('d')])
  };
 });
 async function check(expected){
  const result=await snapshot();
  assert.deepEqual(result.values,expected.map(String),'SVG points stay in sync with sample');
  assert.deepEqual(result.labels,['n','Mean','Median','Standard deviation','Range']);
  assert.equal(result.valuesText.length,5);
  assert.equal(Number(result.valuesText[0]),expected.length,'table sample count');
  const mean=expected.reduce((a,v)=>a+v,0)/expected.length;
  const sorted=[...expected].sort((a,b)=>a-b),mid=Math.floor(sorted.length/2);
  const median=sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;
  const sd=Math.sqrt(expected.reduce((a,v)=>a+(v-mean)**2,0)/expected.length);
  for(const [i,v] of [[1,mean],[2,median],[3,sd],[4,sorted.at(-1)-sorted[0]]]){
   const actual=Number(result.valuesText[i]);assert(Number.isFinite(actual)&&Math.abs(actual-v)<0.00501,'finite displayed statistic matches the sample');
  }
  assert(!/NaN|undefined|Infinity|—/.test(result.mean+result.median+JSON.stringify(result.geometry)),'finite formula and SVG geometry');
  return result;
 }
 async function start(ticks=0){
  await show.press('Enter');await check(sample);
  if(ticks){await page.clock.runFor(ticks*300);await check([...sample.slice(0,-1),12+ticks]);}
 }
 async function stopped(expected){
  assert.equal(await status.innerText(),warning);assert.equal(await status.isVisible(),true);
  const before=await check(expected);
  await page.clock.runFor(6000);
  assert.deepEqual(await check(expected),before,'20 former timer opportunities cannot alter the manual result');
 }
 await check(sample);
 await start();
 await page.locator('#s-ayir').press('Enter');await stopped(sample.slice(0,-1));
 await start(1);
 await page.locator('#s-ayir').press('Enter');await stopped(sample.slice(0,-1));
 await start(1);
 const last=points.last();
 await last.press('ArrowDown');assert.equal(await last.evaluate(n=>n===document.activeElement),true,'keyboard slider focus');
 await stopped(sample);
 await start(1);
 const coords=await page.locator('#stat').evaluate(svg=>{
  svg.scrollIntoView({block:'center',behavior:'instant'});
  const dot=svg.querySelector('#s-nuqtalar > g:first-child .s-doira'),m=svg.getScreenCTM();
  const a=new DOMPoint(Number(dot.getAttribute('cx')),Number(dot.getAttribute('cy'))).matrixTransform(m);
  const b=new DOMPoint(39,Number(dot.getAttribute('cy'))).matrixTransform(m);
  return {start:[a.x,a.y],end:[b.x,b.y]};
 });
 await page.mouse.move(...coords.start);await page.mouse.down();await page.mouse.move(...coords.end,{steps:2});await page.mouse.up();
 await stopped([1,...sample.slice(1,-1),13]);
 await start();
 await page.clock.runFor(2700);
 const final=await check([...sample.slice(0,-1),20]);
 assert.match(await status.innerText(),/^Point at 20:/);
 await page.clock.runFor(6000);
 assert.deepEqual(await check([...sample.slice(0,-1),20]),final,'natural animation stays complete');
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.statisticsWrites),0);
 await noOverflow(page);
}
async function beamGuess(page){
 const result=page.locator('#beam-result'),feedback=page.locator('#beam-feedback'),check=page.locator('#beam-check'),reset=page.locator('#beam-reset');
 const radios=page.locator('input[type="radio"][name="beam-guess"]');
 assert.equal(await radios.count(),3);
 const a=page.locator('input[name="beam-guess"][value="A"]'),b=page.locator('input[name="beam-guess"][value="B"]');
 assert.equal(await a.count(),1);assert.equal(await b.count(),1);
 assert.equal(await result.count(),1);assert.equal(await feedback.getAttribute('role'),'status');assert.equal(await feedback.getAttribute('aria-atomic'),'true');
 const initial='Avval taxmin qiling, keyin natijani tekshiring.',changed='Yangi taxminni tekshiring.';
 const focus=async el=>assert.equal(await el.evaluate(n=>n===document.activeElement),true,'beam guess keyboard focus');
 const neutral=async message=>{
  assert.equal(await result.isVisible(),false);
  assert.equal(await feedback.innerText(),message);
  assert.equal(await feedback.evaluate(n=>n.classList.contains('ok')||n.classList.contains('warn')),false);
 };
 const select=async el=>{
  await el.focus();await el.press('Space');await focus(el);
  assert.equal(await el.isChecked(),true);assert.equal(await page.locator('input[name="beam-guess"]:checked').count(),1);
  assert.equal(await check.isEnabled(),true);
 };
 const checked=async correct=>{
  await check.press('Enter');await focus(check);
  assert.equal(await result.isVisible(),true);
  assert.equal(await feedback.innerText(),(correct?'To‘g‘ri! ':'Bu safar mos kelmadi. ')+'Yuk A ga yaqin, shuning uchun A ko‘proq yuk ko‘taradi.');
  assert.equal(await feedback.evaluate(n=>n.classList.contains('ok')),correct);
  assert.equal(await feedback.evaluate(n=>n.classList.contains('warn')),!correct);
  assert.equal(await page.locator('#beam-ra').innerText(),'7.8 kN');
  assert.equal(await page.locator('#beam-rb').innerText(),'4.2 kN');
 };
 await neutral(initial);
 assert.equal(await check.isEnabled(),false);assert.equal(await page.locator('input[name="beam-guess"]:checked').count(),0);
 await select(b);await checked(false);
 await select(a);await neutral(changed);await checked(true);
 await select(a);
 assert.equal(await result.isVisible(),true);
 assert.equal(await feedback.innerText(),'To‘g‘ri! Yuk A ga yaqin, shuning uchun A ko‘proq yuk ko‘taradi.');
 await select(b);await neutral(changed);await checked(false);
 await reset.press('Enter');await focus(reset);await neutral(initial);
 assert.equal(await check.isEnabled(),false);assert.equal(await page.locator('input[name="beam-guess"]:checked').count(),0);
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.beamWrites),0);
 await noOverflow(page);
}
async function graphCoefficient(page){
 await page.evaluate(()=>{
  const q=globalThis.__guidanceQA;q.graphWrites=0;
  for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.graphWrites++;throw new DOMException('QA graph storage write blocked','NotAllowedError');}});
 });
 const mode=page.locator('button[data-rejim="parabola"]'),tab=page.locator('#tab-sinab');
 await mode.press('Enter');
 assert.equal(await mode.getAttribute('aria-pressed'),'true');
 await tab.press('Enter');
 assert.equal(await tab.getAttribute('aria-selected'),'true');
 const a=page.getByRole('slider',{name:'a',exact:true}),ph=page.locator('#g-ph'),pk=page.locator('#g-pk');
 assert.equal(await a.count(),1);assert.equal(await a.getAttribute('id'),'g-a');
 const output=page.locator('output[for="g-a"]');
 const check=async value=>{
  assert.equal(await a.evaluate(n=>Number(n.value)),value);
  assert.equal(await output.innerText(),String(value).replace('-','−'));
  assert.equal(await a.evaluate(n=>n===document.activeElement),true,'coefficient keyboard focus retained');
  assert.equal(await page.locator('#formula-qiymat > div').last().locator('dd').textContent(),value>0?'upward':'downward');
  assert.equal(await ph.evaluate(n=>n.value),'2');
  assert.equal(await pk.evaluate(n=>n.value),'-3');
  const d=await page.locator('#g-egri1').getAttribute('d');
  assert(d&&d.startsWith('M')&&!/NaN|Infinity|undefined/.test(d),'finite graph path');
 };
 const press=async(key,value)=>{await a.press(key);await check(value);};
 await a.focus();await check(1);
 await press('ArrowLeft',0.5);await press('ArrowLeft',-0.5);
 await press('ArrowLeft',-1);await press('ArrowRight',-0.5);
 await press('ArrowRight',0.5);await press('ArrowDown',-0.5);
 await press('ArrowUp',0.5);
 for(const flag of ['altKey','ctrlKey','metaKey','shiftKey','isComposing']){
  const uncanceled=await a.evaluate((n,flag)=>n.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true,cancelable:true,[flag]:true})),flag);
  assert.equal(uncanceled,true,'modified/composition event must not be intercepted');
  await check(0.5);
 }
 await press('Home',-3);await press('End',3);
 const straight=page.locator('button[data-rejim="chiziq"]');
 await straight.press('Enter');
 assert.equal(await straight.getAttribute('aria-pressed'),'true');
 const m=page.getByRole('slider',{name:'m',exact:true});
 assert.equal(await m.count(),1);
 await m.press('ArrowLeft');assert.equal(await m.evaluate(n=>n.value),'0.5');
 await m.press('ArrowLeft');assert.equal(await m.evaluate(n=>n.value),'0');
 assert.equal(await m.evaluate(n=>n===document.activeElement),true);
 assert.equal(await page.locator('output[for="g-m"]').innerText(),'0');
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.graphWrites),0);
 await noOverflow(page);
}
async function unitCircleRotation(page){
 const angle=page.locator('#a-theta'),rotate=page.locator('#anim-boshla'),status=page.locator('#anim-holat');
 const animation=page.locator('#tab-animatsiya'),manual=page.locator('#tab-sinab');
 const warning='Rotation stopped. Explore the angle manually.';
 await page.evaluate(()=>{
  const q=globalThis.__guidanceQA;q.circleWrites=0;
  for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.circleWrites++;throw new DOMException('QA circle storage write blocked','NotAllowedError');}});
 });
 assert.equal(await status.getAttribute('aria-live'),'polite');
 assert(await page.evaluate(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches));
 await page.clock.pauseAt(new Date((await page.evaluate(()=>Date.now()))+10000));
 const snapshot=()=>page.evaluate(()=>{
  const svg=document.querySelector('#aylana');
  return {angle:Number(document.querySelector('#a-theta').value),output:document.querySelector('#a-theta-o').textContent,
   labels:[...document.querySelectorAll('#a-qiymatlar dt')].map(n=>n.textContent),
   values:[...document.querySelectorAll('#a-qiymatlar dd')].map(n=>n.textContent),
   point:document.querySelector('#a-p').textContent,task:document.querySelector('#vazifa-holat').dataset.ok,
   geometry:[...svg.querySelectorAll('[cx],[cy],[x1],[x2],[y1],[y2],[d]')].map(n=>[n.getAttribute('cx'),n.getAttribute('cy'),n.getAttribute('x1'),n.getAttribute('x2'),n.getAttribute('y1'),n.getAttribute('y2'),n.getAttribute('d')]),
   status:document.querySelector('#anim-holat').textContent};
 });
 const focus=async el=>assert.equal(await el.evaluate(n=>n===document.activeElement),true,'unit circle keyboard focus');
 const check=async expected=>{
  const s=await snapshot();
  assert.equal(s.angle,expected);assert.equal(s.output,expected+'°');
  assert.deepEqual(s.labels,['Angle','Quadrant','cos θ (x)','sin θ (y)','tan θ']);
  assert.equal(s.values.length,5);assert(!/NaN|Infinity|undefined/.test(JSON.stringify(s.geometry)));
  return s;
 };
 const start=async()=>{
  await animation.press('Enter');assert.equal(await animation.getAttribute('aria-selected'),'true');
  await rotate.press('Enter');await focus(rotate);
  await page.clock.runFor(1000);
  const s=await snapshot();assert(s.angle>0&&s.angle<359,'rotation is in progress');
 };
 const stopped=async expected=>{
  const before=await check(expected);assert.equal(before.status,warning);
  await page.clock.runFor(6500);
  assert.deepEqual(await check(expected),before,'stopped rotation cannot overwrite manual angle');
 };
 const target=async()=>{
  const s=await check(135);
  assert.deepEqual(s.values,['135° = 3π/4','quadrant II','−√2/2','√2/2','−1']);
  assert.equal(s.point,'(−√2/2, √2/2)');assert.equal(s.task,'1');
 };
 await check(30);await start();
 const coords=await page.locator('#aylana').evaluate(svg=>{
  svg.scrollIntoView({block:'center',behavior:'instant'});
  const dot=svg.querySelector('#a-tutqich circle:last-child'),m=svg.getScreenCTM();
  const a=new DOMPoint(Number(dot.getAttribute('cx')),Number(dot.getAttribute('cy'))).matrixTransform(m);
  const b=new DOMPoint(200-150/Math.sqrt(2),200-150/Math.sqrt(2)).matrixTransform(m);
  return {start:[a.x,a.y],end:[b.x,b.y]};
 });
 await page.mouse.move(...coords.start);await page.mouse.down();await page.mouse.move(...coords.end,{steps:2});await page.mouse.up();
 await stopped(135);await target();
 await start();const departing=(await snapshot()).angle;
 await manual.press('Enter');await focus(manual);assert.equal(await manual.getAttribute('aria-selected'),'true');
 await stopped(departing);
 await angle.press('Home');await focus(angle);await stopped(0);
 await angle.press('ArrowRight');await focus(angle);await stopped(1);
 const special=page.locator('button[data-burchak="135"]');
 await special.press('Enter');await focus(special);await stopped(135);await target();
 await start();await page.clock.runFor(6100);
 const final=await check(359);assert.match(final.status,/^359°:/);
 await page.clock.runFor(6500);assert.deepEqual(await check(359),final,'natural rotation remains complete');
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.circleWrites),0);
 await noOverflow(page);
}
async function ladderDemoPosition(page){
 const animation=page.locator('#tab-animatsiya'),formula=page.locator('#tab-formula'),next=page.locator('#zp-keyingi'),reset=page.locator('#zp-boshidan');
 await page.waitForFunction(()=>!!document.querySelector('#zp-holat')?.textContent);
 await page.evaluate(()=>{
  const q=globalThis.__guidanceQA;q.ladderWrites=0;
  for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.ladderWrites++;throw new DOMException('QA ladder storage write blocked','NotAllowedError');}});
 });
 assert.equal(await page.locator('#zp-nomi').innerText(),'Türkiye Bursları');
 const labels=['Portalda ariza: 10-yanvar – 20-fevral','Baholash: mart–aprel','Intervyu: aprel–iyun','Natija: avgust boshi'];
 const snapshot=()=>page.evaluate(()=>({
  steps:[...document.querySelectorAll('[data-pogona]')].map(n=>({label:n.querySelector('[data-pogona-matn]').textContent,filled:n.classList.contains('zp-tola'),correct:n.classList.contains('zp-togri'),disabled:n.disabled})),
  explain:document.querySelector('#zp-misol-izoh').textContent,status:document.querySelector('#zp-holat').textContent,nextDisabled:document.querySelector('#zp-keyingi').disabled
 }));
 const focus=async el=>assert.equal(await el.evaluate(n=>n===document.activeElement),true,'ladder keyboard focus');
 const check=async n=>{
  const s=await snapshot();
  assert.equal(s.steps.length,4);
  assert.deepEqual(s.steps.map(x=>x.label),labels.map((label,i)=>i<n?label:"Bo'sh pog'ona"));
  assert.deepEqual(s.steps.map(x=>x.filled),labels.map((_,i)=>i<n));
  assert.deepEqual(s.steps.map(x=>x.correct),labels.map((_,i)=>i<n));
  assert(s.steps.every(x=>x.disabled===true),'reference does not allow assignment');
  assert.equal(s.nextDisabled,n===4);
  return s;
 };
 const roundTrip=async n=>{
  const before=await check(n);
  await animation.press('ArrowRight');await focus(formula);
  assert.equal(await formula.getAttribute('aria-selected'),'true');
  assert.equal(await animation.getAttribute('aria-selected'),'false');
  assert.equal(await page.locator('#panel-formula').isVisible(),true);
  assert.equal(await page.locator('#panel-animatsiya').isVisible(),false);
  await check(4);
  await formula.press('ArrowLeft');await focus(animation);
  assert.equal(await animation.getAttribute('aria-selected'),'true');
  assert.equal(await formula.getAttribute('aria-selected'),'false');
  assert.equal(await page.locator('#panel-animatsiya').isVisible(),true);
  assert.equal(await page.locator('#panel-formula').isVisible(),false);
  assert.deepEqual(await check(n),before,'example step retained after reading the rule');
 };
 for(let n=0;n<=4;n++){
  await roundTrip(n);
  if(n<4)await next.press('Enter');
 }
 await reset.press('Enter');await focus(reset);await check(0);
 await roundTrip(0);
 const tryTab=page.locator('#tab-sinab');
 await animation.press('End');await focus(tryTab);
 assert.equal(await tryTab.getAttribute('aria-selected'),'true');
 const group=page.locator('#zp-kartalar'),cards=group.locator('button[data-bolak]');
 assert.equal(await group.isVisible(),true);assert.equal(await cards.count(),4);
 const selected=await cards.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-pressed')));
 assert.deepEqual(selected,['true','false','false','false']);
 const roving=async index=>{
  await focus(cards.nth(index));
  assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(n=>n.tabIndex)),[0,1,2,3].map(i=>i===index?0:-1));
  assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-pressed'))),selected,'focus must not change selection');
 };
 await cards.nth(2).focus();await roving(2);
 await cards.nth(0).focus();await roving(0);
 await cards.nth(0).press('ArrowRight');await roving(1);
 await cards.nth(1).press('ArrowLeft');await roving(0);
 const groupStatus=await page.locator('#zp-sinab-holat').textContent();
 const groupURL=page.url();
 const modifiedGroup=await cards.nth(0).evaluate(button=>{
  const flags=['altKey','ctrlKey','metaKey','shiftKey','isComposing'],keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'];
  const nodes=[...button.closest('#zp-kartalar').querySelectorAll('button[data-bolak]')],results=[];
  for(const flag of flags)for(const key of keys){
   const event=new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true,[flag]:true});
   const accepted=button.dispatchEvent(event);
   results.push({accepted,prevented:event.defaultPrevented,focus:document.activeElement===button,
    tabs:nodes.map(n=>n.tabIndex),pressed:nodes.map(n=>n.getAttribute('aria-pressed'))});
  }
  return results;
 });
 assert.equal(modifiedGroup.length,30);
 for(const row of modifiedGroup){
  assert.equal(row.accepted,true);assert.equal(row.prevented,false);assert.equal(row.focus,true);
  assert.deepEqual(row.tabs,[0,-1,-1,-1]);assert.deepEqual(row.pressed,selected);
 }
 assert.equal(await page.locator('#zp-sinab-holat').textContent(),groupStatus,'modified keys must not activate card selection');
 assert.equal(page.url(),groupURL,'synthetic group key events must not navigate');
 await roving(0);
 await cards.nth(0).press('Tab');
 assert.equal(await group.evaluate(el=>el.contains(document.activeElement)),false,'one Tab stop for a button group');
 assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-pressed'))),selected);
 await tryTab.press('Home');await focus(animation);
 assert.equal(await animation.getAttribute('aria-selected'),'true');await check(0);
 const modifiedKeys=async active=>{
  await focus(active);
  const before=await snapshot(),url=page.url();
  const result=await active.evaluate(tab=>{
   const flags=['altKey','ctrlKey','metaKey','shiftKey','isComposing'],keys=['ArrowLeft','ArrowRight','Home','End'];
   const tabs=[...document.querySelectorAll('.qadamlar [role="tab"]')];
   const baseline=tabs.map(n=>[n.getAttribute('aria-selected'),n.tabIndex]);
   let changes=0;
   const listener=()=>changes++;
   document.addEventListener('dars:qadam',listener);
   const results=[];
   try{
    for(const flag of flags)for(const key of keys){
     const event=new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true,[flag]:true});
     const accepted=tab.dispatchEvent(event);
     results.push({flag,key,accepted,prevented:event.defaultPrevented,focus:document.activeElement===tab,
      tabs:tabs.map(n=>[n.getAttribute('aria-selected'),n.tabIndex])});
    }
   }finally{document.removeEventListener('dars:qadam',listener);}
   return {baseline,changes,results};
  });
  assert.equal(result.results.length,20);
  assert.equal(result.changes,0,'modified keys must not change lesson step');
  for(const row of result.results){
   assert.equal(row.accepted,true);assert.equal(row.prevented,false);assert.equal(row.focus,true);
   assert.deepEqual(row.tabs,result.baseline);
  }
  assert.equal(page.url(),url,'synthetic keyboard events must not navigate');
  assert.deepEqual(await snapshot(),before);
  await focus(active);
 };
 await modifiedKeys(animation);
 await animation.press('ArrowRight');await focus(formula);await check(4);
 await modifiedKeys(formula);
 await formula.press('ArrowLeft');await focus(animation);await check(0);
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.ladderWrites),0);
 await noOverflow(page);
}
async function admissionCardFocus(page){
 const root=page.locator('[data-topshirish-yoli]');
 await page.locator('#namuna-yorliq').waitFor({state:'visible'});
 assert.equal(await page.locator('#ty-royxat').isVisible(),false,'anonymous sample, not applicant answers');
 await page.evaluate(()=>{
  const q=globalThis.__guidanceQA;q.flipWrites=0;
  for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.flipWrites++;throw new DOMException('QA flip storage write blocked','NotAllowedError');}});
 });
 const cards=root.locator('#yollar > article.karta');
 assert.equal(await cards.count(),4,'default public sample routes');
 const originalURL=page.url();
 const focus=async el=>assert.equal(await el.evaluate(n=>n===document.activeElement),true,'card keyboard focus');
 const check=async(index,title,count)=>{
  const card=cards.nth(index),front=card.locator(':scope > .karta-ichi > .old'),back=card.locator(':scope > .karta-ichi > .orqa');
  assert.equal(await front.locator('h3').innerText(),title);
  const open=front.locator('button.tugma'),close=back.locator('button.qayt-tugma'),heading=back.locator('.pasport-bosh > h3');
  const links=back.locator('.faktlar a');
  assert.equal(await links.count(),count);
  assert.equal(await back.getAttribute('aria-hidden'),'true');
  assert.equal(await back.evaluate(n=>n.inert),true);
  await open.press('Enter');await focus(heading);
  assert.equal(await heading.getAttribute('tabindex'),'-1');
  assert.equal(await heading.innerText(),title);
  assert.equal(await heading.isVisible(),true);
  await page.waitForFunction(()=>{
   const n=document.querySelector('#yollar > article.karta.ochiq .pasport-bosh > h3');
   if(!n)return false;
   const b=n.getBoundingClientRect();
   return b.width>0&&b.height>0&&b.top>=0&&b.left>=0&&b.bottom<=innerHeight&&b.right<=innerWidth;
  });
  assert.equal(await front.getAttribute('aria-hidden'),'true');assert.equal(await front.evaluate(n=>n.inert),true);
  assert.equal(await back.getAttribute('aria-hidden'),'false');assert.equal(await back.evaluate(n=>n.inert),false);
  for(const link of await links.all()){
   await page.keyboard.press('Tab');await focus(link);
   assert.match(await link.getAttribute('href'),/^https:\/\//);
  }
  await page.keyboard.press('Tab');await focus(close);
  assert.equal(page.url(),originalURL,'official links were not followed');
  await close.press('Enter');await focus(open);
  assert.equal(await back.getAttribute('aria-hidden'),'true');assert.equal(await back.evaluate(n=>n.inert),true);
  assert.equal(await front.getAttribute('aria-hidden'),'false');assert.equal(await front.evaluate(n=>n.inert),false);
 };
 await check(0,'Common App',4);
 await page.emulateMedia({reducedMotion:'reduce'});
 await check(2,"Universitetning o'z portali",0);
 assert.equal(await page.locator('#namuna-yorliq').isVisible(),true);
 assert.equal(await page.locator('#ty-royxat').isVisible(),false);
 const original=page.viewportSize();
 assert(original&&[390,1280].includes(original.width),'known theme test viewport');
 const theme=page.locator('#mavzu-tugma'),menu=page.locator('details.yon-orami'),menuButton=page.locator('#panel-ochish');
 const other=cards.nth(0).locator(':scope > .karta-ichi > .old button.tugma');
 const themeState=async()=>({pressed:await theme.getAttribute('aria-pressed'),mode:await page.evaluate(()=>document.documentElement.getAttribute('data-mavzu'))});
 const initialTheme=await themeState();
 const resize=async width=>{
  await page.setViewportSize({width,height:original.height});
  await page.waitForFunction(w=>{
   const theme=document.querySelector('#mavzu-tugma');
   return theme&&matchMedia('(min-width: 768px)').matches===(w>=768)&&theme.parentElement===document.querySelector(w>=768?'[data-header-amallar]':'.yon-past');
  },width);
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.equal(await theme.count(),1,'one theme control across breakpoints');
  assert.deepEqual(await themeState(),initialTheme,'resize must not change theme');
  const logoChecks=await page.evaluate(()=>{
   const root=document.documentElement,prior=root.getAttribute('data-mavzu');
   const link=document.querySelector('header.ustki-qator > a.logo'),logo=link?.querySelector('.tayanch-logo'),svg=logo?.querySelector('svg');
   if(!link||!logo||!svg)return [];
   const rect=n=>n.getBoundingClientRect(),other=[...document.querySelectorAll('header.ustki-qator > .desktop-nav,header.ustki-qator > [data-header-amallar]')];
   const results=[];
   try{
    for(const mode of ['yorug','qorongi']){
     root.setAttribute('data-mavzu',mode);
     const a=rect(link),b=rect(svg);
     const overlap=other.some(n=>{const r=rect(n);return r.width>0&&r.height>0&&Math.min(a.right,r.right)-Math.max(a.left,r.left)>1&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>1;});
     results.push({mode,linkWidth:a.width,svgWidth:b.width,svgHeight:b.height,viewBox:svg.getAttribute('viewBox'),overlap,overflow:document.documentElement.scrollWidth>innerWidth+1});
    }
   }finally{if(prior===null)root.removeAttribute('data-mavzu');else root.setAttribute('data-mavzu',prior);}
   return results;
  });
  assert.equal(logoChecks.length,2);
  const expectedLogo=width>=1024?136:width>=768?80:124;
  for(const r of logoChecks){
   assert(Math.abs(r.linkWidth-expectedLogo)<=1&&Math.abs(r.svgWidth-expectedLogo)<=1,'responsive logo width '+r.mode);
   assert.equal(r.viewBox,'0 0 393 130');
   assert(Math.abs(r.svgHeight-r.svgWidth*130/393)<=1,'logo aspect ratio '+r.mode);
   assert.equal(r.overlap||r.overflow,false,'header logo must not overlap or overflow '+r.mode);
  }
  assert.deepEqual(await themeState(),initialTheme,'logo fixture restores theme');
  await noOverflow(page);
 };
 await other.focus();await resize(390);await focus(other);
 assert.equal(await menu.evaluate(n=>n.open),false);assert.equal(await theme.isVisible(),false);
 await menuButton.press('Enter');assert.equal(await menu.evaluate(n=>n.open),true);
 assert.equal(await theme.isVisible(),true);await theme.focus();await focus(theme);
 await resize(800);assert.equal(await theme.isVisible(),true);await focus(theme);
 assert.equal(await menu.evaluate(n=>n.open),false,'desktop transition closes mobile menu');await focus(theme);
 assert.equal(await other.evaluate(n=>!!n.closest('[inert]')),false,'desktop transition releases mobile inert state');
 await resize(1280);assert.equal(await theme.isVisible(),true);await focus(theme);
 await resize(800);assert.equal(await theme.isVisible(),true);await focus(theme);
 await resize(390);assert.equal(await theme.isVisible(),false);
 assert.equal(await menuButton.isVisible(),true);await focus(menuButton);
 await menuButton.press('Enter');assert.equal(await menu.evaluate(n=>n.open),true);
 assert.equal(await theme.isVisible(),true);await theme.focus();await focus(theme);
 await theme.press('Escape');
 await page.waitForFunction(()=>!document.querySelector('details.yon-orami')?.open&&!document.querySelector('#yollar > article.karta .old button.tugma')?.closest('[inert]'));
 await focus(menuButton);
 await other.focus();await focus(other);await resize(800);assert.equal(await theme.isVisible(),true);await focus(other);
 await resize(original.width);await focus(other);
 assert.deepEqual(await themeState(),initialTheme);
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.flipWrites),0);
 await noOverflow(page);
}
async function examPrepGuard(page){
 await page.evaluate(()=>{
  const q=globalThis.__guidanceQA;q.examWrites=0;
  for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.examWrites++;throw new DOMException('QA exam practice storage write blocked','NotAllowedError');}});
 });
}
async function examPrepEntry(page,base){
 await examPrepGuard(page);
 assert.equal(await page.locator('.ep-page[lang="en"]').count(),1);
 assert.equal((await page.locator('#exam-prep-h').innerText()).toUpperCase(),'EXAM PREP');
 const available=page.locator('section[aria-labelledby="available-exams-h"] article');
 assert.equal(await available.count(),8);
 assert.deepEqual(await available.locator('h3').allTextContents(),['KFUPM Mathematics',...EXTRA_EXAMS.map(e=>e.title)]);
 assert.match(await available.first().innerText(),/5 topic groups · 15 units · 12-question mixed practice/);
 assert.match(await available.first().innerText(),/119 original interactive questions/);
 const open=available.locator('a[href="'+EXAM_COURSE+'"]');
 assert.equal(await open.count(),1);assert.equal(await open.isVisible(),true);
 for(let i=0;i<EXTRA_EXAMS.length;i++){
  const e=EXTRA_EXAMS[i],card=available.nth(i+1);
  const action=card.locator('a[href="'+EXAM_CENTRAL+e.id+'/"]');
  assert.equal(await action.count(),1);assert.equal(await action.isVisible(),true);
  assert((await card.innerText()).includes((e.questions.reduce((n,q)=>n+q[1].length,0)+e.mock.length)+' original interactive questions'));
 }
 for(const [i,id] of ['kfupm-math',...EXTRA_EXAMS.map(e=>e.id)].entries()){
  const mock=available.nth(i).locator('a.ep-mock-entry');
  assert.equal(await mock.count(),1);assert.equal(await mock.isVisible(),true);
  assert.equal(await mock.getAttribute('href'),EXAM_CENTRAL+id+'/mock/');
  assert.match(await mock.innerText(),/^Start .+ mixed mock$/);
 }
 const assessment=page.locator('section[aria-labelledby="other-assessments-h"] article');
 assert.equal(await assessment.count(),8);
 assert.equal(await assessment.locator('a.ep-link').count(),8);
 assert.equal(await assessment.locator('a[href="/uz/sat/"]').count(),1);
 assert.equal(await assessment.locator('a[href="/uz/ielts/"]').count(),1);
 const interview=assessment.locator('details.ep-interview');
 const summary=await nativeSummary(interview,'Practise an admissions interview · Original prompts');
 await toggle(interview,summary,'Enter',true);
 assert.equal(await interview.locator(':scope > details').count(),3);
 const advice=interview.locator(':scope > details').first(),adviceSummary=await nativeSummary(advice,'What to check in your answer');
 await toggle(advice,adviceSummary,'Space',true);
 assert.match(await advice.innerText(),/real experience/);
 await toggle(advice,adviceSummary,'Enter',false);await toggle(interview,summary,'Space',false);

 const checks=[
  ['/uz/top-admission/',EXAM_CENTRAL,1],
  ['/uz/top-admission/grantlar/kfupm-sat/',EXAM_COURSE,1],
  [UNIVERSITY_MATCHER,EXAM_COURSE,1],
  [AU_DETAIL,EXAM_COURSE,0],
  ...EXTRA_EXAMS.flatMap(e=>[['/uz/top-admission/grantlar/'+e.grant+'/',EXAM_CENTRAL+e.id+'/',1],[AU_DETAIL,EXAM_CENTRAL+e.id+'/',0]]),
 ];
 for(const [path,href,count] of checks){
  const response=await page.request.get(base+path,{maxRedirects:0});
  assert.equal(response.status(),200);assert.equal(response.url(),base+path);
  const html=await response.text();
  assert.equal(html.split('href="'+href+'"').length-1,count,'exact public entry link: '+path);
  await response.dispose();
 }
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.examWrites),0);
}
async function examUnitIndex(page,expected){
 const nav=page.locator('#study-path');
 assert.equal(await nav.count(),1);
 assert.equal(await nav.getByRole('heading',{name:'Choose your study path'}).count(),1);
 assert.equal(await nav.locator('.ep-study-steps > li').count(),3);
 assert.equal(await nav.locator('a[href="#exam-sources-h"]').count(),1);
 const details=nav.locator('details[data-unit-index]');
 const summary=await nativeSummary(details,'Jump to a specific unit ('+expected+')');
 const links=details.locator('a.ep-unit-link');
 assert.equal(await links.count(),expected);
 assert.equal(await links.first().isVisible(),false);
 await toggle(details,summary,'Enter',true);
 const rows=await links.evaluateAll(nodes=>nodes.map(a=>{
  const href=a.getAttribute('href'),target=document.getElementById(href.slice(1));
  const n=target?.querySelectorAll('fieldset[data-exam-question]').length;
  const title=target?.querySelector('h3')?.textContent?.trim();
  return {href,valid:target?.matches('article.ep-unit')&&a.firstElementChild.textContent.trim()===title,count:a.lastElementChild.textContent.trim(),expected:n+' '+(n===1?'question':'questions')};
 }));
 assert.equal(new Set(rows.map(r=>r.href)).size,expected);
 for(const row of rows){assert.equal(row.valid,true);assert.equal(row.count,row.expected);}
 assert(await links.first().evaluate(a=>a.getBoundingClientRect().height>=44),'unit link touch target');
 await links.last().focus();await links.last().press('Enter');
 await page.waitForFunction(hash=>location.hash===hash,rows.at(-1).href);
 await toggle(details,summary,'Space',false);
 assert.equal(await links.first().isVisible(),false);
}
async function examQuizState(form,expected,focusResult=true){
 const result=form.locator('[data-exam-result]'),heading=result.locator('[data-exam-result-heading]');
 assert.equal(await result.isVisible(),true);assert.equal(await heading.innerText(),expected);
 if(focusResult)assert.equal(await heading.evaluate(el=>el===document.activeElement),true,'result heading focus');
 assert.equal(await form.locator('[data-exam-check]').isDisabled(),true);
 assert.equal(await form.locator('[data-exam-retry]').isVisible(),true);
 for(const input of await form.locator('input[type="radio"]').all())assert.equal(await input.isDisabled(),true);
 for(const button of await form.locator('[data-exam-clear]').all()){assert.equal(await button.isVisible(),false);assert.equal(await button.isDisabled(),true);}
 for(const feedback of await form.locator('[data-exam-feedback]').all())assert.equal(await feedback.isVisible(),true);
}
async function examRetry(form){
 const first=form.locator('input[type="radio"]').first();
 await form.locator('[data-exam-retry]').press('Enter');
 assert.equal(await first.evaluate(el=>el===document.activeElement),true,'retry moves focus to first choice');
 assert.equal(await form.locator('input:checked').count(),0);
 assert.equal(await form.locator('[data-exam-check]').isEnabled(),true);
 assert.equal(await form.locator('[data-exam-result]').isVisible(),false);
 assert.equal(await form.locator('[data-exam-retry]').isVisible(),false);
 assert.equal(await form.locator('[data-exam-review]').isVisible(),false);
 assert.equal(await form.locator('[data-exam-all]').isVisible(),false);
 assert.equal(await form.locator('[data-exam-mode]').isVisible(),false);
 assert.equal(await form.locator('fieldset[hidden]').count(),0);
 assert.equal(await form.locator('[data-exam-clear]:visible').count(),0);
 for(const feedback of await form.locator('[data-exam-feedback]').all())assert.equal(await feedback.isVisible(),false);
}
const MOCK_REVIEW_TOPICS = Object.freeze({
 'kfupm-math': ['01-real-numbers','12-absolute-value','02-integer-exponents','04-factoring','05-rational-expressions','06-radicals','10-general-equations','09-complex-numbers','10-general-equations','14-lines','15-functions','11-inequalities'],
 'debrecen-math-physics': ['de-numbers','de-equations','de-equations','de-graphs','de-geometry','de-discrete','de-discrete','de-motion','de-motion','de-energy','de-energy','de-energy'],
 'bme-math-physics': ['bme-algebra','bme-algebra','bme-algebra','bme-geometry','bme-geometry','bme-functions','bme-matter','bme-matter','bme-physics','bme-physics','bme-physics','bme-geometry'],
 'turkiye-quantitative': ['tr-logic','tr-logic','tr-logic','tr-algebra','tr-algebra','tr-algebra','tr-calculus','tr-calculus','tr-calculus','tr-geometry','tr-geometry','tr-algebra'],
 'csca-math-physics': ["cm-sets","cm-sets","cm-graphs","cm-powers","cm-powers","cm-sequences","cm-calculus","cm-conics","cm-conics","cm-vectors","cm-vectors","cm-stat","cp-motion","cp-motion","cp-energy","cp-energy","cp-waves","cp-waves","cp-electric","cp-magnet","cp-thermal","cp-optics","cp-modern","cp-modern"],
 "mext-natural-a": ["mx-algebra","mx-motion","mx-atoms","mx-sequences","mx-forces","mx-redox","mx-trig","mx-fields","mx-stoich","mx-conics","mx-thermal","mx-acids","mx-calculus","mx-optics","mx-organic","mx-algebra","mx-motion","mx-redox","mx-sequences","mx-fields","mx-atoms","mx-calculus","mx-thermal","mx-stoich"],
 "mbzuai-screening": ["mbz-algebra","mbz-functions","mbz-probability","mbz-statistics","mbz-vectors","mbz-calculus","mbz-discrete","mbz-logic","mbz-algorithms","mbz-syntax","mbz-structures","mbz-data-ai","mbz-algebra","mbz-functions","mbz-probability","mbz-statistics","mbz-vectors","mbz-calculus","mbz-logic","mbz-data-ai"],
 "esat-math-physics": ["m1-number","m2-polynomial","p-mechanics","m1-ratio","m2-series","p-energy-matter","m1-algebra","m2-geometry","p-circuits-magnetism","m1-geometry-data","m2-calculus","p-waves-atomic"],
});
async function examTopicSummary(form,id,excluded,correct,wrong){
 const topics=MOCK_REVIEW_TOPICS[id];
 assert.deepEqual(await form.locator('[data-exam-question]').evaluateAll(fields=>fields.map(f=>f.dataset.reviewTopic)),topics);
 const summary=form.locator('[data-exam-topic-summary]');
 assert.equal(await summary.count(),1);
 assert.equal(await summary.isVisible(),true);
 assert.match(await summary.innerText(),/this round only/);
 const rows=summary.locator('[data-topic-row]');
 assert.equal(await rows.count(),new Set(topics).size);
 const expected=new Map();
 for(let i=0;i<topics.length;i++){
  if(excluded.includes(i))continue;
  const topic=topics[i],count=expected.get(topic)??[0,0,0];
  count[correct.includes(i)?0:wrong.includes(i)?1:2]++;
  expected.set(topic,count);
 }
 for(const row of await rows.all()){
  const idKey=await row.getAttribute('data-topic-row'),count=expected.get(idKey);
  assert.equal(await row.isVisible(),Boolean(count));
  assert.equal(await row.locator('a').getAttribute('href'),EXAM_CENTRAL+id+'/#'+idKey);
  assert.equal(await row.locator('[data-topic-count]').textContent(),count?count[0]+' correct · '+count[1]+' incorrect · '+count[2]+' unanswered':'');
  if(count)assert(await row.locator('a').evaluate(a=>a.getBoundingClientRect().height>=44),'topic review link touch target');
 }
}
async function examTopicSummaryCleared(form){
 const rows=form.locator('[data-topic-row]');
 assert.equal(await form.locator('[data-exam-topic-summary]').isVisible(),false);
 for(const row of await rows.all()){
  assert.equal(await row.isVisible(),false);
  assert.equal(await row.locator('[data-topic-count]').textContent(),'');
 }
}
async function examMissedRound(form,keys,id){
 const fields=form.locator('fieldset[data-exam-question]'), mode=form.locator('[data-exam-mode]');
 const review=form.locator('[data-exam-review]'), all=form.locator('[data-exam-all]');
 const active=()=>form.locator('fieldset[data-exam-question]:not([hidden])');
 assert(keys.length>=3,'requires mixed round of three or more');
 await examTopicSummaryCleared(form);
 assert.equal(await review.isVisible(),false);assert.equal(await all.isVisible(),false);
 await fields.nth(0).locator('input[type="radio"]').nth(keys[0]).press('Space');
 await fields.nth(1).locator('input[type="radio"]').nth((keys[1]+1)%4).press('Space');
 const clear=fields.nth(2).locator('[data-exam-clear]');
 assert.equal(await clear.getAttribute('aria-label'),'Clear answer to question 3');
 assert.equal(await clear.isVisible(),false);
 await fields.nth(2).locator('input[type="radio"]').nth((keys[2]+1)%4).press('Space');
 assert.equal(await clear.isVisible(),true);assert.equal(await clear.isEnabled(),true);
 assert(await clear.evaluate(el=>el.getBoundingClientRect().height>=44),'clear answer touch target');
 await clear.press('Enter');
 assert.equal(await fields.nth(2).locator('input:checked').count(),0);
 assert.equal(await fields.nth(2).locator('input[type="radio"]').first().evaluate(el=>el===document.activeElement),true,'clear restores question focus');
 assert.equal(await fields.nth(0).locator('input:checked').getAttribute('value'),String(keys[0]));
 assert.equal(await fields.nth(1).locator('input:checked').getAttribute('value'),String((keys[1]+1)%4));
 assert.equal(await clear.isVisible(),false);assert.equal(await clear.isDisabled(),true);
 assert.equal(await fields.nth(2).locator('[data-exam-feedback]').isVisible(),false);
 await form.locator('[data-exam-check]').press('Enter');
 await examQuizState(form,'1 correct · 1 incorrect · '+(keys.length-2)+' unanswered');
 await examTopicSummary(form,id,[],[0],[1]);
 assert.equal(await fields.nth(2).locator('[data-exam-outcome]').innerText(),'Unanswered');
 assert.equal(await review.isVisible(),true);
 assert(await review.evaluate(el=>el.getBoundingClientRect().height>=44),'missed review touch target');
 await review.press('Enter');
 assert.equal(await active().count(),keys.length-1);
 assert.equal(await fields.nth(0).isVisible(),false);
 assert.equal(await fields.nth(0).locator('input').first().isDisabled(),true);
 assert.equal(await fields.nth(1).locator('input').first().isEnabled(),true);
 assert.equal(await fields.nth(2).isVisible(),true,'cleared question included in missed round');
 assert.equal(await form.locator('[data-exam-clear]:visible').count(),0);
 assert.equal(await fields.nth(1).locator('input').first().evaluate(el=>el===document.activeElement),true,'first missed focus');
 assert.equal(await form.locator('input:checked').count(),0);
 assert.equal(await form.locator('[data-exam-result]').isVisible(),false);
 assert.equal(await review.isVisible(),false);assert.equal(await all.isVisible(),true);
 assert.equal(await mode.innerText(),'Review round · '+(keys.length-1)+' of '+keys.length+' questions. This result counts this round only.');
 await examTopicSummaryCleared(form);
 for(const feedback of await form.locator('[data-exam-feedback]').all())assert.equal(await feedback.isVisible(),false);
 await fields.nth(2).locator('input[type="radio"]').nth(keys[2]).press('Space');
 await clear.press('Space');
 assert.equal(await fields.nth(2).locator('input:checked').count(),0);
 assert.equal(await clear.isDisabled(),true);
 await fields.nth(1).locator('input[type="radio"]').nth(keys[1]).press('Space');
 await form.locator('[data-exam-check]').press('Enter');
 assert.equal(await form.locator('[data-exam-result-heading]').innerText(),'1 correct · 0 incorrect · '+(keys.length-2)+' unanswered');
 await examTopicSummary(form,id,[0],[1],[]);
 assert.equal(await form.locator('[data-exam-result-heading]').evaluate(el=>el===document.activeElement),true);
 assert.equal(await fields.nth(0).locator('[data-exam-feedback]').isVisible(),false,'correct prior item is not part of review');
 assert.equal(await fields.nth(1).locator('[data-exam-outcome]').innerText(),'Correct');
 assert.equal(await fields.nth(2).locator('[data-exam-outcome]').innerText(),'Unanswered');
 assert.equal(await review.isVisible(),true);
 await review.press('Space');
 assert.equal(await active().count(),keys.length-2);
 assert.equal(await fields.nth(0).isVisible(),false);assert.equal(await fields.nth(1).isVisible(),false);
 assert.equal(await fields.nth(2).locator('input').first().evaluate(el=>el===document.activeElement),true,'focus next outstanding question');
 assert.equal(await mode.innerText(),'Review round · '+(keys.length-2)+' of '+keys.length+' questions. This result counts this round only.');
 await examTopicSummaryCleared(form);
 await all.press('Enter');
 assert.equal(await active().count(),keys.length);
 assert.equal(await mode.isVisible(),false);assert.equal(await all.isVisible(),false);
 assert.equal(await form.locator('input:checked').count(),0);
 assert.equal(await form.locator('[data-exam-clear]:visible').count(),0);
 assert.equal(await form.locator('[data-exam-check]').isEnabled(),true);
 for(const input of await form.locator('input[type="radio"]').all())assert.equal(await input.isEnabled(),true);
 assert.equal(await fields.first().locator('input').first().evaluate(el=>el===document.activeElement),true,'restored full set focus');
 await examTopicSummaryCleared(form);
}
async function examPdfPractices(page){
 const practiceFixtures=[["p-2-.pdf","Real numbers and properties",[0,2,3,1,2],["syllabus-overlap","syllabus-overlap","syllabus-overlap","supplementary-extension","syllabus-overlap"],["2–5","6–9","10–15","16–20","21–23"]],["p-3-.pdf","Integer exponents",[3,0,1],["syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2–7","8–11","12–14"]],["p-5.pdf","Polynomials and products",[2,1,3],["syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2–5","6–11","12–15"]],["p-6.pdf","Factoring",[1,2,0,3],["syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2–5","6–9","10–15","16–21"]],["p-7-.pdf","Rational expressions",[2,0,1],["syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2–7","8–15","16–24"]],["p-4.pdf","Radicals and rational exponents",[3,0,1],["syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2–8","9–15","16–18"]],["p-8.pdf","Linear equations and applications",[0,2,1,3,0],["syllabus-overlap","supplementary-extension","syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2","9","13","17","21"]],["1.4.pdf","Quadratic equations",[2,0,3,1],["syllabus-overlap","supplementary-extension","supplementary-extension","syllabus-overlap"],["2","6","9","11"]],["1.5.pdf","Complex numbers",[3,0,1,2],["syllabus-overlap","syllabus-overlap","syllabus-overlap","supplementary-extension"],["2","6","11","13"]],["1.6.pdf","Other equation types",[1,0,3,2,0],["syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2","6","8","11","14"]],["1.7.pdf","Inequalities",[2,3,0,1,2],["syllabus-overlap","syllabus-overlap","supplementary-extension","syllabus-overlap","supplementary-extension"],["2","4","6","8","11"]],["1.8.pdf","Absolute-value equations and inequalities",[0,3,1,2,3],["syllabus-overlap","supplementary-extension","syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2","6","10","14","19"]],["1.1-.pdf","Coordinate plane, distance and midpoint",[1,2,0,3,1],["syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2–3","4–6","7–9","10–12","13–15"]],["1.2-.pdf","Graphs and circles",[2,0,2,1,3],["supplementary-extension","syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2–4","5–7","8–10","11–12","13–15"]],["1.3.pdf","Lines and slopes",[0,2,1,3,0],["syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2–4","5–7","8–11","12–14","15–17"]],["2.1.pdf","Functions, domain and range",[2,1,3,0],["supplementary-extension","syllabus-overlap","syllabus-overlap","syllabus-overlap"],["2–5","6–9","10–11","12–14"]],["2.2-2.3.pdf","Graphs of functions",[1,2,3,0,1,2],["syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap","syllabus-overlap","supplementary-extension"],["2–3","4–8","9–12","13–16","17–19","20–22"]]];
 const details=page.locator('.ep-page details[data-pdf-practice]');
 assert.equal(await details.count(),17);
 assert.equal(await details.locator('fieldset[data-exam-question]').count(),74);
 assert.equal(await details.locator('[data-exam-source][data-scope="supplementary-extension"]').count(),11);
 assert.equal(await details.locator('[data-exam-source][data-scope="syllabus-overlap"]').count(),63);
 for(const [file,title,keys,scopes,pages] of practiceFixtures){
  const block=page.locator('details[data-pdf-practice="'+file+'"]');
  const summary=await nativeSummary(block,title+' · Interactive practice ('+keys.length+' questions)');
  assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'PDF practice touch target');
  const quiz=block.locator('form[data-exam-quiz]');
  assert.equal(await quiz.count(),1);assert.equal(await quiz.isVisible(),false);
  await toggle(block,summary,'Enter',true);
  assert.equal(await quiz.isVisible(),true);
  const questions=quiz.locator('fieldset[data-exam-question]');
  assert.equal(await questions.count(),keys.length);
  assert.deepEqual(await questions.evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.correct))),keys);
  assert.deepEqual(await questions.locator('[data-exam-source]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scope)),scopes);
  const evidence=await questions.locator('[data-exam-source]').allTextContents();
  for(let i=0;i<keys.length;i++)assert(evidence[i].includes('PDF page(s) '+pages[i]+' ·'),'exact source-page mapping');
  assert.equal(await quiz.locator('input[type="radio"]').count(),keys.length*4);
  assert.equal(await quiz.locator('input:checked').count(),0);
  for(const feedback of await quiz.locator('[data-exam-feedback]').all())assert.equal(await feedback.isVisible(),false);
  await questions.nth(0).locator('input[type="radio"]').nth(keys[0]).press('Space');
  const wrong=(keys[1]+1)%4;
  await questions.nth(1).locator('input[type="radio"]').nth(wrong).press('Space');
  await quiz.locator('[data-exam-check]').press('Enter');
  await examQuizState(quiz,'1 correct · 1 incorrect · '+(keys.length-2)+' unanswered');
  const outcomes=await quiz.locator('[data-exam-outcome]').allTextContents();
  assert.deepEqual(outcomes,['Correct','Incorrect — you chose '+String.fromCharCode(65+wrong)+'.',...Array(keys.length-2).fill('Unanswered')]);
  for(const feedback of await quiz.locator('[data-exam-feedback]').all())assert.match(await feedback.innerText(),/Explanation:/);
  await examRetry(quiz);
  await toggle(block,summary,'Space',false);
  assert.equal(await quiz.isVisible(),false);
 }
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.examWrites),0);
}
async function extraQuizInteraction(form,keys){
 const fields=form.locator('fieldset[data-exam-question]');
 assert.equal(await fields.count(),keys.length);
 assert.deepEqual(await fields.evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.correct))),keys);
 assert.equal(await form.locator('input[type="radio"]').count(),keys.length*4);
 assert.equal(await form.locator('input:checked').count(),0);
 for(const feedback of await form.locator('[data-exam-feedback]').all())assert.equal(await feedback.isVisible(),false);
 await fields.first().locator('input[type="radio"]').nth(keys[0]).press('Space');
 const wrong=(keys[1]+1)%4;
 await fields.nth(1).locator('input[type="radio"]').nth(wrong).press('Space');
 await form.locator('[data-exam-check]').press('Enter');
 await examQuizState(form,'1 correct · 1 incorrect · '+(keys.length-2)+' unanswered');
 assert.deepEqual(await form.locator('[data-exam-outcome]').allTextContents(),['Correct','Incorrect — you chose '+String.fromCharCode(65+wrong)+'.',...Array(keys.length-2).fill('Unanswered')]);
 for(const feedback of await form.locator('[data-exam-feedback]').all())assert.match(await feedback.innerText(),/Explanation:/);
 await examRetry(form);
}
async function extraExamCourse(page,e){
 const forms=page.locator('.ep-page article.ep-unit > form[data-exam-quiz]');
 await forms.first().locator('[data-exam-check]').waitFor({state:'visible'});
 await page.waitForFunction(()=>!document.querySelector('[data-exam-check]')?.disabled);
 await examPrepGuard(page);
 assert.equal(await page.locator('.ep-page[lang="en"]').count(),1);
 assert.equal(await page.locator('#exam-course-h').innerText(),e.title);
 assert.equal(await page.locator('section.ep-group').count(),e.groups);
 assert.equal(await forms.count(),e.topics);
 await examUnitIndex(page,e.topics);
 assert.equal(await page.locator('.ep-page article.ep-unit > div > details').count(),2*e.topics);
 assert.equal(await page.locator('details[data-pdf-practice]').count(),0,'KFUPM-only practice absent');
 const sources=page.locator('section[aria-labelledby="exam-sources-h"] .ep-source a');
 assert.deepEqual(await sources.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))),e.sources);
 assert.equal(await page.locator('.ep-page a[href="'+EXAM_CENTRAL+e.id+'/mock/"]').count(),2);
 for(const [unit,keys] of e.questions){
  const section=page.locator('article[id="'+unit+'"]');
  const form=section.locator(':scope > form[data-exam-quiz]');
  assert.equal(await form.count(),1);
  assert.equal(await form.locator('[data-exam-source]').count(),keys.length);
  await extraQuizInteraction(form,keys);
 }
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.examWrites),0);
}
async function extraExamMock(page,e){
 const form=page.locator('.ep-page form[data-exam-quiz]');
 await form.locator('[data-exam-check]').waitFor({state:'visible'});
 await page.waitForFunction(()=>!document.querySelector('[data-exam-check]')?.disabled);
 await examPrepGuard(page);
 assert.equal(await page.locator('#exam-mock-h').innerText(),e.title+' mixed mock');
 assert.equal(await page.locator('.ep-page a[href="'+EXAM_CENTRAL+e.id+'/"]').count(),2);
 assert.equal(await form.locator('[data-exam-check]').innerText(),'Finish mock');
 await extraQuizInteraction(form,e.mock);
 await examMissedRound(form,e.mock,e.id);
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.examWrites),0);
}
async function examPrepCourse(page){
 const forms=page.locator('.ep-page article.ep-unit > form[data-exam-quiz]');
 await forms.first().locator('[data-exam-check]').waitFor({state:'visible'});
 await page.waitForFunction(()=>!document.querySelector('[data-exam-check]')?.disabled);
 await examPrepGuard(page);
 assert.equal(await page.locator('.ep-page[lang="en"]').count(),1);
 assert.equal(await page.locator('#exam-course-h').innerText(),'KFUPM Mathematics');
 assert.equal(await page.locator('.ep-page section.ep-group').count(),5);
 const units=page.locator('.ep-page article.ep-unit');
 assert.equal(await units.count(),15);assert.equal(await forms.count(),15);
 await examUnitIndex(page,15);
 assert.equal(await page.locator('.ep-page article.ep-unit > div:not(.ep-pdf-block) > details').count(),30);
 for(const details of await page.locator('.ep-page article.ep-unit > div:not(.ep-pdf-block) > details').all())assert.equal(await details.evaluate(el=>el.open),false);
 assert.equal(await page.locator('a[href="https://admissions.kfupm.edu.sa/docs/default-source/default-document-library/math-test-syllabus.pdf"]').count(),1);
 assert.equal(await page.locator('a[href="https://admissions.kfupm.edu.sa/en/important-dates/track-detail/sat-track"]').count(),1);
 assert.equal(await page.locator('a[href="https://pyp.kfupm.edu.sa/pmp/resorces/old-exams/math"]').count(),1);
 assert.equal(await page.locator('a[href="https://pyp.kfupm.edu.sa/docs/mathlibraries/files/c_Mistakes.pdf"]').count(),1);
 assert.match(await page.locator('section[aria-labelledby="exam-sources-h"]').innerText(),/not SAT Track admissions past papers/);
 const pdfBase='https://pyp.kfupm.edu.sa/docs/mathlibraries/secwise/';
 const pdfs=[['p-2-.pdf'],['p-3-.pdf'],['p-5.pdf'],['p-6.pdf'],['p-7-.pdf'],['p-4.pdf'],['p-8.pdf'],['1.4.pdf'],['1.5.pdf'],['1.6.pdf'],['1.7.pdf'],['1.8.pdf'],['1.1-.pdf','1.2-.pdf'],['1.3.pdf'],['2.1.pdf','2.2-2.3.pdf']];
 for(let i=0;i<pdfs.length;i++){
  const links=units.nth(i).locator('a[href^="'+pdfBase+'"]');
  assert.deepEqual(await links.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))),pdfs[i].map(file=>pdfBase+file));
  for(const link of await links.all())assert.equal(await link.isVisible(),true);
 }
 assert.equal(await page.locator('.ep-page article.ep-unit a[href^="'+pdfBase+'"]').count(),17);
 assert.equal(await page.locator('.ep-page a[href="'+EXAM_MOCK+'"]').count(),2);
 for(const [index,label] of [[0,'Show worked solution'],[1,'Show practice solution']]){
  const details=units.first().locator(':scope > div:not(.ep-pdf-block) > details').nth(index),summary=await nativeSummary(details,label);
  assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'disclosure touch target');
  const body=details.locator(':scope > p');
  assert.equal(await body.isVisible(),false);
  await toggle(details,summary,'Enter',true);assert.equal(await body.isVisible(),true);
  await toggle(details,summary,'Space',false);assert.equal(await body.isVisible(),false);
 }
 const topicKeys=[[2,1,2],[0,1],[3,3],[1],[1,0],[3,2],[0,1],[2,3],[3,0],[2,2],[0,1],[1,3],[2,0],[0],[1,2,0,3,1,2]];
 for(let index=0;index<topicKeys.length;index++){
  const form=forms.nth(index),keys=topicKeys[index];
  assert.equal(await form.locator('fieldset').count(),keys.length);
  assert.deepEqual(await form.locator('fieldset').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.correct))),keys);
  assert.equal(await form.locator('legend').count(),keys.length);
  assert.equal(await form.locator('input[type="radio"]').count(),4*keys.length);
  assert.equal(await form.locator('input:checked').count(),0);
  for(const feedback of await form.locator('[data-exam-feedback]').all())assert.equal(await feedback.isVisible(),false);
 }
 const first=forms.first(),second=forms.nth(1);
 const radios=first.locator('input[type="radio"]');
 await radios.nth(0).press('Space');
 assert.equal(await radios.nth(0).isChecked(),true);
 await first.locator('[data-exam-check]').press('Enter');
 await examQuizState(first,'0 correct · 1 incorrect · 2 unanswered');
 assert.deepEqual(await first.locator('[data-exam-outcome]').allTextContents(),['Incorrect — you chose A.','Unanswered','Unanswered']);
 assert.match(await first.locator('[data-exam-feedback]').first().innerText(),/Correct answer: C\. 8/);
 assert.equal(await second.locator('[data-exam-check]').isEnabled(),true);
 assert.equal(await second.locator('input:checked').count(),0);
 for(const feedback of await second.locator('[data-exam-feedback]').all())assert.equal(await feedback.isVisible(),false);
 await examRetry(first);
 for(const [j,key] of topicKeys[0].entries())await first.locator('fieldset').nth(j).locator('input[type="radio"]').nth(key).press('Space');
 await first.locator('[data-exam-check]').press('Enter');
 await examQuizState(first,'3 correct · 0 incorrect · 0 unanswered');
 assert.deepEqual(await first.locator('[data-exam-outcome]').allTextContents(),Array(3).fill('Correct'));
 assert.equal(await first.locator('[data-exam-review]').isVisible(),false,'perfect topic check needs no missed review');
 await second.locator('[data-exam-check]').press('Enter');
 await examQuizState(second,'0 correct · 0 incorrect · '+topicKeys[1].length+' unanswered');
 assert.deepEqual(await second.locator('[data-exam-outcome]').allTextContents(),Array(topicKeys[1].length).fill('Unanswered'));
 assert.equal(await first.locator('[data-exam-result]').isVisible(),true);
 await examRetry(second);assert.equal(await first.locator('[data-exam-result]').isVisible(),true);
 await examRetry(first);
 await examPdfPractices(page);
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.examWrites),0);
}
async function examPrepMock(page){
 const form=page.locator('.ep-page form[data-exam-quiz]');
 assert.equal(await form.count(),1);
 await page.waitForFunction(()=>!document.querySelector('[data-exam-check]')?.disabled);
 await examPrepGuard(page);
 assert.equal(await page.locator('.ep-page[lang="en"]').count(),1);
 assert.equal(await page.locator('#exam-mock-h').innerText(),'KFUPM Mathematics mixed mock');
 assert.equal(await page.locator('.ep-page a[href="'+EXAM_COURSE+'"]').count(),2);
 const fields=form.locator('fieldset');
 assert.equal(await fields.count(),12);
 assert.equal(await form.locator('input[type="radio"]').count(),48);
 assert.equal(await form.locator('input:checked').count(),0);
 assert.equal(await form.locator('[data-exam-check]').innerText(),'Finish mock');
 for(const feedback of await form.locator('[data-exam-feedback]').all())assert.equal(await feedback.isVisible(),false);
 await fields.nth(0).locator('input').nth(0).press('Space');
 await fields.nth(1).locator('input').nth(0).press('Space');
 assert.equal(await form.locator('input:checked').count(),2);
 assert.equal(await form.locator('[data-exam-result]').isVisible(),false);
 await form.locator('[data-exam-check]').press('Enter');
 await examQuizState(form,'1 correct · 1 incorrect · 10 unanswered');
 const outcomes=await form.locator('[data-exam-outcome]').allTextContents();
 assert.deepEqual(outcomes,['Correct','Incorrect — you chose A.',...Array(10).fill('Unanswered')]);
 assert.match(await fields.nth(0).locator('[data-exam-feedback]').innerText(),/Correct answer: A\. √18/);
 assert.match(await fields.nth(1).locator('[data-exam-feedback]').innerText(),/Correct answer: B\. \(−1,6\)/);
 await examRetry(form);
 await examMissedRound(form,[0,1,0,3,2,3,1,0,2,3,1,2],'kfupm-math');
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.examWrites),0);
}
async function bluebook(page){
 const text=page.locator('[data-matn="diagnostika"] > p:first-child');
 assert.equal(await text.count(),1);
 assert.equal(await text.innerText(),BLUEBOOK_TEXT);
 const fresh=page.locator('input[name="yx-daraja"][value="yangi"]');
 assert.equal(await fresh.count(),1);
 assert.equal(await page.locator('input[name="yx-daraja"]:checked').count(),0,'fresh unanswered selection');
 const steps=page.locator('[data-belgi]');
 assert.equal(await steps.count(),7);assert.equal(await page.locator('[data-belgi]:checked').count(),0);
 assert.equal(await page.locator('#bajarildi').innerText(),'0');
 const key='tayanch:sat-qayerdan-boshlash';
 const warning='Your latest changes could not be confirmed as saved in this browser. They may be lost after reloading.';
 const removeWarning='Previous saved answers and check marks could not be confirmed as removed. They may return after reloading.';
 const status=page.locator('#yx-saqlash'),reset=page.locator('#yx-qayta'),confirm=page.locator('#yx-tasdiq');
 const cancel=page.locator('#yx-yoq'),yes=page.locator('#yx-ha');
 const check=page.locator('[data-belgi="diagnostika"]');
 const saved=JSON.stringify({javoblar:{daraja:'yangi'},belgilar:{diagnostika:true}});
 const unsaved=JSON.stringify({javoblar:{daraja:'yangi'},belgilar:{}});
 assert.equal(await page.locator('#yx-sozlama').evaluate(el=>JSON.parse(el.textContent).kalit),key);
 assert.equal(await status.getAttribute('role'),'status');assert.equal(await status.getAttribute('aria-live'),'polite');assert.equal(await status.getAttribute('aria-atomic'),'true');
 assert.equal(await status.innerText(),'Answers are stored only in this browser.');
 const guard=async phase=>page.evaluate(({key,saved,unsaved,phase})=>{
  const proto=Storage.prototype,set=proto.setItem,remove=proto.removeItem,get=proto.getItem;
  const storage=window.localStorage,q={phase,writes:0,removes:0,failWrites:0,failRemoves:0,denied:0};
  Object.defineProperty(globalThis.__guidanceQA,'onboarding',{value:q});
  const deny=()=>{q.denied++;throw new DOMException('QA unexpected onboarding storage attempt','SecurityError');};
  if(get.call(storage,key)!==(phase==='first'?null:saved))deny();
  Object.defineProperty(proto,'setItem',{configurable:true,writable:true,value:function(k,v){
   if(this!==storage||String(k)!==key||phase!=='first'||get.call(storage,key)!==null||q.writes!==0)return deny();
   if(q.failWrites===0&&String(v)===unsaved){q.failWrites++;throw new DOMException('QA injected write failure','QuotaExceededError');}
   if(q.failWrites===1&&String(v)===saved){const r=set.call(this,k,v);q.writes++;return r;}
   return deny();
  }});
  Object.defineProperty(proto,'removeItem',{configurable:true,writable:true,value:function(k){
   if(this!==storage||String(k)!==key||get.call(storage,key)!==saved||q.removes!==0)return deny();
   if(phase==='first'&&q.writes===1&&q.failRemoves===0){q.failRemoves++;throw new DOMException('QA injected remove failure','SecurityError');}
   if(phase==='second'&&q.failRemoves===0){const r=remove.call(this,k);q.removes++;return r;}
   return deny();
  }});
  Object.defineProperty(proto,'clear',{configurable:true,writable:true,value:deny});
 },{key,saved,unsaved,phase});
 const storage=async(raw,phase,writes,removes,failWrites,failRemoves)=>{
  const result=await page.evaluate(key=>({raw:localStorage.getItem(key),...globalThis.__guidanceQA.onboarding}),key);
  assert.deepEqual(result,{raw,phase,writes,removes,failWrites,failRemoves,denied:0});
 };
 const focus=async el=>assert.equal(await el.evaluate(n=>n===document.activeElement),true,'logical onboarding focus');
 const cleared=async()=>{
  assert.equal(await page.locator('input[name="yx-daraja"]:checked').count(),0);
  assert.equal(await page.locator('[data-belgi]:checked').count(),0);
  assert.equal(await page.locator('#bajarildi').innerText(),'0');
  assert.equal(await confirm.isVisible(),false);
  assert.equal(await page.locator('#yx-xabar').textContent(),'Your answers and check marks are cleared on this page.');
  await focus(page.locator('.savol input[type="radio"]').first());
 };
 await guard('first');await storage(null,'first',0,0,0,0);
 await fresh.focus();await page.keyboard.press('Space');
 assert.equal(await fresh.isChecked(),true);assert.equal(await status.innerText(),warning);
 await storage(null,'first',0,0,1,0);
 await check.focus();await page.keyboard.press('Space');
 assert.equal(await check.isChecked(),true);assert.equal(await page.locator('#bajarildi').innerText(),'1');
 assert.equal(await status.innerText(),'Saved only in this browser.');
 await storage(saved,'first',1,0,1,0);
 await reset.focus();await page.keyboard.press('Enter');await focus(cancel);await page.keyboard.press('Escape');await focus(reset);
 await storage(saved,'first',1,0,1,0);
 await reset.focus();await page.keyboard.press('Enter');await focus(cancel);
 await yes.focus();await page.keyboard.press('Enter');await cleared();assert.equal(await status.innerText(),removeWarning);
 await storage(saved,'first',1,0,1,1);
 const url=page.url();
 const before=await page.evaluate(()=>globalThis.__guidanceQA);assert.equal(before.microphoneCalls+before.mediaPlayCalls,0);
 const response=await page.reload({waitUntil:'load'});assert.equal(response?.status(),200);assert.equal(page.url(),url);
 assert.equal(await fresh.isChecked(),true);assert.equal(await check.isChecked(),true);
 assert.equal(await page.locator('#bajarildi').innerText(),'1');
 await guard('second');await storage(saved,'second',0,0,0,0);
 await reset.focus();await page.keyboard.press('Enter');await focus(cancel);
 await yes.focus();await page.keyboard.press('Enter');await cleared();
 assert.equal(await status.innerText(),'Saved answers and check marks were removed from this browser.');
 await storage(null,'second',0,1,0,0);
 await noOverflow(page);
}
async function planner(page){
 const key='tayanch:ielts-reja';
 const start=page.locator('#boshla'),heading=page.locator('#savol-h');
 const radios=page.locator('#variantlar > button[role="radio"]');
 const next=page.locator('#keyingi'),back=page.locator('#orqaga');
 const steps=[
  ['How many weeks until your test?',['1–2 weeks','3–4 weeks','5–8 weeks','More than 8 weeks']],
  ['How many hours a day can you spend?',['Up to 1 hour','1–2 hours','2–3 hours','More than 3 hours']],
  ['Which section is hardest for you?',['Listening','Reading','Writing','Speaking']],
 ];
 async function verify(step,selected,focus){
  assert.equal(await heading.innerText(),steps[step][0]);
  assert.equal(await page.locator('#variantlar').getAttribute('role'),'radiogroup');
  assert.equal(await page.locator('#variantlar').getAttribute('aria-labelledby'),'savol-h');
  assert.deepEqual(await radios.allTextContents(),steps[step][1]);
  assert.equal(await page.locator('#progress').getAttribute('aria-valuenow'),String(step+1));
  assert.equal(await page.locator('#progress-matn').innerText(),`${step+1} / 3`);
  assert.equal(await next.innerText(),step===2?'See my plan':'Next');
  assert.equal(await next.isDisabled(),selected<0);
  const actual=await radios.evaluateAll(nodes=>nodes.map(n=>[n.getAttribute('aria-checked'),n.tabIndex,n===document.activeElement]));
  assert.deepEqual(actual,steps[step][1].map((_,i)=>[String(i===selected),i===(selected<0?0:selected)?0:-1,i===focus]));
  if(focus<0)assert.equal(await heading.evaluate(n=>n===document.activeElement),true,'question heading focus');
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null,'wizard must not persist before finalization');
 }
 async function remember(){
  await radios.evaluateAll(nodes=>{globalThis.__guidanceQA.plannerNodes=nodes.slice();});
 }
 async function identity(same){
  assert.equal(await radios.evaluateAll(nodes=>{
   const prior=globalThis.__guidanceQA.plannerNodes;
   return prior.length===4&&nodes.length===4&&nodes.every((n,i)=>n===prior[i]&&n.isConnected);
  }),same,'same-question radio identity / question redraw');
  if(!same)assert.equal(await radios.evaluateAll(nodes=>globalThis.__guidanceQA.plannerNodes.every(n=>!n.isConnected&&!nodes.includes(n))),true,'old question radio nodes genuinely removed');
 }
 assert.equal(await start.isVisible(),true);assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
 await start.click();await verify(0,-1,-1);await remember();
 await radios.nth(1).click();await verify(0,1,1);await identity(true);
 await page.keyboard.press('ArrowRight');await verify(0,2,2);await identity(true);
 await page.keyboard.press('ArrowLeft');await verify(0,1,1);await identity(true);
 await next.click();await verify(1,-1,-1);await identity(false);await remember();
 await radios.nth(0).click();await verify(1,0,0);await identity(true);
 await page.keyboard.press('ArrowUp');await verify(1,3,3);await identity(true);
 await page.keyboard.press('ArrowDown');await verify(1,0,0);await identity(true);
 await next.click();await verify(2,-1,-1);await identity(false);await remember();
 await radios.nth(2).click();await verify(2,2,2);await identity(true);
 await back.click();await verify(1,0,-1);await identity(false);await remember();
 await back.click();await verify(0,1,-1);await identity(false);await remember();
 await next.click();await verify(1,0,-1);await identity(false);await remember();
 await next.click();await verify(2,2,-1);await identity(false);
 assert.equal(await page.locator('#ekran-natija').isVisible(),false,'no synthetic plan finalized');
 assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
 await page.evaluate(()=>{delete globalThis.__guidanceQA.plannerNodes;});
}
async function speakingParaphrase(page){
 const example=page.locator('#mezonlar > #speaking-paraphrase-example');
 assert.equal(await example.count(),1);
 const label=example.locator(':scope > p.ustki-yorliq');
 assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch vocabulary example · text-only · not scored');
 assert.equal(await label.innerText(),'ORIGINAL TAYANCH VOCABULARY EXAMPLE · TEXT-ONLY · NOT SCORED');
 assert.equal(await example.locator(':scope > h3').innerText(),'Keep the meaning when a word does not come to mind');
 assert.equal(await example.locator(':scope > p[lang="en"]').innerText(),'Imagine you are asked what you take on a long journey. You want to mention a flask but cannot remember the word. How could you describe its purpose instead of stopping your answer?');
 const details=example.locator(':scope > details.speaking-paraphrase'),summary=await nativeSummary(details,'Reveal one way to paraphrase it');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'speaking paraphrase summary touch target');
 const answers=details.locator(':scope > p');
 assert.equal(await answers.count(),3);
 for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
 const source=example.locator('a[href="https://www.ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking"]');
 assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'official IELTS Speaking assessment criteria');
 const earlier=[page.locator('details.part1-contrast'),page.locator('details.part2-notes'),page.locator('details.part3-namuna'),page.locator('details.mundarija-tel')];
 for(const prior of earlier){assert.equal(await prior.count(),1);assert.equal(await prior.evaluate(el=>el.open),false);}
 await toggle(details,summary,'Enter',true);
 for(const answer of await answers.all())assert.equal(await answer.isVisible(),true);
 assert.equal(await answers.nth(0).innerText(),'One possible answer: I take a bottle that keeps drinks hot for hours, so I can have warm tea during the journey.');
 assert.equal(await answers.nth(1).innerText(),'The description communicates the intended object by explaining what it is and what it does. The reason also continues the answer naturally. There is no need to search for an impressive synonym or force a memorised phrase.');
 assert.equal(await answers.nth(2).innerText(),'Try the same skill with another familiar object: describe its purpose or appearance accurately, then continue your own idea. This is a text-based planning aid, not a speaking recording or a score prediction.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
 for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
}
async function speakingGrouping(page){
 const section=page.locator('#mezonlar > #speaking-grouping-example');
 assert.equal(await section.count(),1);
 const label=section.locator(':scope > p.ustki-yorliq');
 assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch pronunciation example · text-only · not scored');
 assert.equal(await section.locator(':scope > h3').innerText(),'Group words into meaningful phrases');
 const options=section.locator(':scope > ol.speaking-grouping-options > li');
 assert.equal(await section.locator(':scope > ol.speaking-grouping-options').getAttribute('type'),'A');
 assert.deepEqual(await options.allTextContents(),['At weekends, / I usually take the bus to the city centre / because it is cheaper than driving.','At / weekends, I usually take the / bus to the city centre because it is / cheaper than driving.']);
 assert.equal(await options.count(),2);
 for(const choice of await options.all())assert.equal(await choice.isVisible(),true);
 const details=section.locator(':scope > details.speaking-grouping'),summary=await nativeSummary(details,'Reveal a natural grouping');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'speaking grouping summary touch target');
 const answers=details.locator(':scope > p');
 assert.equal(await answers.count(),3);
 for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
 for(const source of ['https://takeielts.britishcouncil.org/prepare/speaking/tips-pronunciation','https://ielts.org/cdn/ielts-guides/ielts-speaking-key-assessment-criteria.pdf#page=4']){
  const link=section.locator('a[href="'+source+'"]');assert.equal(await link.count(),1);assert.equal(await link.isVisible(),true);
 }
 const prior=[page.locator('details.part1-contrast'),page.locator('details.part2-notes'),page.locator('details.part2-pivot'),page.locator('details.part3-comparison'),page.locator('details.part3-namuna'),page.locator('details.speaking-paraphrase')];
 for(const d of prior){assert.equal(await d.count(),1);assert.equal(await d.evaluate(el=>el.open),false);}
 await toggle(details,summary,'Enter',true);
 for(const answer of await answers.all())assert.equal(await answer.isVisible(),true);
 assert.equal(await answers.nth(0).innerText(),'A is a natural choice. It keeps a time expression, the main action and the reason in meaningful groups.');
 assert.match(await answers.nth(1).innerText(),/B separates words that normally work together/);
 assert.match(await answers.nth(2).innerText(),/Other natural groupings are possible/);
 assert.match(await answers.nth(2).innerText(),/neither records your voice nor assesses pronunciation or an IELTS band/);
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
 for(const d of prior)assert.equal(await d.evaluate(el=>el.open),false);
}
async function speakingPart1(page){
 const section=page.locator('#qismlar > aside[aria-labelledby="part1-contrast-h"]');
 assert.equal(await section.count(),1);
 const label=section.locator(':scope > p.ustki-yorliq');
 assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch Part 1 example · not scored');
 assert.equal(await label.innerText(),'ORIGINAL TAYANCH PART 1 EXAMPLE · NOT SCORED');
 assert.equal(await section.locator(':scope > h3').innerText(),'Answer the time the question asks about');
 assert.equal(await section.locator(':scope > p.ikkinchi-m').innerText(),'A question about a habit, a completed event or a future plan needs different time references. These fictional answers contrast three ways to talk about library visits.');
 const details=section.locator(':scope > details.part1-contrast'),summary=await nativeSummary(details,'Reveal three time contrast examples');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'Part 1 time contrast summary touch target');
 const terms=details.locator(':scope > dl > dt'),answers=details.locator(':scope > dl > dd'),explanation=details.locator(':scope > p');
 assert.equal(await terms.count(),3);assert.equal(await answers.count(),3);assert.equal(await explanation.count(),1);
 for(const row of [...await terms.all(),...await answers.all(),explanation])assert.equal(await row.isVisible(),false);
 const bc=section.locator('a[href="https://takeielts.britishcouncil.org/prepare/speaking/tips-grammar?language=en"]');
 const idp=section.locator('a[href="https://www.youtube.com/watch?v=POoGu6MJs0I"]');
 assert.equal(await bc.count(),1);assert.equal(await bc.isVisible(),true);assert.equal(await bc.innerText(),'British Council guidance on Speaking grammar');
 assert.equal(await idp.count(),1);assert.equal(await idp.isVisible(),true);assert.equal(await idp.innerText(),'IDP IELTS Part 1 practice video');
 await toggle(details,summary,'Enter',true);
 for(const row of [...await terms.all(),...await answers.all(),explanation])assert.equal(await row.isVisible(),true);
 assert.deepEqual(await terms.allTextContents(),['What do you usually do at the library?','What did you do there last weekend?','What are you planning to do there next week?']);
 assert.deepEqual(await answers.allTextContents(),['I usually read there because it is quieter than my home.','I borrowed a book and looked through a magazine.','I am going to return the book and look for another one.']);
 assert.equal(await explanation.innerText(),'Notice the habitual present, completed past, and future plan. Focus on the meaning of the question, not on mechanically repeating its verb. Add a relevant reason or detail if it helps; there is no fixed number of sentences and these are not answers to memorise.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of [...await terms.all(),...await answers.all(),explanation])assert.equal(await row.isVisible(),false);
 assert.equal(await page.locator('#qismlar > div.kul > details.part3-namuna').evaluate(el=>el.open),false);
 assert.equal(await page.locator('#part2 > #part2-notes-example > details.part2-notes').evaluate(el=>el.open),false);
}
async function speakingPart2(page){
 const pivot=page.locator('#part2-honest-pivot'),pivotDetails=pivot.locator('details.part2-pivot'),pivotSummary=await nativeSummary(pivotDetails,'Reveal a relevant, honest plan');
 assert.equal(await pivot.locator(':scope > ol > li').count(),3);
 await toggle(pivotDetails,pivotSummary,'Enter',true);
 assert.match(await pivotDetails.innerText(),/B: This card expressly permits a future example/);
 await noOverflow(page);await toggle(pivotDetails,pivotSummary,'Space',false);
 const section=page.locator('#part2 > #part2-notes-example');
 assert.equal(await section.count(),1);
 const label=section.locator(':scope > p.ustki-yorliq');
 assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch Part 2 example · not scored');
 assert.equal(await label.innerText(),'ORIGINAL TAYANCH PART 2 EXAMPLE · NOT SCORED');
 assert.equal(await section.locator(':scope > h3').innerText(),'Turn a task card into short notes');
 assert.equal(await section.locator(':scope > p[lang="en"]').innerText(),'Imagine a time you repaired something useful at home. Consider what it was, how you repaired it, what difficulty you faced, and why the repair mattered to you.');
 const details=section.locator(':scope > details.part2-notes'),summary=await nativeSummary(details,'Reveal a fictional note plan');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'Part 2 notes summary touch target');
 const notes=details.locator(':scope > ul > li'),body=details.locator(':scope > p');
 assert.equal(await notes.count(),4);assert.equal(await body.count(),2);
 for(const row of [...await notes.all(),...await body.all()])assert.equal(await row.isVisible(),false);
 const source=section.locator('a[href="https://ielts.org/news-and-insights/how-to-use-the-preparation-time-in-ielts-speaking-part-2"]');
 assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'IELTS advice on Part 2 preparation');
 await toggle(details,summary,'Enter',true);
 for(const row of [...await notes.all(),...await body.all()])assert.equal(await row.isVisible(),true);
 assert.deepEqual(await notes.allTextContents(),['What: desk lamp · evening study','How: loose bulb · tightened','Difficulty: dark desk · borrowed torch','Why: study again · less waste']);
 assert.equal(await body.nth(0).innerText(),'A full sentence takes time to write: “My desk lamp stopped working just before my evening study session.” These shorter notes can prompt the same idea and leave room for the other points:');
 assert.equal(await body.nth(1).innerText(),'The notes are a memory aid, not an answer to memorise. Use your own details, adapt the order and length to the topic, and develop the points naturally. There is no mandatory sentence pattern or equal time per point.');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of [...await notes.all(),...await body.all()])assert.equal(await row.isVisible(),false);
 assert.equal(await page.locator('#qismlar > div.kul > details.part3-namuna').evaluate(el=>el.open),false);
}
async function speakingPart3(page){
 const section=page.locator('#qismlar > div.kul');
 assert.equal(await section.count(),1,'one Part 3 practice example');
 const label=section.locator(':scope > p.ustki-yorliq');
 assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
 assert.equal(await label.textContent(),'Original Tayanch Part 3 practice · not scored');
 assert.equal(await label.innerText(),'ORIGINAL TAYANCH PART 3 PRACTICE · NOT SCORED');
 assert.equal(await section.locator(':scope > h3').innerText(),'Develop an idea beyond a personal story');
 assert.equal(await section.locator(':scope > p[lang="en"]').innerText(),'Why might public parks become more important as cities grow?');
 assert.equal(await section.locator(':scope > p.ikkinchi-m').innerText(),'Try giving your own reason and explaining a possible effect. A personal example can support a wider point, but it need not be the whole answer.');
 const details=section.locator(':scope > details.part3-namuna'),summary=await nativeSummary(details,'Reveal one possible discussion');
 const rows=details.locator(':scope > p');
 assert.equal(await rows.count(),2);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 assert.equal(await page.evaluate(()=>localStorage.getItem('tayanch:ielts-speaking')),null);
 await toggle(details,summary,'Enter',true);
 for(const row of await rows.all())assert.equal(await row.isVisible(),true);
 assert.equal(await rows.nth(0).innerText(),'Parks may become more important in areas where homes have little outdoor space. A shared park could give people somewhere to exercise and meet neighbours. However, if it is difficult to reach, not everyone will benefit.');
 assert.equal(await rows.nth(1).innerText(),'This answer connects a wider reason to a possible effect and considers a condition. Words like may and could suit uncertain predictions. Develop the ideas that fit the actual question; there is no required answer formula, and you should not memorise this example.');
 const source=section.locator('a[href="https://takeielts.britishcouncil.org/prepare/speaking/tips-fluency-coherence"]');
 assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);assert.equal(await source.innerText(),'British Council guidance on developing Speaking answers');
 await noOverflow(page);
 await toggle(details,summary,'Space',false);
 for(const row of await rows.all())assert.equal(await row.isVisible(),false);
 const plan=page.locator('#part2 > div.juft > div.kul');
 assert.equal(await plan.count(),4);
 assert.equal(await plan.nth(0).locator('h3').innerText(),'Key words, not sentences');
 assert.equal(await plan.nth(0).locator('p').innerText(),'In the 1 minute, try writing a few key words for the points you want to cover, rather than spending the time writing full sentences.');
 assert.equal(await plan.nth(1).locator('h3').innerText(),'Flexible time per point');
 assert.equal(await plan.nth(1).locator('p').innerText(),'Use the points on the card to plan a talk of up to 2 minutes. Spend more or less time on each point according to what you have to say.');
 assert.match(await page.locator('#tuzoq > ol.tuzoqlar > li').nth(2).locator('p').innerText(),/Don't stop at "Yes, I do" if a relevant reason or example would develop the answer\. There is no fixed sentence count\./);
 const comparison=page.locator('#qismlar > aside[aria-labelledby="part3-comparison-h"]');
 assert.equal(await comparison.count(),1);
 const comparisonLabel=comparison.locator(':scope > p.ustki-yorliq');
 assert.equal(await comparisonLabel.count(),1);assert.equal(await comparisonLabel.isVisible(),true);
 assert.equal(await comparisonLabel.textContent(),'Original Tayanch Part 3 comparison · not scored');
 assert.equal(await comparisonLabel.innerText(),'ORIGINAL TAYANCH PART 3 COMPARISON · NOT SCORED');
 assert.equal(await comparison.locator(':scope > h3').innerText(),'Compare two alternatives on the same point');
 assert.equal(await comparison.locator(':scope > p[lang="en"]').innerText(),'How might travelling by bus differ from cycling for short journeys?');
 assert.equal(await comparison.locator(':scope > p.ikkinchi-m').innerText(),'Instead of listing unrelated facts about each option, try comparing one shared aspect, such as convenience. Think about the circumstances that might change your answer.');
 const contrast=comparison.locator(':scope > details.part3-comparison'),trigger=await nativeSummary(contrast,'Reveal one possible comparison');
 assert(await trigger.evaluate(el=>el.getBoundingClientRect().height>=44),'Part 3 comparison summary touch target');
 const responses=contrast.locator(':scope > p');
 assert.equal(await responses.count(),2);
 for(const p of await responses.all())assert.equal(await p.isVisible(),false);
 const comparisonSource=comparison.locator('a[href="https://takeielts.britishcouncil.org/prepare/speaking/tips-fluency-coherence?language=en"]');
 assert.equal(await comparisonSource.count(),1);assert.equal(await comparisonSource.isVisible(),true);
 assert.equal(await comparisonSource.innerText(),'British Council guidance on developing comparisons in Speaking');
 const earlier=[details,page.locator('details.part1-contrast'),page.locator('details.part2-notes'),page.locator('details.speaking-paraphrase'),page.locator('details.mundarija-tel')];
 for(const prior of earlier){assert.equal(await prior.count(),1);assert.equal(await prior.evaluate(el=>el.open),false);}
 await toggle(contrast,trigger,'Enter',true);
 for(const p of await responses.all())assert.equal(await p.isVisible(),true);
 assert.equal(await responses.nth(0).innerText(),'For a short trip, cycling might be more convenient if there is a safe route and the bus service is infrequent. However, taking a bus could be more practical for someone carrying heavy bags, provided the stops are nearby.');
 assert.equal(await responses.nth(1).innerText(),'Both sides address convenience in different circumstances. The conditions make the comparison more precise than claiming that one option is always better. Choose the aspects that fit the actual question. This fictional text is a planning aid, not an official IELTS question or an answer to memorise.');
 await noOverflow(page);
 await toggle(contrast,trigger,'Space',false);
 for(const p of await responses.all())assert.equal(await p.isVisible(),false);
 for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
 assert.equal(await page.evaluate(()=>localStorage.getItem('tayanch:ielts-speaking')),null);
}
async function listeningDrill(page){
 const prompt='Limit: NO MORE THAN TWO WORDS AND/OR A NUMBER. Which answer loses the mark?';
 const group=page.getByRole('group',{name:prompt,exact:true});
 assert.equal(await group.count(),1,'one named answer-button group');
 const buttons=group.getByRole('button');
 assert.equal(await buttons.count(),3);
 assert.equal(await group.getByRole('radio').count(),0,'answers are immediate actions, not radio selection');
 assert.deepEqual(await buttons.allTextContents(),['train station','the train station','platform 2']);
 const title=page.locator('#j-sarlavha'),result=page.locator('#javob'),retry=page.getByRole('button',{name:'Try again',exact:true});
 const explanation=page.locator('#mini-explanation');
 const focus=async el=>assert.equal(await el.evaluate(n=>n===document.activeElement),true,'logical keyboard focus');
 const enabled=async()=>{
  assert.equal(await result.isVisible(),false);
  assert.deepEqual(await buttons.evaluateAll(nodes=>nodes.map(n=>[n.tagName,n.getAttribute('role'),n.getAttribute('aria-checked'),n.getAttribute('aria-disabled'),n.tabIndex])),Array.from({length:3},()=>['BUTTON',null,null,null,0]));
 };
 const feedback=async choice=>{
  assert.equal(await result.isVisible(),true);
  assert.equal(await title.getAttribute('tabindex'),'-1');
  assert.equal(await title.getAttribute('aria-describedby'),'mini-explanation');
  assert.equal(await explanation.isVisible(),true);
  assert.match(await explanation.innerText(),/both fit the limit\./);
  assert.equal(await title.innerText(),choice===1?'Correct: "the train station"':'Not this time. "the train station" loses the mark');
  assert.deepEqual(await buttons.evaluateAll(nodes=>nodes.map(n=>[n.getAttribute('aria-disabled'),n.classList.contains('togri'),n.classList.contains('xato'),n.classList.contains('sust')])),[0,1,2].map(i=>['true',i===1,i===choice&&choice!==1,i!==1&&i!==choice]));
 };
 await enabled();
 await buttons.nth(0).focus();
 await page.keyboard.press('Tab');await focus(buttons.nth(1));
 await page.keyboard.press('Enter');await focus(title);await feedback(1);
 await buttons.nth(0).focus();await page.keyboard.press('Space');await feedback(1);
 await focus(buttons.nth(0));
 await title.focus();await page.keyboard.press('Tab');await focus(retry);
 await page.keyboard.press('Enter');await enabled();await focus(buttons.nth(0));
 await page.keyboard.press('Space');await focus(title);await feedback(0);
 await page.keyboard.press('Tab');await focus(retry);
 await page.keyboard.press('Space');await enabled();await focus(buttons.nth(0));
 await buttons.nth(2).click();await focus(title);await feedback(2);
 await page.keyboard.press('Tab');await focus(retry);
 await page.keyboard.press('Enter');await enabled();await focus(buttons.nth(0));
 await noOverflow(page);
}
async function listeningContents(page){
 const hashes=['#kompyuter','#qismlar','#turlar','#cheklov','#imlo','#strategiya','#mashq'];
 const desktop=page.locator('.mundarija'),mobile=page.locator('details.mundarija-tel');
 assert.equal(await desktop.count(),1);assert.equal(await mobile.count(),1);
 for(const menu of [desktop,mobile])assert.deepEqual(await menu.locator('a').evaluateAll(nodes=>nodes.map(n=>n.hash)),hashes);
 const current=async hash=>{
  for(const menu of [desktop,mobile]){
   const marked=menu.locator('a[aria-current]');
   assert.equal(await marked.count(),1);
   assert.equal(await marked.getAttribute('aria-current'),'location');
   assert.equal(await marked.getAttribute('href'),hash);
  }
 };
 const scroll=async hash=>{
  await page.evaluate(hash=>{
   const section=document.querySelector(hash);
   window.scrollTo({top:section.getBoundingClientRect().top+scrollY-80,behavior:'instant'});
  },hash);
  await page.waitForFunction(hash=>[...document.querySelectorAll('.mundarija a[aria-current="location"], .mundarija-tel a[aria-current="location"]')].length===2&&
   [...document.querySelectorAll('.mundarija a[aria-current="location"], .mundarija-tel a[aria-current="location"]')].every(a=>a.hash===hash),hash);
  await current(hash);
 };
 const styled=async menu=>{
  const active=menu.locator('a[aria-current="location"]'),inactive=menu.locator('a:not([aria-current])').first();
  assert.equal(await active.isVisible(),true);
  const background=el=>el.evaluate(n=>getComputedStyle(n).backgroundColor);
  assert.notEqual(await background(active),await background(inactive),'visible current-location highlight');
 };
 const narrow=await page.evaluate(()=>matchMedia('(max-width: 1180px)').matches);
 if(narrow){
  assert.equal(await desktop.isVisible(),false);
  const summary=await nativeSummary(mobile,'Contents');
  await toggle(mobile,summary,'Enter',true);
  await scroll('#kompyuter');await styled(mobile);
  await toggle(mobile,summary,'Space',false);
 }else{
  assert.equal(await mobile.isVisible(),false);
  assert.equal(await desktop.isVisible(),true);
  await scroll('#kompyuter');await styled(desktop);
 }
 for(const hash of ['#turlar','#imlo','#qismlar'])await scroll(hash);
 const steady=await page.evaluate(async()=>{
  const selectors='.mundarija a, .mundarija-tel a';
  const menus=[...document.querySelectorAll(selectors)];
  let changes=0;
  const observer=new MutationObserver(records=>{changes+=records.length;});
  for(const a of menus)observer.observe(a,{attributes:true,attributeFilter:['aria-current']});
  const settle=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  for(let i=0;i<5;i++){window.dispatchEvent(new Event('scroll'));await settle();}
  changes+=observer.takeRecords().length;observer.disconnect();
  return {changes,count:menus.length};
 });
 assert.equal(steady.count,14);assert.equal(steady.changes,0,'steady scroll must not rewrite current-location attributes');
 await current('#qismlar');
 await noOverflow(page);
}
async function listeningCompletion(page,base){
 const before=await page.evaluate(()=>globalThis.__guidanceQA);
 assert.equal(before.microphoneCalls+before.mediaPlayCalls,0);
 const path='/uz/ielts/qollanma/listening/';
 assert(await page.locator('a[href="'+path+'"]').count()>0,'Listening guide is linked');
 const response=await page.goto(base+path,{waitUntil:'load'});
 assert.equal(response?.status(),200);assert.equal(page.url(),base+path);
 assert(await page.evaluate(()=>Boolean(globalThis.__guidanceQA)),'Listening guide guard installed');
 await page.evaluate(()=>{
  const q=globalThis.__guidanceQA;
  q.listeningWrites=0;
  for(const method of ['setItem','removeItem','clear']){
   Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){
    q.listeningWrites++;throw new DOMException('QA Listening storage write blocked','NotAllowedError');
   }});
  }
 });
 const section=page.locator('#turlar');
 const row=section.locator('ul.turlar > li').filter({hasText:'Form, note, table, flow chart completion'});
 assert.equal(await row.count(),1);
 assert.match(await row.innerText(),/choosing from a supplied list or using words you hear, depending on the instructions\./);
 const outer=section.locator(':scope > details.completion-example'),summary=await nativeSummary(outer,'Try two completion instructions');
 assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'outer summary touch target');
 const label=outer.locator(':scope > p.izoh-m').first(),nested=outer.locator(':scope > details');
 const answers=nested.locator(':scope > ul > li');
 assert.equal(await nested.count(),1);assert.equal(await answers.count(),2);
 assert.equal(await label.isVisible(),false);
 await toggle(outer,summary,'Enter',true);
 assert.equal(await label.innerText(),'Tayanch practice · Original text-only exercise, not a recording, official question or scored test.');
 assert.match(await outer.locator(':scope > p').nth(2).innerText(),/Choose an option from this list: A pencil case; B notebook\./);
 assert.match(await outer.locator(':scope > p').nth(3).innerText(),/Write no more than two words from the notice\./);
 const nestedSummary=await nativeSummary(nested,'Show the answers');
 assert(await nestedSummary.evaluate(el=>el.getBoundingClientRect().height>=44),'inner summary touch target');
 for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
 await toggle(nested,nestedSummary,'Enter',true);
 assert.equal(await answers.nth(0).innerText(),'Task A: A, the option matching the equipment.');
 assert.equal(await answers.nth(1).innerText(),'Task B: pencil case, the two words in the notice. Do not add "a".');
 for(const answer of await answers.all())assert.equal(await answer.isVisible(),true);
 const source=outer.locator(':scope > p.izoh-m > a[href="https://ielts.org/organisations/ielts-for-organisations/test-types/ielts-academic-test"]');
 assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
 assert.equal(await source.innerText(),'Official Academic Listening question types (IELTS)');
 await noOverflow(page);
 await toggle(nested,nestedSummary,'Space',false);
 for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
 await toggle(outer,summary,'Space',false);
 assert.equal(await label.isVisible(),false);
 await listeningDrill(page);
 await listeningContents(page);
 {
  const wrapper=page.locator('#strategiya > div.kul:has(details.lecture-signpost)');
  assert.equal(await wrapper.count(),1);
  const label=wrapper.locator(':scope > p.ustki-yorliq');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch Part 4 example · text only, not scored');
  assert.equal(await label.innerText(),'ORIGINAL TAYANCH PART 4 EXAMPLE · TEXT ONLY, NOT SCORED');
  assert.equal(await wrapper.locator(':scope > h3').innerText(),"Follow the speaker's changes of direction");
  assert.equal(await wrapper.locator(':scope > p.ikkinchi-m').nth(0).innerText(),'Read this fictional lecture extract as preparation for recognizing signposts in a recording. It is not a recording or official IELTS question.');
  assert.equal(await wrapper.locator(':scope > p[lang="en"]').innerText(),"Let's start with the benefits of shade around a building. Trees can make an outdoor waiting area cooler. There is a limitation, though: young trees take time to grow. Turning to maintenance, new trees may need extra watering during dry weather.");
  assert.equal(await wrapper.locator(':scope > p.ikkinchi-m').nth(1).innerText(),'Which words introduce the first topic, mark a contrast, and signal a move to the next topic?');
  const details=wrapper.locator(':scope > details.lecture-signpost'),summary=await nativeSummary(details,'Reveal the three signposts and what they do');
  assert(await summary.evaluate(el=>el.getBoundingClientRect().height>=44),'signpost summary touch target');
  const rows=details.locator(':scope > ul > li'),explanation=details.locator(':scope > p');
  assert.equal(await rows.count(),3);assert.equal(await explanation.count(),1);
  for(const row of [...await rows.all(),explanation])assert.equal(await row.isVisible(),false);
  const video=wrapper.locator('a[href="https://www.youtube.com/watch?v=WsalKKtxbfs"]');
  const guide=wrapper.locator('a[href="https://info.ielts.idp.com/rs/561-EIU-022/images/IELTS%20Focus%20-%20Listening%20-%20Student%20Updated.pdf"]');
  assert.equal(await video.count(),1);assert.equal(await video.isVisible(),true);assert.equal(await video.innerText(),'IDP IELTS Listening preparation video');
  assert.equal(await guide.count(),1);assert.equal(await guide.isVisible(),true);assert.equal(await guide.innerText(),'IDP Listening study guide');
  assert.match(await wrapper.locator(':scope > p.izoh-m').innerText(),/signposting strategy, not current test-format details/);
  await toggle(details,summary,'Enter',true);
  for(const row of [...await rows.all(),explanation])assert.equal(await row.isVisible(),true);
  assert.deepEqual(await rows.allTextContents(),["Let's start with: introduces the benefits, so anticipate information about shade.",'There is a limitation, though: signals the contrast, so expect a constraint rather than another benefit.','Turning to maintenance: marks a new topic, so move to notes about care and maintenance.']);
  assert.equal(await explanation.innerText(),'Before listening, notice the headings and likely order of ideas. While listening, look for changes in meaning, not just familiar words: a signpost helps you follow the speaker but is not itself the answer. This text exercise develops awareness without testing listening or playback.');
  await noOverflow(page);
  await toggle(details,summary,'Space',false);
  for(const row of [...await rows.all(),explanation])assert.equal(await row.isVisible(),false);
  for(const prior of [outer,nested,page.locator('details.mundarija-tel')])assert.equal(await prior.evaluate(el=>el.open),false);
 }
 {
  const example=page.locator('#listening-attitude-example');
  assert.equal(await example.count(),1);
  assert.equal(await example.locator('h3').innerText(),'Distinguish a suggestion from a confirmed decision');
  assert.equal(await example.locator(':scope > ol > li').count(),3);
  assert.match(await example.locator('p[lang="en"]').innerText(),/Our tutor has already agreed/);
  const details=example.locator(':scope > details.listening-attitude');
  const summary=await nativeSummary(details,'Reveal the confirmed choice');
  assert.equal(await details.locator(':scope > p').first().isVisible(),false);
  await toggle(details,summary,'Enter',true);
  assert.match(await details.innerText(),/C is supported/);
  assert.match(await details.innerText(),/not an audio test or score prediction/);
  assert.equal(await example.locator('a[href="https://takeielts.britishcouncil.org/teach-ielts/teaching-resources/lesson-plans-listening"]').count(),1);
  assert.equal(await example.locator('a[href="https://ielts.idp.com/prepare/article-ielts-listening-test-multiple-choice-questions"]').count(),1);
  await noOverflow(page);
  await toggle(details,summary,'Space',false);
  assert.equal(await details.locator(':scope > p').first().isVisible(),false);
 }
 {
  const example=section.locator(':scope > aside[aria-labelledby="map-orientation-h"]');
  assert.equal(await example.count(),1);
  const label=example.locator(':scope > p.ustki-yorliq');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch map example · text-only · not scored');
  assert.equal(await label.innerText(),'ORIGINAL TAYANCH MAP EXAMPLE · TEXT-ONLY · NOT SCORED');
  assert.equal(await example.locator(':scope > h3').innerText(),'Find the starting point before following directions');
  assert.equal(await example.locator(':scope > p.ikkinchi-m').innerText(),'This fictional courtyard is a reading aid for map language, not a recording or official IELTS question. The entrance is at the south end of a straight path running between the west and east columns.');
  const table=example.locator(':scope > table.map-orientation-table');
  assert.equal(await table.count(),1);assert.equal(await table.isVisible(),true);
  assert.equal(await table.locator(':scope > caption').innerText(),'Courtyard plan (north is at the top)');
  const columns=table.locator('thead > tr > th');
  assert.deepEqual(await columns.allTextContents(),['Position','West','East']);
  for(const head of await columns.all())assert.equal(await head.getAttribute('scope'),'col');
  const rows=table.locator('tbody > tr');
  assert.equal(await rows.count(),2);
  assert.deepEqual(await rows.nth(0).locator('th,td').allTextContents(),['Far end (north)','B','C']);
  assert.deepEqual(await rows.nth(1).locator('th,td').allTextContents(),['Near entrance (south)','Information desk','A']);
  for(const row of await rows.all())assert.equal(await row.locator(':scope > th').getAttribute('scope'),'row');
  const prompts=example.locator(':scope > p');
  assert.equal(await prompts.nth(2).innerText(),'Read the directions: "Start at the entrance, facing north. Walk straight along the path, past the information desk, to the far end. The workshop is on your left. The café is directly opposite the workshop."');
  assert.equal(await prompts.nth(3).innerText(),'Think: Which letters mark the workshop and café?');
  const details=example.locator(':scope > details.map-orientation'),trigger=await nativeSummary(details,'Reveal both locations');
  assert(await trigger.evaluate(el=>el.getBoundingClientRect().height>=44),'map orientation summary touch target');
  const answers=details.locator(':scope > p');
  assert.equal(await answers.count(),3);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  const source=example.locator('a[href="https://ielts.org/news-and-insights/10-tips-for-answering-map-or-plan-questions-in-ielts-listening"]');
  assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
  assert.equal(await source.innerText(),'official IELTS map and plan strategies');
  const earlier=[outer,nested,page.locator('details.lecture-signpost'),page.locator('details.mundarija-tel')];
  for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
  await toggle(details,trigger,'Enter',true);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),true);
  assert.equal(await answers.nth(0).innerText(),'Workshop: B. Facing north, west is on your left. The phrase "past the information desk" and the far-end instruction place you in the north row, not the near entrance row.');
  assert.equal(await answers.nth(1).innerText(),'Café: C. Opposite the workshop means across the path at the same far-end position. A is on the east side too, but it is opposite the information desk, not the workshop.');
  assert.equal(await answers.nth(2).innerText(),'Before listening, locate the starting point and any landmarks or compass directions. As you follow the speaker, use the current direction of travel and nearby landmarks instead of relying on a single word such as "right".');
  await noOverflow(page);
  await toggle(details,trigger,'Space',false);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
 }
 {
  const example=section.locator(':scope > aside[aria-labelledby="multiple-answer-h"]');
  assert.equal(await example.count(),1);
  const label=example.locator(':scope > p.ustki-yorliq');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch multiple-choice example · text-only · not scored');
  assert.equal(await label.innerText(),'ORIGINAL TAYANCH MULTIPLE-CHOICE EXAMPLE · TEXT-ONLY · NOT SCORED');
  assert.equal(await example.locator(':scope > h3').innerText(),'Choose the exact number of answers requested');
  const prompts=example.locator(':scope > p');
  assert.equal(await prompts.nth(1).innerText(),'Read this fictional bicycle workshop notice as a study aid, not a recording or an official IELTS question.');
  assert.equal(await prompts.nth(2).innerText(),'We provide tools and protective gloves at the workshop. Please bring your own helmet. If you want a drink, there is a shop nearby.');
  assert.equal(await prompts.nth(3).innerText(),'Choose TWO answers: Which items does the workshop provide?');
  const options=example.locator(':scope > ol[type="A"]');
  assert.equal(await options.count(),1);assert.equal(await options.isVisible(),true);
  assert.equal(await options.evaluate(el=>getComputedStyle(el).listStyleType),'upper-alpha');
  assert.deepEqual(await options.locator(':scope > li').allTextContents(),['Gloves','Helmets','Tools','Drinks']);
  const details=example.locator(':scope > details.multiple-answer'),trigger=await nativeSummary(details,'Reveal the two supported choices');
  assert(await trigger.evaluate(el=>el.getBoundingClientRect().height>=44),'multiple-answer summary touch target');
  const answers=details.locator(':scope > p');
  assert.equal(await answers.count(),3);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  const source=example.locator('a[href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening/"]');
  assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
  assert.equal(await source.innerText(),'official IELTS Listening multiple-choice guidance');
  const earlier=[outer,nested,page.locator('details.map-orientation'),page.locator('details.lecture-signpost'),page.locator('details.mundarija-tel')];
  for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
  await toggle(details,trigger,'Enter',true);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),true);
  assert.equal(await answers.nth(0).innerText(),'A and C: Gloves and tools. The notice says that the workshop provides both items.');
  assert.equal(await answers.nth(1).innerText(),'Helmets are mentioned, but participants must bring their own. Drinks are available from a nearby shop, not provided by the workshop. Hearing an option does not make it a correct answer.');
  assert.equal(await answers.nth(2).innerText(),'Check how many answers the question requests before listening. Match each selected option to the information requested, rather than choosing every item mentioned.');
  await noOverflow(page);
  await toggle(details,trigger,'Space',false);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
 }
 {
  const example=section.locator(':scope > aside[aria-labelledby="short-answer-h"]');
  assert.equal(await example.count(),1);
  const label=example.locator(':scope > p.ustki-yorliq');
  assert.equal(await label.count(),1);assert.equal(await label.isVisible(),true);
  assert.equal(await label.textContent(),'Original Tayanch short-answer example · text-only · not scored');
  assert.equal(await label.innerText(),'ORIGINAL TAYANCH SHORT-ANSWER EXAMPLE · TEXT-ONLY · NOT SCORED');
  assert.equal(await example.locator(':scope > h3').innerText(),'Answer the fact the question asks for');
  const prompts=example.locator(':scope > p');
  assert.equal(await prompts.nth(1).innerText(),'Read this fictional model-building workshop notice as a study aid, not a recording or an official IELTS question.');
  assert.equal(await prompts.nth(2).innerText(),'The workshop takes place in the craft room, but registration is in the main hall. Each participant receives 3 wooden blocks; extra materials are shared.');
  assert.equal(await prompts.nth(3).innerText(),'Instructions: Write no more than two words and/or a number from the notice for each answer.');
  const questions=example.locator(':scope > ol');
  assert.equal(await questions.count(),1);assert.equal(await questions.isVisible(),true);
  assert.equal(await questions.evaluate(el=>getComputedStyle(el).listStyleType),'decimal');
  assert.deepEqual(await questions.locator(':scope > li').allTextContents(),['Which room or hall is used for registration?','How many wooden blocks does each participant receive?']);
  const details=example.locator(':scope > details.short-answer'),trigger=await nativeSummary(details,'Reveal two short answers');
  assert(await trigger.evaluate(el=>el.getBoundingClientRect().height>=44),'short-answer summary touch target');
  const answers=details.locator(':scope > p');
  assert.equal(await answers.count(),3);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  const source=example.locator('a[href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening/"]');
  assert.equal(await source.count(),1);assert.equal(await source.isVisible(),true);
  assert.equal(await source.innerText(),'official IELTS Listening short-answer guidance');
  const earlier=[outer,nested,page.locator('details.map-orientation'),page.locator('details.lecture-signpost'),page.locator('details.multiple-answer'),page.locator('details.mundarija-tel')];
  for(const prior of earlier){assert.equal(await prior.count(),1);assert.equal(await prior.evaluate(el=>el.open),false);}
  await toggle(details,trigger,'Enter',true);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),true);
  assert.equal(await answers.nth(0).innerText(),'1. main hall. Registration happens there, not in the craft room where the workshop takes place. The answer uses two words.');
  assert.equal(await answers.nth(1).innerText(),'2. 3. The question asks how many blocks, so the number provides the requested fact. There is no need to repeat “wooden blocks” or describe the shared materials.');
  assert.equal(await answers.nth(2).innerText(),'Read the question and its limit before listening. Give the requested information rather than a full sentence. Check each answer against its own instruction; the example limit is not a universal IELTS word limit.');
  await noOverflow(page);
  await toggle(details,trigger,'Space',false);
  for(const answer of await answers.all())assert.equal(await answer.isVisible(),false);
  for(const prior of earlier)assert.equal(await prior.evaluate(el=>el.open),false);
 }
 assert.equal(await page.evaluate(()=>globalThis.__guidanceQA.listeningWrites),0);
}
async function visit(page,base,route){
 page.setDefaultTimeout(TIMEOUT);page.setDefaultNavigationTimeout(TIMEOUT);
 const response=await page.goto(base+route,{waitUntil:'load'});
 assert.equal(response?.status(),200);assert.equal(page.url(),base+route);
 assert(await page.evaluate(()=>Boolean(globalThis.__guidanceQA)));
 await noOverflow(page);
 if(route===RAVON)await ravon(page);
 else if(route===SAT)await sat(page);
 else if(route===IELTS)await ielts(page);
 else if(route===BLUEBOOK)await bluebook(page);
 else if(route===TASK1)await task1(page,true);
 else if(TASK1_OTHER.includes(route)){await task1(page,false);if(route==='/uz/ielts/listening/')await listeningCompletion(page,base);}
 else if(route===PORTFOLIO)await portfolio(page);
 else if(route===READING)await reading(page);
 else if(route===PLANNER)await planner(page);
 else if(route===MATH_DESMOS)await probability(page);
 else if(route===AU_CATALOG)await auGrant(page,base);
 else if(route===COUNTRY_COMPARE)await countryCompare(page);
 else if(route===UNIVERSITY_MATCHER)await universityBudget(page);
 else if(route===STATISTICS)await statisticsAnimation(page);
 else if(route===BEAM_LAB)await beamGuess(page);
 else if(route===GRAPH_LAB)await graphCoefficient(page);
 else if(route===UNIT_CIRCLE)await unitCircleRotation(page);
 else if(route===LADDER_DEMO)await ladderDemoPosition(page);
 else if(route===APPLICATION_PATH)await admissionCardFocus(page);
 else if(route===EXAM_CENTRAL)await examPrepEntry(page,base);
 else if(route===EXAM_COURSE)await examPrepCourse(page);
 else if(route===EXAM_MOCK)await examPrepMock(page);
 else if(EXTRA_EXAM_ROUTES.includes(route)){
  const e=EXTRA_EXAMS.find(e=>route===EXAM_CENTRAL+e.id+'/'||route===EXAM_CENTRAL+e.id+'/mock/');
  assert(e,'known extra exam route');
  if(route.endsWith('/mock/'))await extraExamMock(page,e);else await extraExamCourse(page,e);
 }
 else if(route===SPEAKING_GUIDE){await speakingPart3(page);await speakingPart2(page);await speakingPart1(page);await speakingParaphrase(page);await speakingGrouping(page);}
 else throw Error('Unexpected guidance route');
 await noOverflow(page);
 const counts=await page.evaluate(()=>globalThis.__guidanceQA);
 assert.equal(counts.microphoneCalls+counts.mediaPlayCalls,0,'unexpected microphone or playback attempt');
 if(route===PLANNER)assert.equal(counts.plannerWrites,0,'unexpected planner storage write attempt');
 if(route===SPEAKING_GUIDE)assert.equal(counts.speakingWrites+counts.recordingAttempts,0,'unexpected speaking storage or recording attempt');
 return counts;
}
export async function guidanceBrowserRegression(browser,base,selected=GUIDANCE_REGRESSION_ROUTES){
 base=origin(base);
 assert(Array.isArray(selected)&&selected.length&&new Set(selected).size===selected.length&&selected.every(x=>GUIDANCE_REGRESSION_ROUTES.includes(x)));
 const reports=[],expected=selected.length*WIDTHS.length;
 for(const width of WIDTHS)for(const route of selected){
  let context,aborted=false;
  const report={width,route,passed:false,fatal:false,failed:null,blockedMutation:0,blockedWebSockets:0,blockedMedia:0,errors:0};
  if(route===PLANNER)Object.assign(report,{blockedExternal:0,plannerWrites:0});
  if(route===SPEAKING_GUIDE)Object.assign(report,{blockedExternal:0,speakingWrites:0,recordingAttempts:0});
  if(route===COUNTRY_COMPARE)Object.assign(report,{blockedExternal:0,countryWrites:0});
  if(route===UNIVERSITY_MATCHER)Object.assign(report,{blockedExternal:0,matcherWrites:0});
  if(route===STATISTICS)Object.assign(report,{blockedExternal:0,statisticsWrites:0});
  if(route===BEAM_LAB)Object.assign(report,{blockedExternal:0,beamWrites:0});
  if(route===GRAPH_LAB)Object.assign(report,{blockedExternal:0,graphWrites:0});
  if(route===UNIT_CIRCLE)Object.assign(report,{blockedExternal:0,circleWrites:0});
  if(route===LADDER_DEMO)Object.assign(report,{blockedExternal:0,ladderWrites:0});
  if(route===APPLICATION_PATH)Object.assign(report,{blockedExternal:0,flipWrites:0});
  if(EXAM_ROUTES.includes(route))Object.assign(report,{blockedExternal:0,examWrites:0});
  try{
   await bounded((async()=>{
    const c=await browser.newContext({viewport:{width,height:900},permissions:[],serviceWorkers:'block'});
    if(aborted){await c.close();throw Error('Late context discarded');}context=c;
    await c.route('**/*',async r=>{
     const req=r.request();if(!['GET','HEAD'].includes(req.method())){report.blockedMutation++;return r.abort();}
     if(req.resourceType()==='media'){report.blockedMedia++;return r.abort();}
     if(new URL(req.url()).origin!==base){if(route===PLANNER||route===SPEAKING_GUIDE||route===COUNTRY_COMPARE||route===UNIVERSITY_MATCHER||route===STATISTICS||route===BEAM_LAB||route===GRAPH_LAB||route===UNIT_CIRCLE||route===LADDER_DEMO||route===APPLICATION_PATH||EXAM_ROUTES.includes(route))report.blockedExternal++;return r.abort();}
     return r.continue();
    });
    assert.equal(typeof c.routeWebSocket,'function');
    await c.routeWebSocket('**/*',async ws=>{report.blockedWebSockets++;await ws.close({code:1008,reason:'Guidance QA forbids WebSockets'});});
    await c.addInitScript(({base,route,extraPath})=>{
     if(location.origin!==base||(location.pathname!==route&&location.pathname!==extraPath))return;
     const q={microphoneCalls:0,mediaPlayCalls:0};
     Object.defineProperty(globalThis,'__guidanceQA',{value:q});
     if(route==='/uz/loyiha-portfeli/balka/'){
      q.beamWrites=0;
      for(const method of ['setItem','removeItem','clear'])Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(){q.beamWrites++;throw new DOMException('QA beam storage write blocked','NotAllowedError');}});
     }
     if(route==='/uz/ielts/vosita/reja/'){
      q.plannerWrites=0;
      for(const method of ['setItem','removeItem','clear']){
       const native=Storage.prototype[method];
       Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(...args){
        if(this===localStorage&&(method==='clear'||String(args[0])==='tayanch:ielts-reja')){q.plannerWrites++;throw new DOMException('QA planner storage write blocked','NotAllowedError');}
        return native.apply(this,args);
       }});
      }
     }
     if(route==='/uz/ielts/qollanma/speaking/'){
      q.speakingWrites=0;q.recordingAttempts=0;
      for(const method of ['setItem','removeItem','clear']){
       const native=Storage.prototype[method];
       Object.defineProperty(Storage.prototype,method,{configurable:true,writable:true,value:function(...args){
        if(this===localStorage&&(method==='clear'||String(args[0])==='tayanch:ielts-speaking')){q.speakingWrites++;throw new DOMException('QA speaking storage write blocked','NotAllowedError');}
        return native.apply(this,args);
       }});
      }
      if(typeof MediaRecorder==='function')Object.defineProperty(globalThis,'MediaRecorder',{configurable:true,writable:true,value:new Proxy(MediaRecorder,{construct(){q.recordingAttempts++;throw new DOMException('QA recording blocked','NotAllowedError');}})});
     }
     const media=navigator.mediaDevices;
     if(typeof media?.getUserMedia==='function')Object.defineProperty(media,'getUserMedia',{configurable:true,value:async()=>{q.microphoneCalls++;throw new DOMException('QA microphone blocked','NotAllowedError');}});
     Object.defineProperty(HTMLMediaElement.prototype,'play',{configurable:true,writable:true,value:function(){q.mediaPlayCalls++;return Promise.reject(new DOMException('QA media playback blocked','NotAllowedError'));}});
    },{base,route,extraPath:route===AU_CATALOG?AU_DETAIL:route==='/uz/ielts/listening/'?'/uz/ielts/qollanma/listening/':null});
    const p=await c.newPage();p.on('pageerror',()=>report.errors++);
    if(route===STATISTICS||route===UNIT_CIRCLE){await p.emulateMedia({reducedMotion:'no-preference'});await p.clock.install({time:new Date()});}
    const counts=await visit(p,base,route);
    if(route===PLANNER){report.plannerWrites=counts.plannerWrites;assert.equal(report.blockedExternal+report.plannerWrites,0,'unexpected planner external or storage attempt');}
    if(route===SPEAKING_GUIDE){report.speakingWrites=counts.speakingWrites;report.recordingAttempts=counts.recordingAttempts;assert.equal(report.blockedExternal+report.speakingWrites+report.recordingAttempts,0,'unexpected speaking external, storage or recording attempt');}
    if(route===COUNTRY_COMPARE){report.countryWrites=counts.countryWrites;assert.equal(report.blockedExternal+report.countryWrites,0,'unexpected country comparison external or storage attempt');}
    if(route===UNIVERSITY_MATCHER){report.matcherWrites=counts.matcherWrites;assert.equal(report.blockedExternal+report.matcherWrites,0,'unexpected university matcher external or storage attempt');}
    if(route===STATISTICS){report.statisticsWrites=counts.statisticsWrites;assert.equal(report.blockedExternal+report.statisticsWrites,0,'unexpected statistics external or storage attempt');}
    if(route===BEAM_LAB){report.beamWrites=counts.beamWrites;assert.equal(report.blockedExternal+report.beamWrites,0,'unexpected beam external or storage attempt');}
    if(route===GRAPH_LAB){report.graphWrites=counts.graphWrites;assert.equal(report.blockedExternal+report.graphWrites,0,'unexpected graph external or storage attempt');}
    if(route===UNIT_CIRCLE){report.circleWrites=counts.circleWrites;assert.equal(report.blockedExternal+report.circleWrites,0,'unexpected circle external or storage attempt');}
    if(route===LADDER_DEMO){report.ladderWrites=counts.ladderWrites;assert.equal(report.blockedExternal+report.ladderWrites,0,'unexpected ladder external or storage attempt');}
    if(route===APPLICATION_PATH){report.flipWrites=counts.flipWrites;assert.equal(report.blockedExternal+report.flipWrites,0,'unexpected card external or storage attempt');}
    if(EXAM_ROUTES.includes(route)){report.examWrites=counts.examWrites;assert.equal(report.blockedExternal+report.examWrites,0,'unexpected exam preparation external or storage attempt');}
    assert.equal(report.blockedMutation+report.blockedWebSockets+report.blockedMedia+report.errors,0,'unexpected runtime attempts');
   })(),["/uz/top-admission/imtihonlar/csca-math-physics/","/uz/top-admission/imtihonlar/csca-math-physics/mock/","/uz/top-admission/imtihonlar/mext-natural-a/","/uz/top-admission/imtihonlar/mext-natural-a/mock/","/uz/top-admission/imtihonlar/mbzuai-screening/","/uz/top-admission/imtihonlar/mbzuai-screening/mock/","/uz/top-admission/imtihonlar/esat-math-physics/","/uz/top-admission/imtihonlar/esat-math-physics/mock/"].includes(route)?40000:LIMIT);
   report.passed=true;
  }catch(e){report.failed=String(e?.code==='QA_DEADLINE'?'deadline':e?.message??e).slice(0,300);report.fatal=e?.code==='QA_DEADLINE';}
  finally{
   aborted=true;
   if(context)try{await bounded(context.close(),CLOSE_LIMIT);}catch{report.fatal=true;report.passed=false;report.failed='Uncertain context cleanup';}
  }
  reports.push(report);if(report.fatal)return {expected,passed:reports.filter(r=>r.passed).length,reports};
 }
 return {expected,passed:reports.filter(r=>r.passed).length,reports};
}
