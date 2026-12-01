import{a as e,i as t,r as n,t as r}from"./band.DnkHgR8Q.js";import{i,r as a}from"./readingMatn.De0RHqtC.js";import{t as o}from"./readingNatijaMatn.DCsLDZsL.js";import{t as s}from"./yol.BAvy2Wqf.js";import{i as c}from"./ball.DrKnfWAd.js";import{i as l,n as u}from"./sxema.BYQJYRXF.js";import{i as d}from"./taymer.BQpNqSGE.js";import{t as f}from"./yollar.DbrhdnUi.js";var p={kanal:`https://t.me/tayanch_go`,guruh:``,azolar:null};function m(e){return e===`xato`||e===`javobsiz`?e:`hammasi`}function h(e){return e.togri?`togri`:e.berilgan?`xato`:`javobsiz`}function g(e,t){return t===`hammasi`?e:e.filter(e=>h(e)===t)}function _(e){let t=h(e);return`<span class="rn-holat ${t}"><span aria-hidden="true">${{togri:`✓`,xato:`×`,javobsiz:`–`}[t]}</span> ${o[t]}</span>`}function v(e,t=`hammasi`,n){let r=new URLSearchParams({urinish:e});return t!==`hammasi`&&r.set(`filtr`,t),n&&r.set(`qism`,String(n.passageTartib+1)),`${s(f.natija)}?${r}${n?`#rn-q-${n.number}`:``}`}function y(e,t,n){let r=new URLSearchParams({urinish:e,savol:String(t),filtr:n});return`${s(f.tahlil)}?${r}`}function b(e,t){if(!t?.quote.trim())return null;let n=e.paragraphs.find(e=>e.label===t.paragraph),r=n?.text.indexOf(t.quote)??-1;return!n||r===-1||n.text.indexOf(t.quote,r+1)!==-1?null:{label:n.label,oldin:n.text.slice(0,r),quote:t.quote,keyin:n.text.slice(r+t.quote.length)}}function x(e,t=!1){return`${i(e.oldin)}<mark${t?` data-rn-mark tabindex="-1"`:``}>${i(e.quote)}</mark>${i(e.keyin)}`}function S(e,t){return`<div class="rt-matn-ichi" lang="en"><h2>${i(e.title)}</h2>${e.paragraphs.map(e=>`<p class="rt-par"><b class="rt-par-harf">${i(e.label)}</b><span>${e.label===t?.label?x(t,!0):i(e.text)}</span></p>`).join(``)}</div>`}function C(e,t){let n=`${e} · ${t}-savol`,r=new URL(p.kanal);return r.searchParams.set(`text`,n),{href:r.toString(),draft:n}}function w(e,t){let n=g(t.baho.qatorlar,t.filtr),r=n.findIndex(e=>e.number===t.raqam),a=n[r],s=a&&t.test.passages[a.passageTartib];if(!a||!s)return null;let c=b(s,a.evidence),l=C(t.test.title,a.number),u=t.test.explanationLang===`uz`?`uz`:`en`,d=a.sizning?`<strong lang="en">${i(a.sizning)}</strong>`:`<strong>${o.javobsiz}</strong>`,f=(e,n,r=!1)=>{let a=`t-tugma ${r?`ielts-tugma--urgu`:`t-tugma--ikkinchi`}`,o=t.filtr===`xato`?n.replace(`savol`,`xato`):n;return e?`<a class="${a}" href="${i(y(t.id,e.number,t.filtr))}" data-tahlil-savol="${e.number}">${o}</a>`:`<button type="button" class="${a}" disabled>${o}</button>`};e.innerHTML=`
    ${t.ichida?`<a class="rn-tahlil-ortga" href="${i(v(t.id,t.filtr,a))}" data-tahlil-ortga>${o.natijaga}</a>`:``}
    <div class="rn-tahlil-panellar">
      <section class="rt-panel rn-passage" id="rn-passage" tabindex="0" aria-label="${o.matn}">
        ${S(s,c)}
        <a class="rn-passage-ortga" href="#rn-savol-h">Savolga qaytish</a>
      </section>
      <section class="rn-tafsilot" aria-labelledby="rn-savol-h">
        <div class="rn-karta rn-savol-karta">
          <h2 id="rn-savol-h" tabindex="-1"><span class="savol-raqam"><span class="ekranda-yoq">${o.savol} </span>${a.number}</span><span lang="en">${i(a.prompt)}</span></h2>
          <dl class="rn-ikkijavob">
            <div class="${h(a)}"><dt>${o.javobingiz}</dt><dd>${d}${_(a)}</dd></div>
            <div class="togri"><dt>${o.togriJavob}</dt><dd><strong lang="en">${i(a.togriJavob)}</strong></dd></div>
          </dl>
        </div>
        ${c?`<section class="rn-dalil" aria-labelledby="rn-dalil-h">
          <h3 id="rn-dalil-h">${o.dalil} · ${i(c.label)} paragraf</h3>
          <blockquote class="rn-karta" lang="en">${x(c)}</blockquote>
        </section>`:``}
        <a class="rn-toliq" href="#rn-passage">${o.matnda}</a>
        ${a.explanation?`<section class="rn-izoh-blok" aria-labelledby="rn-izoh-h">
          <h3 id="rn-izoh-h">${o.izoh}</h3>
          ${a.izohTekshirilgan?``:`<p class="rn-review">${o.izohTekshirilmagan}</p>`}
          <p lang="${u}">${i(a.explanation)}</p>
        </section>`:``}
        <div class="rn-xabar-ber">
          <a href="${i(l.href)}">${o.xabar}</a>
          <details><summary>${o.nusxalash}</summary>
            <p lang="uz">${i(l.draft)}</p>
            <button type="button" class="t-tugma t-tugma--ikkinchi" data-xabar-nusxa>Nusxalash</button>
            <span role="status" data-xabar-holat></span>
          </details>
        </div>
      </section>
    </div>
    <nav class="rn-tahlil-nav" aria-label="Savollar tahlili">${f(n[r-1],o.oldingi)}${f(n[r+1],o.keyingi,!0)}</nav>`;let p=e.querySelector(`#rn-passage`),m=matchMedia(`(min-width: 1024px)`),w=p.querySelector(`[data-rn-mark]`),T=()=>{w?w.scrollIntoView({block:`center`}):p.scrollTop=0};m.matches&&w&&requestAnimationFrame(T),e.querySelector(`.rn-toliq`)?.addEventListener(`click`,e=>{e.preventDefault(),p.setAttribute(`data-ochilgan`,``),m.matches?((w??p).focus({preventScroll:!0}),T()):(p.scrollIntoView({block:`start`}),(w??p).focus())}),e.querySelector(`.rn-passage-ortga`)?.addEventListener(`click`,t=>{t.preventDefault(),p.removeAttribute(`data-ochilgan`),e.querySelector(`#rn-savol-h`)?.focus()});let E=e.querySelector(`[data-xabar-holat]`);return e.querySelector(`[data-xabar-nusxa]`)?.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(l.draft),E.textContent=o.nusxalandi}catch{E.textContent=o.nusxalashXato}}),t.ichida&&(e.querySelector(`[data-tahlil-ortga]`)?.addEventListener(`click`,e=>{e.preventDefault(),t.ichida(null)}),e.querySelectorAll(`[data-tahlil-savol]`).forEach(e=>{e.addEventListener(`click`,n=>{n.preventDefault(),t.ichida(Number(e.dataset.tahlilSavol))})})),a}function T(e){return e===`hammasi`?o.tahlil:`${o.tahlil} · ${o[e]}`}function E(e){return e.type===`tfng`?`TFNG`:a[e.type]}var D=.65,O={tfng:{href:`/uz/ielts/mashq/tfng/`,nom:`TFNG mashqini boshlash`},"matching-headings":{href:`/uz/ielts/qollanma/reading/sarlavhalar/`,nom:`Matching headings mashqini boshlash`}},k=({togri:e,jami:t})=>t?e/t:0,A=[`hammasi`,`xato`,`javobsiz`],j=e=>`<span class="rn-chiziq" aria-hidden="true"><span style="--ulush:${Math.round(k(e)*100)}%"></span></span>`;function M(e,t){return t?.jami===40&&u(e)}function N(e,t,r){return{...e,raw:r?.raw??null,band:r&&M(t,r)?n(r.raw):null,perTypeStats:r?.perTypeStats??{}}}function P(e){return Object.entries(e).filter(([e,t])=>t.jami>0&&k(t)<D&&O[e]).sort((e,t)=>k(e[1])-k(t[1])).slice(0,2).map(([e])=>({type:e,...O[e]}))}function F(){let n=e.filter(e=>e.rasmiyNuqta).toReversed().map(e=>`${e.dan} → ${r(e.band,o.bandPast)}`).join(`, `);return`<dialog class="rt-dialog rn-band-dialog" aria-labelledby="rn-band-h">
    <div class="rn-dialog-ichi">
      <h2 id="rn-band-h">${o.bandHisobi}</h2>
      <p><strong>${o.rasmiyNuqta}:</strong> ${n}.</p>
      <p>Quyidagi oraliqlar Tayanch taxmini. Kerakli ball test variantiga qarab o‘zgarishi mumkin.</p>
      <p><a href="${i(t)}">${o.bandManba}</a></p>
      <table class="rn-band-jadval"><caption class="ekranda-yoq">Academic Reading taxminiy band jadvali</caption>
        <thead><tr><th scope="col">To‘g‘ri javoblar</th><th scope="col">Band</th></tr></thead>
        <tbody>${e.map(e=>`<tr><td>${e.dan}–${e.gacha}</td><td>${r(e.band,o.bandPast)}</td></tr>`).join(``)}</tbody>
      </table>
      <form method="dialog"><button class="t-tugma t-tugma--ikkinchi" autofocus>${o.yopish}</button></form>
    </div>
  </dialog>`}function I(e,t){let{test:n,urinish:u}=t,f=t.baho===void 0?c(n,u.answers):t.baho;if(!f){e.innerHTML=`<p class="rn-bosh-xabar">${o.kalitYoq}</p>${t.saqlanmagan?`<p class="rn-xabar">${o.saqlanmadi}</p>`:``}`;return}let p=N(u,n,f),m=Date.parse(u.finishedAt)-Date.parse(u.startedAt),h=d(Math.max(0,Number.isFinite(m)?m:0)),v=M(n,f),b=P(f.perTypeStats),x=f.jami-f.raw-f.javobsiz,S=g(f.qatorlar,`xato`)[0],C=S?y(u.id,S.number,`xato`):``,T=(e,t=b)=>t.map((t,n)=>`<a class="t-tugma ${e&&n===0?`ielts-tugma--urgu`:`t-tugma--ikkinchi`}" href="${i(s(t.href))}">${i(t.nom)}</a>`).join(``),O=e=>S?`<a href="${i(C)}" class="t-tugma ${e?`ielts-tugma--urgu`:`t-tugma--ikkinchi`}" data-rn-xato="${S.number}">${o.xatolar}</a>`:``;e.innerHTML=`
  <div class="rn-tarkib">
    ${t.avto?`<p class="rn-xabar">${o.vaqtTugadi}</p>`:``}
    <div class="rn-yuqori">
      <section class="rn-karta rn-band" aria-label="${v?`Taxminiy band`:o.javoblar}">
        ${v?`<p class="rn-ustki">${o.taxminiy} BAND</p>`:``}
        <p class="rn-band-son">${v?`<strong>${r(p.band,o.bandPast)}</strong>`:``}<span>${f.raw} / ${f.jami} to‘g‘ri</span></p>
        ${v?`<p class="rn-band-izoh">${o.bandIzoh} <a href="#rn-band-h" aria-haspopup="dialog" data-rn-band>${o.bandHisobi}</a></p>`:``}
        ${l(n)?``:`<p class="rn-review">${o.kalitTekshirilmagan}</p>`}
      </section>
      <div class="rn-qismlar" role="group" aria-label="Matn qismlari">
        ${f.passageStat.map((e,t)=>`<button class="rn-karta rn-qism" type="button" aria-pressed="false" data-rn-qism="${t}">
          <span class="rn-ustki">Part ${t+1}</span><strong>${e.togri} / ${e.jami}</strong>${j(e)}
        </button>`).join(``)}
      </div>
      <div class="rn-vaqt">
        <dl><div><dt>${o.vaqt}</dt><dd>${h} <span>/ ${d(n.durationMinutes*6e4)}</span></dd></div>
          <div><dt>${o.xato}</dt><dd>${x}</dd></div><div><dt>${o.javobsiz}</dt><dd>${f.javobsiz}</dd></div></dl>
        <p>${t.saqlanmagan?o.saqlanmadi:o.saqlandi}</p>
      </div>
    </div>
    <div class="rn-orta${b.length||S?``:` rn-yakka`}">
      <section class="rn-karta rn-stat" aria-labelledby="rn-tur-h">
        <h2 id="rn-tur-h">${o.turStat}</h2>
        <ul class="rn-turlar">
        ${Object.entries(f.perTypeStats).filter(([,e])=>e.jami>0).map(([e,t])=>`<li><span class="nom" lang="en">${i(a[e])}</span>${j(t)}<span class="son">${t.togri} / ${t.jami}</span>
          ${k(t)<D?`<span class="rn-zaif"><span aria-hidden="true">✕</span> ${o.zaif}</span>`:`<span class="rn-kuchli"><span aria-hidden="true">✓</span> ${o.kuchli}</span>`}</li>`).join(``)}
        </ul>
      </section>
      ${b.length||S?`<section class="rn-karta rn-keyingi" aria-labelledby="rn-qadam-h"><h2 id="rn-qadam-h">${o.qadam}</h2>
        ${b.length?`<p>${b.map(e=>`<strong lang="en">${i(a[e.type])}</strong>`).join(` va `)} bo‘yicha mashq qiling.</p>`:``}
        <div class="rn-qadam-amal">${T(!0)}${O(b.length===0)}</div>
        ${b.length>1?`<div class="rn-qadam-qoshimcha">${T(!1,b.slice(1))}</div>`:``}
      </section>`:``}
    </div>
    <section class="rn-jadval-oram" aria-labelledby="rn-jadval-h">
      <div class="rn-jadval-bosh"><h2 id="rn-jadval-h"></h2>
        <div class="rn-filtr" role="group" aria-label="${o.filtr}">
          ${A.map(e=>`<button type="button" data-rn-filtr="${e}" aria-pressed="false">${o[e]}</button>`).join(``)}
        </div>
      </div>
      <table class="rn-jadval" aria-labelledby="rn-jadval-h">
        <thead><tr><th scope="col">#</th><th scope="col" class="rn-jadval-tur">${o.tur}</th><th scope="col">${o.javobingiz}</th><th scope="col">${o.togriJavob}</th><th scope="col" class="rn-jadval-holat">${o.nomi}</th><th scope="col"><span class="ekranda-yoq">${o.tahlil}</span></th></tr></thead>
        <tbody></tbody>
      </table>
      <p class="rn-bosh-xabar" data-rn-bosh hidden>${o.filtrBosh}</p>
      <p class="ekranda-yoq" role="status" data-rn-son></p>
    </section>
    ${b.length||S?`<div class="rn-mobil-amal">${O(!0)}${T(!S,b.slice(0,1))}</div>`:``}
    ${v?F():``}
  </div>
  ${t.saqlanmagan?`<div class="rn-tahlil-sahifa rn-inline" data-rn-inline hidden></div>`:``}`;let I=e.querySelector(`#rn-jadval-h`),L=e.querySelector(`.rn-jadval`),R=L.tBodies[0],z=e.querySelector(`[data-rn-bosh]`),B=e.querySelector(`[data-rn-son]`),V=[...e.querySelectorAll(`[data-rn-qism]`)],H=[...e.querySelectorAll(`[data-rn-filtr]`)],U=t.qism!==void 0&&Number.isSafeInteger(t.qism)&&t.qism>=0&&t.qism<f.passageStat.length?t.qism:0,W=t.filtr??`hammasi`;function G(e=!1){let t=f.qatorlar.filter(e=>e.passageTartib===U),n=g(t,W);I.textContent=`${o.javoblar} · Part ${U+1}`,V.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===U))),H.forEach((e,n)=>{let r=A[n];e.textContent=`${o[r]} · ${g(t,r).length}`,e.setAttribute(`aria-pressed`,String(r===W))}),R.innerHTML=n.map(e=>`<tr id="rn-q-${e.number}"><th scope="row">${e.number}</th><td class="rn-jadval-tur" lang="en">${i(E(e))}</td>
      <td>${e.sizning?`<span lang="en">${i(e.sizning)}</span>`:`<span aria-label="Javobsiz">—</span>`}<span class="rn-jadval-mobil">${_(e)}</span></td>
      <td lang="en">${i(e.togriJavob)}</td><td class="rn-jadval-holat">${_(e)}</td>
      <td><a href="${i(y(u.id,e.number,W))}" aria-label="${o.tahlil}, ${e.number}-savol" data-rn-savol="${e.number}">${o.tahlil}</a></td></tr>`).join(``),L.hidden=n.length===0,z.hidden=n.length>0,e&&(B.textContent=`${n.length} ta javob`)}if(G(),V.forEach((e,t)=>e.addEventListener(`click`,()=>{U=t,G(!0)})),H.forEach((e,t)=>e.addEventListener(`click`,()=>{W=A[t],G(!0)})),location.hash.startsWith(`#rn-q-`)&&!t.saqlanmagan){let e=document.getElementById(location.hash.slice(1));requestAnimationFrame(()=>e?.querySelector(`a`)?.focus())}let K=e.querySelector(`[data-rn-band]`),q=e.querySelector(`.rn-band-dialog`);K&&q&&(K.addEventListener(`click`,e=>{e.preventDefault(),q.showModal()}),q.addEventListener(`close`,()=>K.focus()));let J=e.querySelector(`[data-rn-inline]`);if(J){let t=e.querySelector(`.rn-tarkib`),r=null,i=`hammasi`,a=e=>{e===null?(J.hidden=!0,t.hidden=!1,r?.focus()):(J.hidden=!1,t.hidden=!0,w(J,{id:u.id,test:n,baho:f,filtr:i,raqam:e,ichida:a}),J.querySelector(`#rn-savol-h`)?.focus())};t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rn-savol], [data-rn-xato]`);t&&(e.preventDefault(),r=t,i=t.dataset.rnXato?`xato`:W,a(Number(t.dataset.rnXato??t.dataset.rnSavol)))})}}export{g as a,E as c,m as i,T as l,N as n,v as o,w as r,S as s,I as t};