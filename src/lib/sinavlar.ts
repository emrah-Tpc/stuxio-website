// Sınav tarihleri — TEK kaynak. Yalnız resmî takvimden doğrulanmış tarih yazılır.
// Her yıl ÖSYM (Ekim–Kasım) ve MEB takvimi açıklanınca güncellenir.
// Doğrulama: 10 Ara 2026 — YKS/KPSS: osym.gov.tr/Sayfa/SinavTakvimi; LGS: MEB 2027 Sınav Uygulama Takvimi.
export interface Oturum { ad: string; tarih: string }   // tarih: YYYY-MM-DD (Türkiye saati)
export interface Sinav {
  anahtar: 'yks' | 'lgs' | 'kpss';
  ad: string;            // "YKS"
  uzunAd: string;
  yil: number;
  ilkGun: string;        // sayacın hedefi
  oturumlar: Oturum[];
  sonuc?: string;
  kaynak: { ad: string; url: string };
  sss: { s: string; c: string }[];
}

const tr = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long', timeZone: 'UTC' });
export const gunYaz = (iso: string) => tr.format(new Date(iso + 'T00:00:00Z'));

export const SINAVLAR: Sinav[] = [
  {
    anahtar: 'yks', ad: 'YKS', uzunAd: 'Yükseköğretim Kurumları Sınavı', yil: 2027,
    ilkGun: '2027-06-19',
    oturumlar: [
      { ad: 'TYT (1. oturum)', tarih: '2027-06-19' },
      { ad: 'AYT (2. oturum)', tarih: '2027-06-20' },
      { ad: 'YDT (3. oturum)', tarih: '2027-06-20' },
    ],
    sonuc: '2027-07-21',
    kaynak: { ad: 'ÖSYM sınav takvimi', url: 'https://www.osym.gov.tr/Sayfa/SinavTakvimi' },
    sss: [
      { s: '2027 YKS ne zaman?', c: 'TYT 19 Haziran 2027 Cumartesi, AYT ve YDT 20 Haziran 2027 Pazar günü yapılacak.' },
      { s: '2027 YKS sonuçları ne zaman açıklanacak?', c: 'ÖSYM takvimine göre sonuçlar 21 Temmuz 2027\'de açıklanacak.' },
      { s: 'TYT ile AYT aynı gün mü?', c: 'Hayır. TYT cumartesi, AYT ve YDT ertesi gün pazar yapılır.' },
    ],
  },
  {
    anahtar: 'lgs', ad: 'LGS', uzunAd: 'Liselere Geçiş Sistemi merkezî sınavı', yil: 2027,
    ilkGun: '2027-06-13',
    oturumlar: [{ ad: 'Merkezî sınav (sözel ve sayısal oturum)', tarih: '2027-06-13' }],
    kaynak: { ad: 'MEB 2027 Sınav Uygulama Takvimi', url: 'https://odsgm.meb.gov.tr/' },
    sss: [
      { s: '2027 LGS ne zaman?', c: 'MEB takvimine göre LGS merkezî sınavı 13 Haziran 2027 Pazar günü yapılacak.' },
      { s: 'LGS kaç gün sürer?', c: 'Tek gün. Sözel ve sayısal bölüm aynı gün iki oturumda yapılır.' },
    ],
  },
  {
    anahtar: 'kpss', ad: 'KPSS', uzunAd: 'KPSS A Grubu ve Öğretmenlik (Lisans)', yil: 2027,
    ilkGun: '2027-09-12',
    oturumlar: [
      { ad: 'Genel Yetenek – Genel Kültür', tarih: '2027-09-12' },
      { ad: 'Alan Bilgisi 1. gün', tarih: '2027-09-18' },
      { ad: 'Alan Bilgisi 2. gün', tarih: '2027-09-19' },
    ],
    kaynak: { ad: 'ÖSYM sınav takvimi', url: 'https://www.osym.gov.tr/Sayfa/SinavTakvimi' },
    sss: [
      { s: '2027 KPSS ne zaman?', c: 'KPSS lisans Genel Yetenek – Genel Kültür oturumu 12 Eylül 2027 Pazar günü. Alan Bilgisi oturumları 18–19 Eylül 2027.' },
    ],
  },
];
