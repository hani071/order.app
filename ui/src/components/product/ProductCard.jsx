import { useCart } from '../../context/CartContext.jsx'
import { formatPrice } from '../../utils/format.js'
import ProductImage from './ProductImage.jsx'

/**
 * @param {{ product: { id: string, name: string, price: number, stock: number, image: string | null } }} props
 */
export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const outOfStock = product.stock < 1

  return (
    <article className="product-card">
      <ProductImage
        src={product.image}
        alt={product.name}
        className="product-card__image"
      />
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__price">가격 {formatPrice(product.price)}</p>
      <p className="product-card__stock">재고 {product.stock}개</p>
      <button
        type="button"
        className="btn btn--primary btn--block"
        onClick={() => addToCart(product.id)}
        disabled={outOfStock}
      >
        {outOfStock ? '품절' : '장바구니 담기'}
      </button>
    </article>
  )
}
