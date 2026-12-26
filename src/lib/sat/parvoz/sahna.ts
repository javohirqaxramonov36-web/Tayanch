import { kesma, parvozX, balandlik, halqalar, type Holat } from './model';
import { rassom } from './manzara';

export function sahna(canvas: HTMLCanvasElement, tutqich: HTMLButtonElement) {
  const c = canvas.getContext('2d')!;
  const fon = document.createElement('canvas');
  const r = rassom(c);
  let w = 0,
    h = 0;
  const X = (x: number) => w * (0.09 + x * 0.1025);
  const Y = (y: number) => h * (0.72 - y * 0.066);
  function katak() {
    c.save();
    c.font = getComputedStyle(document.querySelector('.kichik')!).font;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = r.oq;
    c.strokeStyle = r.muz;
    for (let i = 0; i <= 8; i++) {
      c.globalAlpha = i === 0 ? 0.5 : 0.19;
      c.beginPath();
      c.moveTo(X(i), Y(0));
      c.lineTo(X(i), Y(9));
      c.moveTo(X(0), Y(i));
      c.lineTo(X(8), Y(i));
      c.stroke();
      if (i % 2) continue;
      c.globalAlpha = 1;
      c.strokeStyle = r.tun;
      c.lineWidth = 3;
      for (const [x, y] of [[X(i), Y(0) + 15], ...(i ? [[X(0) - 14, Y(i)]] : [])]) {
        c.strokeText(String(i), x, y);
        c.fillText(String(i), x, y);
      }
      c.strokeStyle = r.muz;
      c.lineWidth = 1;
    }
    c.restore();
  }
  function olcham() {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    fon.width = canvas.width = Math.round(w * d);
    fon.height = canvas.height = Math.round(h * d);
    c.setTransform(d, 0, 0, d, 0, 0);
    r.manzara(w, h);
    katak();
    fon.getContext('2d')!.drawImage(canvas, 0, 0);
  }
  const nisbiy = (dx: number, dy: number) => ({
    h: Math.round(dx / (X(1) - X(0))),
    k: Math.round(dy / (Y(1) - Y(0))),
  });

  function chiz({ formula: f, bosqich, iz }: Holat, vaqt: number | null, nishon?: Holat['formula']) {
    if (!w || !h) return;
    c.drawImage(fon, 0, 0, w, h);
    const halqa = halqalar(nishon ?? bosqich, f);
    const tugadi = iz && halqalar(nishon ?? bosqich, iz).every((t) => t.otdi);
    const uchmoqda = vaqt !== null;
    const t = vaqt ?? (tugadi ? 1 : 0);
    const korinadi = bosqich < 2 || uchmoqda || tugadi;
    tutqich.hidden = bosqich === 2 || uchmoqda || !!tugadi;
    tutqich.style.left = X(f.h) + 'px';
    tutqich.style.top = Y(f.k) + 'px';
    const x = parvozX(f, t);
    const oldingi = !uchmoqda && iz ? halqalar(nishon ?? bosqich, iz) : null;
    const radius = Math.min(w * 0.04, h * 0.057);
    const otdi = (n: (typeof halqa)[number]) =>
      oldingi ? oldingi.some((o) => o.x === n.x && o.otdi) : x >= n.x && n.otdi;
    for (const n of halqa) r.halqa(X(n.x), Y(n.y), radius, otdi(n), false);
    function chiziq(
      q: typeof f,
      rang: string,
      qalin: number,
      dash: number[],
      alpha: number,
      end = kesma(q)[1],
    ) {
      const [a] = kesma(q);
      c.save();
      c.lineWidth = qalin;
      c.lineCap = 'round';
      c.setLineDash(dash);
      c.strokeStyle = rang;
      c.globalAlpha = alpha;
      c.beginPath();
      // A quadratic Bézier exactly represents the quadratic between a and end.
      const y = balandlik(q, a);
      c.moveTo(X(a), Y(y));
      c.quadraticCurveTo(X((a + end) / 2), Y(y + q.a * (a - q.h) * (end - a)), X(end), Y(balandlik(q, end)));
      c.stroke();
      c.restore();
    }
    if (nishon && iz && !tugadi) {
      chiziq(nishon, r.yashil, 3, [], 1);
    }
    if (iz && !tugadi) {
      chiziq(iz, nishon ? r.oq : r.muz, nishon ? 3 : 2, [2, 6], 0.94);
      for (const n of halqalar(nishon ?? bosqich, iz)) {
        const y = Y(n.y + n.farq);
        c.save();
        c.strokeStyle = r.muz;
        c.setLineDash([3, 4]);
        c.beginPath();
        c.moveTo(X(n.x), Y(n.y));
        c.lineTo(X(n.x), y);
        c.stroke();
        c.fillStyle = r.oq;
        c.beginPath();
        c.arc(X(n.x), y, 3, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }
    if (korinadi) {
      if (bosqich < 2) {
        chiziq(f, r.nur, 7, [], 0.24);
        chiziq(f, r.oq, 2.4, [7, 7], 1);
      }
      if (t > 0) {
        chiziq(f, r.nur, 9, [], 0.45, x);
        chiziq(f, tugadi ? r.yashil : r.oq, 3, [], 1, x);
      }
      const burchak = Math.atan((2 * f.a * (x - f.h) * (Y(1) - Y(0))) / (X(1) - X(0)));
      r.kema(X(x), Y(balandlik(f, x)), burchak, Math.min(w / 510, h / 356, 1.18), uchmoqda);
    }
    if (!korinadi) r.kema(X(0), Y(-1.75), -Math.PI / 4, Math.min(w / 510, h / 356, 1.18), false);
    for (const n of halqa) r.halqa(X(n.x), Y(n.y), radius, otdi(n), true);
  }
  return { chiz, olcham, nisbiy };
}
