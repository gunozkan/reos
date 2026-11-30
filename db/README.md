# Veritabanı değişiklikleri (Supabase rmivnznwjdtbkcgrssal)

- `migrations/` : 30.11.2026'dan itibaren veritabanına uygulanan her değişiklik, tarih sırasıyla, tek dosya.
- Fonksiyon geçmişi veritabanının içinde de tutulur: `private.fn_backup`.
  - `tag = 'taban_20261130'` : 30.11.2026 itibarıyla bütün fonksiyonların tam kopyası (165 fonksiyon).
  - `tag = 'oto'` : bundan sonraki her `create function` otomatik yazılır (olay tetikleyicisi `fn_gecmis`).
- Eski bir sürüme dönmek: `select def from private.fn_backup where name = '<ad>' order by at desc;` → istenen satırın `def`'ini çalıştır.
