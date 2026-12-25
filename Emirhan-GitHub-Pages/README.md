# Emirhan Uzun — Portföy


## Yerel geliştirme

Node.js 22.12+ veya 24 LTS ile klasörü VS Code'da aç. Terminalde aşağıdaki komutları sırayla çalıştır.

```sh
npm ci
npm run dev
```

Terminaldeki Local bağlantısını tarayıcıda aç. Kaydettikçe önizleme güncellenir. Sunucuyu Ctrl+C ile kapatabilirsin.

## Dosyalar

- main.jsx içinde **items** proje listesini, **email** iletişim adresini, **App** sayfa bölümlerini belirler.
- Globe.jsx kürenin dönüşünü ve yörüngeleri çizer. Harita verisi Natural Earth kaynaklı world-atlas paketinden gelir.
- style.css renkleri, yazı boyutlarını ve mobil düzeni içerir.
- public/Emirhan-Uzun-CV.pdf dosyasını aynı isimli yeni bir PDF ile değiştirebilirsin. Bu dosyaya herkes erişebilir.
- index.html sekme başlığını ve arama açıklamasını içerir.

## GitHub Pages

Create a public repository named southsidedrip.github.io under SouthSideDrip. In Settings → Pages → Build and deployment, choose GitHub Actions as the source. Push these files to the main branch, including .github/workflows/pages.yml. Each push rebuilds the site. If you enabled Pages after the first push, use Actions → Publish portfolio → Run workflow.

Run npm run build to test the production build locally. Only dist is deployed. Never commit private documents, tokens or passwords.
