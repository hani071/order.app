/** @param {number} amount */
export function formatPrice(amount) {
  return `${amount.toLocaleString('ko-KR')}원`
}

/** @param {number} price @param {number} quantity */
export function lineTotal(price, quantity) {
  return price * quantity
}
