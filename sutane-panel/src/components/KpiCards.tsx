import { pct, tl, tlCurrency } from '../lib/format'
import type { DashboardSlice } from '../lib/selectors'

type Props = {
  slice: DashboardSlice
}

export function KpiCards({ slice }: Props) {
  const items = [
    { label: 'Net ciro', value: tlCurrency(slice.ciro), hint: slice.label },
    { label: 'Adisyon', value: tl(slice.adisyon), hint: 'fiş adedi' },
    { label: 'Ort. fiş', value: tlCurrency(slice.ortFis), hint: 'ciro / adisyon' },
    { label: 'İptal', value: tlCurrency(slice.iptal), hint: pct(slice.iptalOran) },
    { label: 'Banka KK', value: tlCurrency(slice.kk), hint: 'tahsilat' },
    { label: 'Nakit', value: tlCurrency(slice.nakit), hint: 'kasa' },
  ]

  return (
    <div className="kpi-grid">
      {items.map((k) => (
        <div className="kpi" key={k.label}>
          <div className="label">{k.label}</div>
          <div className="value">{k.value}</div>
          <div className="hint">{k.hint}</div>
        </div>
      ))}
    </div>
  )
}
