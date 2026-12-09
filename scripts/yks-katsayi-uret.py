# YKS katsayı üretici. Girdi: ÖSYM "<yıl>-YKS Sayısal Bilgiler" s.3 (son sınıf ort/ss, tüm adaylar ort)
# ve s.12 (sınav puanı kümülatif dağılımı). Çıktı katsayi.json → src/lib/yks-puan.ts KATSAYI.
# Her yıl Temmuz sonunda ÖSYM yeni tabloyu yayınlayınca sayıları güncelleyip çalıştır.
import json
S={'tr':(20.5,8.4,40),'sos':(10.2,3.9,20),'tmat':(6.8,8.0,40),'fen':(4.3,5.3,20),
 'edb':(6.1,5.2,23),'tar1':(2.6,2.7,10),'cog1':(1.7,1.8,6),'tar2':(1.7,2.3,11),'cog2':(2.1,2.5,11),
 'fel':(1.6,2.1,12),'din':(1.9,2.2,6),'amat':(7.0,9.1,39),'fiz':(2.7,3.7,14),'kim':(2.2,3.7,13),'bio':(3.0,3.6,13),'ydt':(37.1,21.7,80)}
# tüm adaylar ortalaması (ilgili oturuma girenler)
ALL={'tr':20.1,'sos':10.0,'tmat':6.4,'fen':3.9,'edb':6.5,'tar1':2.9,'cog1':1.9,'tar2':1.9,'cog2':2.4,'fel':1.8,'din':2.0,'amat':7.1,'fiz':2.6,'kim':2.1,'bio':3.0,'ydt':37.6}
tytw={'tr':33,'sos':17,'tmat':33,'fen':17}
W={'TYT':tytw,
 'SAY':{**{k:v*0.4 for k,v in tytw.items()},'amat':30,'fiz':10,'kim':10,'bio':10},
 'EA':{**{k:v*0.4 for k,v in tytw.items()},'amat':30,'edb':18,'tar1':7,'cog1':5},
 'SOZ':{**{k:v*0.4 for k,v in tytw.items()},'edb':18,'tar1':7,'cog1':5,'tar2':8,'cog2':8,'fel':9,'din':5},
 'DIL':{**{k:v*0.4 for k,v in tytw.items()},'ydt':60}}
CUM={ # ÖSYM s.12: (alt sınır, kümülatif)
'TYT':[5,822,5524,17050,37770,67394,106404,155008,218156,302758,417935,577094,787244,1045340,1332391,1630698,1914717,2125244,2184873,2187723,2187743],
'SAY':[1,1453,8786,22370,39624,58728,78806,100553,125045,153304,187034,228643,279885,344536,430074,549793,721488,923753,1078515,1134006,1135718],
'SOZ':[1,10,74,214,560,1418,3936,10259,23653,47292,86560,148959,238848,360487,515916,699304,873860,998826,1065157,1084720,1085698],
'EA':[1,52,307,874,2097,4545,9486,23452,50608,89520,140784,210499,308127,440752,615366,832251,1069239,1272506,1391240,1420558,1421290],
'DIL':[5,118,628,1795,3632,6683,11576,18265,26469,35020,43883,52590,61992,72025,82982,94735,107579,120099,128950,132443,132826]}
lows=[500]+list(range(480,99,-20))
def A(w,n): return sum(wi/100*(50+10*(n.get(k,0)-S[k][0])/S[k][1]) for k,wi in w.items())
out={}
for t,w in W.items():
    c=CUM[t]; tot=c[-1]; s=500*c[0]; prev=c[0]
    for lo,cc in zip(lows[1:],c[1:]): s+=(lo+10)*(cc-prev); prev=cc
    mobs=s/tot
    Amax=A(w,{k:S[k][2] for k in w}); mA=A(w,ALL)
    r=(mobs-100)/400; Amin=(mA-r*Amax)/(1-r)
    k={kk:400*(wi/100)*10/S[kk][1]/(Amax-Amin) for kk,wi in w.items()}
    base=100+400*(A(w,{})-Amin)/(Amax-Amin)   # tüm netler 0 iken puan
    out[t]={'sabit':round(base,3),'k':{kk:round(v,4) for kk,v in k.items()},'gozlenenOrt':round(mobs,1)}
    print(t,round(mobs,1),'sabit',round(base,1),{kk:round(v,2) for kk,v in k.items()})
json.dump(out,open('katsayi.json','w'),indent=1)
