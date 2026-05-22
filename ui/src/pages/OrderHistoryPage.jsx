import { Link } from 'react-router-dom'
import { ROUTES } from '../constants/routes.js'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'

export default function OrderHistoryPage() {
  const { orders } = useCart()

  return (
    <section className="order-history">
      <h1>주문 내역</h1>

      {orders.length === 0 ? (
        <p className="order-history__empty">주문 내역이 없습니다.</p>
      ) : (
        <div className="order-history__table-wrap">
          <table className="order-history__table">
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
              {orders.map((order) => {
                const first = order.items[0]
                const extra = order.items.length - 1
                const productLabel =
                  extra > 0
                    ? `${first.productName} 외 ${extra}건`
                    : first.productName
                const totalQty = order.items.reduce((s, i) => s + i.quantity, 0)

                return (
                  <tr key={order.orderNumber}>
                    <td>{order.orderNumber}</td>
                    <td>{order.ordererName}</td>
                    <td>{productLabel}</td>
                    <td>{totalQty}</td>
                    <td>{formatPrice(order.totalAmount)}</td>
                    <td>
                      {new Date(order.orderedAt).toLocaleDateString('ko-KR')}
                    </td>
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

      <div className="order-page__actions">
        <Link to={ROUTES.home} className="btn btn--primary">
          상품 목록
        </Link>
      </div>
    </section>
  )
}
