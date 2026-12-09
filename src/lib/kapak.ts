// Blog yazıları için otomatik kapak (1200×630 PNG): paylaşım kartı, Google Discover, şema görseli.
// Yazı SİSTEM YAZI TİPİNE BAĞLI DEĞİL: kendi woff2 dosyalarımızdaki harfler vektör yola çevrilip
// SVG'ye gömülür, sharp bunu PNG'ye döker. Böylece Cloudflare'in derleme sunucusunda da aynı çıkar.
// Görsel dil sitenin kendisi: koyu zemin, zaman cetveli çizgisi, kehribar sayaç rakamı.
// Not: fontkitten çekme (kerning) uygulamaz; başlık boyunda fark edilmiyor.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { create } from 'fontkitten';

const KOK = process.cwd();
// Not: fontkitten woff2 dosyasında getVariation'ı (kalınlık seçimi) desteklemiyor; harfler varsayılan
// kalınlıkta (400) okunur, kalınlık aşağıdaki KONTUR ile verilir (aynı renkte kenar çizgisi).
const yaziTipi = (dosya: string) => create(fs.readFileSync(path.join(KOK, 'public/assets/fonts', dosya))) as any;

// Her aile iki dosya: latin (temel) + latin-ext (ğ ş İ). Harf hangisindeyse oradan alınır.
const AILE = {
  baslik: [yaziTipi('schibsted-grotesk-latin.woff2'), yaziTipi('schibsted-grotesk-latin-ext.woff2')],
  mono: [yaziTipi('jetbrains-mono-latin.woff2'), yaziTipi('jetbrains-mono-latin-ext.woff2')],
};
// Kontur kalınlığı (em cinsinden): 400 → başlıkta ~600, monoda ~500 görünümü.
const KONTUR: Record<string, number> = { baslik: 0.03, mono: 0.014 };
type Aile = keyof typeof AILE;

function harf(aile: Aile, cp: number) {
  for (const f of AILE[aile]) if (f.hasGlyphForCodePoint(cp)) return { f, g: f.glyphForCodePoint(cp) };
  return { f: AILE[aile][0], g: AILE[aile][0].glyphForCodePoint(cp) };
}

/** Metni ölçer: piksel genişliği. iz = harf arası (em cinsinden, eksi = sıkı). */
function olc(aile: Aile, metin: string, boy: number, iz = 0) {
  let w = 0;
  for (const ch of metin) { const { f, g } = harf(aile, ch.codePointAt(0)!); w += (g.advanceWidth / f.unitsPerEm) * boy + iz * boy; }
  return w;
}

/** Metni (x, taban çizgisi y) noktasından başlayan tek bir SVG yol verisine çevirir. */
function yol(aile: Aile, metin: string, x: number, y: number, boy: number, iz = 0) {
  let d = '';
  for (const ch of metin) {
    const { f, g } = harf(aile, ch.codePointAt(0)!);
    const s = boy / f.unitsPerEm;
    d += g.path.scale(s, -s).translate(x, y).toSVG();
    x += g.advanceWidth * s + iz * boy;
  }
  return d;
}

/** Kelimeleri genişliğe göre satırlara böler. */
function sar(aile: Aile, metin: string, boy: number, genislik: number, iz: number) {
  const satirlar: string[] = [];
  let satir = '';
  for (const k of metin.split(/\s+/)) {
    const aday = satir ? satir + ' ' + k : k;
    if (satir && olc(aile, aday, boy, iz) > genislik) { satirlar.push(satir); satir = k; } else satir = aday;
  }
  if (satir) satirlar.push(satir);
  return satirlar;
}

function ciz(aile: Aile, metin: string, x: number, y: number, boy: number, iz: number, renk: string) {
  // Kontur her iki yana taştığı için harf arası kontur kadar açılır.
  const k = KONTUR[aile] * boy;
  return `<path d="${yol(aile, metin, x, y, boy, iz + KONTUR[aile])}" fill="${renk}" stroke="${renk}" stroke-width="${k.toFixed(2)}" stroke-linejoin="round"/>`;
}

const RENK = { zemin: '#08090C', metin: '#EEEDEA', metin3: '#7D818A', cizgi: 'rgba(255,255,255,0.14)', kehribar: '#E8A33D', mavi: '#6AA3FF' };
const W = 1200, H = 630, KENAR = 80;

export interface KapakGirdi { baslik: string; kategori: string; vurgu?: string }

export function kapakSvg({ baslik, kategori, vurgu }: KapakGirdi): string {
  const parca: string[] = [];
  // Üst satır: logo yanında "Stuxio", sağda kategori.
  parca.push(ciz('baslik', 'Stuxio', KENAR + 58, 92, 30, -0.01, RENK.metin));
  const kat = kategori.toLocaleUpperCase('tr');
  const katBoy = 20, katIz = 0.08;
  parca.push(ciz('mono', kat, W - KENAR - olc('mono', kat, katBoy, katIz + KONTUR.mono), 90, katBoy, katIz, RENK.mavi));

  // Zaman cetveli: kronometre kadranındaki gibi çentikler, her beşte biri uzun.
  const cy = 140;
  parca.push(`<line x1="${KENAR}" y1="${cy}" x2="${W - KENAR}" y2="${cy}" stroke="${RENK.cizgi}" stroke-width="2"/>`);
  for (let i = 0, x = KENAR; x <= W - KENAR; i++, x += 16) {
    const uzun = i % 5 === 0;
    parca.push(`<line x1="${x}" y1="${cy}" x2="${x}" y2="${cy + (uzun ? 16 : 8)}" stroke="${uzun ? 'rgba(255,255,255,0.32)' : RENK.cizgi}" stroke-width="2"/>`);
  }

  // Vurgu (yazının tek sayısı ya da sembolü, uygulamadaki odak sayacı gibi kehribar mono) ve başlık
  // tek blok olarak alta yaslanır: vurgu her zaman başlığın hemen üstünde durur.
  const genislik = W - 2 * KENAR, alt = H - 72, ust = cy + 56, iz = -0.045;
  let vb = 0;
  if (vurgu) { vb = 150; while (olc('mono', vurgu, vb, -0.03 + KONTUR.mono) > genislik && vb > 80) vb -= 10; }
  const vurguYuk = vurgu ? vb * 0.72 + 36 : 0;      // rakam yüksekliği + başlıkla arası
  let boy = 76, satirlar = sar('baslik', baslik, boy, genislik, iz + KONTUR.baslik);
  const blok = () => satirlar.length * boy * 1.12 + vurguYuk;
  while ((satirlar.length > (vurgu ? 3 : 4) || alt + boy * 0.25 - blok() < ust) && boy > 34) {
    boy -= 2; satirlar = sar('baslik', baslik, boy, genislik, iz + KONTUR.baslik);
  }
  const ilkTaban = alt - (satirlar.length - 1) * boy * 1.12;
  if (vurgu) parca.push(ciz('mono', vurgu, KENAR - 6, ilkTaban - boy * 0.9 - 36, vb, -0.03, RENK.kehribar));
  satirlar.forEach((s, i) => parca.push(ciz('baslik', s, KENAR, ilkTaban + i * boy * 1.12, boy, iz, RENK.metin)));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${RENK.zemin}"/>${parca.join('')}</svg>`;
}

const LOGO = path.join(KOK, 'public/assets/brand/stuxio-icon-96.png');

export async function kapakPng(girdi: KapakGirdi): Promise<Buffer> {
  // Simgenin kendi zemini köşeleri yuvarlatılarak kırpılır (uygulama simgesi gibi).
  const maske = Buffer.from('<svg width="44" height="44"><rect width="44" height="44" rx="11" fill="#fff"/></svg>');
  const logo = await sharp(LOGO).resize(44, 44).composite([{ input: maske, blend: 'dest-in' }]).png().toBuffer();
  return sharp(Buffer.from(kapakSvg(girdi)))
    .composite([{ input: logo, left: KENAR, top: 60 }])
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toBuffer();
}
