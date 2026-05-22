import { Link, useNavigate } from 'react-router-dom'
import CartTable from '../components/cart/CartTable.jsx'
import { ROUTES } from '../constants/routes.js'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'

export default function CartPage() {
  const navigate = useNavigate()
  const { cartDetails, cartTotal } = useCart()

  const goOrder = () => {
    if (cartDetails.length === 0) return
    navigate(ROUTES.order)
  }

  return (
    <section className="cart-page">
      <h1>장바구니</h1>
      <CartTable />
      <div className="cart-page__footer">
        <div className="cart-page__total">
          <span>총 금액</span>
          <strong>{formatPrice(cartTotal)}</strong>
        </div>
        <div className="cart-page__actions">
          <Link to={ROUTES.home} className="btn btn--secondary">
            계속 쇼핑하기
          </Link>
          <button
            type="button"
            className="btn btn--primary"
            onClick={goOrder}
            disabled={cartDetails.length === 0}
          >
            주문하기
          </button>
        </div>
      </div>
    </section>
  )
}
