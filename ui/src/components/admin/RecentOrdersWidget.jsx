import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { ROUTES } from '../../constants/routes.js'
import { formatPrice } from '../../utils/format.js'
import {
  formatOrderDateTime,
  formatOrderMenuSummary,
} from '../../utils/order.js'

export default function RecentOrdersWidget() {
  const { orders } = useCart()
  const recentOrders = orders.slice(0, 5)

  return (
    <section className="admin-panel">
      <header className="admin-panel__header">
        <h2>최근 주문 내역</h2>
        <Link to={ROUTES.adminOrders} className="btn btn--secondary btn--sm">
          전체 주문 보기
        </Link>
      </header>
      {recentOrders.length === 0 ? (
        <p className="admin-panel__empty">주문 내역이 없습니다.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>주문번호</th>
                <th>주문자</th>
                <th>상품</th>
                <th>수량</th>
                <th>주문금액</th>
                <th>주문일</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => {
                const totalQty = order.items.reduce((s, i) => s + i.quantity, 0)

                return (
                  <tr key={order.orderNumber}>
                    <td>{order.orderNumber}</td>
                    <td>{order.ordererName}</td>
                    <td>{formatOrderMenuSummary(order.items)}</td>
                    <td>{totalQty}</td>
                    <td>{formatPrice(order.totalAmount)}</td>
                    <td>{formatOrderDateTime(order.orderedAt)}</td>
                    <td>
                      <span className="status-badge">{order.status}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
