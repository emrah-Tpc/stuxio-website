# stuxio.net — derleme ve blog

Site artık bir derleme adımıyla üretiliyor (Astro). Eski sayfalar `public/` altında
AYNEN duruyor ve çıktıya olduğu gibi kopyalanıyor; adresleri değişmedi.

| Nerede | Ne |
|---|---|
| `public/` | Ana sayfa, yasal sayfalar, davet, `_redirects`, `_headers`, `.well-known` — dokunulmadı |
| `src/content/blog/*.md` | Blog yazıları (dosya adı = adres) |
| `src/pages/blog/` | Blog listesi, yazı, kategori, RSS |
| `src/pages/indir.astro` | `/indir` akıllı mağaza yönlendirmesi (onelink.to yerine) |
| `src/pages/sitemap.xml.ts` | sitemap derlemede üretilir (eski `scripts/sitemap-uret.sh` kaldırıldı) |
| `.pages.yml` | Yazar paneli (Pages CMS) ayarı |

## Komutlar

    npm install
    npm run dev      # http://localhost:4321 — TASLAKLAR da görünür
    npm run build    # dist/ — taslaklar GİRMEZ

## Yayına alma (bir kez, Cloudflare'de)

Şu an Cloudflare depoyu olduğu gibi yüklüyor. Bu dal birleşmeden ÖNCE Cloudflare
projesinin derleme ayarı değişmeli:

- Build command: `npm run build`
- Output directory: `dist`
- Node sürümü: 22.23 veya üstü

Ayar değişmeden birleştirilirse site boş/yanlış yayınlanır.

## Yazı akışı

1. Yazar Pages CMS'te yazar, "Taslak" işaretli kaydeder (sitede görünmez).
2. Okunur, düzeltilir; "Taslak" işareti kaldırılır.
3. Cloudflare yeniden derler, yazı yayında; sitemap ve RSS kendiliğinden güncellenir.

Her yazının sonuna tek bir indirme kutusu otomatik eklenir (`/indir?k=blog-<adres>`).

## Kapak görselleri (otomatik)

Her yazının kapağı derlemede kendiliğinden üretilir: `/blog/kapak/<adres>.png` (1200×630).
Paylaşım kartında (WhatsApp, X, Instagram), Google Discover'da ve şema görselinde bu kullanılır.

- Kapakta: Stuxio simgesi, kategori, zaman cetveli çizgisi, başlık.
- `kapakVurgu` (isteğe bağlı, en çok 10 karakter): başlığın üstünde büyük kehribar yazılan sayı ya da
  sembol. Yazının tek akılda kalan sayısı olmalı: `25+5`, `4:1`, `27 hafta`. Uydurma istatistik yazılmaz.
- `cover` verilirse otomatik kapak yerine o görsel kullanılır (gerçekten bir şey anlatan görsel için).
- Üretici: `src/lib/kapak.ts`. Yazı tipleri sistemden değil `public/assets/fonts/` dosyalarından
  okunup vektöre çevrilir; Cloudflare derleme sunucusunda da aynı çıkar. Paketler: `sharp`, `fontkitten`.
