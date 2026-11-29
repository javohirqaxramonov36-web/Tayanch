import{i as e,r as t,t as n}from"./readingMatn.De0RHqtC.js";import{t as r}from"./yol.BAvy2Wqf.js";import{r as i,t as a}from"./ball.CgGnN21u.js";import{t as o}from"./band.CgVGdWtc.js";import{t as s}from"./sxema.B23nlxEA.js";import{r as c}from"./urinish.DKUQ2-t7.js";import{t as l}from"./yollar.Bn35tUMr.js";var u=(e,t=16)=>`<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,d={togri:u(`<path d="M5 12l5 5L20 7"/>`),xato:u(`<path d="M6 6l12 12M18 6L6 18"/>`),bosh:u(`<path d="M5 12h14"/>`),ok:u(`<path d="M6 9l6 6 6-6"/>`,18),ong:u(`<path d="M9 6l6 6-6 6"/>`,20),yop:u(`<path d="M6 6l12 12M18 6L6 18"/>`,20)};function f(e){let t=new Date(e.finishedAt).getTime()-new Date(e.startedAt).getTime();return Number.isFinite(t)?Math.max(1,Math.round(t/6e4)):0}function p(e){return e.togri?`<span class="rn-holat togri">${d.togri}${n.holatTogri}</span>`:e.berilgan?`<span class="rn-holat xato">${d.xato}${n.holatXato}</span>`:`<span class="rn-holat bosh">${d.bosh}${n.holatBosh}</span>`}function m(r,i){let a=r.berilgan&&r.sizning?`<span lang="en">${e(r.sizning)}</span>`:n.javobsiz;return`<li data-togri="${r.togri?`1`:`0`}"><details>
<summary><span class="savol-raqam">${r.number}</span>${p(r)}<span class="rn-tur">${e(t[r.type])}</span><span class="rn-ok">${d.ok}</span></summary>
<div class="rn-tana">
<p class="rn-prompt" lang="en">${e(r.prompt)}</p>
<dl>
<div><dt>${n.sizning}</dt><dd>${a}</dd></div>
<div><dt>${n.togriJavob}</dt><dd><span lang="en">${e(r.togriJavob)}</span></dd></div>
<div><dt>${n.tushuntirish}</dt><dd><span lang="${i}">${e(r.explanation)}</span></dd></div>
${r.evidence?`<div><dt>${n.dalil} (${e(n.paragraf(r.evidence.paragraph))})</dt><dd><blockquote lang="en">${e(r.evidence.quote)}</blockquote><button type="button" class="t-tugma t-tugma--ikkinchi" data-kor="${r.number}">${n.matndaKor}</button></dd></div>`:`<div><dt>${n.dalil}</dt><dd>${n.dalilYoq}</dd></div>`}
</dl>
</div>
</details></li>`}function h(r,a){let o=[],s=i(r.perTypeStats),c=s?r.perTypeStats[s.type]:void 0;return s&&c&&s.ulush<1&&o.push(n.tahlilZaif(t[s.type],c.togri,c.jami)),s&&s.ulush>=1?o.push(n.tahlilXatoYoq):s&&s.ulush>=.6&&o.push(n.tahlilYaxshi),a&&(a.javobsiz>0&&o.push(n.tahlilJavobsiz(a.javobsiz)),a.passageStat.length>1&&a.passageStat.forEach((e,t)=>o.push(n.tahlilPassage(t+1,e.togri,e.jami)))),`<ul class="rn-tahlil">${o.map(t=>`<li>${e(t)}</li>`).join(``)}</ul>`}function g(i,u){let{urinish:p,test:g}=u,_=g?a(g,p.answers):null,v=Object.values(p.perTypeStats).reduce((e,t)=>e+(t?.jami??0),0)||(_?.jami??0),y=o(p.band,n.bandPast),b=f(p),x=c(p.perTypeStats),S=r(l.boshlash),C=[u.avto?n.avtoYakun:``,u.saqlanmagan?n.natijaSaqlanmadi:``,g?``:u.testHolat===`xato`?n.testXato:n.testTopilmadi].filter(Boolean),w=s.filter(e=>(p.perTypeStats[e]?.jami??0)>0).map(r=>{let i=p.perTypeStats[r],a=Math.round(i.togri/i.jami*100);return`<li><span class="nom">${e(t[r])}</span><span class="son">${e(n.ulush(i.togri,i.jami))} · ${a}%</span><span class="rn-chiziq" aria-hidden="true"><span style="--ulush:${a}%"></span></span></li>`}).join(``);if(i.innerHTML=`
<section aria-labelledby="rn-xulosa-h">
<h2 id="rn-xulosa-h" class="ekranda-yoq">${n.natijaSarlavha}</h2>
${g?`<p class="rn-test" lang="en">${e(g.title)}</p>`:``}
${C.map(t=>`<p class="rn-xabar">${e(t)}</p>`).join(``)}
<dl class="rn-raqamlar">
<div><dt>${n.xomBall}</dt><dd>${p.raw}<small> / ${v}</small></dd></div>
<div><dt>${n.taxminiyBand}</dt><dd${p.band===null?` class="kichik"`:``}>${e(y)}</dd></div>
<div><dt>${n.sarflangan}</dt><dd class="kichik">${e(n.daqiqa(b))}</dd></div>
</dl>
<p class="rn-izoh">${e(n.bandIzoh)}</p>
</section>
<section aria-labelledby="rn-tur-h"><h2 id="rn-tur-h">${n.turlar}</h2><ul class="rn-turlar">${w}</ul></section>
<section aria-labelledby="rn-tahlil-h"><h2 id="rn-tahlil-h">${n.tahlil}</h2>${h(p,_)}</section>
<section aria-labelledby="rn-qadam-h"><h2 id="rn-qadam-h">${n.keyingiQadam}</h2>
<a class="rn-qadam" href="${e(r(x.manzil))}"><strong>${e(x.sarlavha)}</strong><span>${e(x.izoh)}</span>${d.ong}</a>
${x.zaifTur?`<div class="rn-amal"><a class="tugma tugma-ikkinchi" href="${e(S)}">${n.yangiTest}</a></div>`:``}
</section>
${_?`<section aria-labelledby="rn-savol-h"><h2 id="rn-savol-h">${n.savollar}</h2>
<div class="rn-filtr" role="group" aria-label="${e(n.filtr)}"><button type="button" data-filtr="hammasi" aria-pressed="true">${n.filtrHammasi}</button><button type="button" data-filtr="xato" aria-pressed="false">${n.filtrXato}</button></div>
<ol class="rn-savollar">${_.qatorlar.map(e=>m(e,g?.explanationLang??`en`)).join(``)}</ol>
<p class="rn-bosh-xabar" data-xato-yoq hidden>${n.xatoQolmadi}</p>
</section>
<dialog class="rt-dialog rn-matn" aria-labelledby="rn-matn-h">
<div class="rn-matn-bosh"><h2 id="rn-matn-h" lang="en"></h2><button type="button" class="rn-matn-yop" aria-label="${e(n.yopish)}">${d.yop}</button></div>
<div class="rn-matn-ichi"></div>
</dialog>`:``}`,!_||!g)return;let T=i.querySelector(`.rn-savollar`),E=i.querySelector(`[data-xato-yoq]`),D=[...i.querySelectorAll(`[data-filtr]`)];D.forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.filtr===`xato`;D.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e)));let n=0;T.querySelectorAll(`:scope > li`).forEach(e=>{e.hidden=t&&e.dataset.togri===`1`,e.hidden||(n+=1)}),T.hidden=n===0,E.hidden=n!==0}));let O=i.querySelector(`.rn-matn`),k=O.querySelector(`#rn-matn-h`),A=O.querySelector(`.rn-matn-ichi`),j=null,M=()=>{O.open&&O.close(),j?.focus(),j=null};O.querySelector(`.rn-matn-yop`).addEventListener(`click`,M),O.addEventListener(`click`,e=>{e.target===O&&M()}),T.addEventListener(`click`,t=>{let n=t.target.closest(`[data-kor]`);if(!n)return;let r=_.qatorlar.find(e=>String(e.number)===n.dataset.kor),i=r?g.passages[r.passageTartib]:void 0;if(!r||!i||!r.evidence)return;let a=r.evidence;k.textContent=i.title,A.innerHTML=i.paragraphs.map(t=>{let n=e(t.text),r=t.label===a.paragraph?t.text.indexOf(a.quote):-1;return r>=0&&(n=`${e(t.text.slice(0,r))}<mark tabindex="-1">${e(a.quote)}</mark>${e(t.text.slice(r+a.quote.length))}`),`<p class="rt-par" lang="en"><b class="rt-par-harf">${e(t.label)}</b><span>${n}</span></p>`}).join(``),j=n,O.showModal();let o=A.querySelector(`mark`);o&&(o.focus({preventScroll:!0}),o.scrollIntoView({block:`center`}))})}export{g as t};