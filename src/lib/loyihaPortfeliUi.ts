import { PORTFOLIO_KEY,readPortfolio,draftProject,validateDraft,upsertPortfolio,toggleTask,removeProject,persistPortfolio,serializePortfolio,type Portfolio,type Draft,type DraftErrors } from './loyihaPortfeli.ts';
export function startPortfolio(){
 const root=document.querySelector<HTMLElement>('[data-portfolio]');if(!root)return;
 const form=root.querySelector<HTMLFormElement>('form')!, list=root.querySelector<HTMLElement>('[data-project-list]')!, status=root.querySelector<HTMLElement>('[data-portfolio-status]')!, controls=root.querySelector<HTMLElement>('[data-portfolio-controls]')!;
 const title=form.querySelector<HTMLInputElement>('#portfolio-title')!, area=form.querySelector<HTMLSelectElement>('#portfolio-area')!, goal=form.querySelector<HTMLTextAreaElement>('#portfolio-goal')!, notes=form.querySelector<HTMLTextAreaElement>('#portfolio-notes')!, link=form.querySelector<HTMLInputElement>('#portfolio-link')!, tasks=form.querySelector<HTMLTextAreaElement>('#portfolio-tasks')!;
 const heading=form.querySelector<HTMLElement>('[data-editor-heading]')!, save=form.querySelector<HTMLButtonElement>('[type=submit]')!, cancel=form.querySelector<HTMLButtonElement>('[data-cancel-edit]')!, exportButton=root.querySelector<HTMLButtonElement>('[data-portfolio-export]')!;
 let raw:string|null=null, data:Portfolio, editing:string|null=null, blocked=false;
 const announce=(text:string)=>{if(status.textContent!==text)status.textContent=text;};
 status.hidden=false;
 try{
   raw=localStorage.getItem(PORTFOLIO_KEY);
   const initial=readPortfolio(raw);
   if(!initial)throw Error('invalid local data');
   data=initial;
 }catch{announce('Mahalliy maʼlumotni o‘qib bo‘lmadi. Avvalgi yozuvlar ustiga yozilmadi. Brauzer saqlash sozlamalarini tekshiring.');return;}
 controls.hidden=false;
 const fields={title,area,goal,tasks,notes,link};
 const fieldOrder=['title','area','goal','tasks','notes','link'] as const;
 const readDraft=():Draft=>({title:title.value,area:area.value,goal:goal.value,notes:notes.value,link:link.value,tasks:tasks.value});
 let errors:DraftErrors={};
 function setErrors(next:DraftErrors, moveFocus=false){
   errors={...next};
   for(const name of fieldOrder){
     const field=fields[name], el=form.querySelector<HTMLElement>(`#portfolio-${name}-error`)!;
     const message=errors[name];
     el.textContent=message?'Xato: '+message:'';
     el.hidden=!message;
     if(message)field.setAttribute('aria-invalid','true');
     else field.removeAttribute('aria-invalid');
   }
   if(moveFocus){const first=fieldOrder.find(name=>errors[name]);if(first)fields[first].focus();}
 }
 function refreshError(name:keyof Draft){
   if(!errors[name])return;
   const result=validateDraft(readDraft()), next={...errors};
   const message=result.ok?undefined:result.errors[name];
   if(message)next[name]=message;else delete next[name];
   setErrors(next);
   if(!Object.keys(next).length)announce('Xato tuzatildi. Saqlashni qayta bosing.');
 }
 for(const name of fieldOrder){
   fields[name].addEventListener('input',()=>refreshError(name));
   fields[name].addEventListener('change',()=>refreshError(name));
 }
 const reset=()=>{editing=null;form.reset();setErrors({});heading.textContent='Yangi loyiha';save.textContent='Loyihani saqlash';cancel.hidden=true;};
 function lock(){blocked=true;save.disabled=true;list.querySelectorAll<HTMLButtonElement|HTMLInputElement>("button,input").forEach(el=>{el.disabled=true;});}
 function persist(next:Portfolio){
   if(blocked)return false;
   let result:ReturnType<typeof persistPortfolio>;
   try{result=persistPortfolio(localStorage,raw,next);}catch{result={ok:false};}
   if(!result.ok){lock();announce('Saqlanmadi. Brauzer yozishni rad etdi yoki boshqa oynada maʼlumot o‘zgardi. Joriy yozuvlar ustiga yozilmadi. Matningizni nusxalab, sahifani qayta oching.');save.disabled=true;return false;}
   data=next; raw=result.raw;return true;
 }
 function render(focusId?:string,focusTask?:number){
   list.replaceChildren();
   if(!data.projects.length){const p=document.createElement('p');p.textContent='Hali loyiha yo‘q. Birinchi loyihangizni boshlang.';list.append(p);}
   for(const p of data.projects){
     const article=document.createElement('article');article.className='portfolio-card';article.dataset.projectId=p.id;
     const h=document.createElement('h3');h.textContent=p.title;article.append(h);
     const meta=document.createElement('p');meta.textContent=p.area+' · '+p.tasks.filter(t=>t.done).length+'/'+p.tasks.length+' qadam';article.append(meta);
     if(p.goal){const text=document.createElement('p');text.textContent='Maqsad: '+p.goal;article.append(text);}
     if(p.notes){const text=document.createElement('p');text.textContent=p.notes;article.append(text);}
     if(p.link){const a=document.createElement('a');a.href=p.link;a.textContent='O‘zim qo‘shgan dalil havolasi (tashqi sayt)';a.rel='noopener noreferrer';a.target='_blank';article.append(a);}
     if(p.tasks.length){
       const checks=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent='Loyiha qadamlari';checks.append(legend);
       p.tasks.forEach((task,i)=>{
         const label=document.createElement('label'), box=document.createElement('input');box.type='checkbox';box.checked=task.done;box.disabled=blocked;label.append(box,document.createTextNode(' '+task.text));checks.append(label);
         box.addEventListener('change',()=>{
           const next=toggleTask(data,p.id,i,box.checked);
           if(next&&persist(next)){render(p.id,i);announce('Qadam saqlandi.');}
           else box.checked=task.done;
         });
         if(focusId===p.id&&focusTask===i)requestAnimationFrame(()=>box.focus());
       });article.append(checks);
     }
     const actions=document.createElement('div');actions.className='portfolio-actions';
     const edit=document.createElement('button');edit.type='button';edit.textContent='Tahrirlash';edit.setAttribute('aria-label',p.title+': tahrirlash');edit.disabled=blocked;
     edit.onclick=()=>{setErrors({});editing=p.id;title.value=p.title;area.value=p.area;goal.value=p.goal;notes.value=p.notes;link.value=p.link;tasks.value=p.tasks.map(t=>t.text).join('\n');heading.textContent='Loyihani tahrirlash';save.textContent='O‘zgarishni saqlash';cancel.hidden=false;title.focus();};
     const del=document.createElement('button');del.type='button';del.textContent='O‘chirish';del.setAttribute('aria-label',p.title+': o‘chirish');del.disabled=blocked;
     del.onclick=()=>{
       if(!window.confirm('Bu loyihani ushbu brauzerdan o‘chirasizmi? Avval eksport qilib olishingiz mumkin.'))return;
       if(persist(removeProject(data,p.id))){if(editing===p.id)reset();render();title.focus();announce('Loyiha o‘chirildi.');}
     };
     actions.append(edit,del);article.append(actions);list.append(article);
     if(focusId===p.id&&focusTask===undefined)requestAnimationFrame(()=>edit.focus());
   }
   exportButton.disabled=!data.projects.length;
 }
 form.addEventListener('submit',e=>{
   e.preventDefault(); if(blocked)return;
   const draft=readDraft();
   const validation=validateDraft(draft);
   if(!validation.ok){
     announce('Belgilangan maydonlardagi xatolarni tuzating.');
     setErrors(validation.errors,true);
     return;
   }
   setErrors({});
   const previous=data.projects.find(p=>p.id===editing);
   let id:string;
   try{id=editing??crypto.randomUUID();}catch{announce('Loyiha identifikatorini yaratib bo‘lmadi.');return;}
   const project=draftProject(draft,id,previous);
   if(!project){announce('Loyihani tekshirib bo‘lmadi; maʼlumotlar saqlanmadi.');return;}
   const next=upsertPortfolio(data,project);if(!next){announce('20 ta loyiha chegarasiga yetdingiz. Avval eski loyihalardan birini eksport qilib o‘chiring.');return;}
   if(persist(next)){reset();render(id);announce('Loyiha shu brauzerda saqlandi.');}
 });
 cancel.onclick=()=>{const original=editing;reset();render(original??undefined);announce('Tahrirlash bekor qilindi.');};
 exportButton.onclick=()=>{
   try{
     const url=URL.createObjectURL(new Blob([serializePortfolio(data)],{type:'application/json'}));
     const a=document.createElement('a');a.href=url;a.download='tayanch-loyiha-portfeli.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
     announce('Eksport tayyorlandi. Faylni boshqalar bilan ulashishdan oldin tekshiring.');
   }catch{announce('Faylni eksport qilib bo‘lmadi.');}
 };
 window.addEventListener('storage',event=>{if(event.key===PORTFOLIO_KEY&&event.newValue!==raw){lock();announce('Boshqa oynada portfolio o‘zgardi. Ustiga yozmaslik uchun tahrir to‘xtatildi. Matningizni nusxalab, sahifani qayta oching.');}});
 render();announce('Portfolio shu brauzerda saqlanadi.');
}
