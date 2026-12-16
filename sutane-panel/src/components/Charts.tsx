import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { tlCurrency } from '../lib/format'
import type { DashboardSlice } from '../lib/selectors'
import type { MonthKey } from '../data/sutaneData'

const GREEN = ['#1f7a3a', '#2a9a4a', '#3cb05c', '#163024', '#6fbf84', '#8fd4a4', '#b7e4c4']

type Props = {
  slice: DashboardSlice
  selectedMonth: MonthKey | null
  selectedGroupId: string | null
  onMonthClick: (key: MonthKey) => void
  onGroupClick: (id: string) => void
}

export function Charts({
  slice,
  selectedMonth,
  selectedGroupId,
  onMonthClick,
  onGroupClick,
}: Props) {
  const pieData = slice.groups.map((g) => ({
    name: g.name,
    value: g.tutar,
    id: g.id,
  }))

  return (
    <div className="charts">
      <div className="panel">
        <h3>Aylık ciro</h3>
        <p className="hint">Çubuğa tıklayınca tüm panel ve sağ rapor güncellenir</p>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={slice.months} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8e2" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `${Math.round(Number(v) / 1000)}k`}
                width={42}
              />
              <Tooltip
                formatter={(v) => tlCurrency(Number(v ?? 0))}
                labelFormatter={(l) => String(l)}
                contentStyle={{ borderRadius: 10, borderColor: '#d9e0d9' }}
              />
              <Bar
                dataKey="ciro"
                radius={[6, 6, 0, 0]}
                cursor="pointer"
                onClick={(data) => {
                  // Recharts 3: click payload is nested under `.payload`
                  const row = data as { key?: MonthKey; payload?: { key?: MonthKey } }
                  const key = row.payload?.key ?? row.key
                  if (key) onMonthClick(key)
                }}
              >
                {slice.months.map((m) => (
                  <Cell
                    key={m.key}
                    fill={selectedMonth === m.key ? '#163024' : '#1f7a3a'}
                    opacity={selectedMonth && selectedMonth !== m.key ? 0.45 : 1}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel">
        <h3>Ürün grubu dağılımı</h3>
        <p className="hint">Dilime veya satıra tıklayın</p>
        <div style={{ width: '100%', height: 200 }}>
          {pieData.length === 0 ? (
            <p className="hint" style={{ paddingTop: 48, textAlign: 'center' }}>
              Bu seçimde grup verisi yok
            </p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={78}
                  paddingAngle={2}
                  cursor="pointer"
                  onClick={(_, index) => {
                    const row = pieData[index]
                    if (row) onGroupClick(row.id)
                  }}
                >
                  {pieData.map((entry, i) => (
                    <Cell
                      key={entry.id}
                      fill={GREEN[i % GREEN.length]}
                      opacity={selectedGroupId && selectedGroupId !== entry.id ? 0.35 : 1}
                      stroke={selectedGroupId === entry.id ? '#fff' : 'transparent'}
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => tlCurrency(Number(v ?? 0))} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
        <div style={{ display: 'grid', gap: 4, marginTop: 4 }}>
          {pieData.slice(0, 6).map((g, i) => (
            <button
              key={g.id}
              type="button"
              onClick={() => onGroupClick(g.id)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 8,
                border: 0,
                background: selectedGroupId === g.id ? '#e8f5ec' : 'transparent',
                borderRadius: 6,
                padding: '4px 6px',
                cursor: 'pointer',
                fontSize: 12,
                color: 'inherit',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <i
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 99,
                    background: GREEN[i % GREEN.length],
                    display: 'inline-block',
                  }}
                />
                {g.name}
              </span>
              <strong>{tlCurrency(g.value)}</strong>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
