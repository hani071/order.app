import { useState } from 'react'
import { Link } from 'react-router-dom'
import CartTable from '../components/cart/CartTable.jsx'
import { ROUTES } from '../constants/routes.js'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'

export default function OrderPage() {
  const { cartDetails, cartTotal, ordererName, placeOrder } = useCart()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [completedOrder, setCompletedOrder] = useState(null)

  if (cartDetails.length === 0 && !completedOrder) {
    return (
      <section className="order-page">
        <h1>주문하기</h1>
        <p className="order-page__alert">장바구니에 담긴 상품이 없습니다.</p>
        <div className="order-page__actions">
          <Link to={ROUTES.cart} className="btn btn--secondary">
            장바구니로 이동
          </Link>
          <Link to={ROUTES.home} className="btn btn--primary">
            상품 목록
          </Link>
        </div>
      </section>
    )
  }

  if (completedOrder) {
    return (
      <section className="order-page order-page--done">
        <h1>주문 완료</h1>
        <div className="order-success">
          <p className="order-success__msg">주문이 완료되었습니다.</p>
          <dl className="order-success__info">
            <div>
              <dt>주문번호</dt>
              <dd>{completedOrder.orderNumber}</dd>
            </div>
            <div>
              <dt>총 결제 금액</dt>
              <dd>{formatPrice(completedOrder.totalAmount)}</dd>
            </div>
            <div>
              <dt>주문일</dt>
              <dd>
                {new Date(completedOrder.orderedAt).toLocaleString('ko-KR')}
              </dd>
            </div>
            <div>
              <dt>상태</dt>
              <dd>{completedOrder.status} (관리자 제조 대기)</dd>
            </div>
          </dl>
          <div className="order-page__actions">
            <Link to={ROUTES.orderHistory} className="btn btn--primary">
              주문 내역 보기
            </Link>
            <Link to={ROUTES.home} className="btn btn--secondary">
              계속 쇼핑하기
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const handleConfirm = async () => {
    setError('')
    setSubmitting(true)
    const result = placeOrder()
    setSubmitting(false)

    if (!result.ok) {
      setError(result.message)
      return
    }

    setCompletedOrder(result.order)
  }

  return (
    <section className="order-page">
      <h1>주문하기</h1>
      <CartTable readOnly />
      <div className="order-page__summary">
        <p className="order-page__total">
          총 금액 <strong>{formatPrice(cartTotal)}</strong>
        </p>
      </div>

      <div className="order-page__orderer">
        <h2>주문자 정보</h2>
        <label className="order-page__field">
          <span>주문자명</span>
          <input type="text" value={ordererName} readOnly />
        </label>
      </div>

      {error && <p className="order-page__error">{error}</p>}

      <div className="order-page__actions">
        <Link to={ROUTES.cart} className="btn btn--secondary">
          장바구니로 돌아가기
        </Link>
        <button
          type="button"
          className="btn btn--primary"
          onClick={handleConfirm}
          disabled={submitting}
        >
          {submitting ? '처리 중…' : '주문 확정'}
        </button>
      </div>
    </section>
  )
}
