import { useMemo } from 'react'
import { FORECAST_WEEK } from '../data/sutaneData'
import { shortDate, tl, tlCurrency } from '../lib/format'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export function Forecast() {
  const totals = useMemo(() => {
    const ciro = FORECAST_WEEK.reduce((s, d) => s + d.ciro, 0)
    const qty = FORECAST_WEEK.reduce((s, d) => s + d.qty, 0)
    const adisyon = FORECAST_WEEK.reduce((s, d) => s + d.adisyon, 0)
    return { ciro, qty, adisyon }
  }, [])

  const supply = FORECAST_WEEK.find((d) => d.isSupplyDay)!

  const chartData = FORECAST_WEEK.map((d) => ({
    name: d.weekday.slice(0, 3),
    ciro: d.ciro,
    qty: d.qty,
  }))

  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Satış Forecast</h2>
          <p>16–22 Aralık 2026 · gün gün TL + adet · Cuma tedarik siparişi</p>
        </div>
      </div>

      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        <div className="kpi">
          <div className="label">Haftalık ciro tahmini</div>
          <div className="value">{tlCurrency(totals.ciro)}</div>
          <div className="hint">7 gün toplam</div>
        </div>
        <div className="kpi">
          <div className="label">Tahmini adisyon</div>
          <div className="value">{tl(totals.adisyon)}</div>
          <div className="hint">fiş</div>
        </div>
        <div className="kpi">
          <div className="label">Tahmini ürün adedi</div>
          <div className="value">{tl(totals.qty)}</div>
          <div className="hint">satış birimi</div>
        </div>
      </div>

      <div className="panel" style={{ marginBottom: 12 }}>
        <h3>Günlük ciro (TL)</h3>
        <div style={{ width: '100%', height: 240 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8e2" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={(v) => `${Math.round(Number(v) / 1000)}k`} width={42} />
              <Tooltip
                formatter={(v, name) =>
                  name === 'ciro' ? tlCurrency(Number(v ?? 0)) : tl(Number(v ?? 0))
                }
              />
              <Bar dataKey="ciro" fill="#1f7a3a" radius={[6, 6, 0, 0]} name="ciro" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="forecast-grid" style={{ marginBottom: 14 }}>
        {FORECAST_WEEK.map((d) => (
          <div key={d.date} className={`day-card ${d.isSupplyDay ? 'supply' : ''}`}>
            <div className="wd">{d.weekday}</div>
            <div className="dt">{shortDate(d.date)}</div>
            <div className="ciro">{tlCurrency(d.ciro)}</div>
            <div className="meta">
              {tl(d.adisyon)} adisyon · {tl(d.qty)} adet
            </div>
            {d.isSupplyDay && <span className="badge">Cuma tedarik</span>}
          </div>
        ))}
      </div>

      <div className="panel">
        <h3>Cuma tedarik — sipariş listesi</h3>
        <p className="hint">
          {shortDate(supply.date)} Cumartesi–Pazar stokunu karşılamak için önerilen sipariş
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Ürün</th>
                <th className="num">Sipariş adedi</th>
              </tr>
            </thead>
            <tbody>
              {supply.orders.map((o) => (
                <tr key={o.productId} style={{ cursor: 'default' }}>
                  <td>{o.name}</td>
                  <td className="num">{tl(o.qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
