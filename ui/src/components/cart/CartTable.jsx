import { useCart } from '../../context/CartContext.jsx'
import { formatPrice } from '../../utils/format.js'
import QuantityControl from '../common/QuantityControl.jsx'
import ProductImage from '../product/ProductImage.jsx'

/**
 * @param {{ readOnly?: boolean }} props
 */
export default function CartTable({ readOnly = false }) {
  const { cartDetails, updateQuantity, removeFromCart } = useCart()

  if (cartDetails.length === 0) {
    return <p className="cart-empty">장바구니가 비어 있습니다.</p>
  }

  return (
    <div className="cart-table-wrap">
      <table className="cart-table">
        <thead>
          <tr>
            <th>상품</th>
            <th>가격</th>
            <th>수량</th>
            <th>합계</th>
            {!readOnly && <th>삭제</th>}
          </tr>
        </thead>
        <tbody>
          {cartDetails.map((item) => (
            <tr key={item.productId}>
              <td>
                <div className="cart-table__product">
                  <ProductImage
                    src={item.product.image}
                    alt={item.product.name}
                    className="cart-table__thumb"
                  />
                  <span>{item.product.name}</span>
                </div>
              </td>
              <td>{formatPrice(item.product.price)}</td>
              <td>
                {readOnly ? (
                  item.quantity
                ) : (
                  <QuantityControl
                    quantity={item.quantity}
                    max={item.product.stock}
                    onChange={(delta) => updateQuantity(item.productId, delta)}
                  />
                )}
              </td>
              <td>{formatPrice(item.lineTotal)}</td>
              {!readOnly && (
                <td>
                  <button
                    type="button"
                    className="cart-table__remove"
                    onClick={() => removeFromCart(item.productId)}
                    aria-label={`${item.product.name} 삭제`}
                  >
                    ×
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
