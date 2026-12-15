import { useState } from 'react'

export type PageId =
  | 'satis-ozeti'
  | 'donemsel'
  | 'urun'
  | 'forecast'
  | 'satinalma'

type Props = {
  page: PageId
  onNavigate: (page: PageId) => void
}

const MENUS: {
  id: string
  label: string
  items: { id: PageId; label: string }[]
}[] = [
  {
    id: 'satis',
    label: 'SATIŞ',
    items: [
      { id: 'satis-ozeti', label: 'Satış Özeti' },
      { id: 'donemsel', label: 'Dönemsel Rapor' },
      { id: 'urun', label: 'Ürün Raporu' },
      { id: 'forecast', label: 'Satış Forecast' },
    ],
  },
  {
    id: 'satinalma',
    label: 'SATINALMA',
    items: [{ id: 'satinalma', label: 'Cari · Miktar / Fiyat' }],
  },
]

export function Sidebar({ page, onNavigate }: Props) {
  const [open, setOpen] = useState<Record<string, boolean>>({
    satis: true,
    satinalma: true,
  })

  return (
    <aside className="sidebar">
      <div className="brand-mark">
        <div className="brand">SÜTANE</div>
        <div className="panel-tag">Patron Paneli</div>
      </div>

      {MENUS.map((section) => (
        <div className="nav-section" key={section.id}>
          <button
            type="button"
            className={`nav-section-btn ${open[section.id] ? 'open' : ''}`}
            onClick={() => setOpen((s) => ({ ...s, [section.id]: !s[section.id] }))}
          >
            <span>{section.label}</span>
            <span className="chev">›</span>
          </button>
          {open[section.id] && (
            <div className="nav-items">
              {section.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${page === item.id ? 'active' : ''}`}
                  onClick={() => onNavigate(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </aside>
  )
}
