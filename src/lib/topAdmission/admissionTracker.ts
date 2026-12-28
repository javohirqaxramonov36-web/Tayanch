// Private applicant workspace. No predictions; dates and rules require an explicit source.
import { kunFarqi, sanaTogri } from '../muddat.ts';
import type { OfficialAdmissionLink } from './admissionOfficialLinks.ts';
export const TRACKER_KEY = 'tayanch:admission-tracker:v1';
export const STAGES = ['Researching', 'Preparing', 'Ready to submit', 'Submitted', 'Interview', 'Decision'] as const;
export type Stage = typeof STAGES[number];
export const PRIORITIES = ['Auto', 'High', 'Normal', 'Low'] as const;
export type Priority = typeof PRIORITIES[number];
export type Rule = { field: 'sat' | 'ielts' | 'age' | 'graduation' | 'average'; op: '>=' | '<' | '='; value: number; label: string; source: string };
export type Program = { id: string; name: string; country: string; deadline: string; deadlineSource: string; source: string; funding: string; reviewed: string; deadlineNote?: string; rules?: Rule[]; tasks?: string[]; links?: OfficialAdmissionLink[] };
export type Task = { id: string; group: string; title: string; done: boolean; completed: string };
export type Application = { id: string; programId: string; name: string; country: string; deadline: string; manualDate: boolean; source: string; stage: Stage; priority: Priority; notes: string; tasks: Task[] };
export type Profile = { id: '_profile'; age: string; graduation: string; sat: string; ielts: string; average: string; interests: string; weeklyGoal: number };
export type TrackerRecord = Application | Profile;
export const blankProfile = (): Profile => ({ id: '_profile', age: '', graduation: '', sat: '', ielts: '', average: '', interests: '', weeklyGoal: 5 });
const str = (v: unknown, max = 180) => typeof v === 'string' ? v.slice(0, max) : '';
export function safeUrl(v: unknown) {
  try { const u = new URL(str(v, 1800)); return ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password ? u.href : ''; } catch { return ''; }
}
export const validDate = (v: unknown): string => sanaTogri(v) ? v : '';
export const newId = () => crypto.randomUUID();
export const groups = ['Research', 'Documents', 'Application', 'After submission'];
const baseTasks = [
  ['Research', 'Check degree, eligibility and funding'], ['Research', 'Verify official application deadline'],
  ['Documents', 'Check passport and name spelling'], ['Documents', 'Prepare diploma and transcripts'],
  ['Documents', 'Check language / admissions test requirements'], ['Documents', 'Check recommendation and essay requirements'],
  ['Application', 'Review application and all required fields'], ['Application', 'Submit on official portal'],
  ['After submission', 'Save confirmation and monitor decision'],
];
export function makeApplication(p: Program | null, name: string, country: string, deadline: string, source: string): Application {
  return { id: newId(), programId: p?.id ?? '', name: p?.name ?? name.trim(), country: p?.country ?? country.trim(),
    deadline: validDate(deadline), manualDate: !p || deadline !== p.deadline, source: safeUrl(p?.source || source),
    stage: 'Researching', priority: 'Auto', notes: '', tasks: [...baseTasks, ...(p?.tasks ?? []).map(t => ['Documents', t])].map(([group, title]) => ({ id: newId(), group, title, done: false, completed: '' })) };
}
export function cleanRecords(raw: unknown): TrackerRecord[] {
  if (!Array.isArray(raw)) return [];
  const records: TrackerRecord[] = [], seen = new Set<string>();
  for (const v of raw.slice(0, 51)) {
    if (!v || typeof v !== 'object' || typeof v.id !== 'string' || seen.has(v.id)) continue;
    seen.add(v.id);
    if (v.id === '_profile') {
      records.push({ id: '_profile', age: str(v.age, 3), graduation: str(v.graduation, 4), sat: str(v.sat, 4), ielts: str(v.ielts, 4), average: str(v.average, 5), interests: str(v.interests, 300), weeklyGoal: Math.max(1, Math.min(30, Math.round(Number(v.weeklyGoal) || 5))) });
      continue;
    }
    const name = str(v.name).trim(); if (!name) continue;
    const taskIds = new Set<string>();
    const tasks: Task[] = (Array.isArray(v.tasks) ? v.tasks : []).slice(0, 30).flatMap((t: any) => {
      if (!t || typeof t.id !== 'string' || taskIds.has(t.id) || !str(t.title).trim()) return [];
      taskIds.add(t.id);
      return [{ id: str(t.id, 100), group: groups.includes(t.group) ? t.group : 'Application', title: str(t.title), done: t.done === true, completed: t.done === true ? validDate(t.completed) : '' }];
    });
    records.push({ id: str(v.id, 100), programId: str(v.programId), name, country: str(v.country, 100), deadline: validDate(v.deadline), manualDate: v.manualDate === true, source: safeUrl(v.source), stage: STAGES.includes(v.stage) ? v.stage : STAGES[0], priority: PRIORITIES.includes(v.priority) ? v.priority : 'Auto', notes: str(v.notes, 700), tasks });
  }
  return records;
}
export const appsOnly = (records: TrackerRecord[]) => records.filter((r): r is Application => r.id !== '_profile');
export const TASK_FILTERS = ['Open tasks', 'Completed tasks', 'All tasks'] as const;
export type TaskFilter = typeof TASK_FILTERS[number];
export function taskQueue(apps: readonly Application[], filter: TaskFilter) {
  return apps.flatMap(a => {
    const tasks = a.tasks.filter(t => filter === 'All tasks' || t.done === (filter === 'Completed tasks'));
    const done = a.tasks.filter(t => t.done).length;
    return tasks.length ? [{ application: a, tasks, done, total: a.tasks.length }] : [];
  });
}

// Compare the JSON shape, independent of object-key order. Reject any value that cleaning
// would drop, truncate, coerce or replace, including unrelated records, before saving.
function sameQueueSnapshot(raw: unknown, clean: unknown): boolean {
  if (Object.is(raw, clean)) return true;
  if (Array.isArray(clean)) {
    return Array.isArray(raw) && raw.length === clean.length && Object.keys(raw).length === raw.length &&
      clean.every((v,i) => Object.hasOwn(raw,i) && sameQueueSnapshot(raw[i],v));
  }
  if (!clean || typeof clean !== 'object' || !raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
  if (Object.getPrototypeOf(raw) !== Object.prototype && Object.getPrototypeOf(raw) !== null) return false;
  const a = raw as Record<string, unknown>, b = clean as Record<string, unknown>, keys = Object.keys(b);
  return Object.keys(a).length === keys.length && keys.every(k => Object.hasOwn(a,k) && sameQueueSnapshot(a[k],b[k]));
}
// The Tasks workspace only changes the exact visible task against the freshest browser snapshot.
export function prepareQueueTaskChange(raw: unknown, expectedApp: Pick<Application, 'id' | 'name' | 'programId'>, expected: Task, checked: boolean, date: string) {
  const records = cleanRecords(raw);
  const stale = { records, next: null, reason: 'stale' as const };
  if (!sameQueueSnapshot(raw, records)) return stale;
  // Reject both duplicate raw identifiers and collisions after the normal ID length bound.
  const rawApps = Array.isArray(raw) ? raw.filter(v => v && typeof v.id === 'string' && v.id.slice(0, 100) === expectedApp.id) : [];
  if (rawApps.length !== 1 || rawApps[0].id !== expectedApp.id || !Array.isArray(rawApps[0].tasks)) return stale;
  const rawTasks = rawApps[0].tasks.filter((t: any) => t && typeof t.id === 'string' && t.id.slice(0, 100) === expected.id);
  if (rawTasks.length !== 1 || rawTasks[0].id !== expected.id) return stale;
  const apps = appsOnly(records).filter(a => a.id === expectedApp.id);
  if (apps.length !== 1 || apps[0].name !== expectedApp.name || apps[0].programId !== expectedApp.programId) return stale;
  const current = apps[0], tasks = current.tasks.filter(t => t.id === expected.id);
  if (tasks.length !== 1) return stale;
  const task = tasks[0];
  if (task.title !== expected.title || task.group !== expected.group || task.done !== expected.done || task.completed !== expected.completed) return stale;
  if (checked === task.done) return { records, next: null, reason: 'unchanged' as const };
  const completed = checked ? validDate(date) : '';
  if (checked && !completed) return stale;
  const updated = {...current, tasks: current.tasks.map(t => t.id === expected.id ? {...t, done: checked, completed} : t)};
  return { records, next: records.map(r => r === current ? updated : r), reason: 'change' as const };
}
export function queueFocusKey(previous: readonly string[], next: readonly string[], focused: string) {
  const available = (k: string) => next.indexOf(k) >= 0 && next.indexOf(k) === next.lastIndexOf(k);
  if (available(focused)) return focused;
  const index = previous.indexOf(focused);
  if (index < 0) return null;
  for (let distance = 1; distance < previous.length; distance++) {
    if (index + distance < previous.length && available(previous[index + distance])) return previous[index + distance];
    if (index - distance >= 0 && available(previous[index - distance])) return previous[index - distance];
  }
  return null;
}
export const progress = (a: Application) => a.tasks.length ? Math.round(100 * a.tasks.filter(t => t.done).length / a.tasks.length) : 0;
export const active = (a: Application) => STAGES.indexOf(a.stage) < STAGES.indexOf('Submitted');
export function effectiveDeadline(a: Application, p?: Program) { return !a.manualDate && p ? p.deadline : a.deadline; }
// Keep still-actionable deadlines visible even if many older dates need review.
export function deadlineAlertGroups(apps: readonly Application[], catalog: ReadonlyMap<string, Program>, today: string) {
  const upcoming: Application[] = [], overdue: Application[] = [], unknown: Application[] = [];
  const date = (a: Application) => validDate(effectiveDeadline(a, catalog.get(a.programId)));
  for (const a of apps) {
    if (!active(a)) continue;
    const d = date(a);
    if (!d) { unknown.push(a); continue; }
    const days = kunFarqi(today, d);
    if (days < 0) overdue.push(a);
    else if (days <= 14) upcoming.push(a);
  }
  upcoming.sort((a,b) => date(a).localeCompare(date(b)) || a.name.localeCompare(b.name));
  overdue.sort((a,b) => date(b).localeCompare(date(a)) || a.name.localeCompare(b.name));
  return { upcoming, overdue, unknown };
}
export function deadlineText(date: string, today: string) {
  if (!date) return 'Deadline unconfirmed';
  const n = kunFarqi(today, date);
  return n < 0 ? `${-n} day${n===-1?'':'s'} overdue` : n === 0 ? 'Due today' : `${n} day${n===1?'':'s'} left`;
}
export function priorityFor(a: Application, date: string, today: string): Priority {
  if (a.priority !== 'Auto') return a.priority;
  return date && active(a) && kunFarqi(today, date) <= 7 ? 'High' : 'Normal';
}
export function evaluateRules(p: Program | undefined, profile: Profile) {
  return (p?.rules ?? []).map(r => {
    const raw = profile[r.field], n = Number(raw);
    const valid = raw.trim() !== '' && Number.isFinite(n) && (r.field === 'sat' ? n >= 400 && n <= 1600 : r.field === 'ielts' ? n >= 0 && n <= 9 : r.field === 'average' ? n >= 0 && n <= 100 : r.field === 'age' ? n > 0 && n <= 120 : n >= 1900 && n <= 2200);
    const match = r.op === '>=' ? n >= r.value : r.op === '<' ? n < r.value : n === r.value;
    return { ...r, result: !valid ? 'Not assessed' : match ? 'Meets this criterion' : 'Check mismatch' };
  });
}
export function csvCell(v: unknown) {
  const s = String(v ?? '');
  return '"' + (/^[\s]*[=+\-@\t\r]/.test(s) ? "'" + s : s).replaceAll('"', '""') + '"';
}
export function trackerCSV(apps: Application[], catalog: Map<string, Program>) {
  return [['Application', 'Country', 'Stage', 'Deadline', 'Date origin', 'Priority', 'Progress', 'Notes', 'Official link'],
    ...apps.map(a => [a.name, a.country, a.stage, effectiveDeadline(a, catalog.get(a.programId)), a.manualDate ? 'Personal' : 'Catalog', a.priority, progress(a) + '%', a.notes, a.source])].map(row => row.map(csvCell).join(',')).join('\r\n');
}
