// stuxio.net — Astro yalnız BLOG ve ARAÇ sayfalarını üretir. Eski sayfalar (ana sayfa,
// gizlilik, destek, davet, kafe QR sayfaları) public/ altında BAYT BAYT aynen durur ve
// derlemede dist/'e olduğu gibi kopyalanır; adresleri değişmez.
//
// format: 'file' → blog/yazi.html üretir. Cloudflare .html uzantısını düşürüp
// /blog/yazi adresinden sunar; sitenin geri kalanı da uzantısız (kanonik) adreslerle çalışıyor.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://stuxio.net',
  trailingSlash: 'never',
  build: { format: 'file' },
});
