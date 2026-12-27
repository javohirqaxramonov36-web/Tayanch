
// Original teaching model, not a structural design calculator. BEGIN_MODEL
const defaults={span:6,load:12,position:35};
const limits={span:[2,12,1],load:[0,30,1],position:[0,100,5]};
function validValue(key,v){const r=limits[key];return !!r&&Number.isFinite(v)&&v>=r[0]&&v<=r[1]&&(v-r[0])%r[2]===0;}
function solveBeam(s){
 if(!Object.keys(limits).every(k=>validValue(k,s[k])))return null;
 const L=s.span,P=s.load,x=L*s.position/100;
 const RB=P*s.position/100,RA=P-RB;
 return {L,P,x,RA,RB,H:0,force:RA+RB-P,moment:RB*L-P*x,greater:RA===RB?'equal':RA>RB?'A':'B'};
}
const fmt=x=>Math.abs(x)<1e-8?'0':String(Math.round(x*100)/100);
function compareGuess(s,g){const r=solveBeam(s);return r&&['A','B','equal'].includes(g)?{correct:r.greater===g,solution:r}:null;}
function describe(r){return r.P===0?'Yuk nol bo‘lsa, ikkala reaksiya ham nol.':r.RA===r.RB?'Yuk o‘rtada; reaksiya kuchlari teng.':r.RA>r.RB?'Yuk A ga yaqin, shuning uchun A ko‘proq yuk ko‘taradi.':'Yuk B ga yaqin, shuning uchun B ko‘proq yuk ko‘taradi.';}
// END_MODEL
const el=id=>document.getElementById('beam-'+id);
const radios=[...document.querySelectorAll('input[name=beam-guess]')];
let state={...defaults},invalid=new Set();
const keys=Object.keys(limits);
function setText(id,t){el(id).textContent=t;}
function clearFeedback(message){el('result').hidden=true;el('feedback').className=el('feedback').className.replace(/\s+(ok|warn)\b/g,'');setText('feedback',message);}
function clearPrediction(){radios.forEach(r=>{r.checked=false});el('check').disabled=true;clearFeedback('Avval taxmin qiling, keyin natijani tekshiring.');}
function draw(){
 const r=solveBeam(state);if(!r)return;
 const x=45+270*state.position/100;
 for(const id of ['model-load','fbd-load'])el(id).setAttribute('transform','translate('+(x-135)+' 0)');
 el('model-load').style.display=r.P?'':'none';el('fbd-load').style.display=r.P?'':'none';el('model-label').setAttribute('x',String(Math.max(44,Math.min(316,x))));el('fbd-P').setAttribute('x',String(Math.max(44,Math.min(316,x))));
 setText('model-label','P = '+fmt(r.P)+' kN');setText('fbd-P','P = '+fmt(r.P)+' kN');setText('model-span','L = '+fmt(r.L)+' m');setText('fbd-span','L = '+fmt(r.L)+' m');setText('model-position','x = '+fmt(r.x)+' m A dan');
 setText('model-summary','Uzunlik '+fmt(r.L)+' m. Yuk '+fmt(r.P)+' kN. A dan '+fmt(r.x)+' m, B dan '+fmt(r.L-r.x)+' m.');
 setText('model-svg-desc','Gorizontal balka, '+fmt(r.L)+' metr; '+fmt(r.P)+' kilonyuton pastga, chapdan '+fmt(r.x)+' metr.');
 setText('span-output',state.span+' m');setText('load-output',state.load+' kN');setText('position-output',state.position+'% = '+fmt(r.x)+' m');el('position').setAttribute('aria-valuetext',state.position+' foiz, '+fmt(r.x)+' metr');
}
function updateValidity(){
 const bad=invalid.size>0;el('input-error').hidden=!bad;setText('input-error',bad?'Qiymatni belgilangan oraliq va qadamda kiriting. Diagramma oxirgi to‘g‘ri qiymatni ko‘rsatadi.':'');el('prediction').disabled=bad;el('check').disabled=bad||!radios.some(r=>r.checked);
}
function update(key,source){
 const other=source.id==='beam-'+key?el(key+'-number'):el(key),v=source.valueAsNumber;
 clearPrediction();
 if(!validValue(key,v)){invalid.add(key);source.setAttribute('aria-invalid','true');source.setAttribute('aria-describedby','beam-input-error');updateValidity();return;}
 invalid.delete(key);source.removeAttribute('aria-invalid');source.removeAttribute('aria-describedby');other.value=String(v);other.removeAttribute('aria-invalid');other.removeAttribute('aria-describedby');state[key]=v;draw();updateValidity();
}
for(const k of keys)for(const id of [k,k+'-number'])el(id).addEventListener('input',e=>update(k,e.currentTarget));
radios.forEach(r=>r.addEventListener('change',()=>{if(!el('result').hidden)clearFeedback('Yangi taxminni tekshiring.');updateValidity();}));
el('reset').addEventListener('click',()=>{state={...defaults};invalid.clear();for(const k of keys)for(const id of [k,k+'-number']){el(id).value=String(state[k]);el(id).removeAttribute('aria-invalid');el(id).removeAttribute('aria-describedby');}clearPrediction();draw();updateValidity();});
el('check').addEventListener('click',()=>{if(invalid.size)return;const checked=radios.find(r=>r.checked);if(!checked)return;const v=compareGuess(state,checked.value);if(!v)return;const r=v.solution;const msg=(v.correct?'To‘g‘ri! ':'Bu safar mos kelmadi. ')+describe(r);el('feedback').className=el('feedback').className.replace(/\s+(ok|warn)\b/g,'')+' '+(v.correct?'ok':'warn');setText('feedback',msg);
 setText('ra',fmt(r.RA)+' kN');setText('rb',fmt(r.RB)+' kN');setText('fbd-A',fmt(r.RA)+' kN');setText('fbd-B',fmt(r.RB)+' kN');setText('fbd-desc','Pastga P '+fmt(r.P)+' kN. Yuqoriga R A '+fmt(r.RA)+' kN va R B '+fmt(r.RB)+' kN. A dan yuk masofasi '+fmt(r.x)+' m.');
 for(const [id,f] of [['A',r.RA],['B',r.RB]]){el('arrow-'+id).style.display=f?'':'none';el('line-'+id).setAttribute('y1',String(113+45*(r.P?f/r.P:0)));}
 setText('moment-eq','ΣM_A = 0 → R_B × L − P × x = 0 → R_B = '+fmt(r.P)+' × '+fmt(r.x)+' / '+fmt(r.L)+' = '+fmt(r.RB)+' kN');
 setText('force-eq','ΣF_y = 0 → R_A + R_B − P = 0 → R_A = '+fmt(r.P)+' − '+fmt(r.RB)+' = '+fmt(r.RA)+' kN');
 setText('residual','Tekshiruv: ΣF_y = '+fmt(r.force)+' kN; ΣM_A = '+fmt(r.moment)+' kN·m. Qiymatlar ko‘rsatishda yaxlitlanadi.');
 setText('explanation',describe(r));el('result').hidden=false;
});
draw();updateValidity();
