// sitemap.xml: eski statik sayfalar + yayındaki blog yazıları + kategoriler + araçlar.
// <lastmod> statik sayfalarda git geçmişinden okunur (dosyanın gerçek son değişikliği);
// git yoksa (ör. sığ klon) alan HİÇ yazılmaz — yanlış tarih, tarihsiz olmaktan kötüdür.
// <priority> ve <changefreq> bilerek yok: Google ikisini de yok sayıyor.
import { execFileSync } from 'node:child_process';
import { yayindakiYazilar, isoGun } from '../lib/yazilar';
import { SINAVLAR } from '../lib/sinavlar';

const SITE = 'https://stuxio.net';
const STATIK: [string, string][] = [
  ['public/index.html', '/'],
  ['public/gizlilik.html', '/gizlilik'],
  ['public/kullanim-kosullari.html', '/kullanim-kosullari'],
  ['public/hesap-silme.html', '/hesap-silme'],
  ['public/destek.html', '/destek'],
];

function gitTarihi(dosya: string): string | undefined {
  try {
    const t = execFileSync('git', ['log', '--follow', '--diff-filter=AM', '-1', '--format=%cs', '--', dosya], { encoding: 'utf8' }).trim();
    return t || undefined;
  } catch { return undefined; }
}

export async function GET() {
  const yazilar = (await yayindakiYazilar()).filter((y) => !y.data.draft);
  const satirlar: { loc: string; lastmod?: string }[] = [
    ...STATIK.map(([dosya, yol]) => ({ loc: SITE + yol, lastmod: gitTarihi(dosya) })),
    { loc: `${SITE}/yks-puan-hesaplama`, lastmod: gitTarihi('src/lib/yks-puan.ts') },
    { loc: `${SITE}/lgs-puan-hesaplama`, lastmod: gitTarihi('src/lib/lgs-puan.ts') },
    ...['dgs-puan-hesaplama', 'yds-puan-hesaplama', 'yatay-gecis-sartlari'].map((y) => ({ loc: `${SITE}/${y}`, lastmod: gitTarihi(`src/pages/${y}.astro`) })),
    { loc: `${SITE}/araclar`, lastmod: gitTarihi('src/lib/araclar.ts') },
    { loc: `${SITE}/haftalik-calisma-plani`, lastmod: gitTarihi('src/pages/haftalik-calisma-plani.astro') },
    ...SINAVLAR.map((x) => ({ loc: `${SITE}/${x.anahtar}-kac-gun-kaldi`, lastmod: gitTarihi('src/lib/sinavlar.ts') })),
  ];
  if (yazilar.length) {
    satirlar.push({ loc: `${SITE}/blog`, lastmod: isoGun(yazilar[0].data.updated ?? yazilar[0].data.date) });
    for (const k of new Set(yazilar.map((y) => y.data.category))) satirlar.push({ loc: `${SITE}/blog/kategori/${k}` });
    for (const y of yazilar) satirlar.push({ loc: `${SITE}/blog/${y.id}`, lastmod: isoGun(y.data.updated ?? y.data.date) });
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${satirlar.map((s) => `  <url>\n    <loc>${s.loc}</loc>${s.lastmod ? `\n    <lastmod>${s.lastmod}</lastmod>` : ''}\n  </url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
