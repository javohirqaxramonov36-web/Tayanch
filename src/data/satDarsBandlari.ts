// SAT interaktiv darslari Bino chiroqlari uchun (bosh sahifa, progress moduli 3-qavat).
// Qiymatlar DarsQolip `modul` propi (src/pages/uz/sat/qollanma/math|reading-writing/). Yangi SAT darsi qo'shilsa, shu yerga ham.
// Alohida kichik fayl: DarsQolip skripti boshqa qavat ma'lumotlarini yuklamasin.
export const SAT_DARS_MODULLARI = ['hajm', 'grafik', 'aylana', 'statistika', 'rw-xato', 'rw-dalil', 'rw-otish', 'rw-lugat'] as const;
export const satDarsBandi = (modul: string) => `dars-${modul}`;
export const SAT_DARS_BANDLARI = SAT_DARS_MODULLARI.map(satDarsBandi);
