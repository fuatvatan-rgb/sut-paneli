import { useMemo, useState } from 'react'
import { Sidebar, type PageId } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { ReportPanel } from './components/ReportPanel'
import { SatisOzeti } from './pages/SatisOzeti'
import { DonemselRapor } from './pages/DonemselRapor'
import { UrunRaporu } from './pages/UrunRaporu'
import { Forecast } from './pages/Forecast'
import { Satinalma } from './pages/Satinalma'
import {
  resolveSlice,
  type AnalysisMode,
  type DashboardSelection,
  type PeriodChip,
} from './lib/selectors'
import type { MonthKey } from './data/sutaneData'

export default function App() {
  const [page, setPage] = useState<PageId>('satis-ozeti')
  const [selection, setSelection] = useState<DashboardSelection>({
    period: 'tumDonem',
    analysis: 'aylik',
    selectedMonth: null,
    selectedGroupId: null,
    selectedSkuId: null,
  })
  const [tick, setTick] = useState(0)

  const slice = useMemo(() => resolveSlice(selection), [selection, tick])

  const setPeriod = (period: PeriodChip) => {
    setSelection((s) => ({
      ...s,
      period,
      selectedMonth: period === 'buAy' ? 'Ara' : period === 'gecenAy' ? 'Kas' : null,
      selectedSkuId: null,
      selectedGroupId: null,
    }))
  }

  const setAnalysis = (analysis: AnalysisMode) => {
    setSelection((s) => ({ ...s, analysis }))
  }

  const setMonth = (selectedMonth: MonthKey | null) => {
    setSelection((s) => ({
      ...s,
      selectedMonth,
      // Ay çubuğu seçimi dönem chip'ini geçersiz kılar; chip vurgusu kalkar
      period: selectedMonth ? 'tumDonem' : s.period,
      analysis: 'aylik',
      selectedSkuId: null,
      selectedGroupId: null,
    }))
  }

  const setGroup = (selectedGroupId: string | null) => {
    setSelection((s) => ({ ...s, selectedGroupId, selectedSkuId: null }))
  }

  const setSku = (selectedSkuId: string | null) => {
    setSelection((s) => ({ ...s, selectedSkuId }))
  }

  const showReport = page !== 'satinalma'

  return (
    <div className="app-shell">
      <Sidebar page={page} onNavigate={setPage} />
      <div className="main-col">
        <TopBar />
        <div className={showReport ? 'content-with-report' : undefined}>
          <main className="content">
            {page === 'satis-ozeti' && (
              <SatisOzeti
                selection={selection}
                slice={slice}
                onPeriod={setPeriod}
                onAnalysis={setAnalysis}
                onMonth={setMonth}
                onGroup={setGroup}
                onSku={setSku}
                onGetir={() => setTick((t) => t + 1)}
              />
            )}
            {page === 'donemsel' && <DonemselRapor slice={slice} />}
            {page === 'urun' && (
              <UrunRaporu
                selection={selection}
                slice={slice}
                onGroup={setGroup}
                onSku={setSku}
              />
            )}
            {page === 'forecast' && <Forecast />}
            {page === 'satinalma' && <Satinalma />}
          </main>
          {showReport && <ReportPanel slice={slice} />}
        </div>
      </div>
    </div>
  )
}
