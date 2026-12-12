// Sitedeki araçların TEK listesi: menü, /araclar sayfası, blog yan kutusu ve yazılardaki
// "bu yazıyla birlikte" kartları buradan okur. Yeni araç = buraya bir satır.
// Yazıya araç bağlamak: yazının front matter'ına `araclar: [plan, yks-puan]`.
export type AracAnahtari = 'plan' | 'yks-puan' | 'lgs-puan' | 'yks-gun' | 'lgs-gun' | 'kpss-gun';

export type Arac = { ad: string; yol: string; ozet: string; tur: 'hesap' | 'plan' | 'sayac' };

export const ARACLAR: Record<AracAnahtari, Arac> = {
  'plan':     { ad: 'Haftalık çalışma planı', yol: '/haftalik-calisma-plani', tur: 'plan',  ozet: 'Haftanı saat saat kur; PDF, görsel ya da takvim olarak indir.' },
  'yks-puan': { ad: 'YKS puan hesaplama',     yol: '/yks-puan-hesaplama',     tur: 'hesap', ozet: 'TYT, AYT ve YDT netlerinden tahmini puanını ve sıralamanı gör.' },
  'lgs-puan': { ad: 'LGS puan hesaplama',     yol: '/lgs-puan-hesaplama',     tur: 'hesap', ozet: 'Doğru ve yanlışlarından tahmini LGS puanını hesapla.' },
  'yks-gun':  { ad: 'YKS\'ye kaç gün kaldı',  yol: '/yks-kac-gun-kaldi',      tur: 'sayac', ozet: 'Sınava kalan gün ve hafta, oturum saatleriyle.' },
  'lgs-gun':  { ad: 'LGS\'ye kaç gün kaldı',  yol: '/lgs-kac-gun-kaldi',      tur: 'sayac', ozet: 'Sınava kalan gün ve hafta, oturum saatleriyle.' },
  'kpss-gun': { ad: 'KPSS\'ye kaç gün kaldı', yol: '/kpss-kac-gun-kaldi',     tur: 'sayac', ozet: 'Sınava kalan gün ve hafta, oturum saatleriyle.' },
};

export const ARAC_ANAHTARLARI = Object.keys(ARACLAR) as [AracAnahtari, ...AracAnahtari[]];

/** Plan aracına sınav şablonuyla gidilecekse (?sablon=yks) bağlantıyı ona göre kurar. */
export function aracYolu(a: AracAnahtari, sablon?: string): string {
  return a === 'plan' && sablon ? `${ARACLAR.plan.yol}?sablon=${sablon}` : ARACLAR[a].yol;
}
