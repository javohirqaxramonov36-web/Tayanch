// Oy tog‘lari, halqali sayyora va kema. Barcha chizmalar shu sahifaga xos.
// Chizma o‘lchamlari ekran piksellaridan mustaqil mahalliy koordinatalarda.
export function rassom(c: CanvasRenderingContext2D) {
  const uslub = getComputedStyle(c.canvas);
  const rang = (nom: string) => uslub.getPropertyValue('--color-' + nom).trim();
  const tun = rang('sat-navy'),
    soya = rang('sat-navy-raised'),
    tosh = rang('sat-navy-high');
  const osmon = rang('sat-sky'),
    oq = rang('sat-on-navy'),
    muz = rang('sat-on-navy-muted');
  const kok = rang('sat-blue-fill'),
    nur = rang('sat-blue'),
    oltin = rang('warning-400');
  const och = rang('warning-200'),
    olov = rang('warning-500'),
    yashil = rang('success-300');
  const doira = Math.PI * 2;
  function shakl(d: string, fon: string, alpha = 1) {
    c.globalAlpha = alpha;
    c.fillStyle = fon;
    c.fill(new Path2D(d));
    c.globalAlpha = 1;
  }
  function disk(x: number, y: number, r: number, fon: string, alpha = 1) {
    c.beginPath();
    c.arc(x, y, r, 0, doira);
    c.fillStyle = fon;
    c.globalAlpha = alpha;
    c.fill();
    c.globalAlpha = 1;
  }
  function yulduz(x: number, y: number, r: number) {
    c.save();
    c.translate(x, y);
    c.scale(r, r);
    disk(0, 0, 2.3, osmon, 0.06);
    disk(0, 0, 1, osmon, 0.16);
    shakl('M0 -1.6 L.18 -.18 1 0 .18 .18 0 1.6 -.18 .18 -1 0 -.18 -.18Z', oq);
    c.restore();
  }
  function sayyora(x: number, y: number, r: number) {
    c.save();
    c.translate(x, y);
    c.rotate(-0.32);
    c.scale(r / 100, r / 100);
    for (let i = 0; i < 16; i++) disk(0, 0, 104 + i * 4, nur, 0.018);
    const kamar = (old: boolean) => {
      for (const [radius, kenglik, alpha] of [
        [165, 2, 0.6],
        [156, 8, 0.42],
        [143, 13, 0.62],
        [130, 2, 0.9],
      ]) {
        c.beginPath();
        c.ellipse(0, 0, radius, radius * 0.2, 0, old ? 0 : Math.PI, old ? Math.PI : doira);
        c.strokeStyle = osmon;
        c.lineWidth = kenglik;
        c.globalAlpha = alpha;
        c.stroke();
      }
      c.globalAlpha = 1;
    };
    kamar(false);
    disk(0, 0, 101, oq);
    disk(0, 0, 100, osmon);
    c.save();
    c.clip();
    for (const [y, w] of [
      [-79, 4],
      [-67, 10],
      [-42, 2],
      [-33, 15],
      [-12, 3],
      [13, 6],
      [29, 15],
      [53, 3],
      [73, 6],
    ]) {
      c.beginPath();
      c.moveTo(-105, y);
      c.quadraticCurveTo(-30, y + 26, 110, y - 3);
      c.lineWidth = w;
      c.strokeStyle = w > 5 ? nur : oq;
      c.globalAlpha = 0.45;
      c.stroke();
    }
    for (let i = 0; i < 18; i++) disk(45 + i * 3, 40, 118, tun, 0.14);
    c.restore();
    kamar(true);
    disk(165, -66, 7, muz);
    disk(168, -64, 6, soya);
    c.restore();
  }
  function manzara(w: number, h: number) {
    let seed = 41;
    const tasodif = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    c.fillStyle = tun;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 42; i++) {
      c.beginPath();
      c.ellipse(w * 0.45, h * 1.18, w * 1.1, h * (1 - i * 0.012), 0, 0, doira);
      c.fillStyle = nur;
      c.globalAlpha = 0.018;
      c.fill();
    }
    for (let i = 0; i < w * 0.52; i++) {
      disk(tasodif() * w, tasodif() * h * 0.82, tasodif() * 1.15 + 0.22, oq, tasodif() * 0.75 + 0.14);
    }
    for (const [x, y, r] of [
      [0.16, 0.17, 5],
      [0.36, 0.27, 3],
      [0.62, 0.09, 4],
      [0.2, 0.55, 3],
      [0.76, 0.48, 4],
      [0.94, 0.56, 3],
      [0.06, 0.35, 2],
    ]) {
      yulduz(w * x, h * y, r);
    }
    sayyora(w * 0.855, h * 0.185, Math.min(h * 0.113, w * 0.071));
    c.save();
    c.scale(w / 1000, h / 600);
    // Glints on the distant ridge and facets on the near slopes.
    for (let i = 0; i < 3; i++) {
      let x = -40,
        y = 370;
      while (x < 1000) {
        const dx = 25 + tasodif() * 95;
        const yy = 395 + i * 47 + tasodif() * 74 + Math.sin(x * 0.003) * 45;
        const rang = [osmon, nur, tosh][i];
        shakl(`M${x} ${y}l${dx} ${yy - y}V600H${x}Z`, rang, [0.34, 0.46, 1][i]);
        shakl(`M${x} ${y}l${dx} ${yy - y}l${-dx * 1.6} 99Z`, soya, 0.35);
        x += dx;
        y = yy;
      }
    }
    shakl(
      'M0 458L43 474 80 521 181 557 288 567 432 557 573 561 688 548 823 525 937 483 1000 432V600H0Z',
      soya,
    );
    shakl('M0 509L77 530 173 561 358 581 688 553 847 552 946 501 1000 489V600H0Z', muz, 0.65);
    shakl('M0 515L102 558 304 594 581 578 736 570 955 512 1000 505V600H0Z', tosh);
    shakl('M0 478L41 495 94 552 205 580 383 600H0ZM1000 442L940 518 713 586 604 600H1000Z', tun);
    shakl('M0 478L41 495 94 552 24 500ZM1000 442L940 518 849 546 933 509Z', osmon, 0.8);
    for (let i = 0; i < 64; i++) {
      const x = tasodif() * 1000,
        y = 593 - Math.abs(x - 440) * 0.1 + tasodif() * 38;
      const r = tasodif() * 11 + 1;
      shakl(`M${x} ${y}l${r} ${-r * 0.6} ${r * 1.4} ${r * 0.5}Z`, i % 3 ? tun : muz, 0.65);
    }
    c.restore();
  }
  function kema(x: number, y: number, burchak: number, masshtab: number, uchdi: boolean) {
    c.save();
    c.translate(x, y);
    c.rotate(burchak);
    c.scale(masshtab, masshtab);
    c.save();
    c.translate(-19, 0);
    c.scale(uchdi ? 1.8 : 0.85, 1);
    shakl('M1 -7Q-12 -8 -37 0Q-14 9 1 7Z', olov, 0.55);
    shakl('M1 -6Q-9 -6 -26 0Q-6 6 1 6Z', oltin);
    shakl('M1 -4L-18 0 1 4Z', oq);
    c.restore();
    shakl('M-14 -8L-23 -10V10L-14 8Z', muz);
    shakl('M-18 -6L-24 -19Q-10 -19 0 -9V9Q-10 19 -24 19L-18 6Z', nur);
    shakl('M-17 -9Q6 -17 33 0Q6 17 -17 9Z', oq);
    shakl('M-17 4Q15 6 33 0Q6 17 -17 9Z', osmon);
    shakl('M18 -8Q28 -4 33 0Q27 4 18 8Z', oltin);
    disk(6, -1, 7, tun);
    disk(6, -1, 5, nur);
    disk(7, -3, 2, oq);
    shakl('M-24 0L-11 -3 -4 0 -11 3Z', kok);
    c.restore();
  }
  function halqa(x: number, y: number, r: number, otdi: boolean, old: boolean) {
    c.save();
    c.translate(x, y);
    c.scale(r / 30, r / 30);
    for (const [k, alpha] of [
      [22, 0.07],
      [14, 0.17],
      [8, 1],
      [3, 1],
    ]) {
      c.lineWidth = k;
      c.strokeStyle = otdi ? yashil : k === 3 ? och : oltin;
      c.globalAlpha = alpha;
      c.beginPath();
      c.ellipse(0, 0, 14, 30, 0, old ? -Math.PI / 2 : Math.PI / 2, old ? Math.PI / 2 : Math.PI * 1.5);
      c.stroke();
    }
    if (old) {
      disk(0, -30, 4, oq);
      disk(0, 30, 4, oq);
    } else if (!otdi) disk(0, 0, 2.5, och);
    c.restore();
  }
  return { manzara, kema, halqa, osmon, muz, oq, tun, nur, yashil };
}
