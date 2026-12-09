// Derlenmiş yazı HTML'ine iki yapı ekler (Markdown işleyicisine eklenti bağlamadan):
//  1. "Kısaca" başlıklı H2 ve ardından gelen içerik (sonraki H2'ye ya da sona kadar)
//     <section class="kisaca"> içine alınır: özet ayrı kutu olarak okunur.
//  2. Her tablo <div class="tablo"> içine alınır: dar ekranda tablo kendi içinde kayar.
export function yaziHtml(html: string): string {
  let s = html.replace(/<table>/g, '<div class="tablo"><table>').replace(/<\/table>/g, '</table></div>');
  s = s.replace(/(<h2[^>]*>\s*Kısaca\s*<\/h2>)([\s\S]*?)(?=<h2[\s>]|$)/i, '<section class="kisaca">$1$2</section>');
  return s;
}
