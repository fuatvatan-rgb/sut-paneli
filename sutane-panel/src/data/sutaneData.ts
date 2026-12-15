/** Sütane Muhallebicisi — 23 Nisan şubesi, eAdisyon 11.08–15.12.2026 */

export const BRANCH = {
  name: 'Sütane Muhallebicisi',
  branch: '23 Nisan',
  address: 'Engin Filinde, Bursa Nilüfer — 23 Nisan Mahallesi',
  periodLabel: '11 Ağu 2026 – 15 Ara 2026',
}

export type MonthKey = 'Ağu' | 'Eyl' | 'Eki' | 'Kas' | 'Ara'

export const MONTHS: {
  key: MonthKey
  label: string
  ciro: number
  adisyon: number
  iptal: number
  nakit: number
  kk: number
  diger: number
}[] = [
  { key: 'Ağu', label: 'Ağustos', ciro: 301409, adisyon: 1423, iptal: 28364, nakit: 21851, kk: 267770, diger: 9133 },
  { key: 'Eyl', label: 'Eylül', ciro: 553046, adisyon: 2454, iptal: 33034, nakit: 62695, kk: 462023, diger: 27756 },
  { key: 'Eki', label: 'Ekim', ciro: 502695, adisyon: 1923, iptal: 15678, nakit: 46130, kk: 420695, diger: 35150 },
  { key: 'Kas', label: 'Kasım', ciro: 473140, adisyon: 1843, iptal: 25860, nakit: 36951, kk: 387890, diger: 47554 },
  { key: 'Ara', label: 'Aralık', ciro: 183566, adisyon: 679, iptal: 15083, nakit: 12527, kk: 129880, diger: 41159 },
]

export const TOTAL = {
  ciro: 2013856,
  adisyon: 8322,
  doluFis: 7618,
  ortFis: 241.99,
  iptal: 118019,
  iptalOran: 5.86,
  indirimIkram: 4692,
  urunSatir: 16901,
  urunTutar: 2020989,
}

export type GroupRow = {
  id: string
  name: string
  qty: number
  tutar: number
  byMonth: Record<MonthKey, number>
}

export const GROUPS: GroupRow[] = [
  {
    id: 'klasikler',
    name: 'Sütane Klasikler',
    qty: 12295,
    tutar: 1661539,
    byMonth: { Ağu: 263250, Eyl: 491270, Eki: 445858, Kas: 355181, Ara: 105980 },
  },
  {
    id: 'pastane',
    name: 'Pastane',
    qty: 578,
    tutar: 102075,
    byMonth: { Ağu: 0, Eyl: 0, Eki: 11750, Kas: 58805, Ara: 31520 },
  },
  {
    id: 'ys',
    name: 'Yemeksepeti',
    qty: 310,
    tutar: 58558,
    byMonth: { Ağu: 3504, Eyl: 1913, Eki: 5269, Kas: 25525, Ara: 22347 },
  },
  {
    id: 'icecek',
    name: 'İçecekler',
    qty: 1723,
    tutar: 55695,
    byMonth: { Ağu: 14605, Eyl: 18420, Eki: 10905, Kas: 8790, Ara: 2975 },
  },
  {
    id: 'dondurma',
    name: 'Dondurma & Paket',
    qty: 815,
    tutar: 54611,
    byMonth: { Ağu: 13779, Eyl: 18016, Eki: 8130, Kas: 5091, Ara: 9595 },
  },
  {
    id: 'trendyol',
    name: 'Trendyol',
    qty: 211,
    tutar: 38952,
    byMonth: { Ağu: 3566, Eyl: 13172, Eki: 6603, Kas: 7078, Ara: 8533 },
  },
  {
    id: 'sicak',
    name: 'Sıcak İçecekler',
    qty: 714,
    tutar: 36400,
    byMonth: { Ağu: 0, Eyl: 2940, Eki: 11830, Kas: 15930, Ara: 5700 },
  },
]

export type SkuRow = {
  id: string
  name: string
  groupId: string
  qty: number
  tutar: number
  image?: string
}

const IMG = 'https://sutanemuhallebicisi.com/images/urunler'

export const TOP_SKU: SkuRow[] = [
  { id: 'profiterol', name: 'Çikolatalı Profiterol', groupId: 'klasikler', qty: 2094, tutar: 282620, image: `${IMG}/profiterol.webp` },
  { id: 'kazandibi', name: 'Kazandibi', groupId: 'klasikler', qty: 1485, tutar: 200950, image: `${IMG}/kazandibi.webp` },
  { id: 'spoonful', name: 'Spoonful', groupId: 'klasikler', qty: 1337, tutar: 180620, image: `${IMG}/sponfull.webp` },
  { id: 'sutlac', name: 'Fırın Sütlaç', groupId: 'klasikler', qty: 1169, tutar: 157750, image: `${IMG}/firin-sutlac.webp` },
  { id: 'supangle', name: 'Supangle', groupId: 'klasikler', qty: 1155, tutar: 155600 },
  { id: 'antep', name: 'Antep Fıstıklı Muhallebi', groupId: 'klasikler', qty: 1096, tutar: 147860, image: `${IMG}/antepfistikli-muhallebi.webp` },
  { id: 'tiramisu', name: 'Tiramisu', groupId: 'klasikler', qty: 792, tutar: 106720, image: `${IMG}/tiramisu.webp` },
  { id: 'magnolia', name: 'Çilekli Magnolia', groupId: 'klasikler', qty: 798, tutar: 106530 },
  { id: 'trilece', name: 'Karamelli Trileçe', groupId: 'klasikler', qty: 583, tutar: 78470, image: `${IMG}/karamelli-trilece.webp` },
  { id: 'lotus', name: 'Lotuslu Muhallebi', groupId: 'klasikler', qty: 484, tutar: 67730 },
  { id: 'frambuaz', name: 'Frambuazlı Muhallebi', groupId: 'klasikler', qty: 302, tutar: 40270 },
  { id: 'balkabak', name: 'Balkabaklı Muhallebi', groupId: 'klasikler', qty: 263, tutar: 36650, image: `${IMG}/balkabakli-muhallebi.webp` },
  { id: 'cookie', name: 'Cookie Kurabiye', groupId: 'pastane', qty: 183, tutar: 28055 },
  { id: 'dubai', name: 'Dubai Cup', groupId: 'pastane', qty: 87, tutar: 16965 },
  { id: 'sansebastian', name: 'San Sebastian Cheesecake', groupId: 'pastane', qty: 75, tutar: 14625 },
  { id: 'topdondurma', name: 'Top Dondurma', groupId: 'dondurma', qty: 716, tutar: 35800 },
  { id: 'su', name: 'Su', groupId: 'icecek', qty: 1087, tutar: 27175 },
  { id: 'turkkahve', name: 'Türk Kahvesi', groupId: 'sicak', qty: 304, tutar: 15200 },
]

export const PURCHASE_PRODUCTS = [
  { id: 'profiterol', name: 'Çikolatalı Profiterol', unit: 'adet', defaultPrice: 135, image: `${IMG}/profiterol.webp`, cari: 'Merkez Mutfak' },
  { id: 'kazandibi', name: 'Kazandibi', unit: 'adet', defaultPrice: 135, image: `${IMG}/kazandibi.webp`, cari: 'Merkez Mutfak' },
  { id: 'spoonful', name: 'Spoonful', unit: 'adet', defaultPrice: 135, image: `${IMG}/sponfull.webp`, cari: 'Merkez Mutfak' },
  { id: 'sutlac', name: 'Fırın Sütlaç', unit: 'adet', defaultPrice: 135, image: `${IMG}/firin-sutlac.webp`, cari: 'Merkez Mutfak' },
  { id: 'antep', name: 'Antep Fıstıklı Muhallebi', unit: 'adet', defaultPrice: 135, image: `${IMG}/antepfistikli-muhallebi.webp`, cari: 'Merkez Mutfak' },
  { id: 'balkabak', name: 'Balkabaklı Muhallebi', unit: 'adet', defaultPrice: 139, image: `${IMG}/balkabakli-muhallebi.webp`, cari: 'Merkez Mutfak' },
  { id: 'trilece', name: 'Karamelli Trileçe', unit: 'adet', defaultPrice: 135, image: `${IMG}/karamelli-trilece.webp`, cari: 'Merkez Mutfak' },
  { id: 'tiramisu', name: 'Tiramisu', unit: 'adet', defaultPrice: 135, image: `${IMG}/tiramisu.webp`, cari: 'Merkez Mutfak' },
]

export const CARILER = ['Merkez Mutfak', 'Pastane Tedarik', 'İçecek Distribütör', 'Ambalaj'] as const

/** Kısa dönem örnekleri — portal günlüklerinden ölçeklenmiş */
export const PERIOD_PRESETS = {
  bugun: { label: 'Bugün', ciro: 5299, adisyon: 28, iptal: 560, shareOfTotal: 5299 / TOTAL.ciro },
  dun: { label: 'Dün', ciro: 12117, adisyon: 41, iptal: 1040, shareOfTotal: 12117 / TOTAL.ciro },
  son7: { label: 'Son 7 gün', ciro: 83737 + 17415, adisyon: 310, iptal: 7602 + 1600, shareOfTotal: (83737 + 17415) / TOTAL.ciro },
  son30: { label: 'Son 30 gün', ciro: 183566 + 473140 * 0.5, adisyon: 679 + Math.round(1843 * 0.5), iptal: 15083 + Math.round(25860 * 0.5), shareOfTotal: (183566 + 473140 * 0.5) / TOTAL.ciro },
  buAy: { label: 'Bu ay', month: 'Ara' as MonthKey },
  gecenAy: { label: 'Geçen ay', month: 'Kas' as MonthKey },
  tumDonem: { label: 'Tüm dönem', shareOfTotal: 1 },
} as const

export type ForecastDay = {
  date: string
  weekday: string
  ciro: number
  adisyon: number
  qty: number
  isSupplyDay?: boolean
  orders: { productId: string; name: string; qty: number }[]
}

/** 16–22 Aralık 2026 forecast — Cuma tedarik */
export const FORECAST_WEEK: ForecastDay[] = [
  {
    date: '2026-12-16',
    weekday: 'Pazartesi',
    ciro: 10500,
    adisyon: 42,
    qty: 78,
    orders: [],
  },
  {
    date: '2026-12-17',
    weekday: 'Salı',
    ciro: 11200,
    adisyon: 45,
    qty: 84,
    orders: [],
  },
  {
    date: '2026-12-18',
    weekday: 'Çarşamba',
    ciro: 12400,
    adisyon: 49,
    qty: 92,
    orders: [],
  },
  {
    date: '2026-12-19',
    weekday: 'Perşembe',
    ciro: 13100,
    adisyon: 52,
    qty: 98,
    orders: [],
  },
  {
    date: '2026-12-20',
    weekday: 'Cuma',
    ciro: 14800,
    adisyon: 58,
    qty: 112,
    isSupplyDay: true,
    orders: [
      { productId: 'profiterol', name: 'Çikolatalı Profiterol', qty: 48 },
      { productId: 'kazandibi', name: 'Kazandibi', qty: 36 },
      { productId: 'spoonful', name: 'Spoonful', qty: 32 },
      { productId: 'sutlac', name: 'Fırın Sütlaç', qty: 28 },
      { productId: 'antep', name: 'Antep Fıstıklı Muhallebi', qty: 24 },
      { productId: 'trilece', name: 'Karamelli Trileçe', qty: 18 },
      { productId: 'tiramisu', name: 'Tiramisu', qty: 16 },
      { productId: 'balkabak', name: 'Balkabaklı Muhallebi', qty: 12 },
    ],
  },
  {
    date: '2026-12-21',
    weekday: 'Cumartesi',
    ciro: 15700,
    adisyon: 62,
    qty: 120,
    orders: [],
  },
  {
    date: '2026-12-22',
    weekday: 'Pazar',
    ciro: 14200,
    adisyon: 55,
    qty: 108,
    orders: [],
  },
]

export const HOURLY = [
  { hour: '12', tutar: 38280 },
  { hour: '13', tutar: 65628 },
  { hour: '14', tutar: 92767 },
  { hour: '15', tutar: 124404 },
  { hour: '16', tutar: 130473 },
  { hour: '17', tutar: 123632 },
  { hour: '18', tutar: 164308 },
  { hour: '19', tutar: 245704 },
  { hour: '20', tutar: 401857 },
  { hour: '21', tutar: 351831 },
  { hour: '22', tutar: 202883 },
  { hour: '23', tutar: 64354 },
]
