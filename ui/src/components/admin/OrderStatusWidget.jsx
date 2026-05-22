import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { ORDER_STATUS } from '../../constants/orderStatus.js'
import { ROUTES } from '../../constants/routes.js'
import { formatPrice } from '../../utils/format.js'
import {
  formatOrderDateTime,
  formatOrderMenuDetail,
} from '../../utils/order.js'

export default function OrderStatusWidget() {
  const { orders, startManufacturing } = useCart()
  const recentOrders = orders.slice(0, 5)

  return (
    <section className="admin-panel">
      <header className="admin-panel__header">
        <h2>주문 현황</h2>
        <Link to={ROUTES.adminOrders} className="btn btn--secondary btn--sm">
          전체 주문 보기
        </Link>
      </header>
      {recentOrders.length === 0 ? (
        <p className="admin-panel__empty">접수된 주문이 없습니다.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>주문번호</th>
                <th>주문자</th>
                <th>주문 부품</th>
                <th>금액</th>
                <th>접수 일시</th>
                <th>상태</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                  <tr key={order.orderNumber}>
                    <td>{order.orderNumber}</td>
                    <td>{order.ordererName}</td>
                    <td className="admin-table__menu">
                      {formatOrderMenuDetail(order.items)}
                    </td>
                    <td>{formatPrice(order.totalAmount)}</td>
                    <td>{formatOrderDateTime(order.orderedAt)}</td>
                    <td>
                      <span
                        className={`status-badge status-badge--${order.status === ORDER_STATUS.RECEIVED ? 'received' : order.status === ORDER_STATUS.MANUFACTURING ? 'mfg' : 'default'}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td>
                      {order.status === ORDER_STATUS.RECEIVED ? (
                        <button
                          type="button"
                          className="btn btn--primary btn--sm"
                          onClick={() => startManufacturing(order.orderNumber)}
                        >
                          제조 시작
                        </button>
                      ) : (
                        <span className="admin-table__muted">—</span>
                      )}
                    </td>
                  </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
