import { useCart } from '../../context/CartContext.jsx'
import { getStockStatus } from '../../utils/inventory.js'

export default function InventoryWidget() {
  const { inventoryMenuProducts, adjustStock } = useCart()

  return (
    <section className="admin-panel">
      <header className="admin-panel__header">
        <h2>재고 현황</h2>
      </header>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>부품</th>
              <th>현재 재고</th>
              <th>재고 상태</th>
              <th>조정</th>
            </tr>
          </thead>
          <tbody>
            {inventoryMenuProducts.map((product) => {
              const status = getStockStatus(product.stock)
              const maxStock = 99
              const barWidth = Math.min(100, (product.stock / maxStock) * 100)

              return (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>
                    <strong>{product.stock}</strong>개
                  </td>
                  <td>
                    <div className="stock-status">
                      <div className="stock-status__bar">
                        <span
                          className={`stock-status__fill stock-status__fill--${status.level}`}
                          style={{ width: `${barWidth}%` }}
                        />
                      </div>
                      <span
                        className={`stock-status__label stock-status__label--${status.level}`}
                      >
                        {status.label}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="stock-adjust">
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => adjustStock(product.id, -1)}
                        disabled={product.stock <= 0}
                        aria-label={`${product.name} 재고 감소`}
                      >
                        −
                      </button>
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => adjustStock(product.id, 1)}
                        aria-label={`${product.name} 재고 증가`}
                      >
                        +
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="admin-panel__hint">
        CPU · GPU · RAM 재고 기준: 5개 미만 <strong>주의</strong>, 0개{' '}
        <strong>품절</strong>, 그 외 <strong>정상</strong>
      </p>
    </section>
  )
}
