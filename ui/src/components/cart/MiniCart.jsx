import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { ROUTES } from '../../constants/routes.js'
import { formatPrice } from '../../utils/format.js'
import QuantityControl from '../common/QuantityControl.jsx'
import ProductImage from '../product/ProductImage.jsx'

export default function MiniCart() {
  const navigate = useNavigate()
  const { cartDetails, cartTotal, updateQuantity, removeFromCart, clearCart } =
    useCart()

  const goOrder = () => {
    if (cartDetails.length === 0) return
    navigate(ROUTES.order)
  }

  return (
    <aside className="mini-cart">
      <h2 className="mini-cart__title">장바구니</h2>

      {cartDetails.length === 0 ? (
        <p className="mini-cart__empty">담은 상품이 없습니다.</p>
      ) : (
        <ul className="mini-cart__list">
          {cartDetails.map((item) => (
            <li key={item.productId} className="mini-cart__item">
              <ProductImage
                src={item.product.image}
                alt={item.product.name}
                className="mini-cart__thumb"
              />
              <div className="mini-cart__info">
                <p className="mini-cart__name">{item.product.name}</p>
                <p className="mini-cart__price">{formatPrice(item.product.price)}</p>
                <QuantityControl
                  quantity={item.quantity}
                  max={item.product.stock}
                  onChange={(delta) => updateQuantity(item.productId, delta)}
                />
                <p className="mini-cart__line">{formatPrice(item.lineTotal)}</p>
              </div>
              <button
                type="button"
                className="mini-cart__remove"
                onClick={() => removeFromCart(item.productId)}
                aria-label="삭제"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mini-cart__footer">
        <div className="mini-cart__total">
          <span>총 금액</span>
          <strong>{formatPrice(cartTotal)}</strong>
        </div>
        <div className="mini-cart__actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={clearCart}
            disabled={cartDetails.length === 0}
          >
            장바구니 비우기
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={goOrder}
            disabled={cartDetails.length === 0}
          >
            주문하기
          </button>
        </div>
        <Link to={ROUTES.cart} className="mini-cart__link">
          장바구니 화면 보기
        </Link>
      </div>
    </aside>
  )
}
