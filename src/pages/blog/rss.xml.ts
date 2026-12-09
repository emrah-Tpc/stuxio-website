import { yayindakiYazilar } from '../../lib/yazilar';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const yazilar = (await yayindakiYazilar()).filter((y) => !y.data.draft).slice(0, 30);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Stuxio blog</title><link>https://stuxio.net/blog</link><language>tr</language>
<description>Çalışma teknikleri, YKS ve LGS hazırlığı, odak ve motivasyon.</description>
${yazilar.map((y) => `<item><title>${esc(y.data.title)}</title><link>https://stuxio.net/blog/${y.id}</link><guid>https://stuxio.net/blog/${y.id}</guid><pubDate>${y.data.date.toUTCString()}</pubDate><description>${esc(y.data.description)}</description></item>`).join('\n')}
</channel></rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
