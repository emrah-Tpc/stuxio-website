import { getCollection, type CollectionEntry } from 'astro:content';

export type Yazi = CollectionEntry<'blog'>;

// Taslaklar yalnız `npm run dev` önizlemesinde görünür; derlemeye (yayına) girmez.
export async function yayindakiYazilar(): Promise<Yazi[]> {
  const hepsi = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  // Kural (12 Ara 2026): yazının tarihi = yayına alındığı gün. Site gelecek tarihli yazıyı
  // gizlemez, hemen yayınlar; bu yüzden yayındaki bir yazının tarihi ileri bir günse derleme durur.
  if (!import.meta.env.DEV) {
    const bugun = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
    const ileri = hepsi.filter((y) => isoGun(y.data.date) > bugun);
    if (ileri.length) {
      throw new Error(`Yayındaki yazının tarihi ileri bir gün (${bugun} sonrası): ${ileri.map((y) => `${y.id} → ${isoGun(y.data.date)}`).join(', ')}. ` +
        'Yazıyı yayına alırken tarihini yayın günü yap.');
    }
  }
  return hepsi.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function okumaSuresi(yazi: Yazi): number {
  const kelime = (yazi.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(kelime / 200));
}

const ay = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });
export const tarihYaz = (d: Date) => ay.format(d);
export const isoGun = (d: Date) => d.toISOString().slice(0, 10);
