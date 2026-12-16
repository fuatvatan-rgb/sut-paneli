# sut-paneli

**Sütane Patron Paneli** (23 Nisan şubesi) — Vite + React + TypeScript.

## Çalıştırma (port 3004)

Repo kökünden:

```bash
npm run dev
```

veya:

```bash
cd sutane-panel
npm install
npm run dev
```

Tarayıcı: **http://localhost:3004**

Sayfa ancak `npm run dev` (veya `npm run preview`) çalışırken açılır. GitHub Pages (`https://fuatvatan-rgb.github.io/sut-paneli/`) şu an `main` üzerindeki eski Teksüt `index.html` dosyasını yayınlar; Sütane paneli o adreste PR birleşene kadar görünmez.

`vite` her zaman `--port 3004 --host --strictPort` ile başlar; 3004 doluysa hata verir (sessizce 5173’e düşmez).

## Build

```bash
npm run build
```

## Not

Eski Teksüt Excel paneli `legacy/teksut/` altındadır. Sütane kaynağı `sutane-panel/` altındadır. Pages için `npm run build:pages` kök `index.html` üretir (göreli varlık yolları).
