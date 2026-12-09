// Haftalık çalışma planı aracı: ders listeleri ve örnek haftalar.
// Örnek haftalar blog yazılarındaki şablon tablolardan alındı; tablo değişirse burayı da güncelle:
//   yks  → src/content/blog/yks-6-ay-kala-calisma-programi.md
//   lgs  → src/content/blog/lgs-5-ay-kala-calisma-plani.md
//   kpss → src/content/blog/kpss-2027-calisma-plani.md
// Başlangıç saatleri ve blok süreleri yazılarda yok; aracın varsayılanıdır, kullanıcı değiştirir.

export type Ders = { id: string; ad: string; renk: number };
export type Blok = { ders: string; konu: string; sure: number };
export type Gun = { baslangic: string; bloklar: Blok[] };
export type Plan = { surum: 1; sinav: SinavAnahtari; mola: number; dersler: Ders[]; gunler: Gun[] };
export type SinavAnahtari = 'yks' | 'lgs' | 'kpss' | 'diger';

export const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
export const GUN_KISA = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

// 8 renk; iki temada da ayırt edilir (yalnız şerit ve nokta olarak kullanılır, metin rengi değil).
export const RENKLER = ['#3E86FB', '#E8A33D', '#3DBE82', '#D9668B', '#8B7CF6', '#2FB5C9', '#E26D4F', '#8E939B'];

const d = (id: string, ad: string, renk: number): Ders => ({ id, ad, renk });
const ORTAK = [d('deneme', 'Deneme', 6), d('tekrar', 'Tekrar', 7)];

export const SINAV_ADLARI: Record<SinavAnahtari, string> = { yks: 'YKS', lgs: 'LGS', kpss: 'KPSS', diger: 'Diğer' };

export const DERSLER: Record<SinavAnahtari, Ders[]> = {
  yks: [
    d('tr', 'Türkçe', 0), d('tmat', 'Temel Matematik', 1), d('sos', 'Sosyal Bilimler', 3), d('fen', 'Fen Bilimleri', 2),
    d('amat', 'AYT Matematik', 4), d('fiz', 'Fizik', 5), d('kim', 'Kimya', 2), d('bio', 'Biyoloji', 3),
    d('edb', 'Edebiyat', 0), d('tar', 'Tarih', 1), d('cog', 'Coğrafya', 5), d('fel', 'Felsefe', 4), ...ORTAK,
  ],
  lgs: [
    d('tr', 'Türkçe', 0), d('mat', 'Matematik', 1), d('fen', 'Fen Bilimleri', 2), d('ink', 'İnkılap Tarihi', 3),
    d('din', 'Din Kültürü', 4), d('dil', 'Yabancı Dil', 5), ...ORTAK,
  ],
  kpss: [
    d('gys', 'GY – Sözel', 0), d('gyn', 'GY – Sayısal', 1), d('tar', 'Tarih', 3), d('cog', 'Coğrafya', 2),
    d('vat', 'Vatandaşlık', 4), d('gun', 'Güncel', 5), ...ORTAK,
  ],
  diger: [d('ders1', 'Ders 1', 0), d('ders2', 'Ders 2', 1), d('ders3', 'Ders 3', 2), ...ORTAK],
};

const b = (ders: string, konu: string, sure = 50): Blok => ({ ders, konu, sure });
const gun = (baslangic: string, ...bloklar: Blok[]): Gun => ({ baslangic, bloklar });

export const ORNEKLER: Record<Exclude<SinavAnahtari, 'diger'>, { kaynak: string; gunler: Gun[] }> = {
  yks: {
    kaynak: '/blog/yks-6-ay-kala-calisma-programi',
    gunler: [
      gun('17:30', b('tmat', 'Konu + soru'), b('tr', 'Paragraf'), b('tekrar', 'Önceki hafta tekrarı', 25)),
      gun('17:30', b('amat', 'Konu + soru'), b('fen', 'Soru'), b('tekrar', 'Yanlış defteri', 25)),
      gun('17:30', b('tr', 'Dil bilgisi + soru'), b('sos', 'Konu + soru'), b('tekrar', 'Önceki hafta tekrarı', 25)),
      gun('17:30', b('amat', 'Soru'), b('fiz', 'Konu + soru'), b('tekrar', 'Yanlış defteri', 25)),
      gun('17:30', b('tmat', 'Soru'), b('fen', 'Konu + soru'), b('tekrar', 'Haftanın tekrarı', 25)),
      gun('10:00', b('deneme', 'TYT denemesi', 165), b('deneme', 'Deneme analizi', 60)),
      gun('11:00', b('tekrar', 'Eksik konu listesi'), b('tekrar', 'Gelecek haftanın planı', 25)),
    ],
  },
  lgs: {
    kaynak: '/blog/lgs-5-ay-kala-calisma-plani',
    gunler: [
      gun('17:00', b('mat', 'Konu + soru', 40), b('tr', 'Paragraf', 40), b('ink', 'Tekrar', 25)),
      gun('17:00', b('fen', 'Konu + soru', 40), b('mat', 'Soru', 40), b('dil', 'Kelime', 25)),
      gun('17:00', b('tr', 'Dil bilgisi + soru', 40), b('fen', 'Soru', 40), b('din', 'Tekrar', 25)),
      gun('17:00', b('mat', 'Soru', 40), b('tr', 'Paragraf', 40), b('tekrar', 'Yanlış defteri', 25)),
      gun('17:00', b('tekrar', 'Haftanın tekrarı', 40)),
      gun('10:00', b('deneme', 'Sözel + sayısal oturum', 155), b('deneme', 'Deneme analizi', 50)),
      gun('11:00', b('tekrar', 'Analizden çıkan konular', 40), b('tekrar', 'Gelecek haftanın planı', 25)),
    ],
  },
  kpss: {
    kaynak: '/blog/kpss-2027-calisma-plani',
    gunler: [
      gun('19:30', b('tar', 'Konu'), b('gyn', 'Soru')),
      gun('19:30', b('cog', 'Konu'), b('gys', 'Soru')),
      gun('19:30', b('tar', 'Konu'), b('gyn', 'Soru')),
      gun('19:30', b('vat', 'Konu / güncel'), b('gys', 'Soru + yazım kuralları')),
      gun('19:30', b('tekrar', 'Haftanın tekrarı')),
      gun('10:00', b('tekrar', 'Haftanın zayıf konusu', 90), b('gyn', 'Soru çözümü', 60)),
      gun('10:00', b('deneme', 'GY-GK denemesi', 130), b('tekrar', 'Gelecek haftanın planı', 25)),
    ],
  },
};

export function bosPlan(sinav: SinavAnahtari = 'yks'): Plan {
  return {
    surum: 1, sinav, mola: 10, dersler: DERSLER[sinav].map((x) => ({ ...x })),
    gunler: GUNLER.map((_, i) => ({ baslangic: i < 5 ? '17:30' : '10:00', bloklar: [] })),
  };
}

export function ornekPlan(sinav: Exclude<SinavAnahtari, 'diger'>): Plan {
  return { ...bosPlan(sinav), gunler: structuredClone(ORNEKLER[sinav].gunler) };
}

/** "17:30" + dakika → "18:20"; gün taşarsa null değil, 24:00 üstünü gösterir (uyarı için). */
export function saatEkle(hhmm: string, dk: number): string {
  const [h, m] = hhmm.split(':').map(Number);
  const t = h * 60 + m + dk;
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}

/** Her bloğun başlangıç/bitiş saatini, aralara mola koyarak sırayla hesaplar. */
export function zamanla(gun: Gun, mola: number): { bas: string; bit: string }[] {
  let t = gun.baslangic || '17:00';
  return gun.bloklar.map((bl, i) => {
    const bas = i === 0 ? t : saatEkle(t, mola);
    const bit = saatEkle(bas, bl.sure);
    t = bit;
    return { bas, bit };
  });
}

export function saatYazi(dk: number): string {
  const s = Math.floor(dk / 60), m = dk % 60;
  return s && m ? `${s} sa ${m} dk` : s ? `${s} sa` : `${m} dk`;
}
