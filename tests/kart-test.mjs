/* REOS kart testi: telefon boyutunda (375x812), ağ olmadan, sahte Supabase ile.
   Çalıştır: node tests/kart-test.mjs [index.html|test.html]   → tests/out/*.png ekran görüntüleri + PASS/FAIL listesi.
   Kurallar Özkan'ın 01–02.12 isteklerinden: yasak kelimeler, tek etiket, MS dili, Değer verilemedi, Tarihçe tekrarsız, Bırak paneli. */
import { createRequire } from 'module';
import path from 'path';
import fs from 'fs';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require(path.join(process.env.HOME, '.npm-global/lib/node_modules/playwright'))); }

const kok = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const sayfa = path.join(kok, process.argv[2] || 'index.html');
const out = path.join(kok, 'tests/out'); fs.mkdirSync(out, { recursive: true });
const stub = fs.readFileSync(path.join(kok, 'tests/stub-supabase.js'), 'utf8');
const fix = fs.readFileSync(path.join(kok, 'tests/fixtures.js'), 'utf8');

const sonuc = []; const ok = (ad, kosul, ek) => sonuc.push({ ad, ok: !!kosul, ek: kosul ? '' : (ek || '') });
const YASAK = ['Belirtilmemiş', 'SENİ BEKLİYOR', 'Sahibi:', 'Sahip:', 'Sahip dedi', 'adı kayıtlı değil', 'güven orta', 'güven yüksek', 'güven düşük', 'Kontrol et:', 'Kontrol gerekli', 'Yayında değil', 'NOTLAR_GOSTERILMEMELI', 'ESKI_ONERI_GOSTERILMEMELI', 'undefined', 'null ·', 'NaN'];

const tarayici = await chromium.launch({ executablePath: fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined });

async function ac(kim) {
  const ctx = await tarayici.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  const hatalar = [];
  p.on('pageerror', e => hatalar.push(e.message));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_|CORS policy/.test(m.text())) hatalar.push(m.text()); });
  await p.route('**/*', r => {
    const u = r.request().url();
    if (u.startsWith('file:')) return r.continue();
    if (/supabase-js|supabase\.min\.js/.test(u)) return r.fulfill({ contentType: 'application/javascript', body: stub });
    return r.abort();
  });
  await p.addInitScript(`window.__KIM = ${JSON.stringify(kim)}; try { sessionStorage.clear(); } catch(e) {}\n${fix}`);
  await p.goto('file://' + sayfa + '#isler');
  await p.waitForSelector('.card.is', { timeout: 15000 });
  await p.waitForTimeout(400);
  return { p, ctx, hatalar };
}
const kart = (p, no) => p.locator('.card.is', { hasText: 'No ' + no });
const metin = async (l) => (await l.innerText()).replace(/\s+/g, ' ');

/* ---------- Özkan ---------- */
{
  const { p, ctx, hatalar } = await ac('ozkan');
  const sayfaMetni = await p.locator('body').innerText();
  for (const y of YASAK) ok(`[Özkan] ekranda "${y}" yok`, !sayfaMetni.includes(y));
  const t1 = kart(p, '1000000001'), t1m = await metin(t1);
  ok('[T1] tek etiket "Sevilay · Özkan bekleniyor"', /Sevilay Özkan bekleniyor/.test(t1m), t1m.slice(0, 120));
  ok('[T1] başlıkta site yok, mahalle + m²', /Şerifali · 3\+1 · 140 m²/.test(t1m));
  ok('[T1] "MS: Murat N."', t1m.includes('MS: Murat N.'));
  ok('[T1] "MS dedi (WhatsApp"', t1m.includes('MS dedi (WhatsApp'));
  const t1meta = await t1.locator('details.ayrinti').evaluate(e => e.textContent);
  ok('[T1] baskı rakamı noktalı (Ayrıntı içinde)', t1meta.includes('12.000.000 → 11.750.000'), t1meta.slice(0, 200));
  ok('[Sade kart] Ayrıntı kapalı başlar', await t1.locator('details.ayrinti').evaluate(e => !e.open));
  ok('[T1] Önerilen gösteriliyor (fark küçük)', /Önerilen 10\.930\.000 TL/.test(t1m));
  ok('[Sade kart] Dayanak kapalı kartta gizli', !(await t1.locator('button.linkbtn', { hasText: 'Dayanak' }).first().isVisible()));
  await t1.locator('summary.ayr-ozet').click(); await p.waitForTimeout(150);
  ok('[Sade kart] Ayrıntı açınca Dayanak görünür', await t1.locator('button.linkbtn', { hasText: 'Dayanak' }).first().isVisible());
  const dyb = t1.locator('button.linkbtn', { hasText: 'Dayanak' });
  if (await dyb.count()) { await dyb.first().click(); await p.waitForTimeout(300);
    const dm = await metin(t1);
    ok('[T1] emsalde "RE/MAX P37263828" düğmesi', dm.includes('RE/MAX P37263828'), dm.slice(0, 300));
    ok('[T1] "AYNI MARKA, başka mahalle" etiketi', dm.includes('AYNI MARKA, başka mahalle'));
    await t1.screenshot({ path: path.join(out, 'ozkan-T1-emsal.png') });
    await dyb.first().click(); await p.waitForTimeout(150); }
  else ok('[T1] Dayanak düğmesi var', false);
  await t1.locator('details.ayrinti').evaluate(e => { e.open = true; }); await p.waitForTimeout(50); await t1.locator('summary', { hasText: 'Tarihçe' }).click(); await p.waitForTimeout(300);
  const tar = await metin(t1.locator('table.em').last());
  ok('[T1] Tarihçe: ilk mesaj bir kez', (tar.match(/ilk mesajı gönderdi/g) || []).length === 1, tar);
  ok('[T1] Tarihçe: "Özkan\'a geçti: olumlu"', tar.includes("Özkan'a geçti: olumlu"), tar);
  await t1.locator('details.ayrinti').evaluate(e => { e.open = true; }); await t1.locator('summary', { hasText: 'Diğer' }).click();
  const dg = await metin(t1.locator('details.diger'));
  ok('[T1] Diğer işlemler: "Bırak" yok', !/\bBırak\b/.test(dg), dg);
  ok('[T1] İşi ver: sahibine "Sevilay\'a yeniden ver" var', (await t1.locator('details.diger select').evaluate(e => e.textContent)).includes("Sevilay'a yeniden ver"));
  await t1.getByRole('button', { name: 'Ne oldu?' }).click(); await p.waitForTimeout(200);
  const pan = await t1.locator('.card.hot').evaluate(e => e.textContent);
  ok('[T1] Ne oldu: 3 başlık', pan.includes('MS cevap verdi') && pan.includes('Ulaşamadım') && pan.includes('Kapat (iş biter)'), pan.slice(0, 300));
  ok('[T1] Ne oldu (Özkan\'da): Randevu / Yetki', pan.includes('Randevu alındı') && pan.includes('Yetki alındı'));
  ok('[T1] Kapat: kendisi satacak, MS ters, Diğer', pan.includes('Kendisi satacak') && pan.includes('MS ters') && pan.includes('Diğer (kısa not yaz)'));
  ok('[T1] Ne oldu: mavi düğme yok', await t1.locator('.card.hot button.pri').count() === 0);
  ok('[T1] Ne oldu: gruplar kapalı başlar', await t1.locator('.card.hot details.no-grup[open]').count() === 0);
  await t1.locator('.card.hot summary', { hasText: 'Kapat' }).click(); await p.waitForTimeout(100);
  await t1.locator('.card.hot summary', { hasText: 'Ulaşamadım' }).click(); await p.waitForTimeout(100);
  ok('[T1] Ne oldu: akordeon (bir açık)', await t1.locator('.card.hot details.no-grup[open]').count() === 1);
  await t1.locator('.card.hot summary', { hasText: 'Kapat' }).click(); await p.waitForTimeout(100);
  await t1.getByRole('button', { name: /Diğer \(kısa not yaz\)/ }).click(); await p.waitForTimeout(100);
  ok('[Ne oldu] Kapat seçeneği önce "Emin misin" der', (await t1.locator('.card.hot').evaluate(e => e.textContent)).includes('Emin misin? Diğer'));
  await t1.getByRole('button', { name: /Emin misin\? Diğer/ }).click(); await p.waitForTimeout(150);
  ok('[T1] Diğer: not yoksa kaydetmez, not ister', (await metin(t1.locator('.card.hot'))).includes('kısa bir not yaz') && await p.evaluate(() => !window.__CAGRI.some(c => c.name === 'reos_is' && c.args.p.olay === 'kapat')));
  await t1.locator('.card.hot').screenshot({ path: path.join(out, 'ozkan-neoldu.png') });
  await t1.screenshot({ path: path.join(out, 'ozkan-T1.png') });

  const t2 = kart(p, '1000000002'), t2m = await metin(t2);
  ok('[T2] adı yoksa "MS: 0530 000 00 02"', /MS: 0530 000 00 02/.test(t2m), t2m.slice(0, 200));
  ok('[T2] büyük fark → "Değer verilemedi", Önerilen yok', t2m.includes('Değer verilemedi') && !/Önerilen 13/.test(t2m), t2m);
  await t2.locator('details.ayrinti').evaluate(e => { e.open = true; }); await p.waitForTimeout(50); await t2.locator('summary', { hasText: 'Tarihçe' }).click(); await p.waitForTimeout(300);
  ok('[T2] eski öneri gizli', (await metin(t2)).includes('yeni öneri hazırlanacak'));
  await t2.screenshot({ path: path.join(out, 'ozkan-T2.png') });

  const t3m = await metin(kart(p, '1000000003'));
  ok('[T3] "YAYINDA DEĞİL" etiketi', t3m.includes('YAYINDA DEĞİL'));
  ok('[T3] pasif kart gri (pasif sınıfı)', await kart(p, '1000000003').evaluate(e => e.classList.contains('pasif')));
  ok('[T3] pasif kartta "İlan kalkmış" yok', !(await metin(kart(p, '1000000003'))).includes('İlan kalkmış'));
  ok('[İş no] H0061 kartında "İş 61"', (await metin(kart(p, '1000000005'))).startsWith('İş 61'), (await metin(kart(p, '1000000005'))).slice(0, 60));
  await kart(p, '1000000005').getByRole('button', { name: 'Ne oldu?' }).click(); await p.waitForTimeout(150);
  ok('[İlan kalkmış] Ne oldu → Kapat altında', (await kart(p, '1000000005').locator('.card.hot').evaluate(e => e.textContent)).includes('İlan kalkmış'));
  ok('[T3] kontrol → "Değer verilemedi: emsal zayıf"', t3m.includes('Değer verilemedi: emsal zayıf'), t3m);
  const t4m = await metin(kart(p, '1000000004'));
  ok('[T4] güven düşük → "zayıf emsal" (Ayrıntı içinde)', (await kart(p, '1000000004').evaluate(e => e.textContent)).includes('zayıf emsal'));
  ok('[T4] cevap bandı "MS CEVAP VERDİ"', t4m.includes('MS CEVAP VERDİ'));
  ok('[Özkan] JS hatası yok', !hatalar.length, hatalar.join(' | '));
  await p.screenshot({ path: path.join(out, 'ozkan-liste.png'), fullPage: true });
  await ctx.close();
}

/* ---------- Üye (Sevilay) ---------- */
{
  const { p, ctx, hatalar } = await ac('uye');
  const sayfaMetni = await p.locator('body').innerText();
  for (const y of YASAK) ok(`[Sevilay] ekranda "${y}" yok`, !sayfaMetni.includes(y));
  const t1 = kart(p, '1000000001'), t1m = await metin(t1);
  ok('[Sevilay T1] "Özkan\'a geçti: o arayacak"', t1m.includes("Özkan'a geçti: o arayacak"), t1m.slice(0, 150));
  ok('[Sevilay] Arzu\'nun işleri görünmüyor', !sayfaMetni.includes('1000000002'));
  await t1.locator('details.ayrinti').evaluate(e => { e.open = true; }); await t1.locator('summary', { hasText: 'Diğer' }).click();
  ok('[Sevilay] "Değerle" ve "İşi ver" yok', !(await metin(t1)).includes('Değerle'));
  const t4 = kart(p, '1000000004');
  await p.evaluate(() => { window.__ACILAN = []; window.open = (u) => { window.__ACILAN.push(u); return null; }; });
  await t4.getByRole('button', { name: "Claude'a sor" }).click(); await p.waitForTimeout(100);
  await t4.locator('.card.hot textarea').fill('Son 60bin ve 1 depozito. Müşteriniz varsa getirin.');
  await t4.getByRole('button', { name: "Claude'da aç" }).click(); await p.waitForTimeout(150);
  const acilan = await p.evaluate(() => window.__ACILAN[0] || '');
  const q = decodeURIComponent((acilan.split('?q=')[1] || ''));
  ok("[Claude'a sor] claude.ai açılır, kurallar + ilan + MS mesajı içinde", acilan.startsWith('https://claude.ai/new?q=') && q.includes('Yetkisiz çalışmıyoruz') && q.includes('Findeks') && q.includes('Son 60bin') && q.includes('İLAN:'), q.slice(-300));
  await t4.locator('.card.hot').screenshot({ path: path.join(out, 'claude-sor.png') });
  await t4.getByRole('button', { name: 'Vazgeç' }).click();
  /* 16.12: Ön RPA kartın üstünde, iki dokunuşla (onaylı) */
  await t4.getByRole('button', { name: 'Ön RPA', exact: true }).click(); await p.waitForTimeout(80);
  ok('[Ön RPA] ilk dokunuş onay sorar, kayıt yok', (await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_is' && c.args.p.olay === 'ozet').length)) === 0);
  await t4.getByRole('button', { name: /Evet → Ön RPA hazırla/ }).click(); await p.waitForTimeout(250);
  const rpa = await metin(t4);
  ok('[Ön RPA] metin açılır, WhatsApp\'ta gönder + kopyala', rpa.includes('Ön RPA hazır') && rpa.includes('Özkan Bey 15 dakikada') && (await t4.getByRole('link', { name: "WhatsApp'ta gönder" }).count()) === 1, rpa.slice(0, 300));
  ok('[Ön RPA] düğme "✓ Ön RPA hazır" olur, takılı kalmaz', rpa.includes('✓ Ön RPA hazır') && !rpa.includes('Hazırlanıyor'));
  ok('[Ön RPA] reos_is(olay=ozet) + Özkan\'a haber', (await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_is' && c.args.p.olay === 'ozet').length)) === 1);
  ok('[Ön RPA] Ön RPA metninde mülke özel rakam yok (TL)', !/\d[\d.]*\s*TL/.test(rpa.split('Ön RPA hazır')[1] || ''));
  await t4.screenshot({ path: path.join(out, 'on-rpa.png') });
  await t4.getByRole('button', { name: 'Ne oldu?' }).click(); await p.waitForTimeout(100);
  const tk = t4.locator('.kisi button', { hasText: 'Kopyala' });
  ok('[Sevilay] MS satırında numara "Kopyala"', await tk.count() === 1);
  await t4.locator('details.ayrinti').evaluate(e => { e.open = true; }); await t4.locator('summary', { hasText: 'Diğer' }).click();
  ok('[Sevilay] Diğer işlemler: "Özkan\'a geri ver"', (await metin(t4.locator('details.diger'))).includes("Özkan'a geri ver"));
  await t4.locator('details.diger').getByRole('button', { name: "Özkan'a geri ver" }).click(); await p.waitForTimeout(100);
  ok('[Sevilay] Özkan\'a geri ver önce onay ister', (await metin(t4.locator('details.diger'))).includes('Emin misin') && await p.evaluate(() => !window.__CAGRI.some(c => c.name === 'reos_is' && c.args.p.olay === 'devret')));
  await t4.locator('.card.hot summary', { hasText: 'MS cevap verdi' }).click(); await t4.locator('.card.hot summary', { hasText: 'Ulaşamadım' }).click(); await t4.locator('.card.hot summary', { hasText: 'MS cevap verdi' }).click();
  await t4.locator('.card.hot summary', { hasText: 'Ulaşamadım' }).evaluate(e => { e.parentElement.open = true; });
  const pan = await t4.locator('.card.hot').evaluate(e => e.textContent);
  ok('[Sevilay] Ne oldu: "Görüşmek istiyor → Özkan"', pan.includes('Görüşmek istiyor → Özkan') && pan.includes('WhatsApp\'tan mesaj attım'), pan.slice(0, 300));
  ok('[Sevilay] telefonlu işte "sahibinden\'den mesaj attım" yok', !pan.includes("sahibinden'den mesaj attım"));
  await t4.locator('.card.hot').screenshot({ path: path.join(out, 'sevilay-neoldu.png') });
  ok('[Sevilay] JS hatası yok', !hatalar.length, hatalar.join(' | '));
  await p.screenshot({ path: path.join(out, 'sevilay-liste.png'), fullPage: true });
  await ctx.close();
}
/* ---------- 04.12: iş no ile arama, başka ekrandan dönünce son karta git ---------- */
{
  const { p, ctx, hatalar } = await ac('uye');
  await kart(p, '1000000004').locator('.t').first().click();
  await p.evaluate(() => { window.scrollTo(0, 0); location.hash = '#ilanbul'; }); await p.waitForSelector('#q_bul');
  await p.evaluate(() => { location.hash = '#isler'; }); await p.waitForSelector('.card.is'); await p.waitForTimeout(700);
  ok('[Dönüş] son dokunulan kart vurgulu', await kart(p, '1000000004').evaluate(e => e.classList.contains('son-kart')));
  ok('[Dönüş] sayfa o karta kaydı', await p.evaluate(() => scrollY > 0));
  await p.screenshot({ path: path.join(out, 'donus-son-kart.png') });
  ok('[Zil] üstte zil ve okunmamış sayısı', await p.locator('#zilBtn').isVisible() && (await p.locator('#zilBtn').innerText()).includes('1'));
  const t5 = kart(p, '1000000005');
  const mb = t5.getByRole('button', { name: 'Mesajlar (2 · 1 yeni)' });
  ok('[Mesaj] kartta "Mesajlar (2 · 1 yeni)"', await mb.count() === 1, await metin(t5));
  await mb.click(); await p.waitForTimeout(300);
  const mm = await metin(t5);
  ok('[Mesaj] yazışma kartın içinde, başlık önekleri temiz', mm.includes('Ben arayacağım, sen bekle.') && !mm.includes('İş 61 · Yenişehir 3+1: Ben'), mm.slice(0, 500));
  await t5.locator('.msj-yer textarea').fill('Tamam, bekliyorum.'); await t5.locator('.msj-yer').getByRole('button', { name: 'Gönder' }).click(); await p.waitForTimeout(300);
  const gonder = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_mesaj_gonder').pop());
  ok('[Mesaj] iş no ile Özkan\'a gider', gonder && gonder.args.p.is_id === 'H0061' && gonder.args.p.kime === 'Özkan' && gonder.args.p.metin.startsWith('İş 61'), JSON.stringify(gonder));
  const bil = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'fn:push-bildir').pop());
  ok('[Mesaj] bildirim karta götürür (#isler?is=H0061)', bil && /#isler\?is=H0061$/.test(bil.args.url) && bil.args.baslik.includes('İş 61'), JSON.stringify(bil));
  await t5.screenshot({ path: path.join(out, 'is-mesaj.png') });
  const t6 = kart(p, '1000000006');
  await t6.getByRole('button', { name: "3) Sahibinden'den gönderdim" }).click(); await p.waitForTimeout(400);
  const t6m = await metin(t6);
  ok('[İş 83] mesaj sonrası "beklemeye (uykuya) geçti" + nerede', t6m.includes('beklemeye (uykuya) geçti') && t6m.includes('Bekleyen sekmesinde duruyor (İş 83)'), t6m.slice(0, 400));
  ok('[İş 83] kart kendiliğinden kaybolmuyor', await kart(p, '1000000006').count() === 1);
  await t6.screenshot({ path: path.join(out, 'is83-nereye.png') });
  await t6.getByRole('button', { name: "Bekleyen'de göster" }).click(); await p.waitForTimeout(400);
  const sonB = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_islerim').pop());
  ok('[İş 83] "Bekleyen\'de göster" → bekleyen + H0083', sonB && sonB.args.p.sekme === 'bekleyen' && sonB.args.p.ara === 'H0083', JSON.stringify(sonB && sonB.args));
  await p.fill('#isAra', 'iş 61'); await p.getByRole('button', { name: 'Ara', exact: true }).click(); await p.waitForTimeout(400);
  const son = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_islerim').pop());
  ok('[Arama] "iş 61" → H0061', son && son.args.p && son.args.p.ara === 'H0061', JSON.stringify(son && son.args));
  await p.evaluate(() => { location.hash = '#isler?is=H0083'; }); await p.waitForTimeout(500);
  const sonR = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_islerim').pop());
  ok('[Bildirim linki] #isler?is=H0083 → o iş aranır', sonR && sonR.args.p.ara === 'H0083' && (await p.evaluate(() => location.hash)) === '#isler', JSON.stringify(sonR && sonR.args));
  ok('[Dönüş] JS hatası yok', !hatalar.length, hatalar.join(' | '));
  await ctx.close();
}
/* ---------- 03.12: İşler'de iş yoksa İlan bul'a geç, ilanı elle ata ---------- */
{
  const { p, ctx, hatalar } = await ac('ozkan');
  await p.fill('#isAra', '1000000009'); await p.getByRole('button', { name: 'Ara', exact: true }).click();
  await p.waitForSelector('#isAraIlanBul', { timeout: 5000 });
  const bos = await p.locator('body').innerText();
  ok('[Ata] İşler: "Bu ilan için açılmış iş yok" + İlan bul düğmesi', bos.includes('Bu ilan için açılmış iş yok'));
  await p.screenshot({ path: path.join(out, 'ata-isler-bos.png') });
  await p.click('#isAraIlanBul');
  await p.waitForSelector('text=Kural önerisi', { timeout: 5000 });
  const ib = await p.locator('body').innerText();
  ok('[Ata] İlan bul: Bana al / Sevilay\'a ver / Arzu\'ya ver', ib.includes('Bana al') && ib.includes("Sevilay'a ver") && ib.includes("Arzu'ya ver"), ib.slice(0, 300));
  ok('[Ata] "Henüz kimseye atanmadı" yazısı yok', !ib.includes('Henüz kimseye atanmadı'));
  for (const y of YASAK) ok(`[Ata] ekranda "${y}" yok`, !ib.includes(y));
  await p.screenshot({ path: path.join(out, 'ata-ilanbul.png'), fullPage: true });
  await p.getByRole('button', { name: "Sevilay'a ver" }).click(); await p.waitForTimeout(300);
  const cg = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_ilan_ata'));
  ok('[Ata] reos_ilan_ata(FZ1, Sevilay) çağrıldı', cg.length === 1 && cg[0].args.p_fid === 'FZ1' && cg[0].args.p_kime === 'Sevilay', JSON.stringify(cg));
  ok('[Ata] "✓ İş Sevilay\'a verildi (H9999)"', (await p.locator('body').innerText()).includes("✓ İş Sevilay'a verildi (H9999)"));
  await p.screenshot({ path: path.join(out, 'ata-verildi.png'), fullPage: true });
  ok('[Ata] JS hatası yok', !hatalar.length, hatalar.join(' | '));
  await ctx.close();
}
{
  const { p, ctx, hatalar } = await ac('uye');
  await p.evaluate(() => { location.hash = '#ilanbul'; });
  await p.waitForSelector('#q_bul'); await p.fill('#q_bul', '1000000009'); await p.getByRole('button', { name: 'Bul' }).click();
  await p.waitForSelector('text=Bana al', { timeout: 5000 });
  const ib = await p.locator('body').innerText();
  ok('[Sevilay Ata] yalnız "Bana al" (başkasına veremez)', ib.includes('Bana al') && !ib.includes("Arzu'ya ver") && !ib.includes("Sevilay'a ver") && !ib.includes('Kural önerisi'), ib.slice(0, 300));
  await p.screenshot({ path: path.join(out, 'ata-sevilay.png'), fullPage: true });
  await p.getByRole('button', { name: 'Bana al' }).click(); await p.waitForTimeout(300);
  const cg = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_ilan_ata'));
  ok('[Sevilay Ata] reos_ilan_ata(FZ1, Sevilay)', cg.length === 1 && cg[0].args.p_kime === 'Sevilay', JSON.stringify(cg));
  ok('[Sevilay Ata] "✓ İş sende"', (await p.locator('body').innerText()).includes('✓ İş sende (H9999)'));
  await p.screenshot({ path: path.join(out, 'ata-sevilay-aldi.png'), fullPage: true });
  ok('[Sevilay Ata] JS hatası yok', !hatalar.length, hatalar.join(' | '));
  await ctx.close();
}
{
  const { p, ctx, hatalar } = await ac('ozkan');
  await p.evaluate(() => { location.hash = '#webtalep?id=WEB0010'; });
  await p.waitForSelector('#web-WEB0010', { timeout: 5000 });
  const wt = await p.locator('body').innerText();
  ok('[Web talebi] kart: ad, rehber adı, WhatsApp ve Rehbere ekle', wt.includes('Deneme Talep') && wt.includes('WEB Deneme Talep Feneryolu 2+1 MS') && wt.includes("WhatsApp'tan yaz") && wt.includes('Rehbere ekle'), wt.slice(0, 300));
  const href = await p.locator('#web-WEB0010 a', { hasText: "WhatsApp'tan yaz" }).getAttribute('href');
  ok('[Web talebi] WhatsApp linki numara + hazır mesaj', /^https:\/\/wa\.me\/905300000010\?text=Merhaba/.test(href || ''), href);
  ok('[Web talebi] 0 emsalde rakam yok uyarısı', wt.includes('rakam vermeden önce'));
  for (const y of YASAK) ok(`[Web talebi] ekranda "${y}" yok`, !wt.includes(y));
  ok('[Web talebi] sonuç düğmeleri', wt.includes('Görüştüm') && wt.includes('Ulaşamadım') && wt.includes('Yalnız merak'));
  await p.locator('#web-WEB0010').getByRole('button', { name: 'Görüştüm' }).click(); await p.waitForTimeout(300);
  const ws = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_web_sonuc'));
  ok('[Web talebi] reos_web_sonuc(WEB0010, gorustum)', ws.length === 1 && ws[0].args.p.gorev === 'WEB0010' && ws[0].args.p.sonuc === 'gorustum', JSON.stringify(ws));
  ok('[Web talebi] "✓ Görüştüm"', (await p.locator('#web-WEB0010').innerText()).includes('✓ Görüştüm'));
  await p.screenshot({ path: path.join(out, 'web-talebi.png'), fullPage: true });
  ok('[Web talebi] JS hatası yok', !hatalar.length, hatalar.join(' | '));
  await ctx.close();
}
{
  const { p, ctx, hatalar } = await ac('ozkan');
  await p.evaluate(() => { location.hash = '#webziyaret'; });
  await p.waitForSelector('text=Web sayfam (ozkangun.com)', { timeout: 5000 });
  const wz = await p.locator('body').innerText();
  ok('[Web sayfam] bugün/dün ve kaynaklar', wz.includes('Bugün') && wz.includes('Dün') && wz.includes('LinkedIn') && wz.includes('Kayışdağı Cd. plaza'), wz.slice(0, 300));
  ok('[Web sayfam] "site" kelimesi yok', !/\bsite\b/i.test(wz.replace(/ozkangun\.com/g, '')), wz.slice(0, 300));
  for (const y of YASAK) ok(`[Web sayfam] ekranda "${y}" yok`, !wz.includes(y));
  await p.getByRole('button', { name: '30 gün' }).click(); await p.waitForTimeout(300);
  const wc = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_web_ziyaret').map(c => c.args.p.gun));
  ok('[Web sayfam] gün seçimi 14 → 30', wc[0] === 14 && wc[wc.length - 1] === 30, JSON.stringify(wc));
  await p.screenshot({ path: path.join(out, 'web-sayfam.png'), fullPage: true });
  ok('[Web sayfam] JS hatası yok', !hatalar.length, hatalar.join(' | '));
  await ctx.close();
}
/* ---------- 16.12: sade menü, Bugün, Gelenler, İlan bul sekmeleri, kılavuz güncel ---------- */
{
  const { p, ctx, hatalar } = await ac('ozkan');
  const nav = await p.locator('nav a:visible').allInnerTexts();
  ok('[Menü] Özkan alt çubuk: Bugün · Bölgem · İşler · İlan bul · Gelenler', JSON.stringify(nav.map(x => x.replace(/\d+$/, '').trim())) === JSON.stringify(['Bugün', 'Bölgem', 'İşler', 'İlan bul', 'Gelenler']), JSON.stringify(nav));
  await p.click('#menuBtn'); await p.waitForTimeout(150);
  const menu = await p.locator('#menu').innerText(), MU = menu.toLocaleUpperCase('tr');
  const gr = ['Çalışma', 'Ölçüm', 'Kişinin gözüyle bak', 'Yardım', 'Sistem'].map(g => MU.indexOf(g.toLocaleUpperCase('tr')));
  ok('[Menü] gruplar sırayla: Çalışma, Ölçüm, Kişinin gözüyle bak, Yardım, Sistem', gr.every((x, i) => x >= 0 && (i === 0 || x > gr[i - 1])), JSON.stringify(gr) + ' ' + menu);
  ok('[Menü] Sevilay\'ın ve Arzu\'nun ekranı duruyor', menu.includes("Sevilay'ın ekranı") && menu.includes("Arzu'nun ekranı"), menu);
  ok('[Menü] eski dağınık maddeler yok', !menu.includes('Piyasa özeti ve görevlerim') && !menu.includes('Alıcıya ilan bul') && !menu.includes('Web talepleri (ozkangun.com'), menu);
  const menuAdlar = (await p.locator('#menu a').allInnerTexts()).map(x => x.split(' (')[0].trim()).filter(x => !['Sayfayı yenile', 'Çıkış', 'Kendi ekranıma dön'].includes(x) && !/ekranı$/.test(x));
  await p.click('#menuBtn');
  /* Bugün */
  await p.evaluate(() => { location.hash = '#bugun'; });
  await p.waitForSelector('text=1 · Önce cevap ver', { timeout: 5000 });
  const bg = await p.locator('#view').innerText();
  ok('[Bugün] 4 adım sırayla', ['1 · Önce cevap ver', '2 · Ara', '3 · Gönder', '4 · Paylaş'].every((x, i, a) => bg.indexOf(x) >= 0 && (i === 0 || bg.indexOf(x) > bg.indexOf(a[i - 1]))), bg.slice(0, 400));
  ok('[Bugün] gelen sayaçları 1 / 2 / 1', /1\s*açık web talebi/.test(bg) && /2\s*web'den WhatsApp/.test(bg) && /1\s*okunmamış ekip mesajı/.test(bg), bg.slice(0, 400));
  ok('[Bugün] ilerleme "1 / 5 tamam"', bg.includes('1 / 5 tamam'));
  ok('[Bugün] devral kartı (MS cevap verdi)', bg.includes('Ekipten devral: MS cevap verdi') && bg.includes('Murat N.'));
  ok('[Bugün] Ara: sabah özeti kalemi + görev', bg.includes('Ayşe K.') && bg.includes('Gösterim sonrası ara'));
  ok('[Bugün] eski paylaşım tarihli rozet', bg.includes('14.12.2026 tarihli') || bg.includes('14.12 tarihli'), bg);
  ok('[Bugün] piyasa ve olaylar katlı başlar', await p.locator('details.katlanir').evaluate(e => !e.open));
  const waHref = await p.locator('.kalem', { hasText: 'Kemal Y.' }).locator('a', { hasText: "WhatsApp'ta aç ve gönder" }).getAttribute('href');
  ok('[Bugün] mesaj: WhatsApp linki numara + hazır metin', /^https:\/\/wa\.me\/905051112233\?text=Merhaba%20Kemal/.test(waHref || ''), waHref);
  await p.locator('.kalem', { hasText: 'Kemal Y.' }).locator('a', { hasText: "WhatsApp'ta aç ve gönder" }).evaluate(a => { a.removeAttribute('target'); a.href = 'javascript:void 0'; a.click(); });
  await p.waitForTimeout(250);
  const isr = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_bugun_isaretle').map(c => c.args.p));
  ok('[Bugün] WhatsApp\'ta açınca kalem yapıldı', isr.length === 1 && isr[0].id === 12 && isr[0].durum === 'yapildi', JSON.stringify(isr));
  ok('[Bugün] ilerleme 2 / 5', (await p.locator('#view').innerText()).includes('2 / 5 tamam'));
  await p.locator('.kalem', { hasText: 'Barbaros son 3 ay' }).getByRole('button', { name: 'Paylaştım' }).click(); await p.waitForTimeout(250);
  ok('[Bugün] Paylaştım → 3 / 5', (await p.locator('#view').innerText()).includes('3 / 5 tamam'));
  /* 19.12: otomatik paylaşım */
  const otoK = p.locator('.kalem', { hasText: 'Reels: ilan fiyatı başka' });
  ok('[Bugün] otomatik paylaşım: hazır kanallar yazıyor', (await otoK.innerText()).includes('Hazır: Instagram Reels, Instagram hikâye, Facebook Reels'), await otoK.innerText());
  ok('[Bugün] otomatik paylaşımda "Paylaştım" yok', await otoK.getByRole('button', { name: 'Paylaştım' }).count() === 0);
  p.once('dialog', d => d.accept());
  await otoK.getByRole('button', { name: 'Paylaş: Instagram + Facebook' }).click(); await p.waitForTimeout(250);
  const pay = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_paylas').map(c => c.args.p));
  ok('[Bugün] Paylaş → reos_paylas(id 15)', pay.length === 1 && pay[0].id === 15, JSON.stringify(pay));
  ok('[Bugün] Paylaş sonrası "Paylaşılıyor…"', (await p.locator('.kalem', { hasText: 'Reels: ilan fiyatı başka' }).innerText()).includes('Paylaşılıyor'));
  ok('[Bugün] yapılan kalemde "Geri al"', await p.locator('.kalem.bitti', { hasText: 'Örnek K.' }).getByRole('button', { name: 'Geri al' }).isVisible());
  ok('[Gelenler] alt çubuk rozeti 4', (await p.locator('nav a[href="#gelen"] .rozet').innerText()).trim() === '4');
  for (const y of YASAK) ok(`[Bugün] ekranda "${y}" yok`, !bg.includes(y));
  /* 22.12: Veriler satırı */
  const vr = p.locator('#veriler');
  ok('[Veriler] Bugün\'ün en üstünde', await p.evaluate(() => { const v = document.getElementById('veriler'); return !!v && !v.previousElementSibling; }));
  const vt = await vr.innerText();
  ok('[Veriler] üç ayrı satır, son okumalar', (await vr.locator('.veri-satir').count()) === 3 && /Son okuma: bugün \d\d:\d\d/.test(vt) && /Son okuma: 21\.12 \d\d:\d\d/.test(vt) && vt.includes('33.258 ilan') && vt.includes('120 kayıt'), vt);
  ok('[Veriler] RE/MAX 48 saatten eskiyse oturum uyarısı', vt.includes('gündür okunmadı'));
  const istekler = () => p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_veri_iste').map(c => c.args.p.tur).join());
  await vr.getByRole('button', { name: 'RE/MAX Pazaryeri eşitle' }).click();
  const so = await vr.innerText();
  ok('[Veriler] basınca önce sorar, istek gitmez, süre vaadi yok', so.includes('Başlatayım mı?') && so.includes('Chrome açık') && !/dakika sürer/.test(so) && (await istekler()) === '', so);
  await vr.screenshot({ path: path.join(out, 'veriler-soru.png') });
  await vr.getByRole('button', { name: 'Başlat' }).click(); await p.waitForTimeout(300);
  const vt2 = await vr.innerText();
  ok('[Veriler] yalnız RE/MAX istenir, Fizbot düğmesi açık kalır', (await istekler()) === 'remax' && await vr.getByRole('button', { name: 'RE/MAX Pazaryeri istendi' }).isDisabled() && await vr.getByRole('button', { name: 'Fizbot ilanları eşitle' }).isEnabled());
  ok('[Veriler] bilgisayar/Chrome kapalıysa açıkça yazar', vt2.includes('bilgisayar ya da Chrome kapalı görünüyor') && vt2.includes('Açılınca kendiliğinden başlar'), vt2);
  await vr.getByRole('button', { name: 'WhatsApp eşitle' }).click();
  const wl = decodeURIComponent(await vr.getByRole('link', { name: 'Başlat' }).getAttribute('href'));
  ok('[Veriler] WhatsApp: Claude hazır yazıyla açılır', wl.startsWith('https://claude.ai/new?q=') && wl.includes('WhatsApp eşitlemesi (istek üzerine)'), wl);
  await vr.getByRole('button', { name: 'Vazgeç' }).click();
  await vr.screenshot({ path: path.join(out, 'veriler.png') });
  ok('[Bugün] "site" kelimesi tek başına yok', !/\bsite\b/i.test(bg.replace(/ozkangun\.com/g, '')), bg.match(/.{20}\bsite\b.{20}/i));
  /* 22.12: Para listesi */
  const para = p.locator('#para'), pt = await para.innerText();
  ok('[Para] Bugün\'de 1. adımdan önce', bg.indexOf('Para listesi') >= 0 && bg.indexOf('Para listesi') < bg.indexOf('1 · Önce cevap ver'));
  ok('[Para] 3 iş, katlı, sıradaki adım görünür', await para.locator('details.para').count() === 3 && !(await para.locator('details.para').first().evaluate(e => e.open)) && pt.includes('Sıradaki: Tech Plaza gösterimi 10:30'), pt);
  ok('[Para] tarih rozetleri: bugün / gecikti', pt.includes('bugün') && pt.includes('2 gün gecikti'), pt);
  const pk = para.locator('details.para').first();
  await pk.locator('summary').click();
  ok('[Para] açılınca arama linki', await pk.locator('a[href="tel:+905320000001"]').isVisible());
  await p.screenshot({ path: path.join(out, 'bugun-para.png') });
  await pk.getByLabel('Ne oldu?').fill('Beğendi, rakam konuşulacak'); await pk.getByLabel('Sıradaki adım').fill('Rakamı al'); await pk.getByLabel('Adım tarihi').fill('2026-12-20');
  await pk.getByRole('button', { name: 'Kaydet' }).click(); await p.waitForTimeout(200);
  const pc = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_para_kaydet').map(c => c.args.p));
  ok('[Para] Kaydet → reos_para_kaydet', pc.length === 1 && pc[0].id === 1 && pc[0].not === 'Beğendi, rakam konuşulacak' && pc[0].adim === 'Rakamı al' && pc[0].tarih === '2026-12-20', JSON.stringify(pc));
  await p.screenshot({ path: path.join(out, 'bugun.png'), fullPage: true });
  /* 24.12: portföy hamleleri (Bugün) ve Bölgem */
  ok('[Hamle] Bugün\'de para listesinden sonra, 1. adımdan önce', bg.indexOf('Portföy hamleleri') > bg.indexOf('Para listesi') && bg.indexOf('Portföy hamleleri') < bg.indexOf('1 · Önce cevap ver'));
  await p.click('nav a[href="#bolgem"]'); await p.waitForSelector('.mah', { timeout: 5000 });
  const bo = await p.locator('#view').innerText();
  ok('[Bölgem] haftalık sayaç, gruplar, konut mahalleleri', /4\s*arama/.test(bo) && bo.includes('Şerifali bölgesi') && bo.includes('Atatürk') && (await p.locator('.mah').count()) === 2, bo.slice(0, 200));
  ok('[Bölgem] eski müşteri açılışı: ek ve ay doğru', bo.includes("Gardenya 2'deki dairenizin kira yılı şubatta doluyor") , bo.match(/Merhaba, nasıl.{120}/)?.[0]);
  ok('[Bölgem] 3 kart açık, kalanı düğmede', (await p.locator('.hamle:visible').count()) === 3 && bo.includes('1 aday daha göster'));
  ok('[Bölgem] yatay taşma yok', await p.evaluate(() => document.documentElement.scrollWidth <= 375));
  await p.screenshot({ path: path.join(out, 'bolgem.png'), fullPage: true });
  await p.getByRole('button', { name: '1 aday daha göster' }).click();
  const h4 = await p.locator('.hamle[data-anahtar="ilan-4"]').innerText();
  ok('[Hamle] ticari açılış', h4.includes("Esenşehir'deki 350 m² satılık iş yeriniz için arıyorum") && h4.includes('Takip günü geldi'), h4);
  const h1 = p.locator('.hamle[data-anahtar="ilan-1"]');
  const wa1 = decodeURIComponent(await h1.locator('a', { hasText: 'WhatsApp' }).getAttribute('href'));
  ok('[Hamle] WhatsApp mesajında rakam yok', !/8\.100\.000|TL/.test(wa1) && wa1.includes('Özkan Gün'), wa1);
  ok('[Hamle] ilana özel açılış ve mesaj kullanılır', (await h1.innerText()).includes('Özel açılış cümlesi') && wa1.includes('İlana özel mesaj'), wa1);
  const h2m = await p.locator('.hamle[data-anahtar="ilan-2"]').innerText();
  ok('[Hamle] yedek metin: referans + fayda + görüşme', h2m.includes("Sarissa'da daha önce işlem yaptım") && h2m.includes('ücret almıyorum') && h2m.includes('göreyim mi?'), h2m);
  ok('[Hamle] eski standart soru hiçbir kartta yok', !/hızlı satmak mı|hızlı kiralamak mı|Bir dakikanız/.test(bo + h4 + h2m));
  await h1.locator('.yazarsan summary').click(); await p.screenshot({ path: path.join(out, 'hamle-yazarsan.png'), fullPage: true });
  ok('[Hamle] telefonsuz kartta "İlanı aç, numarayı gör"', (await p.locator('.hamle[data-anahtar="ilan-2"]').innerText()).includes('İlanı aç, numarayı gör'));
  await h1.locator('.sonuclar summary').click(); await p.screenshot({ path: path.join(out, 'bolgem-neoldu.png') });
  await h1.getByRole('button', { name: 'Görüşme aldım' }).click(); await p.waitForTimeout(200);
  const hs = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_hamle_sonuc').map(c => c.args.p));
  ok('[Hamle] Görüşme aldım → reos_hamle_sonuc', hs.length === 1 && hs[0].anahtar === 'ilan-1' && hs[0].sonuc === 'gorusme', JSON.stringify(hs));
  ok('[Hamle] kaydedince sayaç artar, Geri al çıkar', /5\s*arama/.test(await p.locator('.uclu').innerText()) && /2\s*görüşme/.test(await p.locator('.uclu').innerText()) && await p.locator('.hamle[data-anahtar="ilan-1"]').getByRole('button', { name: 'Geri al' }).isVisible());
  await p.locator('.mah[data-mah="Şerifali"] summary').first().click(); await p.waitForSelector('.mah table.em');
  const md = await p.locator('.mah[data-mah="Şerifali"]').innerText();
  ok('[Bölgem] mahalle: site tablosu, senin işlemin, ortanca', md.includes('Sarissa') && md.includes('6 işlemin var') && md.includes('90.900 TL/m²'), md);
  ok('[Bölgem] mahalle açıkken yatay taşma yok', await p.evaluate(() => document.documentElement.scrollWidth <= 375));
  ok('[Bölgem] site tablosu telefona sığıyor', await p.locator('.mah .tw').first().evaluate(e => e.scrollWidth <= e.clientWidth + 1));
  await p.locator('.mah[data-mah="Şerifali"]').screenshot({ path: path.join(out, 'bolgem-mahalle.png') });
  await p.getByRole('button', { name: 'Ticari' }).click(); await p.waitForFunction(() => document.querySelectorAll('.mah').length === 1);
  ok('[Bölgem] Ticari yalnız ticari mahalleler', (await p.locator('.mah').count()) === 1);
  await p.emulateMedia({ colorScheme: 'dark' }); await p.screenshot({ path: path.join(out, 'bolgem-koyu.png') }); await p.emulateMedia({ colorScheme: 'light' });
  /* Gelenler */
  await p.click('nav a[href="#gelen"]');
  await p.waitForSelector('#web-WEB0010', { timeout: 5000 });
  const alt = await p.locator('#altsekme a').allInnerTexts();
  ok('[Gelenler] sekmeler: Web talepleri · Web\'den WhatsApp · Ekip mesajları', JSON.stringify(alt) === JSON.stringify(['Web talepleri', "Web'den WhatsApp", 'Ekip mesajları']), JSON.stringify(alt));
  ok('[Gelenler] alt çubukta Gelenler seçili', await p.locator('nav a[href="#gelen"]').getAttribute('aria-current') === 'page');
  await p.click('#altsekme a[href="#sitewa"]');
  await p.waitForSelector('text=Selin A.', { timeout: 5000 });
  const sw = await p.locator('#view').innerText();
  ok('[Web\'den WhatsApp] konu, tanıdık, CRM', sw.includes('Piyasa Notları abonesi') && sw.includes('tanıdık') && sw.includes('CRM K0301') && sw.includes('Hakan T.'), sw.slice(0, 300));
  ok('[Web\'den WhatsApp] Gelenler hâlâ seçili', await p.locator('nav a[href="#gelen"]').getAttribute('aria-current') === 'page');
  await p.screenshot({ path: path.join(out, 'gelenler-webwa.png'), fullPage: true });
  /* İlan bul → Alıcı çalışması */
  await p.click('nav a[href="#ilanbul"]'); await p.waitForSelector('#q_bul');
  ok('[İlan bul] sekmeler: İlan no / ad · Alıcı çalışması', JSON.stringify(await p.locator('#altsekme a').allInnerTexts()) === JSON.stringify(['İlan no / ad', 'Alıcı çalışması']));
  await p.click('#altsekme a[href="#ara"]'); await p.waitForSelector('text=Alıcı çalışması');
  ok('[Alıcı çalışması] Kadıköy seçeneği', (await p.locator('#a_ilce').innerText()).includes('Kadıköy'));
  await p.selectOption('#a_ilce', 'Kadıköy'); await p.getByRole('button', { name: 'Ara' }).click(); await p.waitForSelector('text=Göztepe', { timeout: 5000 });
  const ac2 = await p.evaluate(() => window.__CAGRI.filter(c => c.name === 'reos_ara').map(c => c.args.p.ilce));
  ok('[Alıcı çalışması] reos_ara(ilce=Kadıköy)', ac2[0] === 'Kadıköy', JSON.stringify(ac2));
  ok('[Alıcı çalışması] İlan bul seçili kalır', await p.locator('nav a[href="#ilanbul"]').getAttribute('aria-current') === 'page');
  await p.screenshot({ path: path.join(out, 'alici-calismasi.png'), fullPage: true });
  /* Ölçüm */
  await p.evaluate(() => { location.hash = '#olcum'; }); await p.waitForTimeout(400);
  ok('[Ölçüm] sekmeler: Portföy hunisi · Haftalık · Web sayfam', JSON.stringify(await p.locator('#altsekme a').allInnerTexts()) === JSON.stringify(['Portföy hunisi', 'Haftalık', 'Web sayfam']));
  /* Kılavuz güncel: alt çubuk ve menüdeki her ekran adı kılavuzda geçer */
  await p.evaluate(() => { location.hash = '#kilavuz'; }); await p.waitForTimeout(400);
  await p.evaluate(() => document.querySelectorAll('#view details').forEach(d => { d.open = true; }));
  const kv = (await p.locator('#view').innerText()).toLocaleLowerCase('tr');
  const eksik = nav.map(x => x.replace(/\d+$/, '').trim()).concat(menuAdlar).filter(x => !kv.includes(x.toLocaleLowerCase('tr')));
  ok('[Kılavuz] menüdeki ve alt çubuktaki her ekran kılavuzda anlatılıyor', !eksik.length, 'eksik: ' + eksik.join(', '));
  ok('[16.12 düzen] JS hatası yok', !hatalar.length, hatalar.join(' | '));
  await ctx.close();
}
{
  const { p, ctx, hatalar } = await ac('uye');
  const nav = (await p.locator('nav a:visible').allInnerTexts()).map(x => x.trim());
  ok('[Sevilay] alt çubuk değişmedi: İşlerim · İlan bul · Hareket geçmişi', JSON.stringify(nav) === JSON.stringify(['İşlerim', 'İlan bul', 'Hareket geçmişi']), JSON.stringify(nav));
  await p.click('#menuBtn'); await p.waitForTimeout(150);
  const menu = await p.locator('#menu').innerText();
  ok('[Sevilay] menü: Mesajlar, Haftalık, Kılavuz; Özkan ekranları yok', menu.includes('Mesajlar') && menu.includes('Kullanım kılavuzu') && !menu.includes('Ölçüm') && !menu.includes('Fırsatlar') && !menu.includes('null'), menu);
  await p.click('#menuBtn');
  ok('[Sevilay] Veriler satırı yok', (await p.locator('#veriler').count()) === 0 && !(await p.evaluate(() => (window.__CAGRI || []).some(c => c.name === 'reos_veri_durum'))));
  await p.evaluate(() => { location.hash = '#ilanbul'; }); await p.waitForSelector('#q_bul');
  ok('[Sevilay] İlan bul\'da Alıcı çalışması sekmesi yok', await p.locator('#altsekme').isHidden());
  ok('[Sevilay] JS hatası yok', !hatalar.length, hatalar.join(' | '));
  await ctx.close();
}
/* 24.12: version.txt boş ya da SURUM'dan farklıysa telefonlar yeni sürümü görmez */
if (path.basename(sayfa) === 'index.html') { const v = fs.readFileSync(path.join(kok, 'version.txt'), 'utf8').trim(), sr = (fs.readFileSync(sayfa, 'utf8').match(/var SURUM = '([^']+)'/) || [])[1]; ok('[Yayın] version.txt = SURUM', v && v === sr, v + ' ≠ ' + sr); }
await tarayici.close();

const kotu = sonuc.filter(s => !s.ok);
for (const s of sonuc) console.log((s.ok ? 'PASS ' : 'FAIL ') + s.ad + (s.ek ? '  → ' + s.ek.slice(0, 220) : ''));
console.log(`\n${sonuc.length - kotu.length}/${sonuc.length} geçti` + (kotu.length ? ` · ${kotu.length} HATA` : ' · hepsi tamam'));
process.exit(kotu.length ? 1 : 0);
