import {
  GROUPS,
  MONTHS,
  PERIOD_PRESETS,
  TOP_SKU,
  TOTAL,
  type GroupRow,
  type MonthKey,
  type SkuRow,
} from '../data/sutaneData'

export type PeriodChip =
  | 'bugun'
  | 'dun'
  | 'son7'
  | 'son30'
  | 'buAy'
  | 'gecenAy'
  | 'tumDonem'

export type AnalysisMode = 'aylik' | 'donemsel'

export type DashboardSelection = {
  period: PeriodChip
  analysis: AnalysisMode
  selectedMonth: MonthKey | null
  selectedGroupId: string | null
  selectedSkuId: string | null
}

export type DashboardSlice = {
  label: string
  ciro: number
  adisyon: number
  ortFis: number
  iptal: number
  iptalOran: number
  nakit: number
  kk: number
  diger: number
  groups: { id: string; name: string; qty: number; tutar: number }[]
  skus: { id: string; name: string; groupId: string; qty: number; tutar: number; image?: string }[]
  months: { key: MonthKey; label: string; ciro: number; adisyon: number }[]
  scale: number
}

function monthShare(key: MonthKey): number {
  const m = MONTHS.find((x) => x.key === key)!
  return m.ciro / TOTAL.ciro
}

function scaleSku(sku: SkuRow, scale: number, groupFilter: string | null): SkuRow | null {
  if (groupFilter && sku.groupId !== groupFilter) return null
  return {
    ...sku,
    qty: Math.max(1, Math.round(sku.qty * scale)),
    tutar: Math.round(sku.tutar * scale),
  }
}

function scaleGroups(
  scale: number,
  month: MonthKey | null,
  groupFilter: string | null,
): GroupRow[] {
  return GROUPS.filter((g) => !groupFilter || g.id === groupFilter)
    .map((g) => {
      if (month) {
        const tutar = g.byMonth[month]
        const baseShare = g.tutar > 0 ? tutar / g.tutar : 0
        return {
          ...g,
          tutar,
          qty: Math.max(tutar > 0 ? 1 : 0, Math.round(g.qty * baseShare)),
        }
      }
      return {
        ...g,
        tutar: Math.round(g.tutar * scale),
        qty: Math.max(1, Math.round(g.qty * scale)),
      }
    })
    .filter((g) => g.tutar > 0)
    .sort((a, b) => b.tutar - a.tutar)
}

export function resolveSlice(sel: DashboardSelection): DashboardSlice {
  const preset = PERIOD_PRESETS[sel.period]
  let scale = 1
  let label: string = PERIOD_PRESETS.tumDonem.label
  let ciro = TOTAL.ciro
  let adisyon = TOTAL.adisyon
  let iptal = TOTAL.iptal
  let nakit = MONTHS.reduce((s, m) => s + m.nakit, 0)
  let kk = MONTHS.reduce((s, m) => s + m.kk, 0)
  let diger = MONTHS.reduce((s, m) => s + m.diger, 0)
  let month: MonthKey | null = sel.selectedMonth

  if (sel.analysis === 'aylik' && month) {
    const m = MONTHS.find((x) => x.key === month)!
    scale = monthShare(month)
    label = m.label
    ciro = m.ciro
    adisyon = m.adisyon
    iptal = m.iptal
    nakit = m.nakit
    kk = m.kk
    diger = m.diger
  } else if ('month' in preset && preset.month) {
    month = preset.month
    const m = MONTHS.find((x) => x.key === month)!
    scale = monthShare(month)
    label = `${preset.label} · ${m.label}`
    ciro = m.ciro
    adisyon = m.adisyon
    iptal = m.iptal
    nakit = m.nakit
    kk = m.kk
    diger = m.diger
  } else if ('shareOfTotal' in preset) {
    scale = preset.shareOfTotal
    label = String(preset.label)
    if (sel.period !== 'tumDonem' && 'ciro' in preset) {
      ciro = Math.round(preset.ciro)
      adisyon = Math.round(preset.adisyon)
      iptal = Math.round(preset.iptal)
      nakit = Math.round(nakit * scale)
      kk = Math.round(kk * scale)
      diger = Math.round(diger * scale)
    }
  }

  let groups = scaleGroups(scale, month, sel.selectedGroupId)
  let skus = TOP_SKU.map((s) => scaleSku(s, scale, sel.selectedGroupId)).filter(
    Boolean,
  ) as SkuRow[]

  if (sel.selectedSkuId) {
    const sku = skus.find((s) => s.id === sel.selectedSkuId)
    if (sku) {
      ciro = sku.tutar
      adisyon = Math.max(1, Math.round(sku.qty * 0.72))
      iptal = Math.round(ciro * (TOTAL.iptalOran / 100))
      nakit = Math.round(ciro * 0.09)
      kk = Math.round(ciro * 0.83)
      diger = Math.max(0, ciro - nakit - kk)
      scale = sku.tutar / TOTAL.ciro
      label = `${label} · ${sku.name}`
      skus = [sku]
      groups = groups.filter((g) => g.id === sku.groupId).map((g) => ({
        ...g,
        tutar: sku.tutar,
        qty: sku.qty,
      }))
    }
  } else if (sel.selectedGroupId) {
    const g = groups[0]
    if (g) {
      ciro = g.tutar
      adisyon = Math.max(1, Math.round(g.qty * 0.55))
      iptal = Math.round(ciro * (TOTAL.iptalOran / 100))
      nakit = Math.round(ciro * 0.09)
      kk = Math.round(ciro * 0.83)
      diger = Math.max(0, ciro - nakit - kk)
      label = `${label} · ${g.name}`
    }
  }

  const ortFis = adisyon > 0 ? ciro / adisyon : 0
  const iptalOran = ciro > 0 ? (iptal / ciro) * 100 : 0

  const months = MONTHS.map((m) => {
    if (sel.selectedGroupId) {
      const g = GROUPS.find((x) => x.id === sel.selectedGroupId)!
      const tutar = g.byMonth[m.key]
      return {
        key: m.key,
        label: m.key,
        ciro: tutar,
        adisyon: Math.max(tutar > 0 ? 1 : 0, Math.round(m.adisyon * (tutar / Math.max(m.ciro, 1)))),
      }
    }
    if (sel.selectedSkuId) {
      const sku = TOP_SKU.find((x) => x.id === sel.selectedSkuId)!
      const g = GROUPS.find((x) => x.id === sku.groupId)!
      const groupMonth = g.byMonth[m.key]
      const skuShare = sku.tutar / g.tutar
      const tutar = Math.round(groupMonth * skuShare)
      return {
        key: m.key,
        label: m.key,
        ciro: tutar,
        adisyon: Math.max(tutar > 0 ? 1 : 0, Math.round(sku.qty * (groupMonth / g.tutar) * 0.72)),
      }
    }
    return { key: m.key, label: m.key, ciro: m.ciro, adisyon: m.adisyon }
  })

  return {
    label,
    ciro,
    adisyon,
    ortFis,
    iptal,
    iptalOran,
    nakit,
    kk,
    diger,
    groups,
    skus: skus.sort((a, b) => b.tutar - a.tutar),
    months,
    scale,
  }
}
