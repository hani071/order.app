import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { ROUTES } from '../../constants/routes.js'
import { formatPrice } from '../../utils/format.js'
import ProductImage from '../product/ProductImage.jsx'

export default function ProductManagementWidget() {
  const { products } = useCart()
  const displayProducts = products.slice(0, 5)

  return (
    <section className="admin-panel">
      <header className="admin-panel__header">
        <h2>상품 관리</h2>
        <Link to={ROUTES.adminProductsNew} className="btn btn--primary btn--sm">
          + 상품 추가
        </Link>
      </header>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>상품</th>
              <th>상품명</th>
              <th>가격</th>
              <th>재고</th>
              <th>카테고리</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            {displayProducts.map((product) => (
              <tr key={product.id}>
                <td>
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    className="admin-table__thumb"
                  />
                </td>
                <td>{product.name}</td>
                <td>{formatPrice(product.price)}</td>
                <td>{product.stock}개</td>
                <td>{product.category}</td>
                <td>
                  <div className="admin-table__actions">
                    <Link
                      to={ROUTES.adminProducts}
                      className="btn btn--secondary btn--sm"
                    >
                      수정
                    </Link>
                    <button type="button" className="btn btn--danger btn--sm" disabled>
                      삭제
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <nav className="admin-pagination" aria-label="페이지">
        <span className="admin-pagination__item admin-pagination__item--active">
          1
        </span>
        <span className="admin-pagination__item">2</span>
        <span className="admin-pagination__item">3</span>
      </nav>
    </section>
  )
}
