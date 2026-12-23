# Net Ideas — web sitesi

Tek sayfalık, statik site (HTML + CSS, kurulum gerekmez). GitHub Pages ile ücretsiz yayınlanır.

- `index.html` — sitenin tamamı (TR / EN dil düğmesi içinde)
- `references.html`, `resources.html`, `ai-blog.html` — Referanslar, Kaynaklar, AI Blog sayfaları (iskelet; içerik sonra eklenecek)
- `favicon.svg` — sekme ikonu
- `logo.svg`, `logo-full.svg` — seçilen logo (01, "Creative strategy / Technical execution")

## Düzenleme
Metinler `index.html` içinde `<span lang="tr">` ve `<span lang="en">` olarak ikili durur.
İletişim e-postası "06 — İletişim" bölümünde.

## Kendi alan adını bağlamak
Repo Settings → Pages → Custom domain alanına alan adını yaz, sonra GoDaddy DNS'te
`www` için `AslanKral101.github.io` adresine bir CNAME kaydı ekle.

## Editing

Edit the .html files in the root (both languages live there). Then run `python3 tools/build.py` and commit everything. It rebuilds `en/`, `sitemap.xml`, `robots.txt` and the titles between `<!--seo-->` tags. Never edit `en/` by hand. A new page needs a line in `M` inside `tools/build.py`.
