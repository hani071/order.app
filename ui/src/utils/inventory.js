/** @param {number} stock */
export function getStockStatus(stock) {
  if (stock <= 0) return { label: '품절', level: 'out' }
  if (stock < 5) return { label: '주의', level: 'warn' }
  return { label: '정상', level: 'ok' }
}
