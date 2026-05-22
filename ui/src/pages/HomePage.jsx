import MiniCart from '../components/cart/MiniCart.jsx'
import ProductCard from '../components/product/ProductCard.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function HomePage() {
  const { products } = useCart()

  return (
    <div className="shop-layout">
      <section className="shop-layout__main">
        <h1>상품 목록</h1>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <MiniCart />
    </div>
  )
}
