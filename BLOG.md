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

## Yayına alma (Cloudflare Workers)

Derleme ayarı DEPODA: `wrangler.jsonc` (`npm run build` → `dist/` yüklenir). Dashboard'da
12 Ara 2026'da yapılan tek değişiklik: dal derlemelerinin komutu `npx wrangler versions upload`
oldu — main dışındaki dallar artık yalnız ÖNİZLEME sürümü yükler, yayına çıkmaz. (Öncesinde
`wrangler deploy` idi; dal push'ları canlıya dağıtmaya çalışıp derleme hatası yüzünden düşüyordu.)

Yayın = bu dalın main'e birleşmesi. main'de `wrangler.jsonc` olmadığı sürece canlı site eski
hâliyle kalır.

**Yazı tarihi = yayına alındığı gün.** Taslağın `date`'i plandaki tarih olabilir; `draft: false`
yapılırken o günün tarihi yazılır. Site gelecek tarihli yazıyı gizlemediği için yayındaki bir
yazının tarihi ileri bir günse `npm run build` hata verir (`src/lib/yazilar.ts`). İmza:
"Stuxio ekibi" (varsayılan).

## Yazar erişimi (sitede giriş/kayıt YOK)

Yazar, Pages CMS'e **e-posta ile Collaborator** olarak davet edilir: GitHub hesabı gerekmez,
yalnız `.pages.yml`'de açılan blog yazılarını ve salt okunur `YAZAR-REHBERI.md`'yi görür.
Kısa adres `stuxio.net/yazar` (`public/_redirects`). Yazar `icerik` dalında çalışır; yayın =
Emrah'ın Taslak işaretini kaldırıp `icerik` → `main` birleştirmesi.

Bir kez yapılacak (Emrah): app.pagescms.org'a GitHub ile gir → Pages CMS GitHub App'ini yalnız
`stuxio-website` deposuna kur → `icerik` dalını aç → projede Collaborators → Invite.

⚠️ Depo herkese açık: taslaklar sitede görünmez ama GitHub'da okunur.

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

## Yayın günü Search Console (stuxio.net, Domain mülkü)

1. Yayından sonra `https://stuxio.net/sitemap.xml` tarayıcıda açılır; yeni yazılar listede olmalı.
   Site haritasını yeniden **göndermeye gerek yok**: Google onu kendisi düzenli okur ("Last read").
2. URL Inspection → adres → **Test live URL** → "URL is available to Google" görülünce **Request indexing**.
   Günlük kota sınırlı: yalnız yeni yazılar ve yeni araç sayfaları (ilk yayında en fazla ~10).
   `sitemap.xml` için Request indexing'e basılmaz.
3. Yazı sayfalarında Rich Results Test (`search.google.com/test/rich-results`): BlogPosting + BreadcrumbList,
   araçlarda FAQPage + WebApplication, sayaçlarda Event görünmeli.
4. "Page with redirect" satırları (http://, www., .html) normaldir; Cloudflare 301/307 atıyor.
5. 4–6 hafta sonra Performance → Queries/Pages: hangi yazı gösterim alıyor, yayın sırası ona göre güncellenir.
