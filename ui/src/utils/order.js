/** @param {string} iso */
export function formatOrderDateTime(iso) {
  return new Date(iso).toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/** @param {{ productName: string, quantity: number }[]} items */
export function formatOrderMenuSummary(items) {
  if (!items?.length) return '-'
  const first = items[0]
  const extra = items.length - 1
  const line = `${first.productName} × ${first.quantity}`
  return extra > 0 ? `${line} 외 ${extra}건` : line
}

/** @param {{ productName: string, quantity: number }[]} items */
export function formatOrderMenuDetail(items) {
  if (!items?.length) return '-'
  return items.map((i) => `${i.productName} × ${i.quantity}`).join(', ')
}
