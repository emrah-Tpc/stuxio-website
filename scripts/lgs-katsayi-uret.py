# LGS puan ARALIĞI üretici. MEB test ortalaması/standart sapması YAYINLAMIYOR; bu yüzden tek sayı değil aralık.
# Girdi: MEB "<yıl> LGS Kapsamında Merkezî Sınav Raporu" Tablo 7 (ağırlık) ve Tablo 8 (madde sayısı,
# ortalama madde güçlüğü p, iç tutarlılık α). Standart sapma KR-20 tersinden tahmin edilir:
#   σ²(doğru) ≈ Σpq / (1 − α(n−1)/n),  Σpq ≈ n·(p̄q̄ − 0,02);  net ≈ 4/3·doğru − n/3  ⇒ σ(net) ≈ 4/3·σ(doğru)
# Formül (Rapor s.11–12): SP = 50 + 10(net−ort)/ss; TASP = Σ ağırlık·SP; MSP = 100 + 400(TASP−min)/(max−min).
# max = tam net (raporda tam puan alan var). min bilinmiyor → iki uç:
#   alt: en düşük öğrenci her soruyu yanlış yapmış  (puanlar düşük çıkar)
#   üst: en düşük öğrenci bileşik ortalamanın 4 ss altında (testler arası r≈0,6)
# Çıktı: lgs-katsayi.json → src/lib/lgs-puan.ts
import json, math, itertools
T={'tr':(20,.47,.82,4),'ink':(10,.53,.81,1),'din':(10,.63,.72,1),'dil':(10,.44,.88,1),'mat':(20,.28,.86,4),'fen':(20,.45,.87,4)}
st={}
for k,(n,p,a,w) in T.items():
    varC=n*(p*(1-p)-0.02)/(1-a*(n-1)/n)
    st[k]=(n,w,n*(p-(1-p)/3),4/3*math.sqrt(varC))
def tasp(nets): return sum(w*(50+10*(nets[k]-m)/s) for k,(n,w,m,s) in st.items())
mx=tasp({k:v[0] for k,v in st.items()})
ws=[v[1]*10 for v in st.values()]
var=sum(x*x for x in ws)+sum(2*0.6*a*b for a,b in itertools.combinations(ws,2))
out={}
for ad,mn in [('alt',tasp({k:-v[0]/3 for k,v in st.items()})),('ust',50*sum(v[1] for v in st.values())-4*math.sqrt(var))]:
    out[ad]={'sabit':round(100+400*(tasp({k:0 for k in st})-mn)/(mx-mn),3),
             'k':{k:round(400*w*10/s/(mx-mn),4) for k,(n,w,m,s) in st.items()}}
json.dump(out,open('lgs-katsayi.json','w'),indent=1); print(json.dumps(out))
