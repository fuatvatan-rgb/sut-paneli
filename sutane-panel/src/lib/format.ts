export function tl(n: number, digits = 0): string {
  return new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(n)
}

export function tlCurrency(n: number, digits = 0): string {
  return `${tl(n, digits)} TL`
}

export function pct(n: number, digits = 2): string {
  return `%${tl(n, digits)}`
}

export function shortDate(iso: string): string {
  const d = new Date(iso + 'T12:00:00')
  return d.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' })
}
