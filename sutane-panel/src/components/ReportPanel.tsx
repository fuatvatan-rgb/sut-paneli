import { tlCurrency, pct, tl } from '../lib/format'
import type { DashboardSlice } from '../lib/selectors'

type Props = {
  slice: DashboardSlice
}

export function ReportPanel({ slice }: Props) {
  const maxGroup = Math.max(...slice.groups.map((g) => g.tutar), 1)
  const maxSku = Math.max(...slice.skus.map((s) => s.tutar), 1)

  return (
    <aside className="report-panel" aria-label="Rapor paneli">
      <div className="rp-title">Rapor</div>
      <h3>{slice.label}</h3>
      <div className="rp-sub">Seçime göre güncellenir · sağ sabit panel</div>

      <div className="rp-kpi">
        <div className="l">Net ciro</div>
        <div className="v">{tlCurrency(slice.ciro)}</div>
      </div>
      <div className="rp-kpi">
        <div className="l">Adisyon / Ort. fiş</div>
        <div className="v">
          {tl(slice.adisyon)} · {tlCurrency(slice.ortFis)}
        </div>
      </div>
      <div className="rp-kpi">
        <div className="l">İptal</div>
        <div className="v">
          {tlCurrency(slice.iptal)} · {pct(slice.iptalOran)}
        </div>
      </div>

      <div className="rp-section">
        <h4>Ödeme kırılımı</h4>
        <div className="rp-row">
          <span>Nakit</span>
          <span>{tlCurrency(slice.nakit)}</span>
        </div>
        <div className="rp-row">
          <span>Banka kartı</span>
          <span>{tlCurrency(slice.kk)}</span>
        </div>
        <div className="rp-row">
          <span>Diğer</span>
          <span>{tlCurrency(slice.diger)}</span>
        </div>
      </div>

      <div className="rp-section">
        <h4>Ürün grubu</h4>
        {slice.groups.slice(0, 8).map((g) => (
          <div key={g.id} style={{ marginBottom: 8 }}>
            <div className="rp-row" style={{ border: 0, paddingBottom: 0 }}>
              <span>{g.name}</span>
              <span>{tlCurrency(g.tutar)}</span>
            </div>
            <div className="rp-bar">
              <i style={{ width: `${Math.round((g.tutar / maxGroup) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="rp-section">
        <h4>SKU kırılımı</h4>
        {slice.skus.slice(0, 10).map((s) => (
          <div key={s.id} style={{ marginBottom: 8 }}>
            <div className="rp-row" style={{ border: 0, paddingBottom: 0 }}>
              <span>{s.name}</span>
              <span>
                {tl(s.qty)} · {tlCurrency(s.tutar)}
              </span>
            </div>
            <div className="rp-bar">
              <i style={{ width: `${Math.round((s.tutar / maxSku) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}
