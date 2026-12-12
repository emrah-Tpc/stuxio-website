---
slug: lgs-3-yanlis-1-dogru
title: "LGS'de 3 yanlış 1 doğruyu götürür: işaretlemek mi, boş bırakmak mı?"
description: "LGS'de 3 yanlış 1 doğruyu götürür. Rastgele işaretlemenin beklenen kazancı sıfır; bir şık elenince işaretlemek kazandırır. Hesabı ve katsayıların etkisi."
date: 2026-12-12
category: lgs
author: Stuxio ekibi
kapakVurgu: "3:1"
draft: false
araclar: [lgs-puan, lgs-gun]
---

Evet: LGS'de **3 yanlış 1 doğruyu götürür**. MEB'in açıkladığı yönteme göre her testte net, doğru sayısından yanlış sayısının üçte biri çıkarılarak bulunur ([MEB 2026 Merkezî Sınav Raporu](https://www.meb.gov.tr/2026-lgs-kapsaminda-merkezi-sinav-raporu-yayimlandi/haber/41333/tr)). Boş bırakılan soru ne ekler ne götürür.

Kısa kural: **hiçbir şıkkı eleyemiyorsan işaretlemek ortalamada ne kazandırır ne kaybettirir; tek bir şıkkı bile kesin eleyebiliyorsan işaretlemek kazandırır.**

## Net nasıl hesaplanır?

    Net = Doğru − Yanlış ÷ 3

Örneğin Matematik testinde 14 doğru, 6 yanlış: 14 − 6 ÷ 3 = **12 net**.

Aynı öğrenci o 6 yanlıştan 3'ünü boş bıraksaydı 14 − 3 ÷ 3 = 13 net yapardı. Ama bu, o soruları boş bırakmanın doğru karar olduğu anlamına gelmez; bunu belirleyen, işaretlerken ne kadar emin olduğundur.

## Rastgele işaretlemek: beklenen kazanç sıfır

LGS'de her sorunun 4 şıkkı var. Hiçbir bilgi olmadan rastgele işaretlersen:

- Doğru gelme olasılığı 1/4: net **+1**
- Yanlış gelme olasılığı 3/4: net **−1/3**

Beklenen kazanç: 1/4 × 1 − 3/4 × 1/3 = 0,25 − 0,25 = **0**

Kural bilerek böyle kurulmuştur: çok sayıda soruda rastgele işaretleme ortalamada ne kazandırır ne kaybettirir. Şans, bilginin yerini tutmaz.

## Bir şık elenince hesap değişir

Bir ya da iki şıkkı **kesin olarak** eleyebiliyorsan, kalanlar arasından işaretlemenin beklenen kazancı artıya döner:

| Elenen şık | Kalan şık | Doğru olasılığı | Beklenen net (soru başına) |
|---|---|---|---|
| 0 | 4 | 1/4 | 0 |
| 1 | 3 | 1/3 | +0,11 |
| 2 | 2 | 1/2 | +0,33 |

Hesap: doğru olasılığı × 1 − yanlış olasılığı × 1/3. Örneğin iki şık elendiğinde: 1/2 − 1/2 × 1/3 = 1/3.

Tek soruda küçük görünür; ama "iki şık arasında kaldım" dediğin birkaç soruyu sistemli olarak işaretlemek, denemeden denemeye net farkı olarak geri döner.

**Dikkat:** tablo, elediğin şıkkın gerçekten yanlış olduğunu varsayar. "Bu olamaz gibi" hissiyle elenen şık bazen doğru şıktır.

## Hangi derste yanlış daha pahalı?

LGS'de testler puana eşit etki etmez. MEB'in katsayılarına göre **Türkçe, Matematik ve Fen Bilimleri 4**, **İnkılap Tarihi, Din Kültürü ve Yabancı Dil 1** katsayılıdır (Rapor, Tablo 7).

Bu yüzden aynı bir yanlış, katsayısıyla birlikte farklı ağırlık taşır:

| Test | Katsayı | Bir yanlışın ağırlıklı nete etkisi |
|---|---|---|
| Türkçe, Matematik, Fen | 4 | −4/3 ≈ −1,33 |
| İnkılap, Din, Yabancı Dil | 1 | −1/3 ≈ −0,33 |

Ama aynı oran doğrular için de geçerli: Matematik'te bir doğru da ağırlıklı nete 4 ekler. Yani yukarıdaki "eleyebiliyorsan işaretle" kuralı **her derste aynı** çalışır; katsayı kazancı da kaybı da aynı oranda büyütür. Değişen şey, hatanın büyüklüğüdür: katsayısı 4 olan testlerde, emin olmadan yapılan eleme hatası dört kat pahalıya patlar.

Kendi netlerinle görmek için: [LGS puan hesaplama](/lgs-puan-hesaplama). Bir testte yanlış sayısını artırıp azaltarak ağırlıklı netin ve tahmini puan aralığının nasıl değiştiğini görebilirsin.

## Eleme isabetini denemelerde ölç

Tablonun sana ne kadar uyduğunu bilmenin yolu kendi verine bakmak:

1. Deneme çözerken, iki şık arasında kalıp işaretlediğin sorulara küçük bir işaret koy.
2. Deneme sonunda bu soruların kaçının doğru çıktığını say.
3. İsabetin yarıya yakınsa (yüzde 50 civarı) elemelerin güvenilir: işaretlemeye devam et. Yüzde 30'ların altındaysa doğru cevap çoğu zaman elediğin şıklar arasında kalıyor demektir; eleme yaparken acele ediyorsun.

Bu sayıyı özellikle Matematik ve Fen'de ayrı ayrı tut: katsayısı yüksek testlerde isabetini bilmek daha çok işe yarar.

Sınava kalan süreyi görmek için: [LGS'ye kaç gün kaldı?](/lgs-kac-gun-kaldi)

## Kısaca

- LGS'de 3 yanlış 1 doğruyu götürür; boş soru puanı etkilemez.
- Hiç bilgi olmadan rastgele işaretlemenin beklenen kazancı sıfırdır.
- Bir şıkkı bile kesin eleyebiliyorsan işaretlemek ortalamada kazandırır.
- Türkçe, Matematik ve Fen'in katsayısı 4: bu testlerde hem doğru hem yanlış dört kat ağırlık taşır.
- Eleme isabetini denemelerde ölç, sınavda kendi verine göre karar ver.
