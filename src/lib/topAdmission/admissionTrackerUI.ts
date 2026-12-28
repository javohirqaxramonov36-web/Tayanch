import { officialAdmissionLinks, officialLinkLabel, safeOfficialUrl } from './admissionOfficialLinks';
import { holatOqi, holatYoz, sinxronHolati, sinxronSoroviniKut, importQil } from '../holat';
import { hisobniUla } from '../holatHisob';
import { toshkentBugun, kunFarqi } from '../muddat';
import { TRACKER_KEY, STAGES, PRIORITIES, groups, cleanRecords, appsOnly, blankProfile, makeApplication, progress, active, effectiveDeadline, deadlineAlertGroups, TASK_FILTERS, taskQueue, prepareQueueTaskChange, queueFocusKey, type TaskFilter, deadlineText, priorityFor, evaluateRules, trackerCSV, newId, safeUrl, validDate, type Program, type Application, type Profile, type TrackerRecord, type Stage, type Priority } from './admissionTracker';

export function initTracker() {
  const root = document.querySelector<HTMLElement>('[data-admission-tracker]');
  if (!root) return;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const main = $<HTMLElement>('[data-main]'), dialog = $<HTMLDialogElement>('[data-dialog]'), body = $<HTMLElement>('[data-dialog-body]');
  const status = $<HTMLElement>('[data-status]');
  const index=$<HTMLDetailsElement>('[data-app-index]'), indexSummary=index.querySelector<HTMLElement>('summary')!, indexSearch=$<HTMLInputElement>('[data-index-search]'), indexList=$<HTMLElement>('[data-index-list]');
  const catalog = new Map<string, Program>((JSON.parse($('[data-catalog]').textContent || '[]') as Program[]).map(p => [p.id, p]));
  let records = cleanRecords(holatOqi<unknown>(TRACKER_KEY, []));
  let view = 'dashboard', today = toshkentBugun(), month = today.slice(0, 7);
  let dashboardQuery = '';
  let taskFilter: TaskFilter = 'Open tasks';
  let opener: HTMLElement | null = null;
  const appList = () => appsOnly(records);
  const profile = (): Profile => records.find((r): r is Profile => r.id === '_profile') ?? blankProfile();
  const program = (a: Application) => catalog.get(a.programId);
  const deadline = (a: Application) => effectiveDeadline(a, program(a));
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '') => {
    const node = document.createElement(tag); if (cls) node.className = cls; if (text) node.textContent = text; return node;
  };
  const append = <T extends HTMLElement>(node: T, ...children: (Node | string)[]) => { node.append(...children); return node; };
  const button = (label: string, action: () => void, cls = '') => { const b = el('button', cls, label); b.type = 'button'; b.addEventListener('click', action); return b; };
  const field = (label: string, input: HTMLElement) => append(el('label', 'at-field'), el('span', '', label), input);
  const input = (type: string, value: string, max = 180) => { const i = el('input'); i.type = type; i.value = value; i.maxLength = max; return i; };
  const select = (options: readonly string[], current: string) => { const s = el('select'); for (const v of options) { const o = el('option', '', v); o.value = v; s.append(o); } s.value = current; return s; };
  const link = (label: string, url: string) => { const a = el('a', '', label); a.href = safeUrl(url); a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
  function websites(p: Program | undefined, source: string, context: string, compact = false) {
    const wrap = el('div','at-official-links');
    const links = p ? (p.links ?? officialAdmissionLinks(p.id,p.source)) : [];
    const valid = links.filter(l=>safeOfficialUrl(l.url));
    for (const l of (compact ? valid.slice(0,4) : valid)) {
      const a = link(officialLinkLabel(l,'en'),l.url);
      a.setAttribute('aria-label',officialLinkLabel(l,'en')+' for '+context+' (new tab)');
      wrap.append(a);
    }
    if (!p && safeUrl(source)) {
      const a=link('Saved website (not verified)',source);
      a.setAttribute('aria-label','Saved website (not verified) for '+context+' (new tab)');
      wrap.append(a);
    }
    wrap.hidden = !wrap.childElementCount;
    return wrap;
  }
  const dateLabel = (d: string) => d ? new Intl.DateTimeFormat('en', { dateStyle:'medium', timeZone:'UTC' }).format(new Date(d + 'T00:00:00Z')) : 'Not confirmed';
  const say = (s: string) => { status.textContent = s; const local = body.querySelector<HTMLElement>('[data-dialog-status]'); if (local) local.textContent = s; };
  const readLatest = () => { records = cleanRecords(holatOqi<unknown>(TRACKER_KEY, [])); };
  function save(next: TrackerRecord[], message: string) {
    // Bound serialized state under the existing account storage limit; do not silently lose records.
    if (next.length > 51 || new TextEncoder().encode(JSON.stringify(next)).length > 140_000) { say('Storage limit reached. Remove an application or shorten notes.'); return false; }
    if (!holatYoz(TRACKER_KEY, next)) { say('Could not save in this browser. Your last saved state is unchanged.'); return false; }
    records = next; render(); say(message); return true;
  }
  function update(a: Application, message = 'Application updated.') {
    readLatest(); return save(records.map(r => r.id === a.id ? a : r), message);
  }
  function open(title: string, contents: HTMLElement, trigger?: HTMLElement) {
    if (!dialog.open) opener = trigger ?? document.activeElement as HTMLElement;
    const titleEl = el('h2', '', title); titleEl.id = 'at-dialog-title';
    const message = el('p','at-status');message.dataset.dialogStatus='';message.setAttribute('role','status');
    body.replaceChildren(append(el('div','at-dialog-head'),titleEl,button('Close',closeDialog)), message, contents);
    if (!dialog.open) dialog.showModal();
    titleEl.tabIndex = -1; titleEl.focus();
  }
  function closeDialog() {
    dialog.close();
    // Saving can rebuild the opener. Restore focus before the next interaction.
    const appId = opener?.dataset.detailApp;
    const origin = opener?.dataset.detailOrigin;
    const fromIndex=origin==='workspace-index';
    const visible=(b: HTMLElement)=>b.isConnected&&(!fromIndex||index.open)&&!!b.getClientRects().length;
    const candidates = appId ? Array.from((fromIndex?indexList:main).querySelectorAll<HTMLButtonElement>('button[data-detail-app]'))
      .filter(b => b.dataset.detailApp === appId&&visible(b)) : [];
    const restored = opener&&visible(opener) ? opener : candidates.find(b => b.dataset.detailOrigin === origin) ?? candidates[0];
    (restored ?? (fromIndex?(index.open?indexSearch:indexSummary):view==='tasks'?main.querySelector<HTMLSelectElement>('[data-task-filter]'):null) ?? $<HTMLButtonElement>('[data-action="add"]')).focus();
    opener = null;
  }
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeDialog();
  });
  function detailButton(a: Application, label: string, origin: string, cls = '') {
    const b = button(label, () => details(a.id, b), cls);
    b.dataset.detailApp = a.id;
    b.dataset.detailOrigin = origin;
    return b;
  }
  function bar(a: Application) {
    const p = el('progress'); p.max = 100; p.value = progress(a); p.setAttribute('aria-label', 'Checklist progress');
    return append(el('div','at-progress'), append(el('div','at-row'),el('span','at-muted','Checklist'),el('strong','',`${progress(a)}%`)), p);
  }
  function metric(label: string, value: string, hint: string) {
    return append(el('article','at-metric'),el('p','at-muted',label),el('strong','at-number',value),el('p','at-muted',hint));
  }
  function stageSelect(a: Application) {
    const s = select(STAGES, a.stage); s.setAttribute('aria-label', `Stage for ${a.name}`);
    s.addEventListener('change', () => { const next=s.value as Stage; if(update({ ...a, stage:next }, `Moved to ${next}.`)) { const target=Array.from(main.querySelectorAll<HTMLElement>('[data-app]')).find(c=>c.dataset.app===a.id);(target?.querySelector('select') ?? main.querySelector<HTMLInputElement>('[data-dashboard-search]'))?.focus(); } });
    return s;
  }
  function card(a: Application, drag = false) {
    const d = deadline(a), due = d && active(a) && kunFarqi(today,d) <= 7;
    const c = el('article','at-card'); c.dataset.app = a.id;
    const title = detailButton(a, a.name, 'card', 'at-card-title');
    const country = el('span','at-country', a.country || 'Country not set');
    c.append(append(el('div','at-row at-meta'), country, el('span','at-tag', priorityFor(a,d,today) + ' priority')),
      title, el('p',due ? 'at-due' : 'at-muted', active(a) ? deadlineText(d,today) : a.stage),
      el('p','at-date',d ? dateLabel(d) + (a.manualDate ? ' · Personal' : ' · Catalog') : 'Verify official date'),
      bar(a), websites(program(a),a.source,a.name,true), stageSelect(a));
    if (drag) { c.draggable = true; c.addEventListener('dragstart', e => { e.dataTransfer?.setData('text/plain',a.id); if(e.dataTransfer) e.dataTransfer.effectAllowed='move'; }); }
    return c;
  }
  function ordered(list: Application[]) {
    return [...list].sort((a,b) => Number(active(b))-Number(active(a)) || (deadline(a)||'9999').localeCompare(deadline(b)||'9999') || a.name.localeCompare(b.name));
  }
  function renderIndex() {
    const focused=indexList.contains(document.activeElement)?(document.activeElement as HTMLElement).dataset.detailApp:undefined;
    const apps=ordered(appList()), q=indexSearch.value.trim().toLocaleLowerCase();
    $<HTMLElement>('[data-index-count]').textContent=String(apps.length);
    const matches=apps.filter(a=>!q||[a.name,a.country,a.stage].some(v=>v.toLocaleLowerCase().includes(q)));
    $<HTMLElement>('[data-index-results]').textContent=`${matches.length} of ${apps.length} applications`;
    indexList.replaceChildren(...matches.map(a=>append(el('div','at-index-item'),detailButton(a,a.name,'workspace-index'),el('span','at-muted',[a.country,a.stage].filter(Boolean).join(' · ')))));
    if(!matches.length)indexList.append(el('p','at-muted',apps.length?'No applications match your search.':'No tracked applications. Add an application to begin.'));
    if(focused&&!dialog.open&&index.open){
      const target=Array.from(indexList.querySelectorAll<HTMLButtonElement>('button[data-detail-app]')).find(b=>b.dataset.detailApp===focused);
      (target??indexSearch).focus();
    }
  }
  function dashboard() {
    const apps = appList(), total = apps.reduce((n,a)=>n+a.tasks.length,0), done = apps.reduce((n,a)=>n+a.tasks.filter(t=>t.done).length,0);
    const { upcoming, overdue, unknown } = deadlineAlertGroups(apps, catalog, today);
    const mismatches=apps.filter(a=>active(a)&&evaluateRules(program(a),profile()).some(r=>r.result==='Check mismatch'));
    const weekly = apps.reduce((n,a)=>n+a.tasks.filter(t=>t.done&&t.completed&&kunFarqi(t.completed,today)>=0&&kunFarqi(t.completed,today)<7).length,0);
    let alertsPanel: HTMLElement | null = null;
    if (upcoming.length || overdue.length || unknown.length || mismatches.length) {
      const alerts = append(el('section','at-alerts'),el('h2','','Action needed'));
      const deadlineGroup = (title: string, items: Application[]) => {
        if (!items.length) return;
        const group = append(el('div','at-alert-group'),el('h3','',title));
        items.slice(0,5).forEach(a=>group.append(detailButton(a,`${a.name} · ${deadlineText(deadline(a),today)}`,'deadline-alert','at-alert')));
        if (items.length > 5) group.append(el('p','at-muted',`${items.length-5} more in All applications.`));
        alerts.append(group);
      };
      deadlineGroup('Due today or within 14 days',upcoming);
      deadlineGroup('Past dates — verify current status',overdue);
      mismatches.slice(0,3).forEach(a=>alerts.append(detailButton(a,a.name+' · Check eligibility mismatch','eligibility-alert','at-alert')));
      if(mismatches.length > 3) alerts.append(el('p','at-muted',`${mismatches.length-3} more eligibility checks in All applications.`));
      if(unknown.length) alerts.append(el('p','at-muted',`${unknown.length} active application(s) have an unconfirmed deadline. Check the official source.`));
      alertsPanel=alerts;
    }
    const grid = append(el('div','at-metrics'),metric('Applications',String(apps.length),`${apps.filter(active).length} in preparation`),metric('Submitted or later',String(apps.filter(a=>!active(a)).length),'Submitted, interview or decision'),metric('Overall checklist',total ? Math.round(done*100/total)+'%' : '0%',`${done} of ${total} tasks`),metric('Due within 14 days',String(upcoming.length),`${overdue.length} overdue`));
    if(alertsPanel)main.append(alertsPanel);
    const goal=profile().weeklyGoal, weeklyBar=el('progress'); weeklyBar.max=goal; weeklyBar.value=Math.min(weekly,goal); weeklyBar.setAttribute('aria-label','Weekly task goal');
    const weeklyCard=append(el('section','at-card at-weekly'),el('h2','','Weekly goal'),el('strong','at-number',`${weekly} / ${goal}`),weeklyBar,el('p','at-muted','Tasks completed in the last 7 days'));
    const next=ordered(apps.filter(a=>active(a)&&deadline(a)&&kunFarqi(today,deadline(a))>=0))[0];
    const nextCard=append(el('section','at-card'),el('h2','','Next deadline'));
    if(next) nextCard.append(detailButton(next,next.name,'next-deadline','at-card-title'),el('strong','at-due',deadlineText(deadline(next),today)),el('p','at-date',dateLabel(deadline(next))+(next.manualDate?' · Personal':' · Catalog — verify official date')));
    else nextCard.append(el('p','at-muted','No upcoming recorded deadline. Review past or missing dates separately.'));
    const dashboardFocus=append(el('div','at-dashboard-focus'),weeklyCard,nextCard);
    if(apps.length)main.append(dashboardFocus,grid);
    const heading = append(el('div','at-row at-section-head'),el('h2','','All applications'),el('span','at-muted',`${apps.length} tracked`)); main.append(heading);
    if(!apps.length) {
      dashboardQuery='';
      const empty = append(el('section','at-empty'),el('h3','','Start with a scholarship'),el('p','at-muted','Add an opportunity from the catalog or create a custom application.'),button('Browse opportunities',()=>addDialog(),'at-primary')); main.append(empty);
      const suggestions = el('div','at-suggestions');
      Array.from(catalog.values()).slice(0,6).forEach(p=>suggestions.append(button(`${p.name} — ${p.country}`,()=>addDialog(p.id))));
      main.append(suggestions,grid,dashboardFocus);
    } else {
      const search=input('search',dashboardQuery); search.placeholder='Name, country or stage'; search.dataset.dashboardSearch='';
      const results=el('p','at-muted'); results.setAttribute('role','status');
      const cards=el('div','at-cards');
      const filterCards=()=>{
        dashboardQuery=search.value;
        const q=dashboardQuery.trim().toLocaleLowerCase();
        const visible=ordered(apps.filter(a=>!q||[a.name,a.country,a.stage].some(v=>v.toLocaleLowerCase().includes(q))));
        results.textContent=`${visible.length} of ${apps.length} applications`;
        cards.replaceChildren(...visible.map(a=>card(a)));
        if(!visible.length)cards.append(el('p','at-muted','No applications match your search.'));
      };
      search.addEventListener('input',filterCards);
      const searchField=field('Search applications',search);searchField.classList.add('at-dashboard-search-field');
      main.append(searchField,results,cards);filterCards();
    }
  }
  const queueCheckboxes = () => Array.from(main.querySelectorAll<HTMLInputElement>('input[data-queue-task]'));
  function taskWorkspace() {
    const apps = ordered(appList()), total = apps.reduce((n,a)=>n+a.tasks.length,0), completed = apps.reduce((n,a)=>n+a.tasks.filter(t=>t.done).length,0);
    const controls = append(el('div','at-row at-task-head'),el('h2','','Tasks'));
    const filter = select(TASK_FILTERS,taskFilter);
    filter.dataset.taskFilter='';
    filter.addEventListener('change',()=>{taskFilter=filter.value as TaskFilter;render();main.querySelector<HTMLSelectElement>('[data-task-filter]')?.focus();});
    controls.append(field('Task status',filter));
    main.append(controls,el('p','at-muted',`${total-completed} open · ${completed} completed · ${total} total tasks`));
    const queue = taskQueue(apps,taskFilter);
    if (!queue.length) { main.append(el('p','at-muted','No tasks match this view. Add an application or change the task status filter.')); return; }
    const list = el('div','at-list');
    for (const {application:a,tasks,done,total} of queue) {
      const c = el('section','at-card'); c.dataset.app=a.id;
      c.append(el('h3','',a.name),el('p','at-muted',`${a.stage} · ${done} of ${total} tasks completed`));
      const d=deadline(a);
      c.append(el('p','at-date',d ? dateLabel(d)+(a.manualDate?' · Personal':' · Catalog — verify official date') : 'Deadline unconfirmed'));
      const items=el('ul','at-task-preview'); items.setAttribute('role','list');
      for(const t of tasks) {
        const check=input('checkbox',''); check.checked=t.done;
        check.dataset.queueTask=JSON.stringify([a.id,t.id]);
        check.setAttribute('aria-label', t.title+' — '+a.name);
        check.addEventListener('change',()=>{
          if (view !== 'tasks' || !main.contains(check)) return;
          // A pointer click can leave focus elsewhere on some browsers. Preserve the logical task target.
          check.focus();
          const change=prepareQueueTaskChange(holatOqi<unknown>(TRACKER_KEY, []),a,t,check.checked,toshkentBugun());
          records=change.records;
          if (change.reason !== 'change') {
            render();
            if (change.reason === 'stale') say('This task changed elsewhere. Review the latest checklist before trying again.');
            return;
          }
          if (!save(change.next,'Checklist saved.')) check.checked=t.done;
        });
        const label=append(el('label','at-check at-queue-check'),check,el('strong','',t.title));
        items.append(append(el('li'),label,el('span','at-muted',t.group+' · '+(t.done?(t.completed?'Completed '+dateLabel(t.completed):'Completed'):'Open'))));
      }
      c.append(items,detailButton(a,'Open application: '+a.name,'task-queue'));
      list.append(c);
    }
    main.append(list);
  }
  function board() {
    const board = el('div','at-board'); board.setAttribute('aria-label','Application board');
    STAGES.forEach(stage=>{
      const items=ordered(appList().filter(a=>a.stage===stage));
      const col=append(el('section','at-column'),append(el('div','at-row'),el('h2','',stage),el('span','at-tag',String(items.length))));
      if(!items.length) col.append(el('p','at-muted','No applications'));
      items.forEach(a=>col.append(card(a,true)));
      col.addEventListener('dragover',e=>{e.preventDefault(); col.classList.add('at-drop');});
      col.addEventListener('dragleave',e=>{if(!col.contains(e.relatedTarget as Node)) col.classList.remove('at-drop');});
      col.addEventListener('drop',e=>{e.preventDefault();col.classList.remove('at-drop'); const a=appList().find(x=>x.id===e.dataTransfer?.getData('text/plain')); if(a&&a.stage!==stage) update({...a,stage},`Moved to ${stage}.`);});
      board.append(col);
    }); main.append(board);
  }
  function calendar() {
    const [y,m]=month.split('-').map(Number), start=new Date(Date.UTC(y,m-1,1)), end=new Date(Date.UTC(y,m,0));
    const move=(delta:number)=>{month=new Date(Date.UTC(y,m-1+delta,1)).toISOString().slice(0,7);render();main.querySelectorAll<HTMLButtonElement>('.at-section-head button')[delta<0?0:2]?.focus();};
    main.append(append(el('div','at-row at-section-head'),el('h2','',new Intl.DateTimeFormat('en',{month:'long',year:'numeric',timeZone:'UTC'}).format(start)),
      append(el('div','at-actions'),button('Previous',()=>move(-1)),button('Today',()=>{month=today.slice(0,7);render();}),button('Next',()=>move(1)))));
    const cal=el('div','at-calendar');
    ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(s=>cal.append(el('div','at-weekday',s)));
    for(let i=0;i<(start.getUTCDay()+6)%7;i++) cal.append(el('div','at-day at-blank'));
    for(let day=1;day<=end.getUTCDate();day++){
      const d=new Date(Date.UTC(y,m-1,day)).toISOString().slice(0,10), box=append(el('div',d===today?'at-day at-today':'at-day'),el('strong','',String(day)));
      appList().filter(a=>deadline(a)===d).forEach(a=>box.append(detailButton(a,a.name,'calendar-event','at-event')));
      cal.append(box);
    }
    main.append(cal,el('h2','at-section-head','Deadlines this month'));
    const dates=ordered(appList().filter(a=>deadline(a).startsWith(month)));
    const list=el('div','at-list'); dates.forEach(a=>list.append(detailButton(a,`${dateLabel(deadline(a))} · ${a.name}`,'calendar-list')));
    if(!dates.length) list.append(el('p','at-muted','No confirmed or personal deadlines this month.'));
    main.append(list);
  }
  function compare() {
    const apps=ordered(appList()), section=el('section','at-compare');
    const heading=el('h2','','Compare applications');heading.id='at-compare-title';
    section.setAttribute('aria-labelledby',heading.id);
    section.append(heading,el('p','at-muted','Compare source-backed information. Funding and eligibility are not award predictions.'));
    main.append(section);
    if (!apps.length) {
      section.append(append(el('div','at-empty'),el('h3','','Nothing to compare yet'),el('p','at-muted','Add an application to compare funding, deadlines, eligibility and progress.'),button('Add an application',()=>addDialog(),'at-primary')));
      return;
    }
    const wrap=el('div','at-table-wrap');
    wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Scrollable application comparison');
    const table=el('table'),caption=el('caption','','Application comparison'),head=el('thead'),hr=el('tr');
    ['Application','Country','Funding','Deadline','Eligibility checks','Progress'].forEach(x=>{const th=el('th','',x);th.scope='col';hr.append(th);});
    head.append(hr);table.append(caption,head);const tb=el('tbody');
    for (const a of apps) {
      const p=program(a),row=el('tr'),name=el('th');name.scope='row';name.append(detailButton(a,a.name,'compare-row','at-card-title'));
      const d=deadline(a), date=el('td'), rules=el('td'), results=evaluateRules(p,profile());
      if(d) date.append(el('strong','',dateLabel(d)),el('span','at-muted',a.manualDate?'Personal':p?'Catalog — verify official date':'Saved date — verify official date'));
      else date.append(el('span','at-muted','Unconfirmed'));
      if(results.length){
        const list=el('ul','at-compare-rules');list.setAttribute('role','list');
        for(const r of results)list.append(append(el('li'),el('strong','',r.label),el('span','at-muted',r.result)));
        rules.append(list);
      } else rules.append(el('p','at-muted','Review official criteria'));
      row.append(name,el('td','',a.country||'Country not set'),el('td','',p?.funding||'Not verified'),date,rules,el('td','',progress(a)+'%'));tb.append(row);
    }
    table.append(tb);wrap.append(table);section.append(wrap);
  }
  function render() {
    const oldQueue=queueCheckboxes(), focusedTask=oldQueue.find(b=>b===document.activeElement)?.dataset.queueTask;
    const remembered=oldQueue.map(b=>b.dataset.queueTask!);
    const oldTaskFilter=main.querySelector<HTMLSelectElement>('[data-task-filter]');
    const taskFilterFocused=!!oldTaskFilter&&document.activeElement===oldTaskFilter;
    const oldSearch=main.querySelector<HTMLInputElement>('[data-dashboard-search]');
    const searchFocused=!!oldSearch && document.activeElement===oldSearch;
    const selection=searchFocused?[oldSearch!.selectionStart,oldSearch!.selectionEnd] as const:null;
    today=toshkentBugun();main.replaceChildren();renderIndex();
    root!.querySelectorAll<HTMLButtonElement>('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
    if(view==='board')board();else if(view==='tasks')taskWorkspace();else if(view==='calendar')calendar();else if(view==='compare')compare();else dashboard();
    if(view==='tasks' && focusedTask!==undefined) {
      const boxes=queueCheckboxes(), targetKey=queueFocusKey(remembered,boxes.map(b=>b.dataset.queueTask!),focusedTask);
      const target=targetKey===null?null:boxes.find(b=>b.dataset.queueTask===targetKey);
      (target??main.querySelector<HTMLSelectElement>('[data-task-filter]'))?.focus();
    } else if(taskFilterFocused&&view==='tasks')main.querySelector<HTMLSelectElement>('[data-task-filter]')?.focus();
    if(searchFocused&&view==='dashboard'){
      const search=main.querySelector<HTMLInputElement>('[data-dashboard-search]');
      if(search){search.focus();if(selection&&selection[0]!==null&&selection[1]!==null)search.setSelectionRange(selection[0],selection[1]);}
      else $<HTMLButtonElement>('[data-action="add"]').focus();
    }
  }
  function addDialog(initial='') {
    if(appList().length>=50){say('You can track up to 50 applications.');return;}
    const form=el('form','at-form'), picker=el('select'), custom=el('option','','Custom application');custom.value='';picker.append(custom);
    for(const p of catalog.values()){const o=el('option','',p.name+' — '+p.country);o.value=p.id;picker.append(o);} picker.value=initial;
    const name=input('text',''), country=input('text','',100), d=input('date',''), url=input('url','',1800), info=el('p','at-muted');
    const fields=append(el('div','at-form-grid'),field('Application name',name),field('Country',country),field('Deadline (optional; edit to set personal date)',d),field('Website URL (optional)',url));
    const websiteArea=el('div');
    const change=()=>{const p=catalog.get(picker.value);websiteArea.replaceChildren(websites(p,'',p?.name ?? ''));name.required=!p;name.disabled=country.disabled=url.disabled=!!p;name.value=p?.name||'';country.value=p?.country||'';url.value=p?.source||'';d.value=p?.deadline||'';info.textContent=p?`${p.funding} ${p.deadlineNote||''} ${p.deadline?'Source reviewed '+p.reviewed:'Deadline not confirmed.'}`:'Enter a name and check the deadline at the source.';};picker.addEventListener('change',change);change();
    const submit=el('button','at-primary','Add application');submit.type='submit';
    form.append(field('Choose from Tayanch catalog or add manually',picker),fields,info,websiteArea,submit);
    form.addEventListener('submit',e=>{e.preventDefault();readLatest();const p=catalog.get(picker.value);if(appList().length>=50||(!p&&!name.value.trim())){say('Enter an application name or remove an existing application.');return;}
      if(p&&appList().some(a=>a.programId===p.id)){info.textContent='This program is already in your tracker.';return;}
      if(save([...records,makeApplication(p??null,name.value,country.value,d.value,url.value)],'Application added.'))closeDialog();});
    open('Add application',form);
  }
  function details(id:string, trigger: HTMLButtonElement) {
    const a=appList().find(x=>x.id===id);if(!a)return;const p=program(a), wrap=el('div','at-form');
    const stage=select(STAGES,a.stage), priority=select(PRIORITIES,a.priority), d=input('date',deadline(a)), name=input('text',a.name), country=input('text',a.country,100), url=input('url',a.source,1800), notes=el('textarea');notes.value=a.notes;notes.maxLength=700;
    name.required=true;name.disabled=country.disabled=url.disabled=!!p;
    const form=el('form','at-form');const submit=el('button','at-primary','Save details');submit.type='submit';
    form.append(append(el('div','at-form-grid'),field('Name',name),field('Country',country),field('Stage',stage),field('Priority',priority),field('Deadline',d),field('Website URL',url)),field('Notes (optional, no sensitive document contents)',notes),submit);
    form.addEventListener('submit',e=>{e.preventDefault();readLatest();const current=appList().find(x=>x.id===id);if(!current)return;
      if(update({...current,name:name.value.trim(),country:country.value.trim(),source:safeUrl(url.value),stage:stage.value as Stage,priority:priority.value as Priority,deadline:validDate(d.value),manualDate:!p||d.value!==p.deadline,notes:notes.value}))closeDialog();});
    const timeline=el('ol','at-timeline');STAGES.forEach((s,i)=>{const li=el('li',i<=STAGES.indexOf(a.stage)?'at-current':'',s);if(s===a.stage)li.setAttribute('aria-current','step');timeline.append(li);});
    wrap.append(timeline,bar(a));
    if(p){wrap.append(el('p','at-muted',p.funding),el('p','at-muted',(p.deadlineNote||'')+' '+(p.reviewed?'Source reviewed '+p.reviewed+'.':'')));
      if(p.deadlineSource)wrap.append(link('Deadline source',p.deadlineSource));}
    wrap.append(websites(p,a.source,a.name));
    wrap.append(el('p','at-muted','External links open in a new tab. A listed portal does not mean applications are open or eligibility is confirmed.'));
    wrap.append(form,el('h3','','Eligibility checks'));
    const res=evaluateRules(p,profile()); if(!res.length)wrap.append(el('p','at-muted','No structured rules verified. Review official requirements.'));
    res.forEach(r=>wrap.append(append(el('div','at-rule'),el('strong','',r.result),el('p','',r.label),link('Official criterion',r.source))));
    wrap.append(el('p','at-muted','Partial checks only; eligibility and admission are not guaranteed. Profile age is self-reported; confirm the official cutoff.'));
    wrap.append(el('h3','','Document checklist'));
    const taskArea=el('div','at-checklist');
    const refreshTasks=()=>{const current=appList().find(x=>x.id===id);if(!current)return;taskArea.replaceChildren();const pp=wrap.querySelector('progress');if(pp)pp.value=progress(current);const caption=wrap.querySelector('.at-progress strong');if(caption)caption.textContent=progress(current)+'%';
      groups.forEach(g=>{const ts=current.tasks.filter(t=>t.group===g);if(!ts.length)return;const sec=append(el('section','at-task-group'),el('h4','',g));
        ts.forEach(t=>{const check=input('checkbox','');check.checked=t.done;check.addEventListener('change',()=>{readLatest();const cur=appList().find(x=>x.id===id);if(cur&&update({...cur,tasks:cur.tasks.map(v=>v.id===t.id?{...v,done:check.checked,completed:check.checked?today:''}:v)},'Checklist saved.')){const pp=wrap.querySelector('progress');if(pp)pp.value=progress(appList().find(x=>x.id===id)!);const caption=wrap.querySelector('.at-progress strong');if(caption)caption.textContent=progress(appList().find(x=>x.id===id)!)+'%';}else check.checked=t.done;});
          const label=append(el('label','at-check'),check,el('span','',t.title));
          const remove=button('Remove',()=>{
            const position=Array.from(taskArea.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')).indexOf(check);
            readLatest();const cur=appList().find(x=>x.id===id);
            if(cur&&update({...cur,tasks:cur.tasks.filter(v=>v.id!==t.id)},'Task removed.')){
              refreshTasks();
              const remaining=taskArea.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
              // Focus a surviving task, not another destructive Remove button.
              (remaining[Math.min(Math.max(position,0),remaining.length-1)] ?? newTask).focus();
            }
          },'at-small');remove.setAttribute('aria-label','Remove task: '+t.title);
          sec.append(append(el('div','at-row'),label,remove));});taskArea.append(sec);});};
    refreshTasks();wrap.append(taskArea);
    const newTask=input('text',''), group=select(groups,'Application'), taskForm=el('form','at-form-grid'), taskSubmit=el('button','','Add task');taskSubmit.type='submit';newTask.required=true;
    taskForm.append(field('New checklist task',newTask),field('Group',group),taskSubmit);
    taskForm.addEventListener('submit',e=>{e.preventDefault();readLatest();const cur=appList().find(x=>x.id===id);if(!cur||!newTask.value.trim())return;if(cur.tasks.length>=30){say('Task limit: 30 per application.');return;}if(update({...cur,tasks:[...cur.tasks,{id:newId(),group:group.value,title:newTask.value.trim(),done:false,completed:''}]},'Task added.')){newTask.value='';refreshTasks();}});
    wrap.append(taskForm,button('Remove application',()=>{if(!window.confirm('Remove this application and its checklist?'))return;readLatest();if(save(records.filter(r=>r.id!==id),'Application removed.'))closeDialog();},'at-danger'));
    open(a.name,wrap,trigger);
  }
  function editProfile() {
    const p=profile(), form=el('form','at-form'), row=el('div','at-form-grid');
    const specs=[['age','Age (check cutoff date)',1,120],['graduation','High school graduation year',1900,2200],['sat','SAT score',400,1600],['ielts','IELTS score',0,9],['average','High school average (%)',0,100],['weeklyGoal','Weekly task goal',1,30]] as const;
    const fields=specs.map(([key,label,min,max])=>{const i=input('number',String(p[key]));i.min=String(min);i.max=String(max);i.step=key==='ielts'?'0.5':key==='average'?'0.1':'1';if(key==='weeklyGoal')i.required=true;row.append(field(label,i));return [key,i] as const;});
    const interests=input('text',p.interests,300), submit=el('button','at-primary','Save profile');submit.type='submit';
    form.append(el('p','at-muted','All academic fields are optional. Stored privately using the workspace storage described above.'),row,field('Study interests',interests),submit);
    form.addEventListener('submit',e=>{e.preventDefault();const next={...p,interests:interests.value};fields.forEach(([k,i])=>{if(k==='weeklyGoal')next.weeklyGoal=Number(i.value);else next[k]=i.value;});readLatest();if(save([next,...records.filter(r=>r.id!=='_profile')],'Profile saved.'))closeDialog();});open('Profile & weekly goals',form);
  }
  root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view!;render();}));
  root.querySelectorAll<HTMLButtonElement>('[data-action]').forEach(b=>b.addEventListener('click',()=>{
    switch(b.dataset.action){case 'add':addDialog();break;case 'profile':editProfile();break;case 'csv':{const blob=new Blob(['\uFEFF',trackerCSV(appList(),catalog)],{type:'text/csv;charset=utf-8'});const u=URL.createObjectURL(blob), a=el('a');a.href=u;a.download='admission-tracker.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);break;}case 'print':view='dashboard';dashboardQuery='';render();window.print();break;}
  }));
  window.addEventListener('tayanch:holat-yangilandi',e=>{if((e as CustomEvent).detail?.kalitlar?.includes(TRACKER_KEY)){readLatest();render();say('Account copy updated.');}});
  window.addEventListener('storage',e=>{if(e.key===TRACKER_KEY){readLatest();render();}});
  indexSearch.addEventListener('input',renderIndex);
  let wideIndex: boolean | undefined;
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(([entry])=>{
    const wide=entry.contentRect.width>=1040;
    if(wideIndex===wide)return;
    wideIndex=wide;
    if(!wide&&index.open&&index.contains(document.activeElement)&&document.activeElement!==indexSummary)indexSummary.focus();
    index.open=wide;
  }).observe(root);
  $<HTMLElement>('[data-toolbar]').hidden=false;render();
  const syncButton=$<HTMLButtonElement>('[data-sync]'), syncStatus=$<HTMLElement>('[data-sync-status]');
  const syncUI=()=>{const s=sinxronHolati();syncButton.hidden=!(s==='sorov'||s==='keyin');
    syncStatus.textContent=s==='faol'?'Account sync is enabled.':s==='sorov'||s==='keyin'?'Browser only. Saving to account imports this browser’s Tayanch data (including tracker records).':s==='mahalliy'?'Account sync disabled on this device.':'Browser only. Sign in to use account sync.';};
  syncButton.addEventListener('click',async()=>{syncButton.disabled=true;try{await importQil();readLatest();render();say('Account import completed.');}catch{say('Could not import. Check your connection and try again.');}finally{syncButton.disabled=false;syncUI();}});
  sinxronSoroviniKut(syncUI);syncUI();void hisobniUla().then(syncUI,syncUI);
  window.addEventListener('pageshow',e=>{if(e.persisted){readLatest();render();syncUI();}});
}
