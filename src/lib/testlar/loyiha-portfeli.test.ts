import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_KEY,safeEvidenceLink,draftProject,upsertPortfolio,readPortfolio,toggleTask,removeProject,serializePortfolio,persistPortfolio } from '../loyihaPortfeli.ts';
const draft={title:'  My learning project  ',area:'SAT',goal:'Learn',notes:'<script>text only</script>',link:'https://example.com/evidence',tasks:'Plan\nWork\nPlan'};
test('create, check, edit preserving only unchanged completed tasks, delete, local export',()=>{
 const p=draftProject(draft,'p1')!;
 assert.equal(p.title,'My learning project');assert.equal(p.tasks.length,2);assert.equal(p.notes,draft.notes);
 let data=upsertPortfolio(readPortfolio(null)!,p)!;
 data=toggleTask(data,'p1',0,true)!;
 const revised=draftProject({...draft,tasks:'Plan\nReview'},'p1',data.projects[0])!;
 assert.deepEqual(revised.tasks,[{text:'Plan',done:true},{text:'Review',done:false}]);
 data=upsertPortfolio(data,revised)!;
 assert.equal(data.projects.length,1);
 assert.deepEqual(readPortfolio(serializePortfolio(data)),data);
 assert.deepEqual(removeProject(data,'p1'),{version:1,projects:[]});
 assert.equal(toggleTask(data,'no',0,true),null);
 assert.equal(toggleTask(data,'p1',-1,true),null);
});
test('allow only safe HTTPS evidence URLs, never executable links or embedded credentials',()=>{
 assert.equal(safeEvidenceLink(''), '');
 assert.equal(safeEvidenceLink('https://example.com'), 'https://example.com/');
 for(const input of ['javascript:alert(1)','data:text/html,x','http://example.com','https://user:pw@example.com/','https://example.com/ foo','https://example.com\\x','https://\nexample.com','//example.com']) assert.equal(safeEvidenceLink(input),null);
 assert.equal(draftProject({...draft,link:'javascript:alert(1)'},'p1'),null);
});
test('bounded strict inputs, reject corrupt/version mismatch/noncanonical or duplicate storage',()=>{
 for(const input of [{...draft,title:' '},{...draft,title:'x'.repeat(101)},{...draft,area:'unknown'},{...draft,tasks:Array.from({length:13},(_,i)=>'step'+i).join('\n')},{...draft,notes:'x'.repeat(1001)}])assert.equal(draftProject(input,'p1'),null);
 const p=draftProject(draft,'p1')!;
 for(const x of ['bad','{"version":2,"projects":[]}',JSON.stringify({version:1,projects:[p,p]}),JSON.stringify({version:1,projects:[{...p,link:'https://example.com'}]}),JSON.stringify({version:1,projects:[{...p,tasks:[{text:'x',done:'true'}]}]})])assert.equal(readPortfolio(x),null);
 let data=readPortfolio(null)!;
 for(let i=0;i<20;i++)data=upsertPortfolio(data,{...p,id:'p'+i})!;
 assert.equal(upsertPortfolio(data,{...p,id:'overflow'}),null);
});
test('storage failure, corrupt data and stale-tab conflict cannot overwrite earlier information',()=>{
 const p=draftProject(draft,'p1')!,data=upsertPortfolio(readPortfolio(null)!,p)!;
 let raw:string|null=null,writes=0;
 const mem={getItem:(key:string)=>{assert.equal(key,PORTFOLIO_KEY);return raw;},setItem:(key:string,value:string)=>{assert.equal(key,PORTFOLIO_KEY);raw=value;writes++;}};
 const result=persistPortfolio(mem,null,data);assert.equal(result.ok,true);
 assert.equal(writes,1);assert.deepEqual(readPortfolio(raw),data);
 assert.equal(persistPortfolio(mem,null,{version:1,projects:[]}).ok,false);assert.equal(writes,1);
 raw='{"version":99,"projects":[]}';assert.equal(persistPortfolio(mem,raw,data).ok,false);assert.equal(writes,1);
 const denied={getItem(){return null},setItem(){throw Error('quota');}};
 assert.equal(persistPortfolio(denied,null,data).ok,false);
});

test('synthetic UI wiring: create/check/edit/export/delete, then reload with no stale data', async()=>{
 const {startPortfolio}=await import('../loyihaPortfeliUi.ts');
 class Element {
   children:Element[]=[]; selectors=new Map<string,Element>(); dataset:Record<string,string>={}; handlers=new Map<string,(e:{preventDefault:()=>void})=>void>();
   textContent='';value='';type='';tag='';disabled=false;hidden=false;checked=false;focused=false;href='';download='';onclick?:()=>void;
   constructor(tag=''){this.tag=tag;}
   querySelector(s:string){return this.selectors.get(s)??null;}
   querySelectorAll(_s:string){return this.all().filter(e=>e.tag==='button'||e.tag==='input');}
   all():Element[]{return [this,...this.children.flatMap(c=>c.all())];}
   append(...nodes:Element[]){this.children.push(...nodes);}
   replaceChildren(){this.children=[];}
   setAttribute(_s:string,_v:string){}
   addEventListener(s:string,fn:(e:{preventDefault:()=>void})=>void){this.handlers.set(s,fn);}
   focus(){this.focused=true;}
   click(){this.onclick?.();}
   reset(){for(const [k,v] of this.selectors)if(k.startsWith('#portfolio-'))v.value=''; this.selectors.get('#portfolio-area')!.value='Umumiy';}
   trigger(type:string){this.handlers.get(type)?.({preventDefault(){}});}
 }
 function fixture(){
   const root=new Element(),form=new Element('form'),list=new Element(),controls=new Element(),status=new Element(),exportButton=new Element('button');
   root.selectors=new Map([['form',form],['[data-project-list]',list],['[data-portfolio-status]',status],['[data-portfolio-controls]',controls],['[data-portfolio-export]',exportButton]]);
   for(const id of ['title','area','goal','notes','link','tasks'])form.selectors.set('#portfolio-'+id,new Element(id==='area'?'select':'input'));
   form.selectors.set('[data-editor-heading]',new Element());form.selectors.set('[type=submit]',new Element('button'));form.selectors.set('[data-cancel-edit]',new Element('button'));
   return {root,form,list,controls,status,exportButton};
 }
 let raw:string|null=null, exported:Blob|undefined, fixtureNow=fixture(),confirmed=false;
 const storage={getItem:()=>raw,setItem:(_key:string,v:string)=>{raw=v;}};
 const globals=['document','localStorage','window','requestAnimationFrame'] as const;
 const original=globals.map(key=>Object.getOwnPropertyDescriptor(globalThis,key));
 const oldCreate=URL.createObjectURL,oldRevoke=URL.revokeObjectURL;
 try{
  Object.defineProperty(globalThis,'document',{configurable:true,value:{querySelector:()=>fixtureNow.root,createElement:(tag:string)=>new Element(tag),createTextNode:(text:string)=>{const e=new Element();e.textContent=text;return e;}}});
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:storage});
  Object.defineProperty(globalThis,'window',{configurable:true,value:{addEventListener(){},confirm(){return confirmed;}}});
  Object.defineProperty(globalThis,'requestAnimationFrame',{configurable:true,value:(fn:()=>void)=>{fn();return 1;}});
  URL.createObjectURL=((b:Blob)=>{exported=b;return 'blob:synthetic';}) as typeof URL.createObjectURL;
  URL.revokeObjectURL=()=>{};
  startPortfolio();const {form,list,status}=fixtureNow;
  form.selectors.get('#portfolio-title')!.value='Synthetic skills project';
  form.selectors.get('#portfolio-area')!.value='SAT';
  form.selectors.get('#portfolio-tasks')!.value='Plan\nReview';
  form.trigger('submit');assert.equal(readPortfolio(raw)!.projects.length,1);
  const first=list.all().find(e=>e.type==='checkbox')!;first.checked=true;first.trigger('change');
  assert.equal(readPortfolio(raw)!.projects[0].tasks[0].done,true);
  list.all().find(e=>e.textContent==='Tahrirlash')!.click();
  form.selectors.get('#portfolio-notes')!.value='Local note only';
  form.trigger('submit');assert.equal(readPortfolio(raw)!.projects[0].notes,'Local note only');
  assert.equal(readPortfolio(raw)!.projects[0].tasks[0].done,true);
  fixtureNow.exportButton.click();assert.equal(JSON.parse(await exported!.text()).projects.length,1);
  const del=list.all().find(e=>e.textContent==='O‘chirish')!;del.click();
  assert.equal(readPortfolio(raw)!.projects.length,1);
  confirmed=true;del.click();assert.equal(readPortfolio(raw)!.projects.length,0);
  assert.match(status.textContent,/o‘chirildi/);
  fixtureNow=fixture();startPortfolio();assert.match(fixtureNow.list.children[0].textContent,/Hali loyiha yo‘q/);
 }finally{
   URL.createObjectURL=oldCreate;URL.revokeObjectURL=oldRevoke;
   globals.forEach((key,i)=>{if(original[i])Object.defineProperty(globalThis,key,original[i]!);else Reflect.deleteProperty(globalThis,key);});
 }
});
