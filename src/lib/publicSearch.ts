/** Local Pagefind search: public pages only, no query transmission or remote analytics. */
export function normalizeSearch(q: string): string {
  return q.normalize('NFC').replace(/[ʻʼ’‘'`]+/gu,'').trim();
}
export function publicResult(value: string, origin: string, base: string): string | null {
  try {
    const u = new URL(value, origin), prefix = new URL(base, origin).pathname.replace(/\/$/, '') + '/uz/';
    if (u.origin !== origin || !u.pathname.startsWith(prefix) || u.search || u.hash || /\/(hisob|kabinet|account|community|admission-tracker|loyiha-portfeli|community-preview|dizayn-lab|qidiruv)(\/|$)/i.test(decodeURIComponent(u.pathname))) return null;
    return u.pathname;
  } catch { return null; }
}
interface Result { url: string; meta?: { title?: string }; }
interface Pagefind { options: (value: {baseUrl:string;language:string})=>Promise<void>; search:(term:string)=>Promise<{results:{data:()=>Promise<unknown>}[]}>; }

function resultData(raw: unknown): Result | null {
  if (!raw || typeof raw !== 'object' || !('url' in raw) || typeof raw.url !== 'string' || !raw.url.trim()) return null;
  const meta = 'meta' in raw ? raw.meta : null;
  const title = meta && typeof meta === 'object' && 'title' in meta && typeof meta.title === 'string' ? meta.title : undefined;
  return {url: raw.url, meta: {title}};
}

type PagefindLoader = (bundle: string) => Promise<Pagefind>;
const loadLocalPagefind: PagefindLoader = bundle => import(/* @vite-ignore */ bundle);
export function startSearch(loadPagefind: PagefindLoader = loadLocalPagefind) {
  const form=document.querySelector<HTMLFormElement>('[data-search-form]'), input=form?.querySelector<HTMLInputElement>('input'), button=form?.querySelector<HTMLButtonElement>('button'), status=document.querySelector<HTMLElement>('[data-search-status]'), results=document.querySelector<HTMLOListElement>('[data-search-results]');
  if (!form||!input||!button||!status||!results||!form.dataset.bundle||!form.dataset.base) return;
  const bundle=form.dataset.bundle, base=form.dataset.base;
  let pending=0, engine:Promise<Pagefind>|undefined;
  form.hidden=false; status.hidden=false; input.disabled=false; button.disabled=false; status.textContent='Qidirish uchun so‘z kiriting.';
  form.addEventListener('submit',async event=>{
    event.preventDefault(); const id=++pending, term=normalizeSearch(input.value);
    results.replaceChildren();
    if(term.length<2){status.textContent='Kamida ikki belgi kiriting.';return;}
    status.textContent='Qidirilmoqda…';
    try {
      engine ??= loadPagefind(bundle).then(async (p:Pagefind)=>{await p.options({baseUrl:base,language:'uz'});return p;});
      const response=await (await engine).search(term); if(id!==pending)return;
      // Each result fragment is independent. Keep successful hits, even if
      // a different fragment is missing or its loader throws synchronously.
      const docs=await Promise.allSettled(response.results.slice(0,10).map(hit=>Promise.resolve().then(()=>hit.data())));
      if(id!==pending)return;
      let failed=0;
      for(const settled of docs){
        if(settled.status==='rejected'){failed++;continue;}
        const doc=resultData(settled.value); if(!doc){failed++;continue;}
        const path=publicResult(doc.url,location.origin,base); if(!path)continue;
        const li=document.createElement('li'), a=document.createElement('a'), small=document.createElement('small');
        a.href=path; a.textContent=doc.meta?.title||path; small.textContent=path;
        li.append(a,small); results.append(li);
      }
      const shown=results.children.length;
      if(failed){
        engine=undefined;
        status.textContent=shown
          ? shown+' ta ochiq sahifa ko‘rsatildi. Ayrim natijalar yuklanmadi. Qayta urinib ko‘ring.'
          : 'Ochiq natijalarni to‘liq yuklab bo‘lmadi. Qayta urinib ko‘ring.';
      }else if(shown){
        // The raw index count is not a count of verified public pages.
        status.textContent=shown+' ta ochiq sahifa ko‘rsatildi.'+(response.results.length>docs.length?' Qidiruvni aniqlashtirishingiz mumkin.':'');
      }else{
        status.textContent=response.results.length?'Tekshirilgan natijalar orasida ochiq sahifa topilmadi.':'Mos sahifa topilmadi.';
      }
    }catch{if(id===pending){engine=undefined;status.textContent='Qidiruv hozir ishlamadi. Quyidagi bo‘limlardan foydalaning yoki qayta urinib ko‘ring.';}}
  });
}
