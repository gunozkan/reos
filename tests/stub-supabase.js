/* Test için sahte Supabase istemcisi: ağ yok, cevaplar tests/fixtures.js'ten (window.__FIX).
   Yazan çağrılar (reos_is, reos_ata, reos_kaydet…) yalnız window.__CAGRI'ya kaydedilir; hiçbir şey veritabanına gitmez. */
(function(){
  window.__CAGRI = [];
  var F = function(){ return window.__FIX || {}; };
  function rpc(name, args){
    window.__CAGRI.push({name: name, args: args || {}});
    var f = F(), d = null;
    if (name === 'reos_ben') d = f.ben[window.__KIM || 'ozkan'];
    else if (name === 'reos_islerim') {
      var p = (args && args.p) || {}, kim = window.__KIM === 'uye' ? f.ben.uye.ad : null;
      var rows = f.rows.filter(function(r){ return (!kim || r.sahip === kim) && (!p.ara || String(r.no) === String(p.ara)); });
      d = {rol: window.__KIM === 'uye' ? 'uye' : 'ozkan', sekme: p.sekme || 'bugun', say: {bugun: rows.length, bekleyen: 0, biten: 0}, rows: rows};
    }
    else if (name === 'reos_fiyatlar') { d = {}; ((args && args.p_ids) || []).forEach(function(id){ if (f.fiyatlar[id]) d[id] = f.fiyatlar[id]; }); }
    else if (name === 'reos_gecmis') d = f.gecmis[args.p_id] || null;
    else if (name === 'reos_ata') d = {ok: true, kim: args.p_kime, yeniden: false};
    else if (name === 'reos_is' && (args.p || {}).olay === 'ozet') d = {ok: true, tel: '05321112233', metin: 'Merhaba, kısa özet şöyle:\n• Mahallede şu an 132 satılık 3+1 ilanı var.\nBu tabloyu Özkan Bey 15 dakikada yüz yüze anlatıyor. Bugün ya da yarın size uygun bir saat var mı?', kart: {durum: 'liderde', durum_ad: 'Özkan\'da'}};
    else if (name === 'reos_is') d = (args.p || {}).olay === 'sahibinden_mesaj' ? {ok: true, sonraki: {ad: 'Uyuyor'}, takip: '2027-04-03', kart: {durum: 'beklemede', durum_ad: 'Beklemeye alındı', takip: '2027-04-03'}} : {ok: true};
    else if (name === 'reos_veri_durum') {   /* 24.12b: üç kaynak ayrı; istek sonrası eklenti 2 saattir görülmedi (bilgisayar kapalı) */
      var now = Date.now(), ist = (window.__CAGRI || []).filter(function(c){ return c.name === 'reos_veri_iste'; }).map(function(c){ return c.args.p.tur; });
      var z = function(ms){ return new Date(now - ms).toISOString(); }, bitti = {id: 1, tur: 'ilan', durum: 'bitti', istendi: z(3600000), durum_at: z(3000000), mesaj: 'Fizbot: tamam (33.258 ilan) · RE/MAX: tamam: 120 kayıt'};
      var yeni = function(k){ return ist.indexOf(k) >= 0 ? {id: 2, tur: k, durum: k === 'whatsapp' ? 'acildi' : 'istendi', istendi: z(0), durum_at: z(0), mesaj: null} : null; };
      d = {simdi: z(0), fizbot: z(3 * 3600000), remax: '2026-12-21T05:51:48Z', whatsapp: '2026-12-21T06:01:00Z', nabiz: z(2 * 3600000), surum: '4.15.0',
        istekler: {fizbot: yeni('fizbot') || bitti, remax: yeni('remax') || bitti, whatsapp: yeni('whatsapp')}};
    }
    else if (name === 'reos_veri_iste') d = {ok: true, id: 2, durum: 'istendi'};
    else if (name === 'reos_ilan_kalkmis') d = {ok: true};
    else if (name === 'reos_mesaj_gonder') d = {ok: true, kime: (args.p || {}).kime, id: 99};
    else if (name === 'reos_ilan_ata') d = window.__KIM === 'uye' && args.p_kime !== 'Sevilay' ? {ok: false, neden: 'İşi yalnız Özkan dağıtabilir'} : {ok: true, kim: args.p_kime, id: 'H9999', yeni: true};
    else d = (f.diger || {})[name] || null;
    return Promise.resolve({data: d, error: null});
  }
  var ses = {access_token: 'test', user: {id: 'test', email: 'test@test'}};
  window.supabase = {createClient: function(){ return {
    rpc: rpc,
    functions: {invoke: function(n, o){ window.__CAGRI.push({name: 'fn:' + n, args: (o || {}).body || {}}); return Promise.resolve({data: {ok: true}}); }},
    auth: {getSession: function(){ return Promise.resolve({data: {session: ses}}); },
           onAuthStateChange: function(){ return {data: {subscription: {unsubscribe: function(){}}}}; },
           signOut: function(){ return Promise.resolve({}); }},
    from: function(){ var q = {select: function(){ return q; }, eq: function(){ return q; }, order: function(){ return q; }, limit: function(){ return Promise.resolve({data: [], error: null}); }, then: function(r){ return Promise.resolve({data: [], error: null}).then(r); }}; return q; }
  }; }};
})();
