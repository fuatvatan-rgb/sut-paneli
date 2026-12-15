# Sütane Patron Paneli

Sütane Muhallebicisi (23 Nisan şubesi, Bursa Nilüfer) yönetim dashboard’u.

- **Stack:** Vite + React + TypeScript + Recharts  
- **Port:** `3004` (`host: true`)  
- **Veri:** eAdisyon 11 Ağu 2026 – 15 Ara 2026 (çiğ süt / eski süt projesi içeriği yok)

## Çalıştırma

Repo kökünden veya bu klasörden:

```bash
# kök:
npm run dev

# veya:
cd sutane-panel && npm install && npm run dev
```

Tarayıcı: [http://localhost:3004](http://localhost:3004)

Port **zorunlu** 3004 (`--strictPort`). Başka bir süreç 3004’ü tutuyorsa Vite hata verir; 5173’e düşmez.

## Menüler

- **SATIŞ:** Satış Özeti, Dönemsel Rapor, Ürün Raporu, Satış Forecast  
- **SATINALMA:** Cari chip’leri + ürün görselli miktar/fiyat girişi  

Dönem chip’leri, aylık çubuklar ve SKU/grup satırları KPI’ları, grafikleri ve sağdaki **Rapor** panelini birlikte günceller.
