import { HOURLY, MONTHS } from '../data/sutaneData'
import { KpiCards } from '../components/KpiCards'
import { tl, tlCurrency, pct } from '../lib/format'
import type { DashboardSlice } from '../lib/selectors'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type Props = {
  slice: DashboardSlice
}

export function DonemselRapor({ slice }: Props) {
  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Dönemsel Rapor</h2>
          <p>Ay ay ciro, iptal ve saatlik yoğunluk · {slice.label}</p>
        </div>
      </div>

      <KpiCards slice={slice} />

      <div className="panel" style={{ marginBottom: 12 }}>
        <h3>Aylık özet</h3>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Ay</th>
                <th className="num">Ciro</th>
                <th className="num">Adisyon</th>
                <th className="num">Ort. fiş</th>
                <th className="num">İptal</th>
                <th className="num">İptal %</th>
              </tr>
            </thead>
            <tbody>
              {MONTHS.map((m) => (
                <tr key={m.key}>
                  <td>{m.label}</td>
                  <td className="num">{tlCurrency(m.ciro)}</td>
                  <td className="num">{tl(m.adisyon)}</td>
                  <td className="num">{tlCurrency(m.ciro / m.adisyon)}</td>
                  <td className="num">{tlCurrency(m.iptal)}</td>
                  <td className="num">{pct((m.iptal / m.ciro) * 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <h3>Saatlik yoğunluk (dönem toplamı)</h3>
        <p className="hint">En yoğun saat 20:00 — akşam servisi cironun ~%60’ı</p>
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <BarChart data={HOURLY}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8e2" vertical={false} />
              <XAxis dataKey="hour" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(v) => `${Math.round(Number(v) / 1000)}k`} width={42} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => tlCurrency(Number(v ?? 0))} />
              <Bar dataKey="tutar" fill="#1f7a3a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
