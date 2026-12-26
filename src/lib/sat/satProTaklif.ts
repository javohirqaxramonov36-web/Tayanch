// Taklifning xarid tugmasi ko'ringanda yoki ishga tushirilganda yoziladi.
const ulangan = new WeakSet<HTMLElement>();

export function satProTaklifiniOlcha(tugma: HTMLElement) {
  if (ulangan.has(tugma)) return;
  ulangan.add(tugma);

  let korindi = false;
  let yuborildi = false;
  function yoz() {
    if (yuborildi || !tugma.isConnected) return;
    yuborildi = true;
    kuzatuv?.disconnect();
    document.removeEventListener('visibilitychange', korinsaYoz);
    void import('../metrika').then(({ track }) => track('sat_pro_offer_viewed')).catch(() => {});
  }
  function korinsaYoz() {
    if (korindi && !document.hidden) yoz();
  }
  const kuzatuv = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([x]) => {
    korindi = x.isIntersecting && x.intersectionRatio >= 0.5;
    korinsaYoz();
  }, { threshold: 0.5 });
  tugma.addEventListener('click', yoz, { once: true });
  if (kuzatuv) {
    document.addEventListener('visibilitychange', korinsaYoz);
    kuzatuv.observe(tugma);
  }
}
