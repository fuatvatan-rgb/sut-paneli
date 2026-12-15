import { useMemo, useState } from 'react'
import { CARILER, PURCHASE_PRODUCTS } from '../data/sutaneData'
import { tl, tlCurrency } from '../lib/format'

type Entry = { qty: number; price: number }

function ProductImage({ src, name }: { src: string; name: string }) {
  const [ok, setOk] = useState(true)
  if (!ok) {
    return <div className="img-fallback">{name.slice(0, 1)}</div>
  }
  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setOk(false)}
    />
  )
}

export function Satinalma() {
  const [cari, setCari] = useState<string>(CARILER[0])
  const [entries, setEntries] = useState<Record<string, Entry>>(() =>
    Object.fromEntries(
      PURCHASE_PRODUCTS.map((p) => [p.id, { qty: 0, price: p.defaultPrice }]),
    ),
  )

  const filtered = useMemo(
    () => PURCHASE_PRODUCTS.filter((p) => p.cari === cari || cari === 'Tümü'),
    [cari],
  )

  const total = useMemo(
    () =>
      Object.values(entries).reduce((s, e) => s + e.qty * e.price, 0),
    [entries],
  )

  const setField = (id: string, field: keyof Entry, value: number) => {
    setEntries((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: Number.isFinite(value) ? value : 0 },
    }))
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Satınalma</h2>
          <p>Cari seç · miktar / fiyat gir · ürün görselleri sutanemuhallebicisi.com</p>
        </div>
        <div className="kpi" style={{ minWidth: 160 }}>
          <div className="label">Sipariş toplamı</div>
          <div className="value">{tlCurrency(total)}</div>
        </div>
      </div>

      <div className="chips">
        {([...CARILER, 'Tümü'] as string[]).map((c) => (
          <button
            key={c}
            type="button"
            className={`chip ${cari === c ? 'on' : ''}`}
            onClick={() => setCari(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="purchase-grid">
        {filtered.map((p) => {
          const e = entries[p.id]
          const line = e.qty * e.price
          return (
            <div className="product-card" key={p.id}>
              <ProductImage src={p.image} name={p.name} />
              <div className="body">
                <h4>{p.name}</h4>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>{p.cari}</div>
                <div className="field">
                  <label>Miktar ({p.unit})</label>
                  <input
                    type="number"
                    min={0}
                    value={e.qty}
                    onChange={(ev) => setField(p.id, 'qty', Number(ev.target.value))}
                  />
                </div>
                <div className="field">
                  <label>Birim fiyat (TL)</label>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={e.price}
                    onChange={(ev) => setField(p.id, 'price', Number(ev.target.value))}
                  />
                </div>
                <div style={{ fontWeight: 700, color: 'var(--green-800)' }}>
                  Satır: {tlCurrency(line)} · {tl(e.qty)} {p.unit}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
