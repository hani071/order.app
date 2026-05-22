import { useCart } from '../../context/CartContext.jsx'
import { formatPrice } from '../../utils/format.js'

const cards = [
  { key: 'totalOrders', label: '전체 주문 수', suffix: '건', icon: '🛒' },
  { key: 'totalSales', label: '총 매출', format: 'price', icon: '📦' },
  { key: 'inStockProductCount', label: '재고 상품 수', suffix: '개', icon: '📦' },
  { key: 'memberCount', label: '회원 수', suffix: '명', icon: '👥' },
]

export default function SummaryCards() {
  const { dashboardSummary } = useCart()

  return (
    <div className="admin-summary">
      {cards.map(({ key, label, suffix, format, icon }) => (
        <article key={key} className="admin-summary__card">
          <span className="admin-summary__icon" aria-hidden="true">
            {icon}
          </span>
          <div>
            <p className="admin-summary__label">{label}</p>
            <p className="admin-summary__value">
              {format === 'price'
                ? formatPrice(dashboardSummary[key])
                : `${dashboardSummary[key].toLocaleString('ko-KR')}${suffix}`}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
