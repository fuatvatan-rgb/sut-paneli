import { BRANCH } from '../data/sutaneData'

export function TopBar() {
  return (
    <header className="topbar">
      <div className="logo-dot">S</div>
      <div>
        <h1>Sütane · Yönetim Dashboard</h1>
        <p className="sub">{BRANCH.address}</p>
      </div>
      <div className="branch-chip">Şube: {BRANCH.branch}</div>
    </header>
  )
}
