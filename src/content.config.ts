// Blog yazıları: src/content/blog/<adres>.md
// Dosya adı = adres (ör. yks-gunde-kac-saat.md → stuxio.net/blog/yks-gunde-kac-saat).
// draft: true olan yazı YAYINLANMAZ (yalnız `npm run dev` önizlemesinde görünür).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { KATEGORI_ANAHTARLARI } from './lib/kategoriler';
import { ARAC_ANAHTARLARI } from './lib/araclar';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(10).max(110),
    // Google sonuçlarında görünen özet. 70–160 karakter arası en iyi okunuyor.
    description: z.string().min(50).max(180),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(KATEGORI_ANAHTARLARI),
    author: z.string().default('Stuxio ekibi'),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    // Otomatik kapakta başlığın üstünde büyük kehribar yazılan kısa sayı/sembol (ör. "25+5", "4:1").
    // Boş bırakılırsa kapak yalnız başlıkla üretilir. cover verilirse otomatik kapak kullanılmaz.
    kapakVurgu: z.string().max(10).optional(),
    // Yazıyla ilgili site araçları (src/lib/araclar.ts). Yazının başında ve sonunda kart olarak çıkar.
    araclar: z.array(z.enum(ARAC_ANAHTARLARI)).default([]),
    // Plan aracı bu sınavın örnek haftasıyla açılsın (yks | lgs | kpss).
    planSablonu: z.enum(['yks', 'lgs', 'kpss']).optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { blog };
