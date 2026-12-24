# REOS değişiklik listesi

Her yayın: tarih · sürüm (version.txt) · GitHub etiketi · ne değişti. Veritabanı tarafı: `db/migrations/`.
"Eskiden şu vardı, geri getir" → bu listeden sürümü bul, `git show <etiket>:index.html` ile eski hali al.

## 24.12.2026 · s2026.12.24b
- **Portföy hamleleri:** standart açılış cümlesi kalktı. "Ararsan" ve "Yazarsan" metinleri ilana özel (private.portfoy_mesaj; sabah private.mesaj_bekleyen → private.mesaj_yaz). Yazılmamış adayda yeni yedek metin (hamleYedek). Sonuçla birlikte mesaj türü ve kanal kaydedilir; karne: private.mesaj_karnesi().
- **Adaylar:** uyan alıcı (uyum ≥75, son 45 günde temas) puana ve neden satırına eklendi. "TOKİ" adı tek başına "işlemin var" saydırmaz. Açıklamasında giriş altı, zemin, bodrum yazan ilan gelmez.
- **Verileri eşitle:** Fizbot, RE/MAX Pazaryeri ve WhatsApp ayrı satır, ayrı düğme; basınca önce sorar. Chrome eklentisi 4.15.0. WhatsApp düğmesi Claude'u hazır yazıyla açar.
- DB: db/migrations/20261224_02_ilana_ozel_mesaj.sql. Geri alma: private.fn_backup tag 'bolgem_20261224c'.

## 24.12.2026 · s2026.12.24a
- **Bölgem** (alt çubukta yeni ekran, yalnız Özkan): Konut / Ticari. Üstte haftalık sayaç (arama, görüşme, yetki), altında portföy motorunun seçtiği mülk sahipleri, sonra mahalle mahalle: ilan sayıları, RE/MAX gerçekleşen, site site tablo, o mahallenin adayları. Mahalleler Özkan'ın 24.12 tarifi: Şerifali bölgesi (Şerifali, Tatlısu, Mehmet Akif + Çakmak, Çamlık, Site), Ataşehir (Atatürk, Mevlana, Yenişehir + Barbaros, Küçükbakkalköy, İçerenköy); ticari: Şerifali, Esenşehir, Küçükbakkalköy, İçerenköy.
- **Portföy hamleleri:** Bugün'de para listesinin altında 3 kart. "Ne oldu?" → Ulaşamadım / Düşünecek / Görüşme aldım / Yetki aldım / Olmaz / Şimdi değil; "Geri al" var. Özkan'ın temas ettiği ilan ekibe dağıtılmaz (private.yeni_isler).
- **Site adları:** ilan linkinden okunur (private.site_adi). listings.site_name'e yazılmaz, değerleme motoru etkilenmez.
- **Telefon turu:** günlük sınır aynı; sıra önce portföy motorunun numarasız adaylarında (sb_tel_kuyrugu).
- **Veriler satırı:** RE/MAX 48 saattir okunmadıysa oturum uyarısı.
- **Türkçe ek:** "Gardenya 2'deki", "Türk-İş Blokları'ndaki", "Tatlısu'daki", "Site Mahallesi'ndeki".
- Test verisindeki gerçek kişiler uydurma adlarla değiştirildi. Kılavuz güncel. DB: db/migrations/20261224_01_bolgem_portfoy_motoru.sql. Geri alma: private.fn_backup tag 'bolgem_20261224'.

## 22.12.2026 · s2026.12.22b
- **Veriler satırı** (Bugün'ün en üstü, yalnız Özkan): "İlanları yenile" Fizbot + RE/MAX Pazaryeri'ni birlikte okutur; yanında ikisinin son okuma saati. Telefondan da çalışır: istek veritabanına yazılır, Chrome eklentisi (v4.14.0) dakikada bir alır. Durum: istendi → çalışıyor → bitti / hata; eklenti 3 dakikadır görülmediyse "bilgisayar ya da Chrome kapalı görünüyor". WhatsApp düğmesi bu sürümde yok (görevin API anahtarı kurulu değil). Kılavuz güncellendi, test 234/234.

## 22.12.2026 · s2026.12.22a
- **Para listesi:** Bugün'ün en üstünde, kapanınca para getirecek canlı işler. İş katlı durur; dokununca durum, telefon, "Ne oldu?", sıradaki adım ve tarih. "İş kapandı" deyince listeden kalkar. Yalnız Özkan görür. Veritabanı: db/migrations/20261222_01_para_listesi.sql. Kılavuz güncel. Test 228/228.

## 19.12.2026 · s2026.12.19a
- **Otomatik paylaşım (İçerik paylaşım merkezi):** Bugün → 4 · Paylaş'ta Instagram/Facebook kalemlerinde "Paylaş: Instagram + Facebook" düğmesi; onaylayınca sunucu Reels, hikâye ve Facebook sayfasına 1–3 dakikada yayınlar, kalem kendiliğinden "yapıldı" olur, kartta kanal kanal durum yazar. Google, LinkedIn, WhatsApp kalemleri eskisi gibi ("Paylaştım"). Veritabanı: db/migrations/20261219_01_paylasim_merkezi.sql. Kılavuz güncel. Test 223/223.

## 16.12.2026 · s2026.12.16b
- **Ön RPA** kartın üstünde (Sevilay'ın isteği): MS "bilgi / özet gönderin" derse "Ön RPA" → "Evet → Ön RPA hazırla"; rakamsız özet + "WhatsApp'ta gönder" / "Özeti kopyala", iş Özkan'a geçer. 27.11'den beri yalnız "Ne oldu? → Özet / bilgi istedi" içindeydi (o da duruyor). Kılavuza eklendi.
- **Bugün hızı:** piyasa özeti 10 dakikalık önbellekten (0,7–6 sn → 50 ms); katlı "Piyasa, huni ve olaylar" kutusundaki fiyatlar yalnız kutu açılınca yüklenir.
- **Değerleme:** Ataşehir/Ümraniye/Kadıköy dışı ilçelerde ve 2024 satışlarında eski işlemler artık TCMB İstanbul konut (kirada kira) endeksiyle bugüne getiriliyor; web talebi değerlemesi formdaki site adını kullanıyor. Test 219/219.

## 16.12.2026 · s2026.12.16a
- Sade düzen (Özkan 16.12: "kayboluyorum"). Alt çubuk: **Bugün · İşler · İlan bul · Gelenler**. Menü: Çalışma (Ekip, Fırsatlar, Kişi ara, Özel görev ver, Telefon turu) · Ölçüm · Kişinin gözüyle bak · Yardım · en altta Sistem (Hareket geçmişi, yenile, çıkış). Sevilay ve Arzu'nun ekranı değişmedi.
- **Bugün** (açılış): 1) Önce cevap ver (açık web talebi, web'den WhatsApp, okunmamış mesaj sayıları + MS'si cevap veren ekip işleri) 2) Ara 3) Gönder (hazır mesaj: "WhatsApp'ta aç ve gönder" → kalem kendiliğinden yapıldı) 4) Paylaş (haftalık paket, Piyasa Notları). Üstte "X / Y tamam" çubuğu; "Geri al". Piyasa özeti, huni sayıları ve gece olayları en altta katlı. Eski "Piyasa özeti ve görevlerim" ekranı bunun içine girdi.
- **Gelenler** sekmeleri: Web talepleri · Web'den WhatsApp (yeni: web sayfası düğmesinden ve Piyasa Notları kanalından yazanlar) · Ekip mesajları. Alt çubukta toplam rozet.
- **İlan bul** sekmeleri: İlan no / ad · **Alıcı çalışması** (eski "Alıcıya ilan bul"; Kadıköy ve üç ilçe birlikte eklendi). **Ölçüm** sekmeleri: Portföy hunisi · Haftalık · Web sayfam.
- Kılavuz yeni düzene göre yazıldı; testte yeni kural: menüdeki ve alt çubuktaki her ekran adı kılavuzda geçmezse yayın durur. Test 214/214.

## 14.12.2026 · veritabanı (ekran değişmedi, sürüm aynı: s2026.12.12a)
- Düzeltme: Sevilay'ın İlan bul ve İşler ekranında fiyat bilgisi "statement timeout" ile düşüyordu (09.12 ve 14.12). Fiyat özetleri artık arka planda 10 dakikada bir hazırlanıyor; ekran hazır olanı okuyor: 8 sn+ → 0,08 sn, gösterilen değerler aynı.
- Eklenti: danışman telefonu tamamlama kuyruğu 4,2 sn → 0,2 sn, sahibinden detay/tarihçe yazımı tam tarama yerine indeksle. Eşitlemede görülen zaman aşımları bunlardı.

## 12.12.2026 · s2026.12.12a
- Menü → "Web sayfam (ozkangun.com ziyaretleri)" (yalnız Özkan): bugün/dün ziyaretçi, son 7/14/30/90 gün, günlük grafik, WhatsApp/telefon tıklamaları, değerleme talebi sayısı, en çok bakılan sayfalar, nereden geldikleri, telefon/bilgisayar oranı. Kaynak kendi çerezsiz sayacımız. Sayılar web sayfasında gösterilmez. DB: 20261212_01_web_ziyaret.sql.

## 10.12.2026 · s2026.12.10b
- Web talepleri: kartta "Sonucu işaretle" (Görüştüm / Ulaşamadım / Yönlendirdim / Yalnız merak). WhatsApp'tan yaz ya da Ara'ya basmak ilk teması kaydeder. Aranmamış talep için telefonuna 30 dk ve 2 saat sonra hatırlatma bildirimi (08:30–21:30). Ataşehir/Ümraniye/Kadıköy dışı talepler "Bölge dışı" işaretli, danışman arkadaşa hazır yönlendirme mesajı. DB: 20261210_03_web_talep_hatirlatma.sql.

## 10.12.2026 · s2026.12.10a
- Web talepleri (Menü → Web talepleri; Özkan): ozkangun.com formundan gelen her talep için "WhatsApp'tan yaz" (kişiye özel ilk mesaj hazır açılır), "Rehbere ekle" (.vcf, ad: WEB Ad Mahalle Oda MS), Ara. Telefon bildirimine dokununca doğrudan o talep açılır; zil kutusuna da düşer ("Web talebini aç"). Kişi CRM'e kendiliğinden eklenir (KW + talep no). DB: 20261210_02_web_talep_tek_dokunus.sql. Test 140/140.

## 09.12.2026 · s2026.12.09b
- Kartta "Claude'a sor": MS'nin WhatsApp mesajı yapıştırılır → çalışma kurallarımız (yetkisiz çalışmıyoruz, kiralamada MS'den bedel yok, Findeks, kefil, son karar MS'de), piyasa durumu (sezon dışı, ilan çok aday az), ilan bilgisi ve değer satırıyla hazır soru Claude uygulamasında açılır (ayrıca panoya kopyalanır). Cevap: yorum + gönderilecek mesaj + kapanış mesajı. Test 119/119.

## 09.12.2026 · s2026.12.09a
- Düzeltme: Ekip/Pano "Veri alınamadı: cannot execute INSERT in a read-only transaction" (alıcı önbelleği salt okunur çağrıda yazıyordu). Gece bakım görevi (huni_bakim) 5 gece çökmüştü (kalkmis_ilanlar tür dönüşümü) — düzeldi.
- Hız: satıcı derecesi ve alıcı eşleşmesi önbellekte, saatlik tazelenir. Özkan İşlerim 2,8 sn → 0,1 sn.
- Sağlık: ekrandaki her hata kaydedilir; her sabah 07:35 sağlık kontrolü, sorun varsa Özkan'a zil + telefon bildirimi; Claude sabah görevi düzeltir.

## 04.12.2026 · s2026.12.04m
- MS satırında numaranın yanında "Kopyala" (0 ile başlayan 11 hane; rehbere kaydetmek için).
- Ekip bir işi "Ne oldu? → Kapat" ile kapatınca Özkan'a iş no'lu mesaj (zil + kartta Mesajlar) ve telefon bildirimi: "Sevilay işi kapattı: Fiyat olmaz (not)". Sistemin kendiliğinden kapattıkları (ilan kalktı, kural dışı) bildirim göndermez. Test 118/118.

## 04.12.2026 · s2026.12.04l
- Ne oldu?: "→ Özkan" ve Kapat seçenekleri iki dokunuş ("Emin misin? … Evet").
- Elle atama haberi (atamaHaber): Özkan işi verince / yeniden verince, İlan bul'dan verince, ekip "Özkan'a geri ver" deyince ve Ne oldu → Özkan seçilince karşı tarafa iş no'lu uygulama içi mesaj (zil + kartta Mesajlar) ve telefon bildirimi (dokununca o kart). Otomatik dağıtımda yok. Test 117/117.

## 04.12.2026 · s2026.12.04k
- İşi ver: listede herkes var; işin sahibine "… yeniden ver (iş ona döner)" (Özkan'a geçmiş iş, sahibinin bugünkü listesine döner). Bildirimde iş no, dokununca o kart.
- Ekip: "Özkan'a geri ver" önce onay ister ("Emin misin? … Evet, ver"). Test 116/116.

## 04.12.2026 · s2026.12.04j
- Kart daha da sade: başlık satırında "İlanı aç" ve ilan no küçük düğme; altında düz satır "MS: ad · telefon" (kutu yok). Fiyat satırında yalnız ilan fiyatı · önerilen; Fizbot ve Dayanak "Ayrıntı ▾" açılınca görünür. WhatsApp düğmesi her zaman yeni sekmede açılır (REOS sayfası yerinde kalır). Sürüm kontrolü 2 dk'da bir, eski sayfa gelirse 1 dk sonra yeniden dener (04i). Test 114/114.

## 04.12.2026 · s2026.12.04h
- Sade kart: üstte iş no, başlık, ilan/no, MS, fiyat, MS dedi, Sıradaki, (mesajlar), ana düğmeler + Ne oldu?. Gerisi (gün/baskı, telefon gizli notu, alıcı kutusu, hazır mesaj, telefon ekle, Diğer işlemler, Tarihçe ve öneri) "Ayrıntı ▾" içinde, kapalı başlar. Alıcı varsa üstte yeşil "Alıcı var: N". Test 112/112.

## 04.12.2026 · s2026.12.04g
- Mesajlar ekranında "Cevap yaz" cevaplanan mesajın işini taşır; cevap da "İşe git" düğmeli gelir (Özkan'da İşe git görünmüyordu: Sevilay'ın cevabı işsiz gidiyordu). Sevilay'ın 14:39 mesajı İş 58'e bağlandı.

## 04.12.2026 · s2026.12.04f
- "Ne oldu?" kısa: 3 başlık kapalı açılır-kapanır (akordeon, biri açılınca diğeri kapanır), seçenekler yan yana küçük düğmeler, açıklama satırları kalktı. Yazılan nota göre önerilen sonuç kendi başlığını açar. Test 111/111.

## 04.12.2026 · s2026.12.04e
- Mesajlar iş bazında: kartta "Mesajlar (2 · 1 yeni)" → yazışma kartın içinde, oradan cevap; mesaj "İş 61 · …" önekiyle gider. Diğer işlemler → "Özkan'a yaz" / "Sevilay'a yaz" aynı paneli açar.
- Üstte zil (okunmamış sayısı) → Mesajlar; Mesajlar ekranında "İşe git (İş 61)".
- Telefon bildirimi başlığında iş no; dokununca doğrudan o kart (#isler?is=H0061). Test 109/109.

## 04.12.2026 · s2026.12.04d
- "Ne oldu?" tek yer, 3 başlık: MS cevap verdi (Özkan'a geçenlerde "→ Özkan") · Ulaşamadım (açmadı, WhatsApp'tan / sahibinden'den mesaj attım) · Kapat (sattı, emlakçı istemiyor/kendisi satacak, fiyat olmaz, ilan kalkmış, yanlış numara, MS ters, bize uygun değil, Diğer + zorunlu not). Mavi düğme yok. Kartta "Bırak" kalktı; ekipte Diğer işlemler → "Özkan'a geri ver".
- 4 gün kuralı: son sahibinden mesajından sonra iş 4 gün "cevap bekleniyor" (Bekleyen), cevap yoksa uykuya geçer.
- Bildirim bağlantısı #isler?is=H0083 → doğrudan o iş. Test 103/103.

## 04.12.2026 · s2026.12.04c
- Kayıttan sonra (mesaj, sahibinden mesajı, Ne oldu?) iş Bugün'den çıkıyorsa kart kendiliğinden kaybolmaz: nereye gittiği (Bekleyen / uyku / Biten), ne zaman döneceği ve nasıl bulunacağı (İş no) yazar; "Bekleyen'de göster" ve "Tamam, listeye dön" düğmeleri. (Sevilay, İş 83.) Test 100/100.

## 04.12.2026 · s2026.12.04b
- Kural dışı (Özkan 04.12): 5 M altı, dubleks, bodrum/giriş/yüksek giriş/bahçe katı, sahibinden dışı (hepsiemlak) ilanlar işe dönüşmez; İlan bul hepsiemlak göstermez, kural dışıysa uyarı (ekip "Bana al" göremez). MS'nin cevap vermediği 96 açık iş Biten'e geçti (gerekçeli; Geri aç ile döner).
- Pasif ilan: ilan kalkınca cevapsız iş hemen kapanır, yeniden yayına girince geri gelir. Cevap verilmiş işte kart gri + koyu "YAYINDA DEĞİL", listenin en altında. Diğer işlemler → "İlan kalkmış" (onaylı, tek dokunuş).
- Kartta kalıcı iş no ("İş 61"); arama kutusuna "61" ya da "iş 61" yazınca o iş. Başka ekrana gidip dönünce son dokunulan karta kayar, kart 3 sn mavi çerçeveli.
- Test 97/97.

## 04.12.2026 · s2026.12.04a
- Emsal satırında RE/MAX portföy numarası (ör. "RE/MAX P37263828"); dokununca kopyalanır, Pazaryeri aramasına yapıştırılır.
- Değerleme (veritabanı, db/migrations/20261204_01_marka_konum_kod.sql): "AYNI SİTE" yalnız aynı mahallede ad tutarsa; aynı marka başka mahallede "AYNI MARKA, başka mahalle" (eş segment ağırlığı). Çevredeki ilanlar: site içi ilana yalnız site içi ilanlar, site dışına site dışı. Açık işlerin değerleri yeniden hesaplandı; diğerleri saatlik görevle 1–2 günde.
- Test 87/87.

## 03.12.2026 · s2026.12.03b
- İlan bul: Sevilay ve Arzu ekipte işi olmayan ilanı "Bana al" ile kendi listelerine alabilir (başkasına veremez). Test 85/85.

## 03.12.2026 · s2026.12.03a · etiket `s2026.12.03a`
- İlan bul: ekipte işi olmayan her ilanda (FSBO ya da danışman ilanı) Özkan için "Bana al · Sevilay'a ver · Arzu'ya ver". Kuralın önerdiği kişi mavi düğme; karar Özkan'ın. Basınca iş açılır (kaynak "elle atama", bugünkü listeye girer), "İşe git". Ekipte "İşi Özkan verir" yazar, düğme yok. "Henüz kimseye atanmadı. Kurala göre…" yazısı kalktı.
- İşler araması: aranan ilana iş açılmamışsa "Bu ilan için açılmış iş yok" + "İlan bul'da ara" (aramayı İlan bul'a taşır).
- Veritabanı: public.reos_ilan_ata(fid, kime) (db/migrations/20261203_01_ilan_elle_ata.sql). İşi varsa reos_ata'ya gider; kapanmış işte "Biten → Geri aç" der.
- Test: kart-test'e atama akışı eklendi (Özkan + Sevilay); 83/83.

## 02.12.2026 · s2026.12.02e
- Değer satırı sade: bizim hesap ile ilan fiyatı arasında %25'ten fazla fark varsa ya da emsal/Fizbot çelişiyorsa "Önerilen" gösterilmez; tek turuncu satır "Değer verilemedi: …  Rakamı MS'ye söyleme." "Kontrol et" / "Kontrol gerekli" satırları ve "güven" kelimesi ana kartta yok; güven düşükse Dayanak'ta "zayıf emsal". "Sence kaç? / Değerini değiştir" Dayanak ayrıntısının içine taşındı.
- "Yayında değil" kırmızı kutusu ve alttaki turuncu açıklama yerine küçük "Pasif ilan" etiketi.
- MS adı bilinmiyorsa "adı kayıtlı değil" yazılmaz; yalnız telefon.
- Bırak → "Bırakma, başkasına ver": Özkan'da tüm ekip (Arzu'ya ver · Sevilay'a ver · Bana al); iş zaten o kişideyse "… yeniden ver" (bugün baştan başlar; reos_ata, yedek 'yeniden_ver_once_20261202'). Ekipte "Özkan'a geri ver".
- Test: `node tests/kart-test.mjs` (Playwright, 375x812, sahte Supabase, ağ yok, ~5 sn; 58 kontrol + tests/out/*.png). Her yayından önce çalışır; tarayıcı paneliyle tıklayarak test yalnız gerektiğinde.

## 02.12.2026 · s2026.12.02d · etiket `s2026.12.02d`
- Sade kart (Özkan 02.12): "Sahibi:" yok, ekip üyesinin adı; ekipteki iş Özkan'ı bekliyorsa tek etiket "Özkan bekleniyor" (üyede "Özkan'a geçti"). "SENİ BEKLİYOR", "N GÜN GECİKTİ", "BUGÜN" bantları kalktı (renk + üst satır); bant yalnız MS cevap verdiğinde. Mülk sahibi her yerde "MS". "Son temas", "İlan sahibi", ayrı satış baskısı bandı, "İLAN KALKTI" / "fiyatı düştü" çipleri kalktı; gün + baskı tek satır. Bırak, Özkan'a sor / yaz, Değerle, İşi ver, Yeniden aç → "Diğer işlemler".
- "Ayrıntı: öneri ve tarihçe": tek Tarihçe tablosu (Zaman · Kim · Ne oldu); temas kayıtları ile aşama/atama kayıtları birleşir, aynı olay bir kez yazılır; çipler, "Sonraki adım", ikinci tablo ve Notlar kalktı. İş başkasına verildiyse eski Claude önerisi gösterilmez. Öneri sınırı 600 → 2000 karakter (app.ai_yaz).
- Bırak: üstte "Bırakma, başkasına ver" (Özkan: Arzu'ya / Sevilay'a ver; ekip: Özkan'a geri ver). Yeni "Kendisi satacak (emlakçı istemiyor, sözleşmeye yanaşmıyor)": kapanır; 60 gün sonra hâlâ yayındaysa ya da fiyat %10 düşerse bir kez geri gelir (huni_bakim 1c). "Ne oldu? → Emlakçı istemiyor" da aynı kurala bağlandı (eskiden kalıcıydı).
- Site adı: sahibinden'in "Belirtilmemiş" değeri site adı sayılmaz (tetikleyici trg_site_adi; 71 kayıt temizlendi). Site yoksa kart ve mesajlar mahalle + m² kullanır ("Şerifali'deki 140 m² 3+1 ilanınız").
- Eski sonuç kutusu: ARA'dan sonra sonuçsuz kapanmaz; "Arandı (sonuç girilmedi)" kaydı yok. Kapat → "Açmadı" (kaydedilir) ya da "Aramadım, kapat".
- Veritabanı (01.12 gece): ilan yaşı ilan tarihinden canlı hesaplanır (trg_ilan_yasi + gece görevi ilan-yasi); "İşi ver" ekibe geçen işte "Özkan'da" durumunu sıfırlar.

## 02.12.2026 · s2026.12.02c · etiket `s2026.12.02c`
- RE/MAX danışman telefonları: eklenti v4.11.0 (remax.js) Pazaryeri kayıtlarındaki telefon/GSM alanlarını 'Contact' olarak gönderir; ingest_remax bunları private.remax_danisman'a yazar; emsal satırında danışman telefonu önce buradan, yoksa CRM rehberinden. Özkan Gün (agent 33676) eklendi; kendi satışlarında "(sen)". Yedek: fizbot-crm-eklenti\remax.v4.10.1.yedek.js, manifest.v4.10.1.yedek.json.

## 02.12.2026 · s2026.12.02b · "Kontrol gerekli" uyarısı motorun kendi rakamını gösterir

## 02.12.2026 · s2026.12.02a · etiket `s2026.12.02a`
- Kart: "İlanı aç" + ilan no başlığın hemen altında; ilan kalktıysa kırmızı "Yayında değil".
- Değerleme: konum dayanağı — 400 m çevredeki benzer ilanların (aynı işlem türü, büyüklük ±%30–40, yaş ±10) m² ilan medyanı × 0,94 (satış) / 0,96 (kira); oran aynı sitede emsali olan 82 satılık / 110 kiralık ilanda ölçüldü (IQR ≈ ±%7). Ağırlık: aynı site emsali %25, eş segment/mahalle %50, zayıf emsal (ilçe, kira çarpanı) %85, emsal yoksa %100. Sonuç: açık 163 işte değersiz 20→0, Fizbot'tan %30+ sapan 20→8, aynı site emsalli olanlar ort. %3,8 oynadı.
- "Kontrol gerekli": emsal zayıf ve Fizbot'la %25+ fark → kartta Önerilen yerine "Kontrol gerekli: bizim X · Fizbot Y".
- "Sence kaç?" (yalnız Özkan): girilen değer o ilanda geçerli; 250 m içindeki benzer ilanlara düzeltme oranı olarak uygulanır (private.ozkan_deger, public.reos_deger_yaz).
- Tek değer kutusu: ilan ekranındaki eski "Değer hesabı (m²)", "Özkan'ın kuralı", "Bizim önerilen fiyat", eski emsal tablosu kaldırıldı; kartla aynı kutu. Fizbot ayrı satırda.
- Emsal satırında kullanım durumu (Boş / Kiracılı / Mülk Sahibi) başta, kalın; dayanakta "400 m çevredeki N benzer ilan" satırı.

## 01.12.2026 · s2026.12.01o · etiket `s2026.12.01o`
- Haftalık performans (☰ Menü, herkes): Pazartesi–Pazar; kişi başı yeni iş, temas edilen ilan, mesaj, arama, cevap, Özkan'a devir, kayıp, cevap oranı; geçen haftaya göre ▲▼. Altta ekip toplamı son 6 hafta. Veritabanı: public.reos_haftalik (interactions + pipeline_history; atama/sistem kayıtları hariç).

## 01.12.2026 · s2026.12.01n · etiket `s2026.12.01n`
- Ekran sadeleştirme: İşler'de Satılık / Kiralık sekmesi (ikisi de varsa). Dayanak satırı kısa: yalnız muhtemel aralık + güven; kural, emsal sayısı ve uyarıların tamamı "ayrıntı ▾"da. "Kontrol et" uyarısı tek kısa turuncu satır (+N, ayrıntıda).
- Sayfa yenilenince İşler'de seçili sekme/kişi/Satılık-Kiralık ve kaydırma yeri korunur. (Üst başlık ve alt menü zaten sabit.)

## 01.12.2026 · s2026.12.01m · etiket `s2026.12.01m`
- Mesajlar (☰ Menü, herkes): ekipten birine yaz; bildirimi açıksa telefonuna bildirim düşer, kapalıysa REOS'u açınca Menü düğmesinde kırmızı sayı görür. Gelen / gönderilen (okudu mu) listesi, "Cevap yaz". Arzu ve Sevilay "REOS için öneri / hata" ile Özkan'a geri bildirim yollar; Özkan'da "Geri bildirim iste" hazır metni. Kime listesinde kimin bildirimi kapalı yazıyor.
- Kartta "Özkan'a sor" (ekip) / "Arzu'ya yaz" (Özkan) düğmesi: ilan başlığıyla mesaj ekranını açar.
- Veritabanı: private.ic_mesaj, public.reos_mesaj_gonder / reos_mesajlarim / reos_mesaj_okundu.

## 01.12.2026 · s2026.12.01l · etiket `s2026.12.01l`
- Telefon turu: en üstte "Otomatik tur" kutusu. Eklentinin (v4.10.1) günlük arka plan turu ekipteki numarasız işlere ek olarak artık yakın bölgenin puanlı, hiç açılmamış FSBO adaylarını da okur (en çok 60; toplam günde ≤200). "Turu şimdi başlat" düğmesi turu hemen arka planda başlatır (#crm-telefon-N). Elle tek tek açma aşağıda.
- Veritabanı: public.sb_tel_kuyrugu adayları da verir (yedek: fn_backup 'telkuyruk_once').

## 01.12.2026 · s2026.12.01k · etiket `s2026.12.01k`
- Kartta "Bu ilana uyan N alıcı var" kutusu (bütçe, bölge, oda uyan aktif alıcılar; uyum ≥70) ve "Alıcımız var / Kiracımız var" mesajını kopyala düğmesi. Özkan alıcı adlarını, bütçesini ve uyum puanını görür; ekip yalnız sayıyı. Veritabanı: private.alici_l (20 saat önbellek, private.alici_esles), private.is_kart 'alici_sayi'.
- Değerleme kaynağında "kira karşılığı ~X (N ay; mahallede M)" ve satış–kira çapraz kontrol uyarısı (veritabanı, 01.12 gece).
- İlan bul: "Ekipte: … · null" düzeltildi.

## 01.12.2026 gece · veritabanı · TCMB endeksi
- Değerlemede eski satış/kiraları bugüne taşıyan endeks artık RE/MAX yerel çeyreklik endeks ile TCMB İstanbul KFE (satış) / YKKE (kira) aylık endeksinin ortalaması. Geçmiş testte satışta ortalama hata %32,1→%30,8, kirada ±%10 içine düşen %33→%35,5. Yeni ay: private.tcmb_endeks'e satır + private.tcmb_uygula().

## 01.12.2026 · s2026.12.01j · etiket `s2026.12.01j`
- Telefon turu yeniden: tek kart, tek düğme. "Sahibinden'de aç" ilanı hep aynı sekmede açar; eklenti okuyunca kartta büyük yazıyla "✓ Numara alındı: …" ya da "Sahibi numarasını gizlemiş"; sonra "Sonraki ilan →". Daha önce açılıp numarası gizli görülenler listeye gelmez. Hepsiemlak ilanları ayrı bölümde elle. (Eski ekranda numarası gelen satır listenin sonuna kayıyordu.)
- Veritabanı: eklentinin okuduğu numara ekipteki işe de yazılır (tetikleyici private.tel_pipeline_kopya; 88 iş kaydı dolduruldu). public.reos_tel_durum.

## 01.12.2026 · s2026.12.01i · etiket `s2026.12.01i`
- "Telefon turu" (yalnız Özkan, masaüstünde): ☰ Menü ve Ekip ekranında. Üstte FSBO numara kapsamı (yayında / numarası bilinen / bugün okunan sayfa). 1. Ekipteki telefonsuz işler, 2. yakın bölge puanlı adaylar. "Aç" → sahibinden sayfası yeni sekmede, eklenti numarayı okur, 15 sn içinde "✓ Numara geldi". Hepsiemlak ilanında eklenti okumaz: satırda elle "Telefonu ekle". Sahibinden olanlar önce. Veritabanı: public.reos_telefon_turu.

## 01.12.2026 · s2026.12.01h · etiket `s2026.12.01h`
- "Özel liste" adı "Özel görev" oldu; menü ve Ekip düğmesi "Özel görev ver".
- Değerleme v4c (veritabanı): kiralık da emsal halkasıyla (RE/MAX gerçekleşen kiralamalar, kira endeksi); emsaller ara kata çekilir; büyüklük düzeltmesi (küçük daire m² başına pahalı); yaş farkı yılda %2 yıpranma (Büyükduman, ilk 3 yıl yok, en çok ±%15); eşyalı kira emsali %15 düşülür; ilçe segmenti (mahalle seviyesi farkıyla düzeltilmiş benzer siteler); emsal yetmezse mahalle kira çarpanı. Geçmiş test: satış 210/215 rakam, hata %17,1; kira 197/200, hata %14,3. Kılavuz güncellendi.

## 01.12.2026 · s2026.12.01g · etiket `s2026.12.01g`
- Telefonu olan her kartta "Sahip: ad · numara" satırı (ad CRM'den ya da ilandan). ARA yoksa ARA + WhatsApp; ilan kalkmışsa hazır "Sattınız mı, ara mı verdiniz?" mesajı. (Kalkmış ilanlarda telefon görünmüyordu: hata.)
- Değerleme aralığı önerilenin ±%5'i. Emsaller dağınıksa (üst/alt > 1,35) güven bir kademe düşer, "KONTROL ET: emsaller dağınık".
- Emsal satırında ofis ve danışman (danışman CRM'de kayıtlıysa telefonu).
- B2: BUGÜN sabit sıra: cevap verenler → Özel liste → takibi gelenler (en çok geciken önce) → yeni işler (satıcı A+ → C, telefonu olan önce). Kişi başı en çok 20; fazlası BEKLEYEN'de.
- "Kampanya" adı "Özel liste" oldu. Kılavuz güncellendi.

## 01.12.2026 · s2026.12.01f · etiket `s2026.12.01f`
- "Liste ver" (Özkan): ☰ Menü ve Ekip ekranında. Kime + Satılık/Kiralık + ilçe + mahalle (ekipte kaydı olmayan ilan sayısıyla) + fiyat + oda + adet + kampanya adı → önizleme (önerilen fiyat, satıcı derecesi, telefon, puan; C dereceli işaretsiz) → "N ilanı X'e ver". Verilen işler kişinin İşlerim ekranında "Kampanya: …" etiketiyle en üstte; bildirim + hazır WhatsApp mesajı. Seçilen filtre sayfa yenilenince korunur.
- Otomatik doldurma KAPALI (Liste ver ekranından açılıp kapanır). Ekipte kaydı olan ya da "Bırak" ile kapatılan ilan listeye gelmez.
- Kampanya ayrı alan (pipeline.kampanya); Arzu'nun 15 Palmiye işi taşındı. Liste sırası: cevap verenler → kampanya → diğerleri.
- Yayın öncesi test sayfası: /reos/test.html (ekip kullanmaz).

## 01.12.2026 · s2026.12.01e · etiket `s2026.12.01e`
- Kullanım kılavuzu baştan yazıldı: ekran ekran, kart satır satır, temas kuralları, Ne oldu? ve Bırak, bildirim açma, değerleme (Özkan için).

## 01.12.2026 · s2026.12.01d · etiket `s2026.12.01d`
- Menü sırası: "Kişinin gözüyle bak" bölümü "Hesap"tan önce. Emsal tablosundaki "column reference e is ambiguous" hatası düzeltildi (veritabanı).

## 01.12.2026 · s2026.12.01c · etiket `s2026.12.01c`
- Her kartta "Bırak" düğmesi (Özkan 01.12): Fiyat olmaz (fiyat %10+ düşerse bir kez geri gelir) · Sahibi ters (kalıcı; aynı telefon/ev bir daha gelmez) · Bize uygun değil (kalıcı) · İlan kalktı. Kapanmış kartta Özkan için "Geri aç". Kılavuza eklendi.
- Veritabanı: pipeline.birak / birak_fiyat; private.birakilmis_ev; is_gecis, yeni_isler, huni_bakim güncellendi (yedek tag 'birak_once_20261201').

## 01.12.2026 · s2026.12.01b · etiket `s2026.12.01b`
- Değerleme v4 (veritabanı, ekran kodu değişmeden): öneri gerçekleşen RE/MAX satışlarından, emsal halkası aynı site → eş segment (aynı/komşu mahalle, site/yaş/oda/net m²) → mahalle segmenti. Net m² esas. "Dayanak" satırında muhtemel işlem aralığı, kural, emsal sayısı, güven; Fizbot ya da ilanla fark %20'yi geçerse "KONTROL ET". Emsal yetmezse "GÜVEN DÜŞÜK", tek rakam yok. Fizbot öneriye karıştırılmıyor. Satıcı derecesi aynı kaynaktan.
- Kişinin gözüyle bak: ☰ Menü → "Arzu'nun ekranı" / "Sevilay'ın ekranı". Üst bant kırmızı olur, o kişinin ekranı birebir görünür; kayıt, atama, mesaj ve bildirim kapalı. "Kendi ekranıma dön" ile çıkılır. Sunucu bu başlığı yalnız Özkan'ın hesabından kabul eder.
- Menüden "sahibinden Pro testi" kaldırıldı.

## 01.12.2026 · s2026.12.01a · etiket `s2026.12.01a`
- Temas döngüsü (Özkan 01.12): ilk adımda ARA ya da WhatsApp serbest; bir işte en fazla 2 arama + 2 mesaj; cevapsız mesajdan sonra ARA; aralar 48 saat, son adım 1 hafta; döngü 30 gün, sonra tek arama, açmazsa uyku. WhatsApp 10:00–20:00. Telefonsuz ilanda 2 sahibinden mesajı.
- Yeni mesaj metinleri: rakam yok ("gerçekleşen satışları tapu verileriyle takip ediyoruz"); son mesaj özeti teklif eder, göndermez.
- Türkçe ek düzeltmesi: "RE/MAX DEHA'da" (önceden "DEHA'de").
- Koyu temada ARA düğmesi ve renkli çiplerin kontrastı düzeltildi. Kılavuz yeni kurallarla güncellendi.

## 30.11.2026 · s2026.11.30c · etiket `s2026.11.30c`
- Önce ARA: telefonu olan yeni işte tek düğme ARA; WhatsApp mesajı yok. Açmazsa "Ulaşamadım" → sistem tek mesajı ("aradım, ulaşamadım") açar. Her ilana en fazla 1 WhatsApp (veritabanında kilitli).
- Yayından kalkmış ilan: kartta uyarı, "İlanı aç" gizli; telefon varsa tek arama ("sattınız mı, ara mı verdiniz?"), "Satamadı, ara verdi → Özkan" sonucu ve bildirim; telefon yoksa arşiv.
- Aynı ev yeniden yayına çıkarsa iş kendiliğinden geri açılır.

## 30.11.2026 · s2026.11.30b · etiket `s2026.11.30b`
- Okunabilirlik: iPhone koyu temada kart zeminleri açık, yazı açık renk kalıyordu (fiyat satırı görünmüyordu). Kart renkleri temaya bağlandı; yazılar en az 13–14 px; soluklaştırma (opacity) kaldırıldı.
- RE/MAX satış listesi ekipte herkese açık (Sevilay dahil).
- sahibinden mesaj akışında çift "Mesajı kopyala" düğmesi kaldırıldı.

## 30.11.2026 · s2026.11.30a · etiket `s2026.11.30a`
- Kartta hazır mesaj yeniden görünür: mesaj kutusu + "Mesajı kopyala" + "Numarayı kopyala" + WhatsApp'ta gönder.
- Telefonu olmayan kartta "Telefonu ekle" kutusu.
- "Ne oldu?" tek adım: sonuçlar Ulaşamadım / Görüşmek istiyor / Özet istedi / "Müşteri getirin" / Fiyat soruyor / Düşünecek / İstemiyor / Sattı / Yanlış numara / İlan kalkmış. Kanal seçimi (telefon / WhatsApp / sahibinden). Not yazılınca sistem sonucu önerir (yeşil çerçeve).
- Sahip cevabı Özkan'a geçince telefonuna bildirim gider.
- Kartta "Satma baskısı" uyarısı; Özkan'ın kartında uyan alıcılar (bilgi için).
- "Dayanak: N satış"a dokununca RE/MAX gerçekleşen satışlar tek tek açılır (Özkan ve Arzu).
- "Müşteri getirin" diyen sahip: Özkan'ın sıradaki adımı tanışma görüşmesi (kırmızı çizgi, en düşük fiyat, takvim).
- Veritabanında fonksiyon geçmişi otomatik tutuluyor (db/README.md).

## Öncesi
- 29.11 s2026.11.29a: İşler araması yazarken yenilenmiyor; Enter / Ara ile arar.
- 27.11 s2026.11.27d: İş akışı v3 (İşlerim / Ekip, durumlar, atama kuralı). Ayrıntı: proje belgesi claude/is-akisi-v3.md.
- Daha eskisi: `git log`.
