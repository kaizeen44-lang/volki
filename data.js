// Hata kodu kayıtları. D: kodlar, S: kaynaklar, T: kontrol sıraları, G: eksikler
window.VERI=(()=>{
const B=['Mitsubishi Electric','Mitsubishi Heavy','LG','Arçelik','Hantech','Altus','Baymak'],K={split:'Duvar tipi split',salon:'Salon / ticari',vrf:'VRF'};
const S={
lg:['LG resmi destek sayfası','https://www.lg.com/us/support/help-library/-lg-air-conditioner-guide-to-error-codes-CT10000014-20155047719306','Üretici kaynağı (ABD sayfası, model belirtmiyor)'],
ar:['Arçelik resmi blog: klima hata kodları','https://www.arcelik.com.tr/blog/klima-hata-kodlari','Üretici kaynağı (model belirtmiyor)'],
ar3:['Arçelik blog listesinin kopyası (Tunç Klima)','https://www.tuncklimakombi.com/post/ar%C3%A7elik-klima-ar%C4%B1za-kodlar%C4%B1','Arçelik listesinin kopyası, özgün sayfada doğrulanamadı'],
ac:['Ar Soğutma ve diğer servis listelerinin karşılaştırması','https://arsogutma.net/arcelik-klima-ariza-kodlari','Resmî değil. Servis siteleri birbiriyle çelişebiliyor'],
bekoec:['Beko split klima kullanma kılavuzu','https://www.beko.com/content/dam/italy-it-aem/italy-it-aemProductCatalog/product-documents/8894983200-BEWPI-090-BEWPI-091/it-IT-8894983200-202005180625339-User-Manual---File-Longen-US.pdf','Beko kılavuzu (Arçelik grubu), Arçelik modelinde doğrula'],
aw:['klima.web.tr: Arçelik inverter ve VRF','https://www.klima.web.tr/ariza-kodlari/arcelik-inverter-klima-vrf-ariza-kodlari','Resmî değil, kılavuzla doğrula'],
ar2:['Arçelik resmi blog: klima hata kodu veriyor','https://www.arcelik.com.tr/blog/klima-hata-kodu-veriyor-klima','Üretici kaynağı'],
ha:['Hantech resmi site: duvar tipi arıza kodları','https://hantech.com.tr/hantech-duvar-tipi-klima-ariza-kodlari/','Üretici kaynağı'],
hc:['klima.web.tr: Hantech ticari iç ünite','https://www.klima.web.tr/ariza-kodlari/hantech-ticari-klima-ic-unite-ariza-kodlari','Üçüncü taraf, kılavuzla doğrula'],
mhs:['Mitsubishi Heavy servis el kitabı 2021 (duvar tipi s.15-16, ticari s.29-31, KX VRF s.35-38)','https://cdn.contentspeed.ro/0737041531100.websales.ro/cs-content/cs-docs/Ghid-de-utilizare-Mitsubishi-Heavy-Industries-23902-1715696959.pdf','Üretici servis el kitabı 2021, s.15'],
mhp:[0,'','Üretici servis el kitabı 2021, s.29-31'],
mhk:[0,'','Üretici servis el kitabı 2021, s.35-38'],
ms:['Mitsubishi Electric MSZ-AP15/20VG servis kılavuzu','https://library.mitsubishielectric.co.uk/pdf/download_full/3964','Üretici servis kılavuzu MSZ-AP15/20VG, s.19-22. Başka modelde farklı olabilir'],
lm:['LG Multi V 5 montaj kılavuzu, s.50','https://www.manualslib.com/manual/1919257/Lg-Multi-V-5-Arum160lte5.html?page=50','Üretici kılavuzu Multi V 5, s.50'],
lv:['Rapid HVAC: LG Multi V kod rehberi','https://www.rapidhvacparts.com/blogs/news/lg-multi-v-error-code-guide-ch-codes-explained-indoor-outdoor-hr-units','Üçüncü taraf (LG servis kılavuzundan derlenmiş), kılavuzla doğrula'],
av:['EMF: Arçelik VRF CH kodları','https://www.emfelectronicmarket.com/arcelik-vrf-ariza-kodlari-ch-cozumleri','Üçüncü taraf, değerleri kılavuzla doğrula'],
h2:['klima.web.tr: Hantech duvar tipi','https://www.klima.web.tr/ariza-kodlari/hantech-klima-ariza-kodlari','Üçüncü taraf, kılavuzla doğrula'],
bk:['Klimatis: Baymak inverter arıza kodları (PDF)','https://www.klimatisteknik.com/assets/pdf/eaa483_143ea7e1bbdc41279d0e2e97d5bba772.pdf','Üçüncü taraf, model belirtmiyor. Başka Baymak listeleri farklı'],
al:['Konaklı Klima: Altus kodları','http://www.konakliklima.com/altus-klima-ariza-kodlari.html','Üçüncü taraf, eski modeller olabilir'],
me:['Luce: Mitsubishi hata kodları','https://www.luce.sg/blog/mitsubishi-air-conditioner-error-codes','Üçüncü taraf, kılavuzla doğrula']};
S.mhp[1]=S.mhk[1]=S.mhs[1];
// genel kontrol sıraları: üretici metni değildir. Her adım [metin, 3B sahne]
const T={
sensor:[['Soketi çıkar, oksitlenme ve gevşekliğe bak, yeniden tak','kart'],['Sensör direncini ölç, kılavuzdaki sıcaklık-direnç tablosuyla karşılaştır','sensor'],['Sensörü elinde ısıt: direnç düzgün değişmeli','sensor'],['Sensör sağlamsa kartın girişini kontrol et','kart']],
comm:[['İki ünitede de besleme var mı, ölç','gerilim'],['Ara kablonun klemens sırasını iki uçta karşılaştır','klemens'],['Kabloda ek, kopukluk ve gevşek klemens ara','kablo'],['Haberleşme hattı gerilimini kılavuzdaki değerle karşılaştır','gerilim'],['Kablo sağlamsa iç ve dış kartı sırayla dene','kart']],
drain:[['Drenaj tavası ve hortumunu temizle, eğimi kontrol et','drenaj'],['Şamandıra serbest hareket ediyor mu bak','drenaj'],['Pompaya gerilim geliyor mu ölç','gerilim'],['Gerilim varsa ve dönmüyorsa pompa arızalıdır','drenaj']],
fan:[['Enerjiyi kes, pervaneyi elle çevir: sıkışma veya yabancı cisim var mı','fan'],['Fan soketini kontrol et','kart'],['Motor beslemesini ve geri bildirim sinyalini ölç','gerilim'],['Sinyal yoksa motor, besleme yoksa kart şüphelidir','kart']],
hot:[['Dış ünite serpantinini temizle, önünü aç','serpantin'],['Dış fanın devrini kontrol et','fan'],['Isıtmada iç ünite filtresini ve fanını kontrol et','filtre'],['Servis vanaları tam açık mı bak','vana'],['Manifoldla basınçları ölç, gaz miktarını etikete göre tartarak doğrula','basinc']],
gas:[['Servis vanaları tam açık mı bak','vana'],['Rakorlarda yağ izi ve kaçak ara, azotla basınç testi yap','kacak'],['4 yollu vana ve genleşme valfini kontrol et','dortyollu'],['Kaçağı gidermeden gaz ekleme; vakumdan sonra tartarak şarj et','gaz']],
volt:[['Besleme gerilimini yük altında ölç','gerilim'],['Klemens ve sigorta bağlantılarını sık','klemens'],['Trifazede üç fazı ve sırasını kontrol et','gerilim'],['Besleme düzgünse dış ünite güç kartını kontrol et','kart']],
comp:[['Kompresör kablolarını ve soketini kontrol et','klemens'],['Sargı dirençlerini ve gövdeye kaçağı ölç','kompresor'],['Basınçları kontrol et: yüksek basınç akımı yükseltir','basinc'],['Sargılar sağlamsa inverter kartını (IPM) test et','kart']],
board:[['Enerjiyi kes, birkaç dakika bekle, yeniden ver','guc'],['Soketleri, sigortayı ve kartta nem veya yanık izini kontrol et','kart'],['Tekrarlıyorsa kartı değiştir, model ayarlarını yap','ayar']],
set:[['Adres ve kapasite anahtarlarını kılavuzla karşılaştır','ayar'],['Bağlı iç ünite sayısı ve kapasitesini kontrol et','genel'],['Çakışan adresi düzelt, enerjiyi kesip yeniden ver','ayar']],
mix:[['Etiketten tam model kodunu oku, o modelin servis kılavuzundaki tabloya bak','genel'],['Dış ünite kartındaki LED yanıp sönme sayısını oku','kart'],['Ara kablo ve klemens bağlantılarını kontrol et','klemens'],['Sensör dirençlerini ölç, tabloyla karşılaştır','sensor'],['İç ve dış fanın serbest döndüğünü kontrol et','fan']],
none:[]};
const D=[];const add=(b,k,s,rows)=>rows.trim().split('\n').forEach(l=>{const[c,m,t,x]=l.split('|');D.push({b,k,s,c,m,t,x})});
add('LG',['split','salon'],'lg',`CH04|Yoğuşma suyu tahliye edilemiyor|drain|Bazı modellerde FL görünür.
FL|Yoğuşma suyu tahliye edilemiyor|drain|CH04 ile aynı.
CH05|İç ve dış ünite haberleşme hatası|comm|E0 veya CH53 olarak da görünebilir.
CH53|İç ve dış ünite haberleşme hatası|comm|CH05 ile aynı grup.
E0|İç ve dış ünite haberleşme hatası|comm|Güç yönetimi (kW Manager) çalışırken görülen EO arıza olmayabilir.
CH07|Üniteler çakışan modda: biri ısıtırken diğeri soğutuyor|none|Tüm iç üniteleri aynı moda al.
CH10|İç ünite fan arızası|fan|E6 olarak da görünebilir.
E6|İç ünite fan arızası|fan|CH10 ile aynı.
CH34|Aşırı ısınma grubu|hot|Bazı modellerde CH61 yerine görünür.
CH38|Soğutucu gaz az|gas|F4 olarak da görünebilir.
F4|Gaz az veya test çalışması koruması|gas|Modele göre CH38 ya da CH90/CH91 karşılığıdır.
CH54|Ters faz|volt|Çoğu kez elektrik kesintisi veya tesisat işinden sonra çıkar.
CH61|Aşırı ısınma|hot|Soğutmada dış, ısıtmada iç ünite ısınır. P4, P6, P7, P8 veya CH34 görünebilir. Enerji kesilmeden silinmez.
CH66|İç-dış ünite kablo veya boru bağlantısı hatalı|comm|İnverter modeller. Yeni montajda önce çapraz bağlantıya bak.
CH67|Dış ünite fan arızası|fan|EF olarak da görünebilir.
EF|Dış ünite fan arızası|fan|CH67 ile aynı.
CH90|Test çalışmasında koruma|gas|Yeni montajda boru hattını ve vanaları kontrol et.
CH91|Test çalışmasında koruma|gas|Yeni montajda boru hattını ve vanaları kontrol et.
CH93|İç-dış ünite haberleşme sorunu|comm|2021 sonrası modellerde dış üniteye enerji gelmediğini de gösterebilir.`);
add('Arçelik',['split','salon'],'ar',`CH01|İç ünite oda sıcaklık sensörü|sensor
CH02|İç ünite giriş borusu sensörü|sensor
CH03|Kablolu kumanda hatası|comm
CH04|Şamandıra anahtarı|drain|Opsiyonel donanım.
CH05|İç ve dış ünite iletişim hatası|comm
CH06|İç ünite çıkış borusu sensörü|sensor
CH09|İç ünite EEPROM|board
CH10|İç ünite BLDC fan motoru kilitli|fan|Bazı servis listeleri split modelde basma sensörünü gösteriyor: ikisini de kontrol et.
CH12|İç ünite orta boru sensörü|sensor
CH21|Düşük DC akım (IPM) hatası|comp
CH22|CT 2 hatası (maksimum akım)|comp
CH23|DC bara gerilimi düşük|volt
CH26|DC kompresör pozisyon hatası|comp
CH27|PSC hatası|board
CH29|Kompresör faz hatası, aşırı akım|comp
CH32|Kompresör basma hattı aşırı sıcak|gas
CH34|Yüksek basınç sınırı aşıldı|hot
CH35|Düşük basınç sınırının altına inildi|gas
CH36|Soğutucu gaz kaçağı|gas
CH37|Kompresyon oranı sınırı aşıldı|gas
CH38|Soğutucu gaz kaçağı|gas
CH40|Akım (CT) sensörü|board
CH41|Basma hattı boru sensörü|sensor
CH44|Dış hava sensörü|sensor
CH45|Kondenser orta boru sensörü|sensor
CH46|Emme hattı boru sensörü|sensor
CH51|Kapasite aşımı: iç-dış ünite eşleşmesi yanlış|set
CH53|İç ve dış ünite iletişim hatası|comm
CH61|Kondenser borusu aşırı sıcak|hot
CH67|BLDC fan motoru kilitli|fan`);
add('Arçelik',['split','salon'],'ar3',`CH42|Düşük basınç sensörü|sensor
CH43|Yüksek basınç sensörü|sensor
CH62|Anakart soğutucusu aşırı sıcak|hot
CH72|4 yollu vana konum hatası|gas
CH93|Üniteler arası iletişim hatası|comm`);
add('Arçelik',['split','salon'],'ac',`E1|Büyük olasılıkla iç ünite oda sensörü|sensor|Çelişki: bazı kaynaklar iç-dış ünite haberleşmesi veya gösterge kartı bağlantısı diyor.
E2|Büyük olasılıkla iç ünite boru sensörü|sensor|Çelişki: bir kaynak iç ünite oda sensörü diyor.
E3|Anlamı modele göre değişiyor|mix|Kaynaklarda: dış ünite sensörü, iç ünite fanı, kompresör veya boru sensörü.
E4|Anlamı modele göre değişiyor|mix|Kaynaklarda: iç ünite fanı, haberleşme, kompresör veya sensör.
E5|Çoğu kaynakta iç-dış ünite haberleşmesi|comm|Çelişki: bazı modellerde gaz kaçağı veya gaz eksikliği. Haberleşme sağlamsa gaz devresine bak.
E6|Dış ünite koruması|mix|Asıl nedeni dış ünite kartındaki LED sayısından oku.
E10|Kompresör emme basıncı|gas
E13|Kompresör faz sırası|volt
E14|Kompresör faz bağlantısı|volt
P4|İç serpantin sıcaklığı sınır dışında|hot|Önce hava filtresini temizle.
P5|Dış serpantin sıcaklığı sınır dışında|hot|Önce dış ünitenin önündeki engeli kaldır.
P7|Basma hattı aşırı sıcak|gas
P9|Arıza değil: soğuk hava koruması|none|Serpantin ısınınca kendiliğinden kalkar.
P10|Basma basıncı koruması|hot
P11|Emme basıncı koruması|gas
P12|Aşırı akım koruması|comp
HS|Arıza değil: buz çözme çalışıyor|none|İşlem bitince cihaz kendiliğinden devam eder.`);
add('Arçelik',['split','salon'],'bekoec',`EC|Gaz kaçağı algılandı|gas|Beko kılavuzu, E, F ve P kodlarında 10 dakika beklemeyi, sonra enerjiyi kesip yeniden vermeyi öneriyor.`);
add('Arçelik',['split'],'ar2',['F1','F2','F3','F4','F5'].map(c=>c+'|Arıza olmayabilir: fan kademesi göstergesi|none|Yalnızca 18321 modelinin Nisan 2017 üretimlerinde geçerli.').join('\n')+'\nCO|Arıza değil: otomatik temizleme çalışıyor|none|AUTO CLEAN tuşundan sonra görünür.');
add('Hantech',['split'],'ha',`E0|İç ve dış ünite iletişim hatası|comm|Üretici: iki ünite arasındaki kablo bağlantısı.
E1|İç ünite oda (emiş) sıcaklık sensörü|sensor|Üretici: sensör veya elektronik kart.
E3|Dış ünite serpantin sensörü|sensor|Üretici: sensör veya elektronik kart.
E4|Soğutma sistemi hatası|gas|Üretici: gaz kaçağı, kapalı vana veya 4 yollu vana.
E5|İç ve dış ünite eşleşmiyor|set|Üretici: yanlış iç veya dış ünite takılmış.
E7|Dış ortam sıcaklık sensörü|sensor|Üretici: sensör veya elektronik kart.
EA|Dış ünite akım hatası|comp
P1|Düşük veya yüksek gerilim koruması|volt|Üretici: gerilimden sonra dış ünite kartına bak.
P4|Dış ünite basma hattı aşırı sıcak|hot|Üretici: dış ünitenin yeri, kirliliği ve fanı.`);
add('Hantech',['split'],'h2',`E2|İç ünite serpantin sensörü|sensor
E6|İç ünite fan motoru|fan
E8|Kompresör basma hattı sensörü|sensor
E9|IPM sürücü veya modül|board
Eb|Dış ünite aşırı akım|comp
EC|Dış ünite iletişim hatası|comm
EE|Dış ünite EEPROM|board
EF|Dış ünite DC fan motoru|fan
EU|Yüksek gerilim|volt
P0|IPM modül koruması|comp
P2|Aşırı akım koruması|comp
P9|Kompresör yük koruması|comp`);
add('Hantech',['salon'],'hc',`E0|Drenaj sistemi arızası|drain
E1|İç ünite ortam sensörü|sensor
E2|İç ünite boru sensörü|sensor
E3|İç üniteye sinyal gelmiyor|comm
E4|İç ünite EEPROM veya kart|board
E5|İç ünite modeli uyuşmuyor|set
E6|Dış ünite arızası|none|Asıl kodu dış ünite kartından oku.
E8|Anakart ile gösterge kartı arası iletişim|board
E9|İç ve dış ünite iletişim arızası|comm`);
add('Mitsubishi Electric',['salon'],'me',`P1|Emiş (oda) sensörü TH1|sensor
P2|Sıvı borusu sensörü TH2|sensor
P4|Drenaj sensörü|drain
P5|Drenaj pompası|drain
P6|Donma veya aşırı ısınma koruması|hot|Soğutmada filtre, hava akışı ve gaz eksikliğine de bak.
P8|Boru sıcaklığı anormal|gas|Çapraz boru veya kablo bağlantısını da kontrol et.
P9|Yoğuşturucu/buharlaştırıcı boru sensörü TH5|sensor
Pb|İç ünite fan motoru|fan
PA|Zorunlu kompresör hatası|comp
PL|Dış ünite soğutucu devresi anormal|gas
Fb|İç ünite kartı|board
E0|Kumanda haberleşme hatası|comm
E3|Kumanda haberleşme hatası|comm
E4|Kumanda sinyali alınamıyor|comm
E6|İç ve dış ünite haberleşme hatası|comm
E7|İç ve dış ünite haberleşme hatası|comm
E8|İç ve dış ünite haberleşme hatası|comm
E9|İç ve dış ünite haberleşme hatası|comm
EA|İç-dış ünite yanlış kablolama|comm
Eb|İç-dış ünite yanlış kablolama veya kopukluk|comm
EC|Başlatma süresi aşıldı|comm
F1|Ters faz|volt
F2|L3 fazı yok|volt
F3|63L soketi açık|gas
F5|63H soketi açık|hot
FA|L2 fazı yok veya 51CM soketi açık|volt
U1|Yüksek basınç (63H)|hot
U2|Basma sıcaklığı yüksek veya gaz yetersiz|gas
U3|Basma sıcaklık sensörü|sensor
U4|Dış ünite sensörlerinden biri açık veya kısa devre|sensor
U5|İnverter soğutucu bloğu aşırı sıcak|hot
U6|Kompresör aşırı akım veya güç modülü|comp
U7|Basma kızgınlığı düşük|gas
U8|Dış ünite fanı|fan
U9|Gerilim anormal veya akım sensörü|volt
UE|Yüksek basınç, vana kapalı|hot
UF|Kompresör kilitli, aşırı akım|comp
UP|Kompresör aşırı akım|comp
UH|Akım sensörü|board
UL|Düşük basınç|gas
Ud|Aşırı ısınma koruması|hot`);
add('Mitsubishi Electric',['vrf'],'me',`0403|Seri haberleşme hatası|board
0900|Arıza değil: test çalışması|none
1102|Basma sıcaklığı hatası|gas
1202|1102 için ön uyarı|gas
1301|Düşük basınç|gas
1302|Yüksek basınç|hot
1402|1302 için ön uyarı|hot
1500|Gaz fazla şarj edilmiş|hot
2500|Su kaçağı veya drenaj sensörü su altında|drain
2502|Drenaj pompası|drain
2503|Drenaj sensörü|drain
2600|Su kaçağı|drain
4102|Faz eksik|volt
4106|İletişim hattı beslemesi|volt
4115|Şebeke senkron sinyali|volt
4116|Fan devri veya motoru|fan
4220|Bara gerilimi anormal|volt
4225|Bara gerilimi düşük|volt
4230|İnverter soğutucu bloğu aşırı sıcak|hot
4240|Aşırı yük koruması|comp
4250|Aşırı akım koruması|comp|IPM veya kompresör kısa devresini kontrol et.
5101|Sıcaklık sensörü|sensor
5102|Sensör hatası|sensor
5103|Sensör hatası|sensor
5104|Sensör hatası|sensor
5201|Basınç sensörü|sensor
5301|Akım sensörü|board
5701|Şamandıra soketi çıkmış|drain
6600|Adres çakışması|set
6602|İletişim işlemcisi donanımı|board
6603|İletişim hattı meşgul|comm
6606|İletişim işlemcisi ile haberleşme|board
6607|Karşı üniteden onay (ACK) gelmiyor|comm|Enerjisiz ünite veya değişmiş adres olabilir.
6608|Karşı üniteden yanıt yok|comm
6831|MA kumanda sinyali alınamıyor|comm
6832|MA kumanda haberleşmesi|comm
6834|MA kumanda sinyali alınamıyor|comm
7100|Toplam kapasite hatalı|set
7101|Kapasite kodu hatalı|set
7102|Bağlı ünite sayısı hatalı|set
7105|Adres ayarı hatalı|set
7106|Özellik ayarı hatalı|set
7110|Bağlantı bilgisi/sinyal hatası|comm
7111|Kumanda sensörü|sensor
7113|Fonksiyon ayarı hatalı|set
7117|Model ayarı hatalı|set
7130|Uyumsuz ünite kombinasyonu|set`);
add('Mitsubishi Electric',['split'],'ms',`1x|Haberleşme veya yanlış kablolama|comm|Çalışma lambası yarım saniye arayla sürekli yanıp söner. Dış üniteden 6 dakika sinyal gelmemiştir.
2x|İç ünite serpantin veya oda sensörü|sensor|2 yanıp sönme, 2,5 sn ara.
3x|İç ünite fan motoru|fan|3 yanıp sönme, 2,5 sn ara. Motordan dönüş sinyali gelmiyor.
4x|İç ünite kartı|board|Kart hafızası okunamıyor. Kılavuz: iç ünite kartını değiştir.
5x|Dış ünite güç devresi|comp|Kompresör 1 dakika içinde 3 kez durmuş. Kılavuz: inverter, kompresör ve servis vanası.
6x|Dış ünite sensörlerinden biri|sensor|Sensör açık veya kısa devre.
7x|Dış ünite kartı|board|Hafıza okunamıyor. Kılavuz: inverter veya dış kontrol kartını değiştir.
14x|Diğer dış ünite arızası|gas|14 veya daha çok yanıp sönme. Kılavuz: servis vanası ve 4 yollu vana; ayrıntı için hafıza modu.
Sürekli|Dış ünite kontrol devresi|board|Lamba sönmeden yanar, dış ünite çalışmaz. Dış karttaki LED sayısına bak.
Hafıza 1x|Oda sıcaklık sensörü|sensor|Yalnızca arıza hafızası modunda.
Hafıza 2x|İç ünite serpantin sensörü|sensor|Yalnızca arıza hafızası modunda.
Hafıza 3x|Dış üniteden seri sinyal yok|comm|Yalnızca arıza hafızası modunda.
Hafıza 11x|İç ünite fan motoru|fan|Yalnızca arıza hafızası modunda. 12 sn dönüş sinyali yok.
Hafıza 12x|İç ünite kartı|board|Yalnızca arıza hafızası modunda.`);
add('Mitsubishi Heavy',['split'],'mhs',`E3|İç-dış ünite sinyal hatası|comm|LED: Run sürekli, Timer 6x. Kılavuz: besleme, kopuk sinyal kablosu, iç/dış kart.
E5|İç-dış ünite sinyal hatası|comm|LED: Run sürekli, Timer 6x. Kılavuz: besleme, kopuk sinyal kablosu, iç/dış kart.
E7|Oda sıcaklık sensörü|sensor|LED: Run 2x, Timer sürekli.
E9|Drenaj arızası|drain|LED: Run 4x, Timer sürekli. Kılavuz: tıkanıklık, şamandıra, pompa, kart.
E16|İç ünite fan motoru|fan|LED: Run 6x, Timer sürekli.
E21|Panel limit anahtarı|board|LED: Timer yanıp söner. Kılavuz: hava giriş paneli tam oturmuş mu, anahtar, kart.
E35|Soğutmada yüksek basınç koruması|hot|LED: Red 2x. Kılavuz: aşırı yük, fazla gaz, kopuk serpantin sensörü, kapalı vana.
E36|Kompresör aşırı ısındı|gas|LED: Timer 5x. Kılavuz: gaz az, basma sensörü, kapalı vana.
E37|Dış serpantin sensörü|sensor|LED: Run 2x yanıp söner, Red 8x.
E38|Dış hava sensörü|sensor|LED: Run 1x yanıp söner, Red 8x.
E39|Basma borusu sensörü|sensor|LED: Run 4x yanıp söner, Red 8x.
E40|Gaz tarafı servis vanası kapalı veya dış kart|gas|LED: Run 7x, Timer 1x, Red 4x.
E42|Akım kesme (aşırı akım)|comp|LED: Timer 1x. Kılavuz: kompresör kilidi, eksik faz, transistör kısa devresi, kapalı vana, açılmayan EEV.
E47|Aktif filtre gerilimi|volt|LED: Run 5x, Red 2x. Kılavuz: aktif filtre veya yanlış besleme.
E48|Dış ünite fan motoru|fan|LED: Timer 7x.
E51|Güç transistörü|comp|LED: Timer 4x, Red 1x.
E53|Emiş sensörü|sensor|Yalnızca multi split. LED: Run 5x yanıp söner, Red 8x.
E54|Yüksek basınç sensörü|sensor|Yalnızca multi split. Red 8x.
E57|Soğutma devresi koruması|gas|LED: Run 7x, Red 2x. Kılavuz: kapalı servis vanası, gaz yetersiz.
E58|Akım sınırlama durması|comp|LED: Timer 3x. Kılavuz: aşırı yük, fazla gaz, kompresör kilidi.
E59|Dış ünite / kompresör kalkış arızası|comp|LED: Timer 2x. Kılavuz: kompresör kablosu, güç transistörü, basma sensörü kablosu.
E60|Kompresör rotoru kilitli|comp|LED: Run 2x, Timer 2x, Red 7x. Kılavuz: kompresör, eksik faz, dış kart.`);
add('Mitsubishi Heavy',['salon'],'mhp',`E1|Kumanda-iç ünite haberleşmesi|comm|Kılavuz: kablo, iç ünite kartı, kumanda.
E3|İç-dış ünite haberleşmesi|comm|Kılavuz s.32 sırası: adres anahtarları, ara kablo gerilimi, dış kart LED'leri.
E5|İç-dış ünite haberleşmesi|comm|Kılavuz s.32 sırası: adres anahtarları, ara kablo gerilimi, dış kart LED'leri. Atık sigortaya da bak.
E6|İç serpantin sensörü|sensor
E7|İç ünite emiş hava sensörü|sensor
E8|Isıtmada aşırı yük|hot|Kılavuz: iç serpantin sensörü, iç ünite kartı.
E9|Şamandıra devrede|drain|Kılavuz: tıkalı gider, pompa, şamandıra, kart.
E10|Bir kumandada fazla iç ünite|set|En çok 16.
E14|Ana kumanda atanmamış|set|Kılavuz: ana-yardımcı kablosu.
E16|İç ünite fan motoru|fan
E18|Ana/yardımcı adres hatası|set
E19|Çalışma modu ayarı hatalı|set
E20|İç ünite fan devri|fan|Kılavuz: motor veya güç kartı.
E21|Panel limit anahtarı|board
E28|Kumanda sıcaklık sensörü|sensor
E33|İnverter birincil akımı anormal|volt
E34|Eksik faz (trifaze)|volt
E35|Dış serpantin çok sıcak|hot|Kılavuz: kondenser aşırı ısınması, sensör, kart.
E36|Basma sıcaklığı yüksek|gas|Kılavuz: basma sıcaklığı, sensör, kart.
E37|Dış serpantin sensörü|sensor
E38|Dış hava sensörü|sensor
E39|Basma sensörü|sensor
E40|Yüksek basınç (63H1)|hot|Kılavuz: basınç anahtarı, kapalı vana, kart.
E41|Güç transistörü aşırı sıcak|hot|Kılavuz: hava kısa devresi, inverter kartı.
E42|Akım kesme|comp|Kılavuz: kapalı servis vanası, kontrol kartı.
E45|İnverter kartı-kontrol kartı haberleşmesi|board
E47|İnverter aşırı akım veya gerilim|comp|Anlamı dış ünite serisine göre değişiyor.
E48|Dış ünite fan motoru|fan
E49|Düşük basınç|gas|Kılavuz: kapalı vana, az gaz, basınç sensörü.
E51|İnverter / güç transistörü|comp
E53|Emiş borusu sensörü|sensor
E54|Düşük basınç sensörü|sensor|Kılavuz: kapalı vana ve az gazı da kontrol et.
E55|Kompresör altı sensörü|sensor
E57|Gaz yetersiz|gas
E58|Akım sınırlama durması|comp|Kılavuz: aşırı yük, fazla gaz, kompresör kilidi.
E59|Kompresör kalkış hatası|comp
E60|Kompresör rotoru kilitli|comp
E75|Merkezi kumanda haberleşmesi|comm`);
add('Mitsubishi Heavy',['vrf'],'mhk',`E1|Kumanda-iç ünite haberleşmesi|comm|Kılavuz: yanlış bağlantı, kopuk kablo, parazit, kart, kumanda.
E2|Aynı iç ünite adresi iki kez kullanılmış|set
E3|Dış ünite sinyal hattı|comm|Kılavuz: dış ünitede enerji yok, eşleşme hatası, eksik kablo, kart.
E5|Çalışırken haberleşme koptu|comm|Kılavuz: adres ayarı, kopuk kablo, kart.
E6|İç serpantin sensörü (THI-R1/R2/R3)|sensor
E7|İç ünite emiş hava sensörü (THI-A)|sensor
E9|Drenaj arızası|drain|Kılavuz: şamandıra ayarı, pompa, gider borusu, kablo.
E10|Bir kumandada fazla iç ünite|set|En çok 16.
E11|Ana/yardımcı adres hatası|set
E12|Otomatik ve elle adresleme karışmış|set
E15|Üfleme havası sensörü (THI-AF)|sensor
E16|İç ünite fan motoru|fan|Kılavuz: yabancı cisim, toz, motor, atık sigorta, gerilim darbesi.
E18|Ana/yardımcı iç ünite adres hatası|set|Kılavuz: ana ünitede enerji yok, eksik Superlink kablosu.
E19|Kontrol modu açık kalmış|set|SW7-1 anahtarını kapat.
E20|İç ünite fan devri|fan
E21|Panel anahtarı|board
E22|Yanlış iç-dış ünite eşleşmesi|set
E28|Kumanda sıcaklık sensörü|sensor
E30|İç-dış ünite uyumsuz|set
E31|Aynı dış ünite adresi iki kez kullanılmış|set
E32|L3 fazı yok veya faz sırası yanlış|volt
E36|Basma sıcaklığı hatası|gas|E36-1: Tho-D1. E36-2: Tho-D2. E36-3: sıvı basması (yalnızca KX6).
E37|Dış serpantin sensörü|sensor|-1..-4: Tho-R1..R4. -5: Tho-SC. -6: Tho-H.
E38|Dış hava sensörü (Tho-A)|sensor
E39|Basma sensörü|sensor|-1: Tho-D1. -2: Tho-D2.
E40|Yüksek basınç (63H1)|hot|Kılavuz: hava kısa devresi, fan, tıkalı filtre, basınç anahtarı/sensörü, kapalı vana.
E41|Güç transistörü aşırı sıcak|hot|-1: CM1. -2: CM2. Kılavuz: inverter kartı, fan, yetersiz hava.
E42|Akım kesme|comp|-1: CM1. -2: CM2. Kılavuz: kompresör, inverter kartı, kablo, besleme.
E43|İç ünite sayısı veya kapasitesi fazla|set|-1: sayı fazla. -2: toplam kapasite fazla.
E44|Kompresöre sıvı geliyor|gas|-1: CM1. -2: CM2. Kılavuz: fazla gaz, EEV kontrolü.
E45|İnverter kartı-kontrol kartı haberleşmesi|board|-1: INV1. -2: INV2.
E46|Aynı ağda karışık adresleme|set
E48|Dış ünite DC fan motoru|fan|-1: FMO1. -2: FMO2.
E49|Düşük basınç|gas|Kılavuz: basınç sensörü, kapalı vana, EEV, az gaz, tıkanıklık.
E51|Güç transistörü aşırı sıcak|hot|-1: CM1. -2: CM2.
E53|Emiş sensörü (Tho-S)|sensor
E54|Basınç sensörü|sensor|-1: düşük basınç PSL. -2: yüksek basınç PSH.
E55|Kompresör altı sensörü|sensor|-1: Tho-C1. -2: Tho-C2.
E56|Güç transistörü sıcaklık sensörü|sensor|-1: Tho-P1. -2: Tho-P2.
E58|Kompresör senkron kaybı|comp|-1: CM1. -2: CM2.
E59|Kompresör kalkış hatası|comp|-1: CM1. -2: CM2. Kılavuz: karter ısıtıcı kapalı kalmış veya ön ısıtma süresi yetersiz, inverter kartı.
E60|Rotor konumu algılanmıyor|comp|-1: CM1. -2: CM2.
E61|Ana-yardımcı dış ünite haberleşmesi|comm|-1 ve -2: yardımcı ünite 1 ve 2.
E63|Acil durdurma girişi aktif|none|Dışarıdan CNT girişine durdurma sinyali geliyor. Yangın veya otomasyon bağlantısını kontrol et.
E75|Merkezi kumanda haberleşmesi|comm
E85|Değişen iç ünite kartı ayarlanmamış|set|SW8-3 / J7 ayarını yap.
OPE3|Ana/yardımcı dış ünite anahtarı hatalı|set
OPE7|SW4 model ayarı hatalı|set
OPE10|SW5 yardımcı ünitede açılmış|set|Yalnızca ana dış ünitede ayarlanır.`);
add('LG',['vrf'],'lm',`CH01|İç ünite hava sensörü açık veya kısa devre|sensor|Üçüncü taraf değer: 25°C'de yaklaşık 10 kΩ.
CH02|İç ünite giriş borusu sensörü|sensor|Üçüncü taraf değer: 25°C'de yaklaşık 5 kΩ.
CH03|Kablolu kumanda-iç ünite haberleşmesi|comm
CH04|Drenaj pompası|drain
CH05|Dış ünite-iç ünite haberleşmesi|comm|Yeni nesilde (Gen 4) iç ünite ana kartı ile alt kartı arasını gösterebilir.
CH06|İç ünite çıkış borusu sensörü|sensor
CH08|Hydro Kit tank sensörü|sensor
CH09|İç ünite EEPROM|board
CH10|İç ünite fan motoru|fan|Kılavuz: soket çıkmış veya motor kilitli.
CH11|Hydro Kit-inverter kart haberleşmesi|comm
CH14|Hydro Kit akış anahtarı|none|Su akışını, filtreyi ve pompayı kontrol et.
CH21|Kompresör IPM arızası|comp
CH22|İnverter kartı giriş akımı yüksek|comp
CH23|DC bara gerilimi düşük veya yüksek|volt
CH24|Yüksek basınç anahtarı açtı|hot
CH25|Besleme gerilimi sınır dışında|volt|Kılavuz: LTE5 modellerinde 247 V altı veya 537 V üstü.`);
add('LG',['vrf'],'lv',`CH07|İç üniteler çakışan modda|none|Tüm üniteleri aynı moda al.
CH26|Kompresör kalkamadı|comp
CH28|DC bara gerilimi yüksek|volt
CH29|Kompresör giriş akımı yüksek|comp
CH32|Basma sıcaklığı yüksek, kompresör 1|gas|Basma sensörü, gaz, EEV ve sıvı enjeksiyon vanası.
CH33|Basma sıcaklığı yüksek, kompresör 2|gas
CH34|Yüksek basınç art arda 3 kez|hot
CH35|Düşük basınç art arda 3 kez|gas
CH36|Sıkıştırma oranı düşük|gas|4 yollu vana konumu, gaz, kompresör.
CH40|Kompresör akım sensörü (CT)|board
CH41|Basma sensörü, kompresör 1|sensor
CH42|Düşük basınç sensörü|sensor|Soketi ve sensör beslemesini ölç.
CH43|Yüksek basınç sensörü|sensor|Soketi ve sensör beslemesini ölç.
CH44|Dış hava sensörü|sensor
CH45|Dış serpantin sensörü|sensor
CH46|Emiş borusu sensörü|sensor
CH47|Basma sensörü, kompresör 2|sensor
CH49|IPM sıcaklık sensörü|sensor
CH50|Fazlardan biri yok|volt
CH51|Bağlı iç ünite kapasitesi sınır dışında|set|Yaklaşık %50 altı veya %130 üstü.
CH52|İnverter kartı ana karttan sinyal alamıyor|board
CH53|Ana kart iç üniteden sinyal alamıyor|comm
CH54|Ters veya eksik faz|volt
CH57|Ana kart-inverter kart haberleşmesi|board
CH59|Ana ünite yanlış seçilmiş|set|En büyük dış ünite ana ünite olmalı.
CH60|İnverter kartı EEPROM|board
CH62|İnverter soğutucu bloğu aşırı sıcak|hot
CH65|Soğutucu blok veya sıvı borusu sensörü|sensor|LG belgeleri çelişiyor: ikisini de ölç.
CH67|Dış ünite fanı kilitli|fan
CH71|Akım sensörü (CT)|board|Nesle göre farklı devreyi gösterir.
CH73|Anlık giriş aşırı akımı|comp
CH75|Fan akım sensörü|fan
CH76|Fan DC bara gerilimi yüksek|volt
CH77|Fan aşırı akımı|fan
CH79|Fan kalkamadı|fan
CH86|Ana veya fan kartı EEPROM|board
CH87|Ana veya fan kartı EEPROM|board
CH104|Dış üniteler birbirini görmüyor|comm
CH105|Fan kartı haberleşmesi|board
CH106|Fan IPM arızası|fan
CH107|Fan DC bara gerilimi düşük|volt
CH113|Sıvı borusu / aşırı soğutma sensörü|sensor
CH114|Sıvı borusu / aşırı soğutma sensörü|sensor
CH115|Sıvı borusu / aşırı soğutma sensörü|sensor
CH116|Yağ seviyesi düşük veya sensörü arızalı|none|Önce gerçek yağ seviyesini kontrol et.
CH145|Ana kart-harici kart haberleşmesi|board
CH150|Basma kızgınlığı düşük, sıvı dönüşü riski|gas
CH151|4 yollu vana yön değiştirmiyor|gas|Bobini, basınç farkını ve kompresörü kontrol et.
CH153|Üst dış serpantin sensörü|sensor
CH154|Alt dış serpantin sensörü|sensor
CH182|Ana-alt işlemci haberleşmesi|board
CH193|Fan kartı soğutucu bloğu aşırı sıcak|hot
CH194|Fan kartı sıcaklık sensörü|sensor
CH200|Otomatik boru aramada eksik iç ünite|set|HR ünite beslemesi, kablosu ve adresleri.
CH204|HR ünite haberleşmesi|comm
CH205|HR ünite haberleşme kartı|comm
CH206|Aynı HR adresi iki kez kullanılmış|set
CH230|Gaz kaçak sensörü uyarısı|gas|Önce ortamı havalandır, kaçağı ciddiye al.
CH237|Dış ünite haberleşme kartı-iç ünite alt kartı|comm
CH238|Dış ünite haberleşme kartı-ana kart|board
CH242|Merkezi kumanda dış üniteden veri alamıyor|comm`);
add('Arçelik',['vrf'],'av',`CH03|Kablolu kumanda-iç ünite haberleşmesi|comm|Kart değişirse otomatik adresleme yap.
CH04|Drenaj şamandırası veya sensör|drain
CH05|İç-dış ünite haberleşmesi|comm|Kaynak: hatta -9 V ile +9 V arası dalgalanma görülebilir.
CH07|Yanlış mod|none|Kumanda modunu ve dış ünite mod kilidi DIP anahtarlarını kontrol et.
CH08|İç ünite fanı kilitli|fan
CH09|İç ünite kartı|board|Kart değişince adresleme yap.
CH10|İç ünite fan / hall sinyali|fan
CH23|DC gerilim düşük|volt|Kaynak: trifazede yaklaşık 600 VDC beklenir.
CH24|Yüksek basınç|hot
CH25|Giriş gerilimi sınır dışında|volt|Kaynak: 380 VAC ±%10.
CH26|Kompresör kalkış hatası|comp|Kaynak: sargı yaklaşık 1-4 Ω, izolasyon en az 50 MΩ.
CH28|DC gerilim yüksek (780 V üstü)|volt
CH41|Basma borusu sensörü|sensor
CH42|Düşük basınç sensörü|sensor
CH43|Yüksek basınç sensörü|sensor
CH44|Dış hava sensörü|sensor|Kaynak: 20°C'de 13 kΩ, 30°C'de 8 kΩ.
CH45|Dış serpantin sensörü|sensor|Kaynak: 10°C'de 10 kΩ, 30°C'de 4 kΩ.
CH46|Emiş sensörü|sensor|Kaynak: 10°C'de 10 kΩ, 30°C'de 4 kΩ.
CH47|Basma borusu sensörü|sensor
CH48|Dış ünite eşanjör sensörü|sensor`);
add('Arçelik',['vrf'],'aw',`CH01|İç ünite hava sensörü|sensor
CH02|İç ünite giriş borusu sensörü|sensor
CH06|İç ünite çıkış borusu sensörü|sensor
CH11|İç ünite dış üniteden sinyal alamıyor|comm
CH21|İnverter kompresör IPM arızası|comp
CH22|İnverter kartı giriş akımı yüksek|comp
CH27|İnverter akımı düzensiz|comp
CH29|İnverter kompresör veya sürücü arızası|comp
CH32|İnverter kompresör basma sıcaklığı yüksek|gas
CH33|Sabit kompresör basma sıcaklığı yüksek|gas
CH34|Yüksek basınç art arda 3 kez|hot
CH35|Düşük basınç art arda 3 kez|gas
CH38|Düşük basınç koruması, gaz az|gas
CH40|Kompresör akım sensörü|board
CH49|Dış ünite besleme gerilimi|volt
CH50|Dış ünitede faz kesildi|volt
CH51|İç ünite kapasitesi dış üniteyi aşıyor|set
CH52|İnverter kartı-ana kart iletişimi|board
CH53|Ana kart iç üniteden sinyal alamıyor|comm
CH54|Ters veya açık faz|volt
CH57|Ana kart-inverter kart iletişimi|board
CH59|Eski ve yeni dış üniteler birlikte kurulmuş|set
CH60|Dış ünite kartı EEPROM|board
CH61|Kondenser aşırı sıcak|hot
CH62|İnverter aşırı sıcak|hot
CH65|İnverter soğutucu sensörü|sensor
CH67|Dış ünite fan motoru kilitli|fan
CH70|Sabit kompresör akım sensörü|board
CH71|İnverter giriş akım sensörü|board
CH73|Anlık giriş aşırı akımı|comp
CH74|Üç faz dengesiz|volt
CH75|Fan akım sensörü|fan
CH76|Fan kartı DC gerilimi yüksek|volt
CH77|Fan aşırı akımı|fan
CH78|Fan Hall sensörü|fan
CH79|Dış ünite fanı çalışmıyor|fan
CH86|Ana işlemci EEPROM iletişimi|board
CH87|Fan işlemcisi EEPROM iletişimi|board
CH104|Dış üniteler arası haberleşme|comm
CH105|Fan kartı iletişimi|board
CH106|Fan güç modülü aşırı akımı|fan
CH107|Fan DC gerilimi düşük|volt
CH113|Sıvı borusu sensörü|sensor
CH114|Aşırı soğutma girişi sensörü|sensor
CH115|Aşırı soğutma çıkışı sensörü|sensor
CH151|Yüksek-düşük basınç farkı veya vana sorunu|gas
CH173|Sabit kompresör kilitli|comp
CH193|Fan kartı soğutucusu aşırı sıcak|hot
CH194|Fan kartı sıcaklık sensörü|sensor`);
add('Baymak',['split'],'bk',`E1|İç ünite hava sensörü|sensor|Kaynak: 25°C'de 10-20 kΩ ise kart, değilse sensör.
E2|Dış serpantin sensörü|sensor|Kaynak: 25°C'de 10-20 kΩ ise kart, değilse sensör.
E3|İç serpantin sensörü|sensor|Kaynak: 25°C'de 10-20 kΩ ise kart, değilse sensör.
E4|İç ünite fan geri bildirimi|fan
E5|İç-dış ünite haberleşmesi|comm
E6|İç ünite EEPROM|board
E7|Sıfır geçiş algılama|board
F0|Kompresör termiği|comp|Termiği köprüleme: kompresör korumasız kalır.
F1|Dış ünite sıcaklık sensörü|sensor
F2|Basma hattı sensörü|sensor
F3|Dış serpantin sensörü|sensor
F4|Basma hattı aşırı sıcak|gas|Kaynak: gövde 95°C veya boru 115°C üstü. Kirli serpantin, az gaz, tıkanıklık.
F5|Dış ünite EEPROM|board
F6|Dış ünite IPM modülü|board
F7|Bara akım koruması|comp
F8|Dış ünite PFC modülü|board
R5|Düşük basınç|gas`);
add('Altus',['split'],'al',`E1|Oda sıcaklık sensörü|sensor|Baktığım listelerin çoğu aynı anlamı veriyor.
E2|İç ünite serpantin sensörü|sensor|Baktığım listelerin çoğu aynı anlamı veriyor.`);
const two=new Set('0403 1102 1301 1302 1500 6600 6602 6603 6606 6607 6608 7100 7101 7102 7105 7106 7111 6831'.split(' '));
const G={'Mitsubishi Electric':{split:'Lamba tablosu yalnızca MSZ-AP15/20VG kılavuzundan. Dış ünite hafıza tablosu ve diğer seriler (LN, EF, HR, BT) eksik.',salon:'Üretici servis kılavuzuyla doğrulanmadı.',vrf:'Kodların çoğu üretici servis kılavuzuyla doğrulanmadı.'},
'Mitsubishi Heavy':{split:'Servis modu durdurma kodları (11-88 arası) okunamadı, eklenmedi.'},
LG:{vrf:'CH26 ve sonrası üçüncü taraf derlemeden. CH243-CH272 bulunamadı.'},
'Arçelik':{split:'E, P ve EC kodları için Arçelik kaynağı bulunamadı; servis siteleri birbiriyle çelişiyor. CH kodlarında Arçelik anlamı veriyor ama onarım adımı yayımlamıyor.',vrf:'Arçelik VRF servis kılavuzu bulunamadı. Liste üçüncü taraf.'},Hantech:{split:'P8 kodunun tam açıklaması okunamadı.',vrf:'Hiçbir kaynakta bulunamadı.'},
Altus:{split:'E3, E4 ve E5 için kaynaklar çelişiyor, alınmadı. ALK 9070/1270 kullanma kılavuzunda kod yok.',salon:'Güvenilir kaynak bulunamadı.',vrf:'Kaynak bulunamadı.'},
Baymak:{split:'Farklı seriler farklı tablo kullanıyor. Kod uymuyorsa cihazın servis kılavuzu gerekli.',salon:'48 FSA Inverter kılavuzu kod göstergesinden söz ediyor ama kodları açıklamıyor.',vrf:'Baymak markalı VRF kod listesi bulunamadı.'}};

return{B,K,S,T,D,G,two}})();
