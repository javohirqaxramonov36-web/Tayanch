import{n as e,t}from"./bandJadvali._NGGR4Kx.js";import{i as n,r}from"./readingMatn.De0RHqtC.js";import{t as i}from"./readingNatijaMatn.DCsLDZsL.js";import{t as a}from"./yol.BAvy2Wqf.js";import{i as o}from"./ball.DrKnfWAd.js";import{r as s,t as c}from"./band.B9Yb15Cf.js";import{i as l,n as u}from"./sxema.BYQJYRXF.js";import{i as d}from"./taymer.BQpNqSGE.js";import{t as f}from"./yollar.DbrhdnUi.js";var p={kanal:`https://t.me/tayanch_go`,guruh:``,azolar:null};function m(e){return e===`xato`||e===`javobsiz`?e:`hammasi`}function h(e){return e.togri?`togri`:e.berilgan?`xato`:`javobsiz`}function g(e,t){return t===`hammasi`?e:e.filter(e=>h(e)===t)}function _(e){let t=h(e);return`<span class="rn-holat ${t}"><span aria-hidden="true">${{togri:`✓`,xato:`×`,javobsiz:`–`}[t]}</span> ${i[t]}</span>`}function v(e,t=`hammasi`,n){let r=new URLSearchParams({urinish:e});return t!==`hammasi`&&r.set(`filtr`,t),n&&r.set(`qism`,String(n.passageTartib+1)),`${a(f.natija)}?${r}${n?`#rn-q-${n.number}`:``}`}function y(e,t,n){let r=new URLSearchParams({urinish:e,savol:String(t),filtr:n});return`${a(f.tahlil)}?${r}`}function b(e,t){if(!t?.quote.trim())return null;let n=e.paragraphs.find(e=>e.label===t.paragraph),r=n?.text.indexOf(t.quote)??-1;return!n||r===-1||n.text.indexOf(t.quote,r+1)!==-1?null:{label:n.label,oldin:n.text.slice(0,r),quote:t.quote,keyin:n.text.slice(r+t.quote.length)}}function x(e,t=!1){return`${n(e.oldin)}<mark${t?` data-rn-mark tabindex="-1"`:``}>${n(e.quote)}</mark>${n(e.keyin)}`}function S(e,t){return`<div class="rt-matn-ichi" lang="en"><h2>${n(e.title)}</h2>${e.paragraphs.map(e=>`<p class="rt-par"><b class="rt-par-harf">${n(e.label)}</b><span>${e.label===t?.label?x(t,!0):n(e.text)}</span></p>`).join(``)}</div>`}function C(e,t){let n=`${e} · ${t}-savol`,r=new URL(p.kanal);return r.searchParams.set(`text`,n),{href:r.toString(),draft:n}}function w(e,t){let r=g(t.baho.qatorlar,t.filtr),a=r.findIndex(e=>e.number===t.raqam),o=r[a],s=o&&t.test.passages[o.passageTartib];if(!o||!s)return null;let c=b(s,o.evidence),l=C(t.test.title,o.number),u=t.test.explanationLang===`uz`?`uz`:`en`,d=o.sizning?`<strong lang="en">${n(o.sizning)}</strong>`:`<strong>${i.javobsiz}</strong>`,f=(e,r,i=!1)=>{let a=`t-tugma ${i?`ielts-tugma--urgu`:`t-tugma--ikkinchi`}`,o=t.filtr===`xato`?r.replace(`savol`,`xato`):r;return e?`<a class="${a}" href="${n(y(t.id,e.number,t.filtr))}" data-tahlil-savol="${e.number}">${o}</a>`:`<button type="button" class="${a}" disabled>${o}</button>`};e.innerHTML=`
    ${t.ichida?`<a class="rn-tahlil-ortga" href="${n(v(t.id,t.filtr,o))}" data-tahlil-ortga>${i.natijaga}</a>`:``}
    <div class="rn-tahlil-panellar">
      <section class="rt-panel rn-passage" id="rn-passage" tabindex="0" aria-label="${i.matn}">
        ${S(s,c)}
        <a class="rn-passage-ortga" href="#rn-savol-h">Savolga qaytish</a>
      </section>
      <section class="rn-tafsilot" aria-labelledby="rn-savol-h">
        <div class="rn-karta rn-savol-karta">
          <h2 id="rn-savol-h" tabindex="-1"><span class="savol-raqam"><span class="ekranda-yoq">${i.savol} </span>${o.number}</span><span lang="en">${n(o.prompt)}</span></h2>
          <dl class="rn-ikkijavob">
            <div class="${h(o)}"><dt>${i.javobingiz}</dt><dd>${d}${_(o)}</dd></div>
            <div class="togri"><dt>${i.togriJavob}</dt><dd><strong lang="en">${n(o.togriJavob)}</strong></dd></div>
          </dl>
        </div>
        ${c?`<section class="rn-dalil" aria-labelledby="rn-dalil-h">
          <h3 id="rn-dalil-h">${i.dalil} · ${n(c.label)} paragraf</h3>
          <blockquote class="rn-karta" lang="en">${x(c)}</blockquote>
        </section>`:``}
        <a class="rn-toliq" href="#rn-passage">${i.matnda}</a>
        ${o.explanation?`<section class="rn-izoh-blok" aria-labelledby="rn-izoh-h">
          <h3 id="rn-izoh-h">${i.izoh}</h3>
          ${o.izohTekshirilgan?``:`<p class="rn-review">${i.izohTekshirilmagan}</p>`}
          <p lang="${u}">${n(o.explanation)}</p>
        </section>`:``}
        <div class="rn-xabar-ber">
          <a href="${n(l.href)}">${i.xabar}</a>
          <details><summary>${i.nusxalash}</summary>
            <p lang="uz">${n(l.draft)}</p>
            <button type="button" class="t-tugma t-tugma--ikkinchi" data-xabar-nusxa>Nusxalash</button>
            <span role="status" data-xabar-holat></span>
          </details>
        </div>
      </section>
    </div>
    <nav class="rn-tahlil-nav" aria-label="Savollar tahlili">${f(r[a-1],i.oldingi)}${f(r[a+1],i.keyingi,!0)}</nav>`;let p=e.querySelector(`#rn-passage`),m=matchMedia(`(min-width: 1024px)`),w=p.querySelector(`[data-rn-mark]`),T=()=>{w?w.scrollIntoView({block:`center`}):p.scrollTop=0};m.matches&&w&&requestAnimationFrame(T),e.querySelector(`.rn-toliq`)?.addEventListener(`click`,e=>{e.preventDefault(),p.setAttribute(`data-ochilgan`,``),m.matches?((w??p).focus({preventScroll:!0}),T()):(p.scrollIntoView({block:`start`}),(w??p).focus())}),e.querySelector(`.rn-passage-ortga`)?.addEventListener(`click`,t=>{t.preventDefault(),p.removeAttribute(`data-ochilgan`),e.querySelector(`#rn-savol-h`)?.focus()});let E=e.querySelector(`[data-xabar-holat]`);return e.querySelector(`[data-xabar-nusxa]`)?.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(l.draft),E.textContent=i.nusxalandi}catch{E.textContent=i.nusxalashXato}}),t.ichida&&(e.querySelector(`[data-tahlil-ortga]`)?.addEventListener(`click`,e=>{e.preventDefault(),t.ichida(null)}),e.querySelectorAll(`[data-tahlil-savol]`).forEach(e=>{e.addEventListener(`click`,n=>{n.preventDefault(),t.ichida(Number(e.dataset.tahlilSavol))})})),o}function T(e){return e===`hammasi`?i.tahlil:`${i.tahlil} · ${i[e]}`}function E(e){return e.type===`tfng`?`TFNG`:r[e.type]}var D=.65,O={tfng:{href:`/uz/ielts/mashq/tfng/`,nom:`TFNG mashqini boshlash`},"matching-headings":{href:`/uz/ielts/qollanma/reading/sarlavhalar/`,nom:`Matching headings mashqini boshlash`}},k=({togri:e,jami:t})=>t?e/t:0,A=[`hammasi`,`xato`,`javobsiz`],j=e=>`<span class="rn-chiziq" aria-hidden="true"><span style="--ulush:${Math.round(k(e)*100)}%"></span></span>`;function M(e,t){return t?.jami===40&&u(e)}function N(e,t,n){return{...e,raw:n?.raw??null,band:n&&M(t,n)?s(n.raw):null,perTypeStats:n?.perTypeStats??{}}}function P(e){return Object.entries(e).filter(([e,t])=>t.jami>0&&k(t)<D&&O[e]).sort((e,t)=>k(e[1])-k(t[1])).slice(0,2).map(([e])=>({type:e,...O[e]}))}function F(){let r=e.filter(e=>e.rasmiyNuqta).toReversed().map(e=>`${e.dan} → ${c(e.band,i.bandPast)}`).join(`, `);return`<dialog class="rt-dialog rn-band-dialog" aria-labelledby="rn-band-h">
    <div class="rn-dialog-ichi">
      <h2 id="rn-band-h">${i.bandHisobi}</h2>
      <p><strong>${i.rasmiyNuqta}:</strong> ${r}.</p>
      <p>Quyidagi oraliqlar Tayanch taxmini. Kerakli ball test variantiga qarab o‘zgarishi mumkin.</p>
      <p><a href="${n(t)}">${i.bandManba}</a></p>
      <table class="rn-band-jadval"><caption class="ekranda-yoq">Academic Reading taxminiy band jadvali</caption>
        <thead><tr><th scope="col">To‘g‘ri javoblar</th><th scope="col">Band</th></tr></thead>
        <tbody>${e.map(e=>`<tr><td>${e.dan}–${e.gacha}</td><td>${c(e.band,i.bandPast)}</td></tr>`).join(``)}</tbody>
      </table>
      <form method="dialog"><button class="t-tugma t-tugma--ikkinchi" autofocus>${i.yopish}</button></form>
    </div>
  </dialog>`}function I(e,t){let{test:s,urinish:u}=t,f=t.baho===void 0?o(s,u.answers):t.baho;if(!f){e.innerHTML=`<p class="rn-bosh-xabar">${i.kalitYoq}</p>${t.saqlanmagan?`<p class="rn-xabar">${i.saqlanmadi}</p>`:``}`;return}let p=N(u,s,f),m=Date.parse(u.finishedAt)-Date.parse(u.startedAt),h=d(Math.max(0,Number.isFinite(m)?m:0)),v=M(s,f),b=P(f.perTypeStats),x=f.jami-f.raw-f.javobsiz,S=g(f.qatorlar,`xato`)[0],C=S?y(u.id,S.number,`xato`):``,T=(e,t=b)=>t.map((t,r)=>`<a class="t-tugma ${e&&r===0?`ielts-tugma--urgu`:`t-tugma--ikkinchi`}" href="${n(a(t.href))}">${n(t.nom)}</a>`).join(``),O=e=>S?`<a href="${n(C)}" class="t-tugma ${e?`ielts-tugma--urgu`:`t-tugma--ikkinchi`}" data-rn-xato="${S.number}">${i.xatolar}</a>`:``;e.innerHTML=`
  <div class="rn-tarkib">
    ${t.avto?`<p class="rn-xabar">${i.vaqtTugadi}</p>`:``}
    <div class="rn-yuqori">
      <section class="rn-karta rn-band" aria-label="${v?`Taxminiy band`:i.javoblar}">
        ${v?`<p class="rn-ustki">${i.taxminiy} BAND</p>`:``}
        <p class="rn-band-son">${v?`<strong>${c(p.band,i.bandPast)}</strong>`:``}<span>${f.raw} / ${f.jami} to‘g‘ri</span></p>
        ${v?`<p class="rn-band-izoh">${i.bandIzoh} <a href="#rn-band-h" aria-haspopup="dialog" data-rn-band>${i.bandHisobi}</a></p>`:``}
        ${l(s)?``:`<p class="rn-review">${i.kalitTekshirilmagan}</p>`}
      </section>
      <div class="rn-qismlar" role="group" aria-label="Matn qismlari">
        ${f.passageStat.map((e,t)=>`<button class="rn-karta rn-qism" type="button" aria-pressed="false" data-rn-qism="${t}">
          <span class="rn-ustki">Part ${t+1}</span><strong>${e.togri} / ${e.jami}</strong>${j(e)}
        </button>`).join(``)}
      </div>
      <div class="rn-vaqt">
        <dl><div><dt>${i.vaqt}</dt><dd>${h} <span>/ ${d(s.durationMinutes*6e4)}</span></dd></div>
          <div><dt>${i.xato}</dt><dd>${x}</dd></div><div><dt>${i.javobsiz}</dt><dd>${f.javobsiz}</dd></div></dl>
        <p>${t.saqlanmagan?i.saqlanmadi:i.saqlandi}</p>
      </div>
    </div>
    <div class="rn-orta${b.length||S?``:` rn-yakka`}">
      <section class="rn-karta rn-stat" aria-labelledby="rn-tur-h">
        <h2 id="rn-tur-h">${i.turStat}</h2>
        <ul class="rn-turlar">
        ${Object.entries(f.perTypeStats).filter(([,e])=>e.jami>0).map(([e,t])=>`<li><span class="nom" lang="en">${n(r[e])}</span>${j(t)}<span class="son">${t.togri} / ${t.jami}</span>
          ${k(t)<D?`<span class="rn-zaif"><span aria-hidden="true">✕</span> ${i.zaif}</span>`:`<span class="rn-kuchli"><span aria-hidden="true">✓</span> ${i.kuchli}</span>`}</li>`).join(``)}
        </ul>
      </section>
      ${b.length||S?`<section class="rn-karta rn-keyingi" aria-labelledby="rn-qadam-h"><h2 id="rn-qadam-h">${i.qadam}</h2>
        ${b.length?`<p>${b.map(e=>`<strong lang="en">${n(r[e.type])}</strong>`).join(` va `)} bo‘yicha mashq qiling.</p>`:``}
        <div class="rn-qadam-amal">${T(!0)}${O(b.length===0)}</div>
        ${b.length>1?`<div class="rn-qadam-qoshimcha">${T(!1,b.slice(1))}</div>`:``}
      </section>`:``}
    </div>
    <section class="rn-jadval-oram" aria-labelledby="rn-jadval-h">
      <div class="rn-jadval-bosh"><h2 id="rn-jadval-h"></h2>
        <div class="rn-filtr" role="group" aria-label="${i.filtr}">
          ${A.map(e=>`<button type="button" data-rn-filtr="${e}" aria-pressed="false">${i[e]}</button>`).join(``)}
        </div>
      </div>
      <table class="rn-jadval" aria-labelledby="rn-jadval-h">
        <thead><tr><th scope="col">#</th><th scope="col" class="rn-jadval-tur">${i.tur}</th><th scope="col">${i.javobingiz}</th><th scope="col">${i.togriJavob}</th><th scope="col" class="rn-jadval-holat">${i.nomi}</th><th scope="col"><span class="ekranda-yoq">${i.tahlil}</span></th></tr></thead>
        <tbody></tbody>
      </table>
      <p class="rn-bosh-xabar" data-rn-bosh hidden>${i.filtrBosh}</p>
      <p class="ekranda-yoq" role="status" data-rn-son></p>
    </section>
    ${b.length||S?`<div class="rn-mobil-amal">${O(!0)}${T(!S,b.slice(0,1))}</div>`:``}
    ${v?F():``}
  </div>
  ${t.saqlanmagan?`<div class="rn-tahlil-sahifa rn-inline" data-rn-inline hidden></div>`:``}`;let I=e.querySelector(`#rn-jadval-h`),L=e.querySelector(`.rn-jadval`),R=L.tBodies[0],z=e.querySelector(`[data-rn-bosh]`),B=e.querySelector(`[data-rn-son]`),V=[...e.querySelectorAll(`[data-rn-qism]`)],H=[...e.querySelectorAll(`[data-rn-filtr]`)],U=t.qism!==void 0&&Number.isSafeInteger(t.qism)&&t.qism>=0&&t.qism<f.passageStat.length?t.qism:0,W=t.filtr??`hammasi`;function G(e=!1){let t=f.qatorlar.filter(e=>e.passageTartib===U),r=g(t,W);I.textContent=`${i.javoblar} · Part ${U+1}`,V.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===U))),H.forEach((e,n)=>{let r=A[n];e.textContent=`${i[r]} · ${g(t,r).length}`,e.setAttribute(`aria-pressed`,String(r===W))}),R.innerHTML=r.map(e=>`<tr id="rn-q-${e.number}"><th scope="row">${e.number}</th><td class="rn-jadval-tur" lang="en">${n(E(e))}</td>
      <td>${e.sizning?`<span lang="en">${n(e.sizning)}</span>`:`<span aria-label="Javobsiz">—</span>`}<span class="rn-jadval-mobil">${_(e)}</span></td>
      <td lang="en">${n(e.togriJavob)}</td><td class="rn-jadval-holat">${_(e)}</td>
      <td><a href="${n(y(u.id,e.number,W))}" aria-label="${i.tahlil}, ${e.number}-savol" data-rn-savol="${e.number}">${i.tahlil}</a></td></tr>`).join(``),L.hidden=r.length===0,z.hidden=r.length>0,e&&(B.textContent=`${r.length} ta javob`)}if(G(),V.forEach((e,t)=>e.addEventListener(`click`,()=>{U=t,G(!0)})),H.forEach((e,t)=>e.addEventListener(`click`,()=>{W=A[t],G(!0)})),location.hash.startsWith(`#rn-q-`)&&!t.saqlanmagan){let e=document.getElementById(location.hash.slice(1));requestAnimationFrame(()=>e?.querySelector(`a`)?.focus())}let K=e.querySelector(`[data-rn-band]`),q=e.querySelector(`.rn-band-dialog`);K&&q&&(K.addEventListener(`click`,e=>{e.preventDefault(),q.showModal()}),q.addEventListener(`close`,()=>K.focus()));let J=e.querySelector(`[data-rn-inline]`);if(J){let t=e.querySelector(`.rn-tarkib`),n=null,r=`hammasi`,i=e=>{e===null?(J.hidden=!0,t.hidden=!1,n?.focus()):(J.hidden=!1,t.hidden=!0,w(J,{id:u.id,test:s,baho:f,filtr:r,raqam:e,ichida:i}),J.querySelector(`#rn-savol-h`)?.focus())};t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rn-savol], [data-rn-xato]`);t&&(e.preventDefault(),n=t,r=t.dataset.rnXato?`xato`:W,i(Number(t.dataset.rnXato??t.dataset.rnSavol)))})}}export{g as a,E as c,m as i,T as l,N as n,v as o,w as r,S as s,I as t};