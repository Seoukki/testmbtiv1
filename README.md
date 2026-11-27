# The Personality Archive

Tes kepribadian 16 tipe (berbasis empat dimensi MBTI) dengan desain vintage editorial: jurnal psikologi klasik, plat ilustrasi botani, dan kartu arsip yang bisa dibagikan.

HTML, CSS, dan JavaScript murni. Tanpa framework, tanpa build step, tanpa login, tanpa database, tanpa AI API. Semua hasil dihitung di browser.

## Struktur

```
/
├── index.html            Beranda
├── test.html             Tes (48 pernyataan)
├── result.html           Hasil  → /result?type=INFJ
├── personalities.html    Ensiklopedia 16 tipe
├── about.html            Tentang, metode penilaian, privasi, disclaimer
├── 404.html
├── vercel.json           cleanUrls + header cache/keamanan
├── robots.txt
└── assets/
    ├── styles.css        Seluruh gaya (mobile-first)
    ├── core.js           Header, footer, navigasi, utilitas, URL helper
    ├── illustrations.js  16 ilustrasi botani + 16 emblem (SVG prosedural)
    ├── questions.js      Bank pertanyaan + fungsi skor
    ├── personalities.js  Data 16 tipe, 4 dimensi, 4 kabinet
    ├── home.js · test.js · result.js · catalog.js   Skrip per halaman
    ├── sharecard.js      Generator Share Card PNG (2160×2700)
    └── favicon.svg · apple-touch-icon.png · og-image.png
```

## Deploy ke Vercel

1. Push folder ini ke repo GitHub.
2. Di Vercel: **Add New → Project → Import** repo tersebut.
3. Framework Preset: **Other**. Build command dan output directory dikosongkan.
4. Deploy. `vercel.json` sudah mengaktifkan clean URL, jadi `/result?type=INFJ` langsung berfungsi.

Setelah punya domain, ganti `content="/assets/og-image.png"` di setiap file HTML menjadi URL absolut (mis. `https://domainanda.com/assets/og-image.png`) agar pratinjau tautan di WhatsApp/Facebook selalu muncul. Bila ingin, tambahkan juga `sitemap.xml`.

## Menjalankan secara lokal

```bash
npx serve .          # atau
python3 -m http.server 8000
```

Di `localhost` dan `file://`, tautan internal otomatis memakai `.html` (mis. `result.html?type=INFJ`); di domain publik memakai clean URL.

## Metode penilaian

- 48 pernyataan, 12 per dimensi, seimbang 6 : 6 antara dua kutub.
- Skala lima titik: −2, −1, 0, +1, +2.
- Pernyataan kutub pertama (E/S/T/J) menambah skor, kutub kedua (I/N/F/P) mengurangi.
- Skor mentah per dimensi: −24 … +24. Persentase kutub pertama = `50 + (skor / 24) × 50`.
- Bila tepat 50%, hasil condong ke kutub kedua secara konsisten.

## Privasi

- Jawaban disimpan sementara di `sessionStorage` selama tes, lalu dihapus setelah hasil dihitung.
- Tipe dan persentase terakhir disimpan di `localStorage` perangkat pengguna.
- Tautan yang dibagikan hanya memuat kode tipe (`?type=INFJ`), tanpa jawaban atau persentase.

## Disclaimer

Proyek independen untuk refleksi diri dan edukasi. Tidak berafiliasi dengan The Myers-Briggs Company; MBTI® adalah merek dagang pemiliknya. Bukan alat diagnosis psikologis.
