import { GROUPS, TOP_SKU } from '../data/sutaneData'
import { KpiCards } from '../components/KpiCards'
import { tl, tlCurrency } from '../lib/format'
import type { DashboardSelection, DashboardSlice } from '../lib/selectors'

type Props = {
  selection: DashboardSelection
  slice: DashboardSlice
  onGroup: (id: string | null) => void
  onSku: (id: string | null) => void
}

export function UrunRaporu({ selection, slice, onGroup, onSku }: Props) {
  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Ürün Raporu</h2>
          <p>Grup ve SKU kırılımı · tıklayınca sağ rapor güncellenir</p>
        </div>
      </div>

      <KpiCards slice={slice} />

      <div className="charts">
        <div className="panel">
          <h3>Ürün grupları</h3>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>Grup</th>
                  <th className="num">Adet</th>
                  <th className="num">Tutar</th>
                </tr>
              </thead>
              <tbody>
                {GROUPS.map((g) => {
                  const row = slice.groups.find((x) => x.id === g.id)
                  return (
                    <tr
                      key={g.id}
                      className={selection.selectedGroupId === g.id ? 'on' : ''}
                      onClick={() => onGroup(selection.selectedGroupId === g.id ? null : g.id)}
                    >
                      <td>{g.name}</td>
                      <td className="num">{tl(row?.qty ?? 0)}</td>
                      <td className="num">{tlCurrency(row?.tutar ?? 0)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <h3>Top SKU</h3>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>Ürün</th>
                  <th className="num">Adet</th>
                  <th className="num">Tutar</th>
                </tr>
              </thead>
              <tbody>
                {TOP_SKU.map((s) => {
                  const row = slice.skus.find((x) => x.id === s.id) ?? s
                  return (
                    <tr
                      key={s.id}
                      className={selection.selectedSkuId === s.id ? 'on' : ''}
                      onClick={() => onSku(selection.selectedSkuId === s.id ? null : s.id)}
                    >
                      <td>{s.name}</td>
                      <td className="num">{tl(row.qty)}</td>
                      <td className="num">{tlCurrency(row.tutar)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
