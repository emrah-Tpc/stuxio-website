// Sınav tarihleri — TEK kaynak. Yalnız resmî takvimden doğrulanmış tarih yazılır.
// Her yıl ÖSYM (Ekim–Kasım) ve MEB takvimi açıklanınca güncellenir.
// Doğrulama: 10 Ara 2026 — YKS/KPSS: osym.gov.tr/Sayfa/SinavTakvimi; LGS: MEB 2027 Sınav Uygulama Takvimi.
// 12 Ara 2026 — DGS, YDS/1-2, YÖKDİL/1-2: osym.gov.tr/Sayfa/SinavTakvimi (2027 sekmesi, sayfa metninden okundu).
export interface Oturum { ad: string; tarih: string }   // tarih: YYYY-MM-DD (Türkiye saati)
export interface Sinav {
  anahtar: 'yks' | 'lgs' | 'kpss' | 'dgs' | 'yds' | 'yokdil';
  ad: string;            // "YKS"
  yonelme: string;       // "YKS'ye", "YÖKDİL'e" — Türkçe ek sınav adının okunuşuna göre
  // Yılda birden çok yapılan sınavlarda (YDS, YÖKDİL) sayacın sırayla hedeflediği sınav günleri.
  // Tarayıcı bugünden sonraki ilk günü seçer; ilk dönem geçince sayaç kendiliğinden ikinciye geçer.
  donemler?: { ad: string; tarih: string }[];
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
    anahtar: 'yks', ad: 'YKS', yonelme: "YKS'ye", uzunAd: 'Yükseköğretim Kurumları Sınavı', yil: 2027,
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
    anahtar: 'lgs', ad: 'LGS', yonelme: "LGS'ye", uzunAd: 'Liselere Geçiş Sistemi merkezî sınavı', yil: 2027,
    ilkGun: '2027-06-13',
    oturumlar: [{ ad: 'Merkezî sınav (sözel ve sayısal oturum)', tarih: '2027-06-13' }],
    kaynak: { ad: 'MEB 2027 Sınav Uygulama Takvimi', url: 'https://odsgm.meb.gov.tr/' },
    sss: [
      { s: '2027 LGS ne zaman?', c: 'MEB takvimine göre LGS merkezî sınavı 13 Haziran 2027 Pazar günü yapılacak.' },
      { s: 'LGS kaç gün sürer?', c: 'Tek gün. Sözel ve sayısal bölüm aynı gün iki oturumda yapılır.' },
    ],
  },
  {
    anahtar: 'kpss', ad: 'KPSS', yonelme: "KPSS'ye", uzunAd: 'KPSS A Grubu ve Öğretmenlik (Lisans)', yil: 2027,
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
  {
    anahtar: 'dgs', ad: 'DGS', yonelme: "DGS'ye", uzunAd: 'Dikey Geçiş Sınavı', yil: 2027,
    ilkGun: '2027-07-18',
    oturumlar: [{ ad: 'DGS (tek oturum: sayısal ve sözel)', tarih: '2027-07-18' }],
    sonuc: '2027-08-12',
    kaynak: { ad: 'ÖSYM sınav takvimi', url: 'https://www.osym.gov.tr/Sayfa/SinavTakvimi' },
    sss: [
      { s: '2027 DGS ne zaman?', c: 'ÖSYM takvimine göre 2027 DGS 18 Temmuz 2027 Pazar günü yapılacak. Başvurular 26 Mayıs – 3 Haziran 2027 arasında, sonuçlar 12 Ağustos 2027\'de.' },
      { s: 'DGS\'de kaç soru var?', c: 'ÖSYM 2026-DGS kılavuzuna göre 50 sayısal ve 50 sözel olmak üzere 100 soru. Dört yanlış bir doğruyu götürür.' },
      { s: 'DGS\'ye kimler girer?', c: 'Meslek yüksekokulları ile açıköğretim ön lisans programlarından mezun olan ya da mezun olacak adaylar, lisans programlarına dikey geçiş için girer.' },
    ],
  },
  {
    anahtar: 'yds', ad: 'YDS', yonelme: "YDS'ye", uzunAd: 'Yabancı Dil Bilgisi Seviye Tespit Sınavı', yil: 2027,
    ilkGun: '2027-03-28',
    donemler: [{ ad: 'YDS/1', tarih: '2027-03-28' }, { ad: 'YDS/2', tarih: '2027-11-21' }],
    oturumlar: [
      { ad: 'YDS/1 (ilkbahar)', tarih: '2027-03-28' },
      { ad: 'YDS/1 sonuç', tarih: '2027-04-21' },
      { ad: 'YDS/2 (sonbahar)', tarih: '2027-11-21' },
      { ad: 'YDS/2 sonuç', tarih: '2027-12-10' },
    ],
    kaynak: { ad: 'ÖSYM sınav takvimi', url: 'https://www.osym.gov.tr/Sayfa/SinavTakvimi' },
    sss: [
      { s: '2027 YDS ne zaman?', c: 'YDS/1 28 Mart 2027 Pazar, YDS/2 21 Kasım 2027 Pazar günü yapılacak. YDS/1 başvuruları 3–11 Şubat 2027 arasında.' },
      { s: 'YDS kaç soru, yanlış doğruyu götürür mü?', c: 'Test hazırlanan dillerde 80 çoktan seçmeli soru vardır. ÖSYM kılavuzuna göre yalnız doğru cevaplar sayılır, yanlışlar puanı etkilemez; puan 100 üzerinden hesaplanır.' },
      { s: 'Elektronik YDS (e-YDS) ile aynı mı?', c: 'Hayır. e-YDS, ÖSYM\'nin elektronik sınav merkezlerinde yıl içinde birçok kez yapılan ayrı bir sınavdır; tarihleri ÖSYM takviminde ayrıca listelenir.' },
    ],
  },
  {
    anahtar: 'yokdil', ad: 'YÖKDİL', yonelme: "YÖKDİL'e", uzunAd: 'Yükseköğretim Kurumları Yabancı Dil Sınavı', yil: 2027,
    ilkGun: '2027-02-28',
    donemler: [{ ad: 'YÖKDİL/1', tarih: '2027-02-28' }, { ad: 'YÖKDİL/2', tarih: '2027-07-25' }],
    oturumlar: [
      { ad: 'YÖKDİL/1 (ilkbahar)', tarih: '2027-02-28' },
      { ad: 'YÖKDİL/1 sonuç', tarih: '2027-03-26' },
      { ad: 'YÖKDİL/2 (sonbahar)', tarih: '2027-07-25' },
      { ad: 'YÖKDİL/2 sonuç', tarih: '2027-08-13' },
    ],
    kaynak: { ad: 'ÖSYM sınav takvimi', url: 'https://www.osym.gov.tr/Sayfa/SinavTakvimi' },
    sss: [
      { s: '2027 YÖKDİL ne zaman?', c: 'YÖKDİL/1 28 Şubat 2027 Pazar, YÖKDİL/2 25 Temmuz 2027 Pazar günü yapılacak. YÖKDİL/1 başvuruları 12–20 Ocak 2027 arasında.' },
      { s: 'YÖKDİL kaç soru?', c: 'ÖSYM kılavuzuna göre 80 soru, süre 180 dakika. Yalnız doğru cevaplar sayılır ve puan 100 üzerinden hesaplanır.' },
      { s: 'YÖKDİL hangi alanlarda yapılır?', c: 'İngilizcede Fen Bilimleri, Sağlık Bilimleri ve Sosyal Bilimler alanlarında; diğer dillerde ÖSYM\'nin o dönem için açıkladığı alanlarda (2026\'da yalnız Sosyal Bilimler).' },
    ],
  },
];
