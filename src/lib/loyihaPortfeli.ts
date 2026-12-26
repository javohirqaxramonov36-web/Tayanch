/** Learner-owned, device-local project portfolio. Not a credential or public profile. */
export const PORTFOLIO_KEY = 'tayanch:loyiha-portfeli:v1';
export const AREAS = ['Umumiy','SAT','IELTS','Top Admission','El-Yurt Umidi','AI Academy','Ravon nutq'] as const;
export type Area = typeof AREAS[number];
export interface Task { text:string; done:boolean }
export interface Project { id:string; title:string; area:Area; goal:string; notes:string; link:string; tasks:Task[] }
export interface Portfolio { version:1; projects:Project[] }
export interface Draft { title:string; area:string; goal:string; notes:string; link:string; tasks:string }
export interface StorageLike {getItem(key:string):string|null;setItem(key:string,value:string):void}
const MAX_PROJECTS=20, MAX_TASKS=12;
const idValid=(value:unknown):value is string=>typeof value==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(value);
const str=(x:unknown,max:number,min=0):x is string=>typeof x==='string'&&x.length<=max&&x.trim().length>=min;
const isArea=(x:unknown):x is Area=>typeof x==='string'&&(AREAS as readonly string[]).includes(x);
export function safeEvidenceLink(value:string):string|null {
  const s=value.trim();
  if(!s)return '';
  if(s.length>500||/[\u0000-\u0020\\]/u.test(s))return null;
  try {const u=new URL(s); return u.protocol==='https:'&&!!u.hostname&&!u.username&&!u.password?u.href:null;}catch{return null;}
}
function validProject(x:unknown):x is Project {
  if(!x||typeof x!=='object')return false;
  const p=x as Project;
  return idValid(p.id)&&str(p.title,100,1)&&isArea(p.area)&&str(p.goal,250)&&str(p.notes,1000)&&str(p.link,500)&&safeEvidenceLink(p.link)===p.link&&Array.isArray(p.tasks)&&p.tasks.length<=MAX_TASKS&&p.tasks.every(t=>t&&str(t.text,100,1)&&typeof t.done==='boolean')&&new Set(p.tasks.map(t=>t.text)).size===p.tasks.length;
}
export function readPortfolio(raw:string|null):Portfolio|null {
  if(raw===null)return {version:1,projects:[]};
  if(raw.length>120_000)return null;
  try{
    const p=JSON.parse(raw) as Portfolio;
    if(!p||p.version!==1||!Array.isArray(p.projects)||p.projects.length>MAX_PROJECTS||!p.projects.every(validProject)||new Set(p.projects.map(x=>x.id)).size!==p.projects.length)return null;
    // Copy known fields only; no arbitrary nested payload propagated to exports.
    return {version:1,projects:p.projects.map(({id,title,area,goal,notes,link,tasks})=>({id,title,area,goal,notes,link,tasks:tasks.map(({text,done})=>({text,done}))}))};
  }catch{return null;}
}
export type DraftErrors = Partial<Record<keyof Draft,string>>;
type NormalizedDraft = Omit<Draft,'area'|'tasks'> & {area:Area; taskTexts:string[]};
type DraftValidation = {ok:true;value:NormalizedDraft}|{ok:false;errors:DraftErrors};

/** Same draft limits as draftProject; return actionable field errors without persisting anything. */
export function validateDraft(draft:Draft):DraftValidation {
  const title=draft.title.trim(), goal=draft.goal.trim(), notes=draft.notes.trim(), link=safeEvidenceLink(draft.link);
  const errors:DraftErrors={};
  if(!title)errors.title='Loyiha nomini kiriting.';
  else if(!str(title,100,1))errors.title='Loyiha nomi 100 belgidan oshmasin.';
  if(!isArea(draft.area))errors.area='Ro‘yxatdagi yo‘nalishlardan birini tanlang.';
  if(!str(goal,250))errors.goal='Maqsad 250 belgidan oshmasin.';
  const taskTexts=[...new Set(draft.tasks.split(/\r?\n/u).map(t=>t.trim()).filter(Boolean))];
  if(taskTexts.length>MAX_TASKS)errors.tasks='Ko‘pi bilan 12 ta turli qadam kiriting.';
  else if(taskTexts.some(t=>!str(t,100,1)))errors.tasks='Har bir qadam 100 belgidan oshmasin.';
  if(!str(notes,1000))errors.notes='Shaxsiy izoh 1000 belgidan oshmasin.';
  if(link===null||!str(link,500))errors.link='500 belgigacha bo‘lgan xavfsiz https:// havola kiriting. Login yoki parol kiritmang.';
  if(Object.keys(errors).length||link===null||!isArea(draft.area))return {ok:false,errors};
  return {ok:true,value:{title,area:draft.area,goal,notes,link,taskTexts}};
}
export function draftProject(draft:Draft,id:string,previous?:Project):Project|null {
  if(!idValid(id))return null;
  const validation=validateDraft(draft);
  if(!validation.ok)return null;
  const {title,area,goal,notes,link,taskTexts}=validation.value;
  const tasks=taskTexts.map(text=>({text,done:previous?.tasks.find(t=>t.text===text)?.done??false}));
  return {id,title,area,goal,notes,link,tasks};
}
export function upsertPortfolio(data:Portfolio,project:Project):Portfolio|null {
  if(!validProject(project))return null;
  const exists=data.projects.some(p=>p.id===project.id);
  if(!exists&&data.projects.length>=MAX_PROJECTS)return null;
  return {version:1,projects:exists?data.projects.map(p=>p.id===project.id?project:p):[...data.projects,project]};
}
export function toggleTask(data:Portfolio,id:string,index:number,done:boolean):Portfolio|null {
  const p=data.projects.find(p=>p.id===id);
  if(!p||!Number.isInteger(index)||index<0||index>=p.tasks.length)return null;
  return upsertPortfolio(data,{...p,tasks:p.tasks.map((task,i)=>i===index?{...task,done}:task)});
}
export function removeProject(data:Portfolio,id:string):Portfolio {
  return {version:1,projects:data.projects.filter(p=>p.id!==id)};
}
export function serializePortfolio(data:Portfolio):string {
  return JSON.stringify(data,null,2);
}
/** Refuse corrupt, inaccessible or observed stale storage; a local optimistic conflict check. */
export function persistPortfolio(storage:StorageLike,expected:string|null,data:Portfolio):{ok:true;raw:string}|{ok:false} {
  try{
    if(readPortfolio(expected)===null||storage.getItem(PORTFOLIO_KEY)!==expected)return {ok:false};
    const raw=JSON.stringify(data);
    if(readPortfolio(raw)===null)return {ok:false};
    storage.setItem(PORTFOLIO_KEY,raw);
    return {ok:true,raw};
  }catch{return {ok:false};}
}
