// LGS puan hesaplama — TAHMİNİ ARALIK. Üretici ve yöntem: scripts/lgs-katsayi-uret.py
// Kaynak: MEB 2026 LGS Kapsamında Merkezî Sınav Raporu, s.11–12 (formül, Tablo 7 ağırlıklar), s.15 (Tablo 8).
// MEB test ortalaması ve standart sapması yayınlamadığı için tek sayı yerine iki uç varsayımdan aralık verilir.
// Puan = sabit + Σ katsayı·net ; 100–500 arasına sınırlanır.
export const LGS_KATSAYI = {"alt": {"sabit": 200.0, "k": {"tr": 4.2725, "ink": 1.6727, "din": 1.9767, "dil": 1.4742, "mat": 4.3668, "fen": 3.7989}}, "ust": {"sabit": 283.604, "k": {"tr": 3.0818, "ink": 1.2066, "din": 1.4258, "dil": 1.0633, "mat": 3.1499, "fen": 2.7402}}} as const;
export const LGS_SORU = { tr: 20, ink: 10, din: 10, dil: 10, mat: 20, fen: 20 } as const;
export const LGS_AGIRLIK = { tr: 4, ink: 1, din: 1, dil: 1, mat: 4, fen: 4 } as const;
