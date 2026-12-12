// Sitedeki araçların TEK listesi: menü, /araclar sayfası, blog yan kutusu ve yazılardaki
// "bu yazıyla birlikte" kartları buradan okur. Yeni araç = buraya bir satır.
// Yazıya araç bağlamak: yazının front matter'ına `araclar: [plan, yks-puan]`.
export type AracAnahtari = 'plan' | 'yks-puan' | 'lgs-puan' | 'dgs-puan' | 'yds-puan' | 'yatay-gecis'
  | 'yks-gun' | 'lgs-gun' | 'kpss-gun' | 'dgs-gun' | 'yds-gun' | 'yokdil-gun';

export type Arac = { ad: string; yol: string; ozet: string; tur: 'hesap' | 'plan' | 'sayac' | 'gecis' };

export const ARACLAR: Record<AracAnahtari, Arac> = {
  'plan':     { ad: 'Haftalık çalışma planı', yol: '/haftalik-calisma-plani', tur: 'plan',  ozet: 'Haftanı saat saat kur; PDF, görsel ya da takvim olarak indir.' },
  'yks-puan': { ad: 'YKS puan hesaplama',     yol: '/yks-puan-hesaplama',     tur: 'hesap', ozet: 'TYT, AYT ve YDT netlerinden tahmini puanını ve sıralamanı gör.' },
  'lgs-puan': { ad: 'LGS puan hesaplama',     yol: '/lgs-puan-hesaplama',     tur: 'hesap', ozet: 'Doğru ve yanlışlarından tahmini LGS puanını hesapla.' },
  'dgs-puan': { ad: 'DGS net ve ÖBP hesaplama', yol: '/dgs-puan-hesaplama',     tur: 'hesap', ozet: 'Sayısal ve sözel netin, ön lisans başarı puanın ve DGS puanına katkısı.' },
  'yds-puan': { ad: 'YDS ve YÖKDİL puan hesaplama', yol: '/yds-puan-hesaplama', tur: 'hesap', ozet: 'Doğru sayından 100 üzerinden puanını ve YDS seviyeni gör.' },
  'yatay-gecis': { ad: 'Yatay geçiş şartları', yol: '/yatay-gecis-sartlari',    tur: 'gecis', ozet: 'Sınıfını, not ortalamanı ve puanını gir; hangi yatay geçiş yolunun açık olduğunu gör.' },
  'yks-gun':  { ad: 'YKS\'ye kaç gün kaldı',  yol: '/yks-kac-gun-kaldi',      tur: 'sayac', ozet: 'Sınava kalan gün ve hafta, oturum saatleriyle.' },
  'lgs-gun':  { ad: 'LGS\'ye kaç gün kaldı',  yol: '/lgs-kac-gun-kaldi',      tur: 'sayac', ozet: 'Sınava kalan gün ve hafta, oturum saatleriyle.' },
  'kpss-gun': { ad: 'KPSS\'ye kaç gün kaldı', yol: '/kpss-kac-gun-kaldi',     tur: 'sayac', ozet: 'Sınava kalan gün ve hafta, oturum saatleriyle.' },
  'dgs-gun':  { ad: 'DGS\'ye kaç gün kaldı',  yol: '/dgs-kac-gun-kaldi',      tur: 'sayac', ozet: 'Sınava kalan gün, başvuru ve sonuç tarihleri.' },
  'yds-gun':  { ad: 'YDS\'ye kaç gün kaldı',  yol: '/yds-kac-gun-kaldi',      tur: 'sayac', ozet: 'Sıradaki YDS dönemine kalan gün; ilkbahar ve sonbahar tarihleri.' },
  'yokdil-gun': { ad: 'YÖKDİL\'e kaç gün kaldı', yol: '/yokdil-kac-gun-kaldi', tur: 'sayac', ozet: 'Sıradaki YÖKDİL dönemine kalan gün; iki dönemin tarihleri.' },
};

export const ARAC_ANAHTARLARI = Object.keys(ARACLAR) as [AracAnahtari, ...AracAnahtari[]];

/** Plan aracına sınav şablonuyla gidilecekse (?sablon=yks) bağlantıyı ona göre kurar. */
export function aracYolu(a: AracAnahtari, sablon?: string): string {
  return a === 'plan' && sablon ? `${ARACLAR.plan.yol}?sablon=${sablon}` : ARACLAR[a].yol;
}
