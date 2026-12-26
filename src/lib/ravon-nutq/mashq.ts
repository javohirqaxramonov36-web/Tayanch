import { mavzular } from '../../data/ravonNutq';
import { haftalikMashq, birinchiMashq, mashqTili } from './progress';
import { nutqManbalar } from '../../data/ravonNutqManbalar';
import { nutqOmbori, RAVON_KALIT, type Til } from './ombor';
type Recording = { id: string; date: string; title: string; blob: Blob };
const today = () => new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Tashkent', year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date());
async function db(): Promise<IDBDatabase> {
  return new Promise((resolve,reject)=>{
    const req = indexedDB.open('tayanch:ravon-nutq-recordings',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('recordings',{keyPath:'id'});
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  });
}
async function changeRecord(action: 'put'|'delete', value: Recording|string) {
  const d=await db();
  try { await new Promise<void>((resolve,reject)=>{
    const tx=d.transaction('recordings','readwrite'), store=tx.objectStore('recordings');
    if(action==='put') store.put(value); else store.delete(value as string);
    tx.oncomplete=()=>resolve(); tx.onerror=()=>reject(tx.error); tx.onabort=()=>reject(tx.error);
  }); } finally {d.close();}
}
async function recordings(): Promise<Recording[]> {
  const d=await db();
  try { return await new Promise((resolve,reject)=>{
    const req=d.transaction('recordings','readonly').objectStore('recordings').getAll();
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  }); } finally {d.close();}
}
export function ravonNutqniUla() {
  const root=document.querySelector<HTMLElement>('[data-ravon]'); if(!root)return;
  const q=<T extends HTMLElement=HTMLElement>(s:string)=>root.querySelector<T>(s)!;
  const all=<T extends HTMLElement=HTMLElement>(s:string)=>[...root.querySelectorAll<T>(s)];
  const ombor=nutqOmbori(mavzular.map(m=>m.id), {
    read:()=>localStorage.getItem(RAVON_KALIT),
    write:raw=>localStorage.setItem(RAVON_KALIT,raw),
  });
  let {state}=ombor.holat();
  const storage=q('[data-storage-msg]');
  const storageStatus=(doimiy:boolean, ogoh='')=>{
    const text=[ogoh,doimiy?'Tanlovlaringiz va progress shu brauzerda saqlanadi.':'Brauzer xotirasi yopiq yoki oʻqib boʻlmadi; tanlov va progress faqat shu seansda qoladi.'].filter(Boolean).join(' ');
    if(storage.textContent!==text)storage.textContent=text;
  };
  const interestsUI=()=>all<HTMLInputElement>('[data-interest]').forEach(input=>input.checked=state.interests.includes(input.dataset.interest!));
  function yangilangan(result: ReturnType<typeof ombor.holat>, ogoh=''){
    state=result.state;interestsUI();storageStatus(result.doimiy,ogoh);
  }
  storageStatus(ombor.holat().doimiy);
  const topic=q<HTMLSelectElement>('#nutq-topic'), lang=q<HTMLSelectElement>('#nutq-lang');
  const preferred=mavzular.filter(m=>state.interests.includes(m.id));
  const dayIndex=Math.floor(Date.parse(today()+'T00:00:00Z')/86400000);
  topic.value=preferred[dayIndex%preferred.length].id; lang.value=state.lang;
  let hiddenText=false;
  const selected=()=>mavzular.find(m=>m.id===topic.value)??mavzular[0];
  const selectedLang=()=>lang.value as Til;
  function article(){
    if('speechSynthesis' in window) window.speechSynthesis.cancel();
    const t=selectedLang(), m=selected();
    all('[data-article]').forEach(el=>{el.hidden=el.dataset.article!==m.id||el.dataset.lang!==t; const p=el.querySelector<HTMLElement>('.reading-copy');if(p)p.hidden=hiddenText;});
    all('[data-source]').forEach(el=>{el.hidden=el.dataset.source!==m.id||el.dataset.sourceLang!==t;});
    const prompt=q('[data-prompt]');prompt.textContent=nutqManbalar[m.id][t].question;prompt.lang=t;
    q('[data-hide-text]').textContent=hiddenText?'Matnni koʻrsatish':'Matnni yashirish';
    q('[data-speech-status]').textContent='';
  }
  topic.addEventListener('change',()=>{hiddenText=false;article();});
  lang.addEventListener('change',()=>{yangilangan(ombor.tahrir({turi:'til',til:selectedLang()}));hiddenText=false;article();progress();});
  q('[data-next]').addEventListener('click',()=>{topic.selectedIndex=(topic.selectedIndex+1)%mavzular.length;hiddenText=false;article();});
  q('[data-random]').addEventListener('click',()=>{topic.selectedIndex=(topic.selectedIndex+1)%mavzular.length;hiddenText=false;article();});
  q('[data-hide-text]').addEventListener('click',()=>{hiddenText=!hiddenText;article();});
  interestsUI();
  all<HTMLInputElement>('[data-interest]').forEach(input=>{
    input.addEventListener('change',()=>{
      const result=ombor.tahrir({turi:'qiziqish',id:input.dataset.interest!,checked:input.checked});
      yangilangan(result,result.accepted?'':'Kamida bitta qiziqish tanlang.');
      progress();
      if(!result.accepted)return;
      const pool=mavzular.filter(m=>state.interests.includes(m.id));topic.value=pool[dayIndex%pool.length].id;
      hiddenText=false;article();
    });
  });
  const history=q<HTMLUListElement>('[data-history]');
  const steps=all<HTMLInputElement>('[data-step]');
  const current=(kun:string)=>state.days[kun]??[false,false,false,false,false];
  let renderedDay=today();
  const dateBack=(kun:string,n:number)=>new Date(Date.parse(kun+'T00:00:00Z')-n*86400000).toISOString().slice(0,10);
  const nextLink=q<HTMLAnchorElement>('[data-next-task]'), nextWrap=q('[data-next-task-wrap]');
  let nextStep:number|null=null;
  function progress(){
    const kun=today(); renderedDay=kun;
    const vals=current(kun); steps.forEach((x,i)=>x.checked=vals[i]===true);
    const count=vals.filter(Boolean).length;
    q<HTMLProgressElement>('[data-progress]').value=count;q('[data-count]').textContent=count+' / 5 bajarildi';
    const complete=(d:string)=>state.days[d]?.every(Boolean)===true;
    const days=Object.keys(state.days).filter(complete);
    q('[data-days]').textContent=String(days.length);
    let streak=0, offset=complete(kun)?0:1;while(complete(dateBack(kun,offset+streak)))streak++;
    q('[data-streak]').textContent=String(streak);
    const week=haftalikMashq(state.days,kun), weekEl=q('[data-week-summary]');
    weekEl.hidden=false;weekEl.textContent=`Oxirgi 7 kun (bugun bilan): ${week.kunlar} kun mashq qilindi · ${week.mashqlar} ta mashq. Qisman bajarilgan kunlar ham hisoblanadi.`;
    nextStep=birinchiMashq(vals);
    nextWrap.hidden=nextStep===null;q('[data-today-done]').hidden=nextStep!==null;
    if(nextStep!==null){const source=q<HTMLAnchorElement>(`[data-step-link="${nextStep}"]`);nextLink.setAttribute('href',source.getAttribute('href')??'#bugun');nextLink.textContent=`Keyingi mashq (5 daqiqa): ${steps[nextStep].nextElementSibling?.textContent??'Davom ettirish'}`;}
    history.replaceChildren();
    const entries=Object.entries(state.days).sort(([a],[b])=>b.localeCompare(a)).slice(0,14);
    for(const [d,v] of entries){const li=document.createElement('li');li.textContent=d+' — '+v.filter(Boolean).length+' / 5 mashq';history.append(li);}
    if(!entries.length){const li=document.createElement('li');li.textContent='Hali mashgʻulot belgilanmagan.';history.append(li);}
  }
  steps.forEach((step,i)=>step.addEventListener('change',()=>{
    const kun=today();
    if(kun!==renderedDay){yangilangan(ombor.yangila());progress();return;}
    yangilangan(ombor.tahrir({turi:'mashq',kun,index:i,checked:step.checked}));progress();
  }));
  // Mirror saved marks from other tabs without changing the current article, language
  // selector, timer or recording. The storage event is read-only.
  window.addEventListener('storage',event=>{
    if(event.key===RAVON_KALIT||event.key===null){yangilangan(ombor.yangila());progress();}
  });
  const saqlanganniYangila=()=>{yangilangan(ombor.yangila());progress();};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)saqlanganniYangila();});
  window.addEventListener('pageshow',saqlanganniYangila);
  // Both the recommended link and explicit checklist links open the requested language.
  // Modified clicks retain native link behavior without changing the current tab's exercise.
  const odatiyBosish=(event: MouseEvent)=>!event.defaultPrevented&&event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey;
  function mashqniOch(qadam: number | null) {
    const til=mashqTili(qadam);
    if(til){lang.value=til;hiddenText=false;article();}
  }
  all<HTMLAnchorElement>('[data-step-link]').forEach(link=>link.addEventListener('click',event=>{
    if(!odatiyBosish(event))return;
    if(today()!==renderedDay)progress();
    mashqniOch(Number(link.dataset.stepLink));
  }));
  nextLink.addEventListener('click',event=>{
    if(!odatiyBosish(event))return;
    if(today()!==renderedDay){event.preventDefault();progress();return;}
    mashqniOch(nextStep);
  });
  const mins=q<HTMLSelectElement>('#nutq-minutes'), timer=q<HTMLButtonElement>('[data-timer]');
  let remaining=Number(mins.value)*60000, deadline=0, handle: ReturnType<typeof setInterval>|undefined;
  const paint=()=>{const sec=Math.ceil(Math.max(0,remaining)/1000);q('[data-time]').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');};
  function stop(){if(handle)clearInterval(handle);handle=undefined;timer.textContent=remaining>0?'Davom ettirish':'Boshlash';mins.disabled=false;}
  function tick(){remaining=Math.max(0,deadline-Date.now());paint();if(!remaining){stop();q('[data-timer-status]').textContent='Vaqt tugadi. Mashqni bajargan boʻlsangiz belgilang.';}}
  function reset(){stop();remaining=Number(mins.value)*60000;paint();timer.textContent='Boshlash';q('[data-timer-status]').textContent='';}
  mins.addEventListener('change',reset);q('[data-reset]').addEventListener('click',reset);
  timer.addEventListener('click',()=>{if(handle){tick();stop();return;}if(!remaining)remaining=Number(mins.value)*60000;deadline=Date.now()+remaining;timer.textContent='Pauza';mins.disabled=true;q('[data-timer-status]').textContent='';handle=setInterval(tick,200);paint();});
  q('[data-speak]').addEventListener('click',()=>{
    const status=q('[data-speech-status]');if(!('speechSynthesis' in window)){status.textContent='Bu brauzerda audio ovozlashtirish mavjud emas.';return;}
    const speech=window.speechSynthesis, t=selectedLang();const voice=speech.getVoices().find(v=>v.lang.toLowerCase().startsWith(t));
    if(!voice){status.textContent=t==='uz'?'Qurilmada oʻzbekcha ovoz topilmadi. Matnni ovoz chiqarib oʻqing.':'English ovozi yuklanmadi. Birozdan keyin qayta urinib koʻring.';return;}
    speech.cancel();const u=new SpeechSynthesisUtterance(selected()[t].text);u.lang=voice.lang;u.voice=voice;u.rate=0.85;
    u.onstart=()=>status.textContent='Audio ijro etilmoqda.';u.onend=()=>status.textContent='Audio tugadi.';u.onerror=()=>status.textContent='Audio ijro etilmadi. Qayta urinib koʻring.';
    speech.speak(u);
  });
  q('[data-stop-speech]').addEventListener('click',()=>{if('speechSynthesis'in window)window.speechSynthesis.cancel();q('[data-speech-status]').textContent='Audio toʻxtatildi.';});
  const rec=q<HTMLButtonElement>('[data-rec]'), end=q<HTMLButtonElement>('[data-rec-stop]'), recStatus=q('[data-rec-status]');
  let recorder: MediaRecorder|undefined, stream: MediaStream|undefined, limit:ReturnType<typeof setTimeout>|undefined, latestUrl:string|undefined;
  let archiveUrls:string[]=[];
  const list=q('[data-recordings]');
  const archiveFocusIndex=()=>Array.from(list.children).findIndex(li=>li.contains(document.activeElement));
  const restoreArchiveFocus=(index:number)=>{
    if(index<0)return;
    const link=list.children[Math.min(index,list.children.length-1)]?.querySelector<HTMLAnchorElement>('a');
    if(link)link.focus();
    else{list.tabIndex=-1;list.focus();}
  };
  const extension=(b:Blob)=>b.type.includes('mp4')?'m4a':b.type.includes('ogg')?'ogg':'webm';
  async function showRecordings(){
    let focusIndex=-1;
    try{
      const entries=(await recordings()).sort((a,b)=>b.date.localeCompare(a.date));
      focusIndex=archiveFocusIndex();
      archiveUrls.forEach(URL.revokeObjectURL);archiveUrls=[];list.replaceChildren();
      for(const r of entries){
        const li=document.createElement('li'), text=document.createElement('p');text.textContent=r.date.slice(0,16).replace('T',' ')+' — '+r.title;li.append(text);
        const audio=document.createElement('audio');audio.controls=true;audio.preload='metadata';const url=URL.createObjectURL(r.blob);archiveUrls.push(url);audio.src=url;audio.setAttribute('aria-label',r.title);
        const a=document.createElement('a');a.href=url;a.download=r.id+'.'+extension(r.blob);a.textContent='Yuklash';
        const remove=document.createElement('button');remove.type='button';remove.className='secondary';remove.textContent='Oʻchirish';remove.addEventListener('click',async()=>{if(!confirm('Bu ovozli yozuvni oʻchirasizmi?'))return;try{await changeRecord('delete',r.id);await showRecordings();}catch{recStatus.textContent='Yozuvni oʻchirib boʻlmadi.';}});
        li.append(audio,a,document.createTextNode(' '),remove);list.append(li);
      }
      if(!entries.length){const li=document.createElement('li');li.textContent='Hali ovozli yozuv yoʻq.';list.append(li);}
      restoreArchiveFocus(focusIndex);
    }catch{
      if(focusIndex<0)focusIndex=archiveFocusIndex();
      const li=document.createElement('li');li.textContent='Ovozli yozuvlar xotirasi mavjud emas.';list.replaceChildren(li);
      restoreArchiveFocus(focusIndex);
    }
  }
  const stopRecord=()=>{if(recorder?.state==='recording')recorder.stop();if(limit)clearTimeout(limit);stream?.getTracks().forEach(t=>t.stop());end.disabled=true;};
  rec.addEventListener('click',async()=>{
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){recStatus.textContent='Mikrofon HTTPS yoki localhost orqali ishlaydi; brauzeringiz ham yozishni qoʻllashi kerak.';return;}
    rec.disabled=true;recStatus.textContent='Mikrofon ruxsati kutilmoqda.';
    try{
      stream=await navigator.mediaDevices.getUserMedia({audio:true});recorder=new MediaRecorder(stream);
      const chunks:Blob[]=[];const title=nutqManbalar[selected().id][selectedLang()].question;
      recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
      recorder.onstop=async()=>{
        stream?.getTracks().forEach(t=>t.stop());rec.disabled=false;end.disabled=true;clearTimeout(limit);
        const blob=new Blob(chunks,{type:recorder?.mimeType||chunks[0]?.type||'audio/webm'});
        if(!blob.size){recStatus.textContent='Yozuv boʻsh. Qayta urinib koʻring.';return;}
        const id=crypto.randomUUID(), audio=q<HTMLAudioElement>('[data-recording]');if(latestUrl)URL.revokeObjectURL(latestUrl);
        latestUrl=URL.createObjectURL(blob);audio.src=latestUrl;audio.hidden=false;const download=q<HTMLAnchorElement>('[data-download]');download.href=latestUrl;download.download=id+'.'+extension(blob);download.textContent='Yozuvni yuklash';q('[data-record-actions]').hidden=false;
        try{await changeRecord('put',{id,date:new Date().toISOString(),title,blob});recStatus.textContent='Yozuv saqlandi. Endi oʻzingizni tinglang.';await showRecordings();}catch{recStatus.textContent='Saqlab boʻlmadi. Yozuvni hozir yuklab oling.';}
      };
      recorder.onerror=()=>{stopRecord();rec.disabled=false;recStatus.textContent='Yozuvda xato yuz berdi.';};
      recorder.start();end.disabled=false;recStatus.textContent='Ovoz yozilmoqda (koʻpi bilan 3 daqiqa).';limit=setTimeout(stopRecord,180000);
    }catch{stream?.getTracks().forEach(t=>t.stop());rec.disabled=false;recStatus.textContent='Mikrofon ochilmadi. Ruxsatni tekshiring.';}
  });
  end.addEventListener('click',stopRecord);
  window.addEventListener('pagehide',()=>{stopRecord();stop();if('speechSynthesis'in window)window.speechSynthesis.cancel();});
  article();progress();paint();void showRecordings();
}
