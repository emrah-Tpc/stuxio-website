// Blog kategorileri. Adres (anahtar) değişirse eski adres kırılır — değiştirme, yenisini ekle.
export const KATEGORILER = {
  'calisma-teknikleri': { ad: 'Çalışma teknikleri', aciklama: 'Pomodoro, aralıklı tekrar, program hazırlama: işe yarayan yöntemler ve nasıl uygulanacakları.' },
  'yks': { ad: 'YKS', aciklama: 'TYT, AYT ve YDT hazırlığı: süre planı, deneme takibi, son düzlük.' },
  'lgs': { ad: 'LGS', aciklama: 'LGS hazırlığında düzenli çalışma, deneme ve sınav günü.' },
  'odak-motivasyon': { ad: 'Odak ve motivasyon', aciklama: 'Telefon, erteleme, sınav kaygısı ve uzun süre odakta kalmak.' },
  'dgs-gecis': { ad: 'DGS ve geçiş', aciklama: 'Dikey geçiş sınavı, yatay geçiş şartları ve üniversitede program değiştirme.' },
  'dil-sinavlari': { ad: 'Dil sınavları', aciklama: 'YDS, YÖKDİL ve YDT: tarihler, puanlama ve çalışma düzeni.' },
  'tercih': { ad: 'Tercih', aciklama: 'Hedef bölüm seçimi ve tercih dönemi.' },
} as const;

export type KategoriAnahtari = keyof typeof KATEGORILER;
export const KATEGORI_ANAHTARLARI = Object.keys(KATEGORILER) as [KategoriAnahtari, ...KategoriAnahtari[]];
