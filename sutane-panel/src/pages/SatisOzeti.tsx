import { BRANCH } from '../data/sutaneData'
import { Charts } from '../components/Charts'
import { KpiCards } from '../components/KpiCards'
import { tl, tlCurrency } from '../lib/format'
import type { AnalysisMode, DashboardSelection, DashboardSlice, PeriodChip } from '../lib/selectors'
import type { MonthKey } from '../data/sutaneData'

const PERIODS: { id: PeriodChip; label: string }[] = [
  { id: 'bugun', label: 'Bugün' },
  { id: 'dun', label: 'Dün' },
  { id: 'son7', label: 'Son 7 gün' },
  { id: 'son30', label: 'Son 30 gün' },
  { id: 'buAy', label: 'Bu ay' },
  { id: 'gecenAy', label: 'Geçen ay' },
  { id: 'tumDonem', label: 'Tüm dönem' },
]

type Props = {
  selection: DashboardSelection
  slice: DashboardSlice
  onPeriod: (p: PeriodChip) => void
  onAnalysis: (a: AnalysisMode) => void
  onMonth: (m: MonthKey | null) => void
  onGroup: (id: string | null) => void
  onSku: (id: string | null) => void
  onGetir: () => void
}

export function SatisOzeti({
  selection,
  slice,
  onPeriod,
  onAnalysis,
  onMonth,
  onGroup,
  onSku,
  onGetir,
}: Props) {
  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Satış Özeti</h2>
          <p>
            {BRANCH.branch} şubesi · eAdisyon {BRANCH.periodLabel}
          </p>
        </div>
        {(selection.selectedMonth || selection.selectedGroupId || selection.selectedSkuId) && (
          <button
            type="button"
            className="chip"
            onClick={() => {
              onMonth(null)
              onGroup(null)
              onSku(null)
            }}
          >
            Seçimi temizle
          </button>
        )}
      </div>

      <div className="chips">
        {PERIODS.map((p) => {
          // Ay çubuğundan seçimde period tumDonem kalır; chip'i o zaman kapat
          const fromChartMonth =
            selection.period === 'tumDonem' && selection.selectedMonth != null
          const chipOn =
            selection.period === p.id &&
            !selection.selectedGroupId &&
            !selection.selectedSkuId &&
            !fromChartMonth
          return (
            <button
              key={p.id}
              type="button"
              className={`chip ${chipOn ? 'on' : ''}`}
              onClick={() => onPeriod(p.id)}
            >
              {p.label}
            </button>
          )
        })}
      </div>

      <div className="tabs-row">
        <button
          type="button"
          className={`tab ${selection.analysis === 'aylik' ? 'on' : ''}`}
          onClick={() => onAnalysis('aylik')}
        >
          Aylık
        </button>
        <button
          type="button"
          className={`tab ${selection.analysis === 'donemsel' ? 'on' : ''}`}
          onClick={() => onAnalysis('donemsel')}
        >
          Dönemsel
        </button>
        <button type="button" className="btn-getir" onClick={onGetir}>
          Getir
        </button>
      </div>

      <KpiCards slice={slice} />

      <Charts
        slice={slice}
        selectedMonth={selection.selectedMonth}
        selectedGroupId={selection.selectedGroupId}
        onMonthClick={(key) => {
          onAnalysis('aylik')
          onMonth(selection.selectedMonth === key ? null : key)
        }}
        onGroupClick={(id) => onGroup(selection.selectedGroupId === id ? null : id)}
      />

      <div className="panel">
        <h3>Öne çıkan ürünler (SKU)</h3>
        <p className="hint">Satıra tıklayınca KPI, grafikler ve sağ rapor güncellenir</p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Ürün</th>
                <th className="num">Adet</th>
                <th className="num">Tutar</th>
                <th className="num">Pay</th>
              </tr>
            </thead>
            <tbody>
              {slice.skus.map((s) => {
                const pay = slice.ciro > 0 ? (s.tutar / slice.ciro) * 100 : 0
                return (
                  <tr
                    key={s.id}
                    className={selection.selectedSkuId === s.id ? 'on' : ''}
                    onClick={() => onSku(selection.selectedSkuId === s.id ? null : s.id)}
                  >
                    <td>{s.name}</td>
                    <td className="num">{tl(s.qty)}</td>
                    <td className="num">{tlCurrency(s.tutar)}</td>
                    <td className="num">%{pay.toFixed(1)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
