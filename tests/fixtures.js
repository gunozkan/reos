/* Test örnekleri: gerçek veriden değil, bilerek zor durumlar (kişi adları uydurma). Yeni bir hata türü bulunduğunda buraya bir örnek eklenir. */
window.__FIX = {
  ben: {
    ozkan: {ad:'Özkan', rol:'ozkan', rol2:'ozkan', ofis:'RE/MAX DEHA', ekip_rol:'lider', ekip:[{ad:'Özkan', rol:'lider'}, {ad:'Sevilay', rol:'asistan'}, {ad:'Arzu', rol:'danisman'}]},
    uye:   {ad:'Sevilay', rol:'uye', rol2:'uye', ofis:'RE/MAX DEHA', ekip_rol:'asistan', ekip:[{ad:'Özkan', rol:'lider'}, {ad:'Sevilay', rol:'asistan'}, {ad:'Arzu', rol:'danisman'}]}
  },
  rows: [
    /* T1: ekipteki iş Özkan'ı bekliyor; site "Belirtilmemiş"; baskı metni virgüllü; sahip_dedi "Sahip" ile başlıyor */
    {id:'T1', no:'1000000001', durum:'liderde', durum_ad:'Özkan\'da', beklenen:'Özkan', sahip:'Sevilay', sonraki:{ad:'Özkan: ara, tanışma görüşmesi iste', kod:'lider_ara'},
     takip:'2026-11-30', gecikme:2, deneme:1, mahalle:'Şerifali Mahallesi', site:'Belirtilmemiş', oda:'3+1', m2:140, tur:'Satılık', fiyat:11750000, ilk_fiyat:12950000, gun:20,
     tel:'05300000001', ad:'Murat N.', ilan_sahibi:'Murat N.', yayinda:true, url:'https://www.sahibinden.com/ilan/test-1000000001/detay',
     baski:'Satma baskısı: 29.11\'de fiyat indirdi (12,000,000 → 11,750,000)', sahip_dedi:'Sahip (WhatsApp, Sevilay\'a): "Müşteri varsa değerlendiririm."', kanal:'mesaj', mesaj_serbest:true, alici_sayi:0},
    /* T2: adı olmayan MS; fiyat farkı %47 → "Değer verilemedi" */
    {id:'T2', no:'1000000002', durum:'temas', durum_ad:'Temas edildi', beklenen:'Arzu', sahip:'Arzu', sonraki:{ad:'ARA', kod:'ara'},
     takip:'2026-12-01', gecikme:1, deneme:1, mahalle:'Şerifali Mahallesi', site:'Sarissa Sitesi', oda:'1+1', m2:170, tur:'Satılık', fiyat:9500000, ilk_fiyat:8500000, gun:38,
     tel:'05300000002', ad:null, ilan_sahibi:null, yayinda:true, url:'https://www.sahibinden.com/ilan/test-1000000002/detay', kanal:'whatsapp', mesaj_serbest:false, alici_sayi:0},
    /* T3: pasif ilan; emsal/Fizbot çelişkisi (kontrol) */
    {id:'T3', no:'1000000003', durum:'temas', durum_ad:'Temas edildi', beklenen:'Arzu', sahip:'Arzu', sonraki:{ad:'ARA', kod:'ara'},
     takip:'2026-12-04', gecikme:-2, deneme:2, mahalle:'Küçükbakkalköy Mahallesi', site:null, oda:'3+1', m2:125, tur:'Satılık', fiyat:13900000, gun:63,
     tel:'05300000003', ad:'Ayşe K.', yayinda:false, url:'https://www.sahibinden.com/ilan/test-1000000003/detay', kanal:'arama', mesaj_serbest:true, alici_sayi:0},
    /* T4: MS cevap verdi; güven düşük → "zayıf emsal" */
    {id:'T4', no:'1000000004', durum:'cevap', durum_ad:'Cevap geldi', beklenen:'Sevilay', sahip:'Sevilay', sonraki:{ad:'Ne dediğini işaretle', kod:'isaretle'},
     takip:'2026-12-02', gecikme:0, deneme:3, mahalle:'Site Mahallesi', site:'', oda:'2+1', m2:85, tur:'Satılık', fiyat:6200000, gun:12,
     tel:'05300000004', ad:'Yeşim Ö.', yayinda:true, url:'https://www.sahibinden.com/ilan/test-1000000004/detay', kanal:'whatsapp', mesaj_serbest:true, alici_sayi:0},
    /* T5 (04.12): gerçek biçimli iş no (H0061 → "İş 61"), aktif ilan, takipte */
    {id:'H0061', no:'1000000005', durum:'temas', durum_ad:'Temas edildi', beklenen:'Sevilay', sahip:'Sevilay', sonraki:{ad:'Ara', kod:'ara'},
     takip:'2026-12-04', gecikme:0, deneme:1, mahalle:'Yenişehir Mahallesi', site:'', oda:'3+1', m2:118, tur:'Satılık', fiyat:14900000, gun:44,
     tel:'05300000005', ad:'Test K.', yayinda:true, url:'https://www.sahibinden.com/ilan/test-1000000005/detay', kanal:'mesaj', mesaj_serbest:true, alici_sayi:0},
    /* T6 (04.12 İş 83): telefon gizli, ikinci sahibinden mesajından sonra kural gereği beklemeye geçer → kart nereye gittiğini söylemeli */
    {id:'H0083', no:'1000000006', durum:'temas', durum_ad:'Temas edildi', beklenen:'Sevilay', sahip:'Sevilay', sonraki:{ad:'Telefon gizli: sahibinden\'den kısa bir hatırlatma mesajı gönder', kod:'sahibinden'},
     takip:'2026-12-04', gecikme:0, deneme:1, mahalle:'Yenişehir Mahallesi', site:'', oda:'3+1', m2:120, tur:'Satılık', fiyat:12500000, gun:30, tel_gizli:true,
     yayinda:true, url:'https://www.sahibinden.com/ilan/test-1000000006/detay', kanal:'sahibinden', alici_sayi:0}
  ],
  fiyatlar: {
    T1: {v4:true, fid:'9001', kira:false, aktif:true, eksik:[], fiyat:11750000, ilk_fiyat:12950000, oneri:10930000, motor:10930000, guven:'orta', emsal_n:3, kontrol:false, ozkan:null, fizbot:null, kalkti:false,
         baz:'muhtemel işlem aralığı 10,4 M–11,5 M · eş segment · 3 emsal · güven orta'},
    T2: {v4:true, fid:'9002', kira:false, aktif:true, eksik:[], fiyat:9500000, ilk_fiyat:8500000, oneri:13950000, motor:13950000, guven:'orta', emsal_n:6, kontrol:false, ozkan:null, fizbot:null, kalkti:false,
         baz:'muhtemel işlem aralığı 13,25 M–14,65 M · 400 m çevredeki 52 benzer ilan · 6 emsal · güven orta · KONTROL ET: ilan fiyatı 9,5 M (fark %47)'},
    T3: {v4:true, fid:'9003', kira:false, aktif:false, eksik:[], fiyat:13900000, oneri:13400000, motor:13400000, guven:'orta', emsal_n:3, kontrol:true, ozkan:null, fizbot:10873250, kalkti:true,
         baz:'muhtemel işlem aralığı 12,75 M–14,05 M · 3 emsal · güven orta · KONTROL ET: Fizbot 10,87 M diyor (fark %23)'},
    T4: {v4:true, fid:'9004', kira:false, aktif:true, eksik:[], fiyat:6200000, oneri:6000000, motor:6000000, guven:'düşük', emsal_n:2, kontrol:false, ozkan:null, fizbot:null, kalkti:false,
         baz:'muhtemel işlem aralığı 5,7 M–6,3 M · ilçe segmenti · 2 emsal · güven düşük'}
  },
  gecmis: {
    /* T1: aynı olay hem temas kaydında hem aşama kaydında → Tarihçe'de bir kez */
    T1: {id:'T1', kim:'Sevilay', ai:'Durum: olumlu. Öneri: Özkan bugün arasın.', ai_at:'2026-11-30T10:00:00Z', atandi_at:null,
         olaylar:[{t:'24.11 14:03', ts:'2026-11-24T11:03:17Z', kim:'Sevilay', kanal:'mesaj', not:'Sevilay ilk mesajı gönderdi (sahibinden)'}],
         asamalar:[{t:'29.11 16:59', ts:'2026-11-29T13:59:06Z', kim:'Sevilay', den:'cevap', e:'liderde', not:'olumlu'},
                   {t:'29.11 15:57', ts:'2026-11-29T12:57:14Z', kim:'Sevilay', den:'temas', e:'cevap', not:'cevap: Müşteri varsa değerlendiririm'},
                   {t:'24.11 14:03', ts:'2026-11-24T11:03:17Z', kim:'Sevilay', den:null, e:'Temas', not:'Sevilay ilk mesajı gönderdi (sahibinden)'}],
         notlar:'NOTLAR_GOSTERILMEMELI'},
    /* T2: öneri atamadan önce yazılmış → gösterilmez */
    T2: {id:'T2', kim:'Arzu', ai:'ESKI_ONERI_GOSTERILMEMELI', ai_at:'2026-11-25T10:00:00Z', atandi_at:'2026-12-01T11:27:37Z', olaylar:[], asamalar:[{t:'01.12 14:27', ts:'2026-12-01T11:27:37Z', kim:'Özkan', den:'Temas', e:'Temas', not:'Atama: Sevilay → Arzu'}]},
    T3: {id:'T3', kim:'Arzu', olaylar:[], asamalar:[]},
    T4: {id:'T4', kim:'Sevilay', olaylar:[], asamalar:[]}
  },
  /* 03.12: ekipte işi olmayan ilan (İlan bul → elle atama) */
  diger: {
    /* 16.12: Bugün ekranı */
    reos_bugun: {simdi: '16.12 09:10', tazelik: {fizbot: '16.12 08:25', aktif: 32972}, huni: {Aday: 12, Temas: 5, 'Görüşme': 2, Yetki: 1},
      piyasa: {baslik: 'Piyasa (çalışma bölgen)', son_esitleme: '16.12 08:25', bayat: false, aktif: 3100, yeni: 120, yeni_fsbo: 18, kalkan: 90, dusen: 40, bolge: {yeni: 14, kalkan: 9, dusen: 6, aktif: 640}},
      olaylar: [['16.12.2026', 'yeni_fsbo', 'X1', 'Barbaros 3+1 140 m²', '', '14500000', 'FSBO', '', '', '', '', '', 'https://www.sahibinden.com/ilan/test-1000000077/detay', '']],
      devral: [{id: 'H0061', ad: 'Murat N.', baslik: 'Yenişehir 3+1', cevap: 'olumlu', tel: '05301112233', fiyat: 11750000, not: 'Görüşmek istiyor'}],
      takip: [], gorevler: [{id: 'G0101', tarih: '2026-12-16', saat: '', durum: 'Açık', ad: 'Örnek Alıcı', is: 'Gösterim sonrası ara', not: '', tel: '05321234567'}]},
    reos_bugun_kalem: {gelen: {web_acik: 1, web_yeni: 0, site_wa: 2, mesaj: 1}, yapilan_bugun: 0, kalemler: [
      {id: 11, tur: 'ara', baslik: 'Şerifali 3+1 FSBO, fiyatı %6 düştü', kisi: 'Ayşe K.', tel: '05329998877', kaynak: 'gunun_ozeti', durum: 'bekliyor', gun: '2026-12-16', eski: false},
      {id: 12, tur: 'mesaj', baslik: 'Gösterimden 4 gün sonra takip', kisi: 'Kemal Y.', tel: '05051112233', metin: 'Merhaba Kemal Bey, geçen hafta gördüğümüz Barbaros dairesi hakkında düşünceniz oluştu mu?', kaynak: 'gunun_ozeti', durum: 'bekliyor', gun: '2026-12-16', eski: false},
      {id: 13, tur: 'paylas', baslik: 'Haftalık paket: Barbaros son 3 ay', kanal: 'google', metin: 'Barbaros\'ta son 3 ayda satılan evlerin ortanca m² fiyatı...', kaynak: 'haftalik_paket', durum: 'bekliyor', gun: '2026-12-14', eski: true},
      {id: 14, tur: 'mesaj', baslik: 'Teşekkür', kisi: 'Örnek K.', tel: '05055556677', metin: 'Çok teşekkürler.', kaynak: 'gunun_ozeti', durum: 'yapildi', gun: '2026-12-16', eski: false},
      {id: 15, tur: 'paylas', baslik: 'Reels: ilan fiyatı başka', kanal: 'meta', metin: 'Komşunuzun evini kaça ilana koyduğunu biliyorsunuz.', kaynak: 'haftalik_paket', durum: 'bekliyor', gun: '2026-12-16', eski: false,
        oto: [{kanal: 'ig_reels', durum: 'taslak'}, {kanal: 'ig_story', durum: 'taslak'}, {kanal: 'fb_reels', durum: 'taslak'}]}]},
    /* 24.12: Bölgem + portföy motoru */
    reos_hamleler: {hamleler: [
      {anahtar: 'ilan-1', motor_tur: 'fsbo_satilik', tur: 'Satılık', cins: 'Daire', mahalle: 'Mehmet Akif', oda: '2+1', m2: 90, fiyat: 8100000, ilk_fiyat: 8250000, tel: '05300000021', ad: 'Deneme A.', acilis: 'Merhaba Deneme Bey, ben Özkan Gün, RE/MAX DEHA\'dan. Özel açılış cümlesi.', mesaj: 'Merhaba Deneme Bey, ben Özkan Gün, RE/MAX DEHA\'dan. İlana özel mesaj. Bu hafta hangi gün uygun?', aci: 'sunum', neden: ['fiyatı %1,8 düştü', 'boş'], arama: 0, durum: null, url: 'https://www.sahibinden.com/ilan/test-1000000121/detay'},
      {anahtar: 'ilan-2', motor_tur: 'fsbo_kiralik', tur: 'Kiralık', cins: 'Daire', mahalle: 'Şerifali', site: 'Sarissa', oda: '1+1', m2: 79, fiyat: 49000, benim: 6, neden: ['bu sitede 6 işlemin var', 'telefonu ilanda'], arama: 0, durum: null, url: 'https://www.sahibinden.com/ilan/test-1000000122/detay'},
      {anahtar: 'kira-1', motor_tur: 'kira_yili', tur: 'Kira yılı', mahalle: 'Atatürk', site: 'Gardenya 2', oda: '1+1', tel: '05300000023', ad: 'Deneme M.', ay: 2, neden: ['kiraya sen verdin'], arama: 0, durum: null},
      {anahtar: 'ilan-4', motor_tur: 'fsbo_satilik', tur: 'Satılık', cins: 'Ofis & Büro', mahalle: 'Esenşehir', m2: 350, fiyat: 44500000, tel: '05300000024', neden: ['306 gündür yayında'], arama: 1, durum: 'takip', url: 'https://www.sahibinden.com/ilan/test-1000000124/detay'}]},
    reos_hamle_sonuc: {ok: true, durum: 'takip', tekrar: '2026-12-26'},
    reos_bolge: {at: '2026-12-24T09:09:00Z', hafta: {arama: 4, gorusme: 1, yetki: 0}, mahalleler: [
      {ilce: 'Ümraniye', mahalle: 'Şerifali', grup: 'Şerifali bölgesi', halka: 1, notu: null, tip: 'konut', satilik: 98, fsbo: 4, satis12: 13, benim: 9, aday: 5},
      {ilce: 'Ümraniye', mahalle: 'Şerifali', grup: 'Şerifali bölgesi', halka: 1, notu: null, tip: 'ticari', satilik: 44, fsbo: 0, satis12: 1, benim: 0, aday: 4},
      {ilce: 'Ataşehir', mahalle: 'Atatürk', grup: 'Ataşehir', halka: 1, notu: null, tip: 'konut', satilik: 289, fsbo: 12, satis12: 29, benim: 14, aday: 9}]},
    reos_bolge_mahalle: {ok: true, satilik: 98, kiralik: 57, fsbo: 4, fsbo_kira: 3, eski90: 33, kalkan30: 44, satis12: 13, kira12: 17, satis_m2: 90900, kira_m2: 430, benim: 9, turler: [], hamleler: [],
      siteler: [{ad: 'Sarissa', sat: 14, kir: 11, fs: 1, gs: 4, m2: 95300, benim: 6}, {ad: 'Lavella', sat: 8, kir: 5, fs: 1, gs: 2, m2: null, benim: 0}]},
    reos_para: {isler: [
      {id: 1, baslik: 'Tech Plaza takası', kisi: 'Barış G.', tel: '05320000001', adim: 'Tech Plaza gösterimi 10:30', tarih: '2026-12-16', gecikme: 0, durum_notu: 'Takas + nakit. Karşı taraf plazayı beğendi.', link: 'https://www.sahibinden.com/1000000099'},
      {id: 2, baslik: 'Kayışdağı plaza · Ekber N.', tel: '05320000002', adim: 'Banka cevabını sor', tarih: '2026-12-14', gecikme: 2, durum_notu: '', link: null},
      {id: 3, baslik: 'Kayışdağı plaza · kiracılar', tel: null, adim: 'Yazılı niyet topla', tarih: null, gecikme: null, durum_notu: null, link: null}]},
    reos_para_kaydet: {ok: true},
    reos_paylas: {ok: true, kanal: 3},
    reos_bugun_isaretle: {ok: true},
    reos_site_wa: {rows: [{id: 1, zaman: '15.12 21:04', tel: '05327776655', ad: 'Selin A.', konu: 'abone', sayfa: '/piyasa-notlari/', metin: 'Merhaba, Piyasa Notları\'na abone olmak istiyorum', kisi: null, tanidik: false},
      {id: 2, zaman: '16.12 08:40', tel: '05321231231', ad: 'Hakan T.', konu: 'degerleme', sayfa: '/', metin: 'Şerifali\'de evimi satmayı düşünüyorum', kisi: 'K0301', tanidik: true}]},
    reos_ara: {n: 1, rows: [{no: '1000000088', ilce: 'Kadıköy', mahalle: 'Göztepe', oda: '3+1', brut: 130, fiyat: 19500000, gun: 12, fsbo: true, kullanim: 'Boş', fid: 'FZ8', url: 'https://www.sahibinden.com/ilan/test-1000000088/detay', tel: '05330001122', deg: {oneri: 18900000, yorum: 'Fiyat makul.', kaynak: 'test'}}]},
    /* 04.12: iş bazında mesajlar */
    reos_is_mesaj_sayi: {H0061: {n: 2, yeni: 1}},
    reos_is_mesajlar: {ok: true, sahip: 'Sevilay', rows: [
      {id: 1, kimden: 'Sevilay', kime: 'Özkan', metin: 'İş 61 · Yenişehir 3+1: MS fiyatı sordu, ne diyeyim?', zaman: '04.12 13:10', okundu: true},
      {id: 2, kimden: 'Özkan', kime: 'Sevilay', metin: 'İş 61 · Yenişehir 3+1: Ben arayacağım, sen bekle.', zaman: '04.12 13:20', okundu: false}]},
    reos_mesajlarim: {okunmamis: 1, gelen: [], giden: [], ekip: []},
    reos_web_sonuc: {ok: true, etiket: 'Görüştüm'},
    reos_web_ziyaret: {ok: true, gun: 14, ilk_kayit: '10.12.2026', talep: 1, cihaz: {mobil: 25, masaustu: 4}, gunluk: [{etiket:'12.12', ziyaretci:3, sayfa:3, wa:0, tel:0}, {etiket:'11.12', ziyaretci:14, sayfa:18, wa:0, tel:0}, {etiket:'10.12', ziyaretci:10, sayfa:12, wa:2, tel:0}, {etiket:'09.12', ziyaretci:0, sayfa:0, wa:0, tel:0}], sayfalar: [{yol:'/', n:26}, {yol:'/ticari/kayisdagi-caddesi-satilik-plaza/', n:3}, {yol:'/kadikoy-emlak-danismani/', n:1}], kaynaklar: [{kaynak:'dogrudan', n:14}, {kaynak:'linkedin', n:7}, {kaynak:'google', n:5}, {kaynak:'instagram', n:1}]},
    reos_web_talepler: {ok: true, talepler: [{gorev: 'WEB0010', at: '2026-12-09T20:47:43Z', zaman: '09.12.2026 23:47', ad: 'Deneme Talep', tel: '05300000010', ilce: 'Kadıköy', mahalle: 'Feneryolu', tip: 'Daire', oda: '2+1', m2: '', durum: 'Boş', kaynak: 'doğrudan / bilinmiyor', durum_gorev: 'Açık', bolge_disi: false, kisi: 'K0255', not: 'Web sitesinden değerleme talebi | Motor satış: ?–? TL, öneri ? (0 emsal, güven düşük)', rehber_adi: 'WEB Deneme Talep Feneryolu 2+1 MS', ilk_mesaj: "Merhaba Deneme, ben RE/MAX DEHA'dan Özkan Gün. Sitem üzerinden Feneryolu 2+1 daire için değerleme talebinizi aldım."}]},
    /* 04.12: emsal satırında RE/MAX portföy no; aynı marka başka mahalle etiketi */
    reos_emsal_liste: {ok:true, v4:true, ozet:{n:2, m2:120000, beklenen:10900000},
      rows:[{satis:9000000, tarih:'30.01.2026', site:'AYNI MARKA, başka mahalle: Galavia Test', brut:105, net:80, kat:'8', yas:8, kullanim:'Boş', ofis:'RE/MAX Beta', danisman:'Test Danışman', ilan:9600000, pazarlik:6, m2:85714, kod:'P37263828'},
            {satis:8000000, tarih:'19.09.2026', site:'Eş segment: Okyanus Sitesi', brut:85, net:68, kat:'4', yas:5, ofis:'RE/MAX X', ilan:8200000, pazarlik:2, m2:94118, kod:'P00705338'}]},
    reos_ilan_bul: {rows: [{fid:'FZ1', no:'1000000009', url:'https://www.sahibinden.com/ilan/test-1000000009/detay', durum_ilan:'Aktif', baslik:'Sahibinden Sitede Satılık 2+1',
      ilce:'Ümraniye', mahalle:'Esenevler Mahallesi', site:'Test Sitesi', oda:'2+1', m2:85, fiyat:10400000, gun:5, sahiplik:'FSBO', ilan_sahibi:'Özgür K.', kullanim:'Mülk Sahibi',
      yas:5, kat:'1', tapu:'Kat Mülkiyetli', aciklama:'Test açıklaması', detay_okundu:'true', fizbot_etiket:'Pahalı', fiyat_ozet:{}, kart:null, kural_kime:'Sevilay'}]}
  }
};
