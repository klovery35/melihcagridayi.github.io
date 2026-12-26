(()=>{let en=false;try{en=localStorage.getItem('klovery-language')==='en'}catch{}document.documentElement.lang=en?'en':'tr';for(const l of ['tr','en']){const b=document.querySelector('#lang-'+l);if(b){b.classList.toggle('active',en===(l==='en'));b.onclick=()=>{localStorage.setItem('klovery-language',l);location.reload()}}}if(!en)return;
const dict={
'Ana Sayfa':'Home','Özgeçmiş':'Résumé','Mühendislik':'Engineering','Günlük Oyunlar':'Daily Games','İletişim':'Contact','Projeler ve iş birlikleri için':'For projects and collaborations','E-posta':'Email','Mesaj gönder':'Send a message','Windows için indir':'Download for Windows','Kod ve projelerim':'Code and projects','Elektrik-Elektronik Mühendisliği':'Electrical and Electronics Engineering','Elektrik-Elektronik Mühendisliği öğrencisi · Bağımsız oyun geliştirici':'Electrical and Electronics Engineering student · Indie game developer','Hakkımda':'About me','İzmir Demokrasi Üniversitesi Elektrik-Elektronik Mühendisliği 4. sınıf öğrencisiyim. Elektronik devre tasarımı, gömülü sistemler ve yazılım alanlarında çalışmalar gerçekleştiriyorum.':'I am a fourth-year Electrical and Electronics Engineering student at İzmir Democracy University. I work on electronic circuit design, embedded systems and software.','Mühendislik çalışmalarımın yanı sıra Klovery Games adı altında bağımsız oyunlar geliştiriyorum. Bu internet sitesinde projelerimi, oyunlarımı ve geliştirme süreçlerimi paylaşıyorum.':'Alongside my engineering work, I develop independent games under Klovery Games. This website showcases my projects, games and development process.','Çalışma alanlarım':'My areas of work','Elektronik, gömülü sistemler, RF ve teknik projeler.':'Electronics, embedded systems, RF and technical projects.','Bağımsız oyunlar ve geliştirme süreçleri.':'Independent games and development progress.','Projeleri incele →':'Explore projects →','Oyunları incele →':'Explore games →','Oyunlar':'Games','Projeler':'Projects','Geliştirme Günlüğü':'Development Log','GELİŞTİRME NOTLARI':'DEVELOPMENT NOTES','ÖZGEÇMİŞ':'RÉSUMÉ','Yayınlanan ve geliştirme aşamasındaki oyun projelerim.':'My released games and games in development.','Mühendislik eğitimim ve uygulamalı çalışmalarım.':'My engineering education and practical work.','Oyunlar ve teknik çalışmalar hakkındaki ilerleme notları.':'Progress notes on games and technical work.','Detayları Gör':'View details','Yayında':'Released','Aktif geliştirme aşamasında':'In active development','Geliştiriliyor':'In development','Belirtilmedi':'Not specified','Ekran Görüntüleri':'Screenshots','← Oyunlara Geri Dön':'← Back to games','← Tüm Projelere Dön':'← Back to projects','Proje Dosyalarını İndir':'Download project files','Proje Dosyalarını Aç':'Open project files','Teknik Bilgiler':'Technical details','İlgili Teknik Konular':'Related technical topics','Proje Görseli':'Project image','Bu çalışmayı nasıl buldun?':'What do you think of this project?','Tepkiler yükleniyor…':'Loading reactions…','Eğitim':'Education','Alkın Kompresör · Ar-Ge stajı':'Alkın Compressors · R&D internship','Eti Soda A.Ş. · Elektrik bakım ve işletme stajı':'Eti Soda · Electrical maintenance and operations internship','Dokuz Eylül Üniversitesi · Mühendislik Fakültesi stajı':'Dokuz Eylül University · Faculty of Engineering internship','RF ve anten tasarımı':'RF and antenna design','Gömülü sistemler':'Embedded systems','Bağımsız oyun geliştirme':'Independent game development','Teknik beceriler':'Technical skills','Diller ve ek bilgiler':'Languages and additional information','Voleybol':'Volleyball','↓ CV’yi indir (PDF)':'↓ Download résumé (PDF)','Yazdır / PDF olarak kaydet':'Print / Save as PDF','Çalışmaları incele →':'Explore work →','İzmir Demokrasi Üniversitesi · Elektrik-Elektronik Mühendisliği · Lisans, 2019 – devam ediyor · 4. sınıf':'İzmir Democracy University · Electrical and Electronics Engineering · BSc, 2019 – present · Fourth year','11 Ağustos – 5 Eylül 2025 · Elektronik kontrol sistemlerinin geliştirilmesine ve testlerine katıldım. Devre tasarımı, mikrodenetleyici programlama ve sistem entegrasyonu üzerine çalıştım.':'11 August – 5 September 2025 · Contributed to electronic control system development and testing, circuit design, microcontroller programming and system integration.','12 Ağustos – 9 Eylül 2024 · Yüksek gerilim sistemleriyle çalışan ekipte arıza tespiti ve motor değişimi çalışmalarına katıldım. Güneş enerjisi santralleri hakkında bilgi edindim.':'12 August – 9 September 2024 · Participated in fault detection and motor replacement with the high-voltage systems team and learned about solar power plants.','21 Ağustos – 18 Eylül 2023 · Arduino projelerinde sensör ve motor bağlantıları kurdum, veri toplama ve işleme uygulamaları geliştirdim.':'21 August – 18 September 2023 · Integrated sensors and motors in Arduino projects and developed data acquisition and processing applications.','1 GHz radar uygulaması için çift sırtlı horn anten tasarladım. CST Studio Suite’te besleme geometrisinin giriş uyumuna etkisini frekans alanında inceledim.':'Designed a double-ridged horn antenna for a 1 GHz radar application and studied feed geometry and impedance matching in CST Studio Suite using the frequency-domain solver.','Raspberry Pi Pico ve MicroPython ile RGB LED kontrolü, onaltılık sayaç, ders ve mola göstergesi ve sesli uyarı veren toprak nemi takip sistemi geliştirdim.':'Developed RGB LED control, a hexadecimal counter, a study/break display and a soil moisture monitor with audible alerts using Raspberry Pi Pico and MicroPython.','Klovery Games adıyla Godot kullanarak PC oyunları geliştiriyorum. Projelerim arasında Space Scientist ve Dino Zones yer alıyor.':'I develop PC games with Godot under Klovery Games, including Space Scientist and Dino Zones.','Türkçe (ana dil) · İngilizce (B2) · Fransızca (A2) · B sınıfı sürücü belgesi':'Turkish (native) · English (B2) · French (A2) · Class B driving licence','İzmir Yıldız Voleybol’da pasör, üniversite takımında smaçör olarak oynadım. Dört kez fakülte şampiyonluğu kazandım.':'Played setter at İzmir Yıldız Volleyball and hitter on the university team. Won four faculty championships.','64 bit Windows için kurulum dosyasını aç, dili ve kurulum klasörünü seç. Oyun dosyaları yaklaşık 128 MB yer kaplar. Kurulum imzasız olduğu için Windows yayıncı uyarısı gösterebilir.':'Run the 64-bit Windows installer and choose the language and installation folder. The game occupies about 128 MB. Windows may show a publisher warning because the installer is unsigned.'};
Object.assign(dict,{
 "Gömülü Sistem Projeleri": "Embedded Systems Projects",
 "Gömülü sistemler dersi kapsamında geliştirilen uygulamalar, devre şemaları ve kaynak kodları. İncelemek istediğin projeyi seçebilirsin.": "Circuit diagrams, source code and applications from my embedded systems course.",
 "Raspberry Pi Pico tabanlı gömülü sistem uygulamalarının devre fotoğraflarını, Fritzing şemalarını ve kaynak kodlarını bir araya getiren proje arşivi.": "Explore Raspberry Pi Pico projects through circuit photos, Fritzing diagrams and source files.",
 "Potansiyometre Kontrollü RGB LED | Raspberry Pi Pico": "Potentiometer-controlled RGB LED | Raspberry Pi Pico",
 "Raspberry Pi Pico, ADC ve PWM kullanarak potansiyometre konumuna göre kırmızı, yeşil ve mavi arasında geçiş yapan RGB LED uygulaması.": "A Raspberry Pi Pico uses ADC and PWM to blend red, green and blue as a potentiometer turns.",
 "Raspberry Pi Pico kullanılarak geliştirilen bu projede, potansiyometre aracılığıyla RGB LED'in renk kontrolü gerçekleştirilmektedir. Potansiyometreden alınan analog sinyal, mikrodenetleyicinin ADC birimi tarafından okunarak dijital verilere dönüştürülür. Elde edilen değerlere göre PWM sinyalleri kullanılarak RGB LED'in renk kanalları kontrol edilir. Potansiyometrenin konumuna bağlı olarak kırmızı, yeşil ve mavi renkler arasında yumuşak geçişler sağlanır. Proje, MicroPython programlama dili kullanılarak geliştirilmiş olup analog veri okuma ve PWM tabanlı LED kontrolünün temel prensiplerini göstermektedir.": "Turning the potentiometer changes the colour of an RGB LED. The Pico reads its analogue voltage and controls each colour channel independently.",
 "Gerçek Devre Fotoğrafı": "Physical circuit",
 "Raspberry Pi Pico, potansiyometre ve RGB LED breadboard uygulaması": "Raspberry Pi Pico, potentiometer and RGB LED on a breadboard",
 "Breadboard üzerinde kurulan Raspberry Pi Pico ve RGB LED devresi.": "The assembled Raspberry Pi Pico and RGB LED circuit.",
 "Fritzing Devre Şeması": "Fritzing circuit diagram",
 "Raspberry Pi Pico ile potansiyometre ve ortak anot RGB LED bağlantıları.": "Potentiometer and common-anode RGB LED connections to the Raspberry Pi Pico.",
 "MicroPython Kaynak Kodu (.py)": "MicroPython source code (.py)",
 "Fritzing Devre Dosyası (.fzz)": "Fritzing circuit file (.fzz)",
 "Ortak anot RGB LED": "Common-anode RGB LED",
 "Potansiyometre": "Potentiometer",
 "Çalışma Prensibi": "How it works",
 "Potansiyometre GP26 üzerindeki ADC girişinden 16 bit değer olarak okunur. Değer 0–2 aralığına ölçeklenir; ilk yarıda kırmızıdan yeşile, ikinci yarıda yeşilden maviye geçiş hesaplanır. PWM görev döngüleri ortak anot bağlantısı için terslenir.": "GP26 reads the potentiometer as a 16-bit ADC value. Scaling it to a range of 0 to 2 produces a transition from red to green in the first half and green to blue in the second. The common-anode wiring requires inverted PWM duty cycles.",
 "Donanım ve Yazılım": "Hardware and software",
 "Raspberry Pi Pico, ortak anot RGB LED, potansiyometre, breadboard ve bağlantı kabloları kullanılmıştır. Program Thonny IDE üzerinden MicroPython ile geliştirilmiştir. PWM frekansı 1 kHz, döngü bekleme süresi 20 ms olarak ayarlanmıştır.": "Raspberry Pi Pico, common-anode RGB LED, potentiometer, breadboard and jumper wires. The programme uses MicroPython in Thonny.",
 "7 Segment Display ile İleri-Geri Hexadecimal Sayaç": "Up/down hexadecimal counter with seven-segment displays",
 "İki buton ile 00–1F arasında ileri ve geri sayım yapan Raspberry Pi Pico uygulaması.": "Two buttons on a Raspberry Pi Pico count up and down between 00 and 1F.",
 "EEE 313 Gömülü Sistemlere Giriş dersi kapsamında geliştirilen uygulamanın amacı, ortak anot 7 segment göstergede hexadecimal sayıların iki buton ile kontrol edilmesidir. Her basış sayacı yalnızca bir kez artırır veya azaltır; butona basılı tutulduğunda sayım tekrarlanmaz.": "For EEE 313, Introduction to Embedded Systems, I built a two-digit hexadecimal counter using common-anode seven-segment displays.",
 "Raspberry Pi Pico ve iki basamaklı 7 segment sayaç devresi": "Raspberry Pi Pico with a two-digit seven-segment counter circuit",
 "Breadboard üzerinde kurulan 7 segment sayaç devresi.": "Seven-segment counter on a breadboard.",
 "Raspberry Pi Pico, ortak anot 7 segment gösterge ve iki butonun bağlantıları.": "Raspberry Pi Pico, common-anode seven-segment displays and two push buttons.",
 "Ortak anot 7 segment": "Common-anode seven-segment display",
 "Hexadecimal sayı sistemi": "Hexadecimal numbers",
 "Buton debounce": "Button debouncing",
 "Uygulamanın Amacı": "Objective",
 "Bir butonla 00 değerinden 1F değerine kadar artırmak, diğer butonla 1F değerinden 00 değerine kadar azaltmak. Her basışta yalnızca bir değişiklik yapılması hedeflenir.": "One button increments the displayed value from 00 to 1F. The other decrements it back to 00.",
 "Sayaç 0 ile 31 arasında sınırlandırılır. Değerin üst ve alt hexadecimal basamakları, 16’ya bölme ve kalan alma işlemleriyle ayrılır. Ortak anot gösterge için segmentler aktif düşük mantıkla sürülür.": "The counter stays between 0 and 31. Integer division by 16 and the remainder give the two hexadecimal digits. The common-anode segments use active-low logic.",
 "Sol gösterge GP0–GP6, sağ gösterge GP7–GP13, artırma butonu GP14 ve azaltma butonu GP15 üzerinden kontrol edilir. Dahili pull-up kullanılır. Program Thonny IDE ile MicroPython dilinde hazırlanmıştır.": "GP0–GP6 drive the left display and GP7–GP13 drive the right. The increment and decrement buttons connect to GP14 and GP15 with internal pull-ups. I wrote the MicroPython code in Thonny.",
 "Buton Kontrolü (Debounce)": "Button debouncing",
 "Buton durumunun 30 ms boyunca kararlı kalması kontrol edilir. Yalnızca basma geçişinde sayım yapılır; basılı tutma tekrar sayım oluşturmaz. Döngüde 5 ms bekleme uygulanır.": "The input must stay stable for 30 ms. Only the initial press changes the count, so holding down the button has no further effect. The loop waits 5 ms between reads.",
 "LCD ile Ders ve Mola Göstergesi": "LCD study and break indicator",
 "Raspberry Pi Pico ile iki butondan ders veya mola modu seçilir. LCD ve LED’ler seçilen modu gösterir.": "Two buttons select study or break mode on a Raspberry Pi Pico. The LCD and LEDs show the current mode.",
 "Melih Çağrı Dayı ve Roda Avşar tarafından EEE 313 dersi için geliştirilen bu uygulamada, 16×2 LCD’nin ilk satırında ekip üyelerinin adları, ikinci satırında ise seçilen modun mesajı yer alır.": "Roda Avşar and I built this EEE 313 project to display study and break modes on a 16×2 LCD with LED indicators.",
 "Breadboard üzerindeki Pico ve LCD; ekranda Melih, Roda ve TAKE A BREAK yazıyor.": "Pico and LCD on a breadboard displaying Melih, Roda and TAKE A BREAK.",
 "Mola modunda LCD’nin ikinci satırında “TAKE A BREAK” mesajı görülüyor.": "In break mode the second line reads “TAKE A BREAK”.",
 "Raspberry Pi Pico, LCD, butonlar ve LED’lerin bağlantıları.": "Raspberry Pi Pico, LCD, button and LED connections.",
 "Butonlar ve LED’ler": "Buttons and LEDs",
 "Devre mola modunda açılır. İlk butona basıldığında yeşil LED yanar ve ekranda “TAKE A BREAK” görünür. İkinci butona basıldığında kırmızı LED yanar ve mesaj “STUDY TIME” olarak değişir. Buton bırakıldığında seçilen mod korunur.": "The circuit starts in break mode. The first button lights the green LED and displays “TAKE A BREAK”. The second lights the red LED and displays “STUDY TIME”. The selection persists after release.",
 "MicroPython programı GP0 ve GP1 üzerindeki butonları dahili pull-up ile okur. Kırmızı LED GP2’ye, yeşil LED GP3’e bağlıdır. LCD, GP6 ve GP7 kontrol hatları ve GP8–GP11 veri hatları üzerinden 4 bit modunda sürülür.": "MicroPython reads GP0 and GP1 with internal pull-ups. The red and green LEDs use GP2 and GP3. The LCD runs in 4-bit mode with GP6 and GP7 for control and GP8–GP11 for data.",
 "Toprak Nemi Takip ve Uyarı Sistemi": "Soil moisture monitor and alert system",
 "Raspberry Pi Pico, toprak nemini LCD’de gösterir. Toprak kuruduğunda kırmızı LED ve sesli uyarı sulama zamanını hatırlatır.": "The Pico displays soil moisture on an LCD. A red LED and a buzzer warn when the soil is dry.",
 "Roda Avşar ile EEE 313 dersi için geliştirdiğimiz bu sistemde, bitkinin sulama ihtiyacını tek bakışta görebilmek için nem sensörünü RGB LED ve 16×2 LCD ile birleştirdik.": "Roda Avşar and I built this EEE 313 system to help decide when a plant needs watering. It combines a moisture sensor, an LCD, an RGB LED and an audible alert.",
 "Breadboard üzerinde Raspberry Pi Pico, LCD ve yanan yeşil LED": "Raspberry Pi Pico, LCD and green LED on the breadboard",
 "Yeşil ışık, ölçümün nemli aralıkta olduğunu gösteriyor.": "Green indicates moisture in the middle range.",
 "Nem sensörü, LCD, RGB LED ve buzzer bağlantıları.": "Sensor, LCD, RGB LED and buzzer wiring.",
 "Kalibrasyon": "Calibration",
 "Ölçüm ve Kalibrasyon": "Measurement and calibration",
 "Pico, GP26 girişinden aldığı 16 ölçümün ortalamasını hesaplar. Kuru ve ıslak referans değerlerini kullanarak sonucu %0–100 aralığına dönüştürür. LCD’deki yüzde bu iki noktaya göre tahmini nemi gösterir.": "The Pico averages 16 samples from GP26 and scales the result from 0 to 100% using dry and wet references. The LCD shows an estimate relative to those two points.",
 "Renkler ve Sesli Uyarı": "Colours and audible alerts",
 "Nem %30’un altındaysa LED kırmızı yanar ve buzzer iki saniyede bir kısa ses verir. %30–74 arasında yeşil, %75 ve üzerinde mavi ışık yanar. Bu iki durumda sesli uyarı kapanır.": "Below 30%, the LED turns red and the buzzer chirps every two seconds. Green indicates 30–74% and blue indicates 75% or more. The buzzer stays silent in both ranges.",
 "10 Katmanlı Op-Amp Tabanlı VU Metre": "Ten-stage op-amp VU meter",
 "Ses sinyalinin seviyesini on kademeli görsel bir göstergeyle ifade etmeyi amaçlayan, işlemsel yükselteç temelli analog elektronik projesi.": "An analogue circuit that displays the audio signal level across ten steps.",
 "VU metre, ses sinyalinin seviyesini görsel olarak takip etmeye yarayan bir ölçüm/gösterge sistemidir. Bu çalışma, op-amp tabanlı analog devre yaklaşımıyla ses sinyalinin genliğini farklı eşik seviyelerinde değerlendirerek 10 kademeli bir gösterge oluşturma fikrine odaklanır.": "A VU meter makes changes in the audio signal level visible. This design uses ten op-amp comparator stages, each set to a different threshold.",
 "İşlemsel yükselteçler": "Operational amplifiers",
 "Analog karşılaştırma": "Analogue comparison",
 "Eşik gerilimleri": "Threshold voltages",
 "Ses seviyesi gösterimi": "Audio level display",
 "Devre tasarımı": "Circuit design",
 "Ne İşe Yarar?": "Purpose",
 "Bir ses sinyalinin anlık düzeyi arttıkça veya azaldıkça bunu görsel kademeler üzerinden anlaşılır hâle getirir.": "As the signal level rises or falls, the indicator shows the change in discrete steps.",
 "Op-amp tabanlı karşılaştırma kademeleri, girişteki sinyal seviyesini belirlenen referanslarla karşılaştırır ve ilgili kademeyi etkinleştirir.": "Each op-amp stage compares the input with a reference voltage. Higher levels activate more stages.",
 "Mühendislik Açısından": "Engineering concepts",
 "Analog devreler, sinyal koşullandırma, referans seviyesi oluşturma ve karşılaştırıcı mantığı gibi konuları bir araya getirir.": "The circuit combines analogue signal conditioning, reference voltage generation and comparator design.",
 "Değerlendirme Kriterleri": "Evaluation criteria",
 "Kademelerin tutarlılığı, referans eşiklerinin seçimi ve farklı giriş seviyelerinde göstergenin anlaşılır tepki vermesi önemlidir.": "The key checks are consistency between stages, spacing of the thresholds and how the display responds to different input levels.",
 "1 GHz Horn Radar Anteni": "1 GHz horn radar antenna",
 "1 GHz merkez frekansı hedefiyle geliştirilen, çift ridge yapılı horn anten tasarımı. Yeni geometri, simülasyon sonuçları ve ilk prototip yaklaşımı birlikte sunulmaktadır.": "A double-ridged horn antenna designed for a centre frequency of 1 GHz.",
 "Bu çalışma, yaklaşık 1 GHz civarında çalışacak bir çift ridge horn antenin CST ortamında geliştirilmesine odaklanır. Tasarım sürecinde horn geometrisi, ridge yapısı, besleme yaklaşımı ve geri dönüş kaybı davranışı değerlendirilmiştir. Proje, yalnızca bir geometri denemesi olmaktan ziyade ölçü, besleme ve performans ilişkisini anlamaya dönük bir mühendislik geliştirme süreci olarak ele alınmıştır.": "I used CST to study how the dimensions of a double-ridged horn and its feed affect performance near 1 GHz. I compared horn profiles, internal ridges and feed configurations using simulated return loss.",
 "Yeni Ana Tasarım": "Current design",
 "1 GHz horn radar anteninin güncel 3B tasarımı": "Current 3D design of the 1 GHz horn radar antenna",
 "Projede kullanılan güncel horn anten tasarımının 3B görünümü.": "A 3D view of the current horn antenna design.",
 "Hedef Çalışma Aralığı": "Target frequency range",
 "Referans Alınan Yapı": "Reference geometry",
 "Double Ridged Horn Antenna yaklaşımı": "Double-ridged horn antenna",
 "Besleme Yaklaşımı": "Feed design",
 "N-Type konnektör ve ridge besleme yapısı": "N-type connector and ridge feed",
 "Simülasyon Ortamı": "Simulation software",
 "Empedans Hedefi": "Target impedance",
 "Kullanım Odağı": "Intended application",
 "Yönlü RF / radar benzeri deneysel çalışma": "Directional RF and experimental radar applications",
 "Empedans uyumu": "Impedance matching",
 "Yönlülük": "Directivity",
 "Radyasyon davranışı": "Radiation characteristics",
 "Genel Bakış": "Overview",
 "Tasarım yaklaşımı, ticari double-ridged horn antenlerin geniş bantlı davranışından ilham alınarak 1 GHz civarına uygun bir öğrenci projesi geliştirmek üzerine kurulmuştur.": "The wideband behaviour of commercial double-ridged horn antennas inspired the design.",
 "Uygulama Amacı": "Application",
 "Horn antenler yönlü yayılım ve alım gerektiren RF uygulamalarında kullanılır. Bu proje, radar benzeri bir düzenekte yönlü yapı elde etmek ve 1 GHz bölgesinde kabul edilebilir uyum performansı incelemek amacıyla geliştirilmiştir.": "Horn antennas transmit and receive directional RF signals. This project explores their use in an experimental radar setup near 1 GHz.",
 "Teknik Yaklaşım": "Design process",
 "Geometri, ridge yapısı ve besleme bölgesi birlikte değerlendirilerek S11 davranışı iyileştirilmeye çalışılmıştır. Tasarım sürecinde farklı gövde ve besleme düzenleri karşılaştırılmıştır.": "I compared different body and feed configurations to improve S11, evaluating the horn geometry, ridges and feed region together.",
 "Performans Sonuçları": "Performance results",
 "Detay bölümünde yer alan grafik mevcut tasarımın S11 sonucunu göstermektedir. En derin dip yaklaşık 0.68 GHz civarında görülmekte, 0.9 GHz çevresinde ikinci bir iyileşme oluşmaktadır. Bu nedenle grafik verimlilikten çok geri dönüş kaybı / eşleşme performansını temsil etmektedir.": "The S11 plot shows its deepest dip near 0.68 GHz and another improvement around 0.9 GHz. It describes impedance matching. Radiation efficiency requires a separate measurement.",
 "S11 / Return Loss Sonucu": "S11 and return loss",
 "Güncel tasarım için elde edilen S-Parameters [Magnitude] grafiği.": "S-parameter magnitude plot for the current design.",
 "İlk Prototip Tasarımı": "First prototype",
 "Projede daha önce kullanılan ilk prototip / önceki tasarım yaklaşımı.": "The initial prototype shows the earlier design approach.",
 "CST Proje Dosyası (.cst)": "CST project file (.cst)",
 "Referans Ürün Sayfası (DRHA2G)": "Reference product (DRHA2G)",
 "Hediye amacıyla geliştirilen, dokunmatik ekranlı ve Bluetooth destekli akıllı saat denemesi. Saat, tarih, adım sayar ve temel yardımcı araçlar tek arayüzde birleştirilmiştir.": "A personal touchscreen smartwatch with Bluetooth, made as a gift.",
 "Çağrı Watch, hediye amaçlı geliştirilen kişisel bir akıllı saat çalışmasıdır. Projede amaç; şık ve kullanışlı bir saat arayüzü oluşturarak temel günlük özellikleri taşınabilir bir cihaz üzerinde bir araya getirmektir. Detaylı donanım şemaları veya düşük seviye uygulama ayrıntılarından ziyade, proje genel yaklaşımı ve sunduğu özellikler öne çıkarılmıştır.": "I built Çağrı Watch as a gift. Its touchscreen brings together everyday tools, sensor readings and information synced from an iPhone.",
 "ESP32-S3 tabanlı dokunmatik geliştirme kartı": "ESP32-S3 touchscreen development board",
 "Bağlantı": "Connectivity",
 "Amaç": "Purpose",
 "Hediye amaçlı kişisel akıllı saat projesi": "Personal smartwatch built as a gift",
 "Arayüz": "Interface",
 "Dokunmatik ekran ve çok sayfalı menü": "Touchscreen with multiple menu pages",
 "Telefon Tarafı": "Phone integration",
 "iPhone ile saat / hava durumu eşitleme": "Time and weather sync with iPhone",
 "Durum": "Status",
 "Fonksiyonel prototip": "Working prototype",
 "Dijital saat": "Digital clock",
 "Tarih": "Date",
 "Batarya göstergesi": "Battery indicator",
 "Adım sayar": "Step counter",
 "Bluetooth eşitleme": "Bluetooth sync",
 "Hava durumu": "Weather",
 "Çoklu alarm": "Multiple alarms",
 "Notlar": "Notes",
 "Hesap makinesi": "Calculator",
 "Projenin Amacı": "Project goal",
 "Bu çalışma, hediye amacıyla hazırlanan kişisel bir akıllı saat prototipidir. Günlük kullanımda işe yarayacak temel özellikleri basit ve hoş bir arayüz altında toplamak hedeflenmiştir.": "I designed this personal smartwatch prototype as a gift, with everyday functions accessible from the touchscreen.",
 "Öne Çıkan Özellikler": "Features",
 "Saat ve tarih gösterimi, batarya yüzdesi, adım sayar, hava durumu, çoklu alarm, notlar, hesap makinesi, mini oyun, kronometre ve ayarlar menüsü gibi işlevler projede yer almaktadır.": "The watch displays the time, date, battery percentage, step count and weather. It also includes alarms, notes, a calculator and a stopwatch.",
 "Bağlantı Yapısı": "Wireless connection",
 "Projede Wi-Fi yerine Bluetooth kullanılmıştır. iPhone üzerinden gerçek saat bilgisi ve hava durumu verisi BLE ile saate eşitlenebilmektedir.": "The watch uses Bluetooth Low Energy to sync time and weather information from an iPhone.",
 "Bluetooth / iPhone Eşitleme Sayfası": "Bluetooth and iPhone sync page",
 "Bluetooth Eşitleme Sayfasını Aç": "Open Bluetooth sync",
 "Dino Zones'un Temel Altyapısı Tamamlandı": "Dino Zones core gameplay is ready",
 "Dino Zones'un temel oyun altyapısının ilk büyük geliştirme aşaması tamamlandı. Dinozor temalı stratejik kart oyununun kart sistemi, temel savaş yapısı ve oyuncuların karşılaşmalarda kullanacağı ana mekanikler oluşturuldu. Kartların oyun içerisinde kullanılabilmesi, temel değerlerinin işlenmesi ve savaş alanındaki etkileşimlerin yönetilmesi için gerekli sistemler hazırlandı. Bu aşamayla birlikte proje, temel prototip yapısından oynanabilir bir kart oyunu altyapısına doğru önemli bir adım attı. Bundan sonraki geliştirme sürecinde yeni dinozorların, kart yeteneklerinin, arayüzlerin ve oyuncu ilerleme sistemlerinin bu altyapı üzerine eklenmesi planlandı.": "The first major development phase is complete. Dino Zones now has a working card system, a basic combat loop and the rules that govern interactions on the battlefield. Players can use cards in matches and the game tracks their values. The next steps are more dinosaurs, card abilities, interface work and player progression.",
 "Yeni Dinozorlar ve Kart Yetenekleri Eklendi": "New dinosaurs and card abilities",
 "Dino Zones'un kart çeşitliliğini artırmak amacıyla oyuna yeni dinozorlar eklendi. Yeni kartlarla birlikte dinozorların yalnızca farklı güç değerlerine sahip olması yerine, karşılaşmaların gidişatını değiştirebilecek özel yetenekler üzerinde çalışıldı. Farklı kartların birlikte kullanılmasını teşvik edecek kombinasyonlar ve stratejik seçenekler geliştirilmeye başlandı. Böylece oyuncuların yalnızca güçlü kartları kullanması yerine kendi oyun tarzlarına uygun desteler oluşturabilmesi hedeflendi. Yeni dinozorların eklenmesiyle birlikte Dino Zones'un kart havuzu genişledi ve oyunun temel stratejik yapısı daha belirgin hale gelmeye başladı.": "New dinosaurs expand the range of cards in Dino Zones. Their abilities can change the course of a match. I started working on combinations that reward players for building a deck around their preferred play style and testing how the new cards affect balance.",
 "Oyun Arayüzleri Yenilendi": "A clearer game interface",
 "Dino Zones'un kullanıcı arayüzleri kapsamlı bir güncellemeden geçirildi. Ana menü, kart alanları ve oyun içerisindeki temel arayüz bileşenleri daha anlaşılır ve kullanışlı olacak şekilde yeniden düzenlendi. Oyuncunun ihtiyaç duyduğu bilgilere daha hızlı ulaşabilmesi için arayüz yerleşimleri gözden geçirildi ve gereksiz görsel karmaşa azaltıldı. Menü geçişleri ve butonların yerleşimleri iyileştirilirken kart bilgilerinin daha rahat okunabilmesi için çeşitli düzenlemeler yapıldı. Bu güncelleme, ilerleyen dönemlerde oluşturulacak nihai görsel kimlik için de daha sağlam ve düzenli bir arayüz altyapısı oluşturdu.": "I reorganised the main menu, card screens and match interface to make information easier to find. I simplified layouts, moved buttons, improved menu transitions and made card details easier to read.",
 "Günlük Ödül ve Günlük Görev Sistemleri Eklendi": "Daily rewards and quests",
 "Oyuncuların Dino Zones'a düzenli olarak geri dönmesini desteklemek amacıyla günlük ödül ve günlük görev sistemleri oyuna eklendi. Günlük ödül sistemi sayesinde oyuncular oyuna giriş yaptıklarında belirlenen ödülleri kazanabilecek bir ilerleme yapısına kavuştu. Bunun yanında oyuncuların her gün tamamlayabileceği görevlerden oluşan günlük görev sistemi geliştirildi. Bu görevlerin oyunculara farklı hedefler sunması ve karşılaşmalarda farklı stratejiler denemelerini teşvik etmesi amaçlandı. Yeni sistemler, Dino Zones'un yalnızca tek karşılaşmalardan oluşan bir kart oyunu yerine uzun vadeli oyuncu ilerlemesine sahip bir yapıya dönüşmesinin önemli adımlarından biri oldu.": "Players can now claim rewards when they sign in. Daily quests offer different goals and encourage players to try new strategies in matches. Both systems give players a way to track progress from day to day.",
 "Mağaza Sistemi Güncellendi": "Store update",
 "Dino Zones'un oyun içi mağazası yeniden düzenlendi ve mevcut sistem üzerinde çeşitli geliştirmeler yapıldı. Mağazanın oyuncular tarafından daha kolay anlaşılabilmesi için arayüz yapısı iyileştirildi ve satın alınabilir içeriklerin sunumu yeniden ele alındı. Oyuncuların sahip oldukları kaynakları ve satın alabilecekleri içerikleri daha rahat takip edebilmesi için mağaza içerisindeki bilgi gösterimleri düzenlendi. Gelecekte oyuna eklenecek yeni kartlar, kozmetik içerikler ve farklı ödül türlerinin desteklenebilmesi için mağaza altyapısı daha genişletilebilir bir yapıya getirildi.": "I revised how the store presents available items and player resources. Players can see what they own and what they can afford more easily. The store can also accommodate future cards, cosmetics and rewards.",
 "Ses Efektleri ve Oyun Geri Bildirimleri Eklendi": "Sound effects and gameplay feedback",
 "Dino Zones'un karşılaşmalarını ve arayüz etkileşimlerini daha canlı hale getirmek amacıyla oyuna ses efektleri eklendi. Kartların oynanması, menü ve buton etkileşimleri ile çeşitli oyun içi olaylar artık sesli geri bildirimlerle destekleniyor. Seslerin yalnızca görsel aksiyonları desteklemesi değil, oyuncuya yaptığı işlemlerin sonucunu daha net hissettirmesi hedeflendi. Menü etkileşimlerinden savaş alanındaki kart hareketlerine kadar farklı bölümlerde kullanılan efektlerle oyunun genel hissi güçlendirildi. Bu güncellemeyle Dino Zones'un görsel ve mekanik sistemlerinin yanında ses tarafındaki temel altyapısı da oluşturulmuş oldu.": "Sound effects now confirm menu actions, card movements and battlefield events. Each sound helps players follow what happened as they interact with the interface or play a card.",
 "Görsel Kimlik ve Kart Sistemi Baştan Sona Yenilendi": "New artwork and card system",
 "Dino Zones'un görsel tarzı baştan sona yenilendi. Tüm kartlar için eğlenceli, çizgi roman tarzında yeni dinozor illüstrasyonları hazırlandı ve kart sistemine eklendi. T-Rex, Triceratops, Spinosaurus, Dilophosaurus ve diğer tüm dinozorlar artık ortak ve tutarlı bir sanat stiline sahip. Oyuncu avatarları da yeni görsel stile uygun şekilde yeniden tasarlandı. Ana menü arka planı tamamen yenilenerek daha renkli, canlı ve çizgi film tarzında bir tarih öncesi dünyaya dönüştürüldü. Ana menü arayüzü de yeni sanat tarzına uyum sağlayacak şekilde güncellendi. Menü butonları, görev alanı, günlük ödül bölümü, profil alanı, ayarlar ve çıkış butonları daha yumuşak, sıcak ve oyunun genel atmosferine uygun bir tasarıma kavuştu. Kart arayüzünde enerji ve güç göstergeleri yenilendi, kart içerisindeki isim ve yetenek metinlerinin hizalamaları düzeltildi ve okunabilirlik artırıldı. Savaş alanındaki kartlar da yeni kart tasarımına geçirildi. Ayrıca daha önce kaydedilmiş destelerde kart görsellerinin oyuncunun elinde görünmemesine neden olan veri sorunu giderildi. Böylece hem oyuncunun hem de rakibin kartları artık savaş sırasında doğru görsellerle gösteriliyor. Bu büyük görsel güncellemenin ardından Dino Zones çok daha tutarlı, renkli ve kendine özgü bir görsel kimliğe kavuştu.": "Every dinosaur card now features a comic-style illustration. T-Rex, Triceratops, Spinosaurus and Dilophosaurus share the same art direction. I redesigned the player avatars and rebuilt the main menu around a colourful prehistoric landscape. The updated interface and cards carry that look into the game.",
 "Analog ve dijital devre tasarımı, gömülü sistemler ve programlamaya ilgi duyan 4. sınıf Elektrik-Elektronik Mühendisliği öğrencisiyim. Stajlar ve bireysel öğrenme ile teknik becerilerimi geliştiriyorum. İletişim ve ekip çalışması becerilerimle mühendislik projelerine katkı sağlamayı hedefliyorum.": "I am a fourth-year Electrical and Electronics Engineering student interested in analogue and digital circuit design, embedded systems and programming. I develop my technical skills through internships and independent study. I enjoy contributing to engineering projects through teamwork and clear communication.",
 "Elektrik-Elektronik Mühendisliği alanındaki proje ve ödev çalışmalarım. Her kartın detay sayfasında kısa açıklamalar, görseller ve varsa proje dosyaları yer alıyor.": "Explore my electrical and electronics engineering projects and coursework. Each project includes a description, images and any available files.",
 "Profil": "Profile",
 "Portföy": "Portfolio",
 "Gömülü Sistemler": "Embedded Systems",
 "Analog Elektronik": "Analogue Electronics",
 "RF ve Anten": "RF and Antennas",
 "Kişisel Proje": "Personal Project",
 "GÖMÜLÜ SİSTEMLER": "EMBEDDED SYSTEMS",
 "UYGULAMALI ÇALIŞMALAR": "APPLIED PROJECTS",
 "Projeleri Görüntüle →": "View projects →",
 "Proje Detaylarını Aç →": "View project →",
 "← Tüm Projelere Dön": "← All projects",
 "Teknik Bilgiler": "Specifications",
 "Bağlantılar": "Links",
 "İlgili Teknik Konular": "Technical topics",
 "Proje Dosyalarını İndir": "Download project files",
 "Menüyü aç": "Open menu",
 "Mobil site bölümleri": "Mobile navigation",
 "Site bölümleri": "Site navigation",
 "İletişim bağlantıları": "Contact links",
 "Ana menü": "Main menu",
 "Melih Çağrı Dayı ana sayfa": "Melih Çağrı Dayı home",
 "Bu çalışmayı nasıl buldun?": "What do you think?",
 "Tepkiler yükleniyor...": "Loading reactions…",
 "Her oyun veya proje için bir emoji seçebilirsin.": "Choose one emoji for each game or project.",
 "Tepkin kaydedildi. Başka bir emoji seçerek değiştirebilirsin.": "Reaction saved. Select another emoji to change it.",
 "Firebase bağlantısı kurulamadı. Konsolu kontrol et.": "Reactions are unavailable.",
 "Kapat": "Close",
 "Space Scientist oyun ekranı": "Space Scientist gameplay",
 "Geliştirme günlüğü yükleniyor…": "Loading development log…",
 "Geliştirme günlüğü şu anda yüklenemedi.": "Could not load the development log.",
 "Henüz geliştirme notu eklenmedi.": "No development notes yet."
});
Object.assign(dict,{"Mühendislik Projeleri":"Engineering Projects","İncelemek istediğin projeyi seç.":"Select a project to explore.","Elektrik-Elektronik Mühendisliği kapsamında gerçekleştirdiğim çalışmalar.":"My work in electrical and electronics engineering.","Tepkiler yükleniyor…":"Loading reactions…","Oyun yükleniyor…":"Loading game…","Oyunlar yükleniyor…":"Loading games…","Oyunlar şu anda yüklenemedi. Daha sonra yeniden deneyebilirsin.":"Games are unavailable. Please try again later.","Henüz oyun eklenmedi.":"No games yet.","Oyun Bulunamadı":"Game not found","Aradığın proje bulunamadı.":"The requested project could not be found.","Bu proje bulunamadı veya veri kaynağından kaldırılmış olabilir.":"This project may have been removed.","Mühendislik projeleri yüklenemedi. Lütfen daha sonra tekrar dene.":"Could not load engineering projects. Please try again later.","Mühendislik projeleri yükleniyor…":"Loading engineering projects…","Henüz mühendislik projesi eklenmedi.":"No engineering projects yet.","Proje yükleniyor…":"Loading project…","Proje Bulunamadı":"Project not found","Aradığın mühendislik projesi bulunamadı.":"The requested engineering project could not be found.","Proje verileri yüklenemedi.":"Could not load project data.","Proje bulunamadı.":"Project not found.","Tepkiler şu anda kullanılamıyor.":"Reactions are unavailable."});
const daily=!!document.querySelector('.daily');
function english(t){
 if(/^[0-9]+ proje$/.test(t))return t.replace(" proje"," projects");
 if(Object.hasOwn(dict,t))return dict[t];
 if(/^Proje \d+$/.test(t))return t.replace('Proje','Project');
 if(t.startsWith('Durum:'))return 'Status: '+english(t.slice(6).trim());
 if(t.startsWith('← ')||t.startsWith('↓ '))return t.slice(0,2)+english(t.slice(2));
 if(t.endsWith(' görseli'))return english(t.slice(0,-8))+' image';
 return t.replace('Ücretsiz ·','Free ·').replace(' indirme · bu sürüm',' downloads · this version')
 .replace(' ekran görüntüsü ',' screenshot ').replace(' — konsept kapak',' — concept art')
 .replace(' tepkisi',' reaction').replace('Kaydedilemedi:', 'Could not save:').replace('Tepkiler okunamadı:', 'Could not load reactions:').replace('Bağlantı hatası','Connection error');
}
function node(n){
 if(!n.parentElement||n.parentElement.closest('.daily,script,style,[lang="tr"],[data-page="daily"]'))return;
 const t=n.nodeValue.trim(),s=english(t);
 if(t&&s!==t)n.nodeValue=n.nodeValue.replace(t,()=>s);
}
function translate(root){
 if(root.nodeType===3)return node(root);
 if(root.nodeType!==1||root.closest('.daily,script,style,[lang="tr"]'))return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let n;while(n=walker.nextNode())node(n);
 for(const el of [root,...root.querySelectorAll('[alt],[aria-label],[title]')]){
  if(el.closest('.daily,[lang="tr"]'))continue;
  for(const attr of ['alt','aria-label','title']){
   const v=el.getAttribute(attr);if(v&&english(v)!==v)el.setAttribute(attr,english(v));
  }
 }
}
function title(){
 if(daily)return;
 const v=english(document.title.replace(" | Melih Çağrı Dayı",""))+" | Melih Çağrı Dayı";
 if(document.title!==v)document.title=v;
}
translate(document.body);title();
new MutationObserver(ms=>{
 for(const m of ms){
  if(m.type==='characterData'||m.type==='attributes')translate(m.target);
  else for(const n of m.addedNodes)translate(n);
 }
 title();
}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['alt','aria-label','title']});
})();
