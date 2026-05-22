/**
 * @param {{ quantity: number, max: number, onChange: (delta: number) => void, disabled?: boolean }} props
 */
export default function QuantityControl({ quantity, max, onChange, disabled }) {
  return (
    <div className="qty-control">
      <button
        type="button"
        className="qty-control__btn"
        onClick={() => onChange(-1)}
        disabled={disabled || quantity <= 1}
        aria-label="수량 감소"
      >
        −
      </button>
      <span className="qty-control__value" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className="qty-control__btn"
        onClick={() => onChange(1)}
        disabled={disabled || quantity >= max}
        aria-label="수량 증가"
      >
        +
      </button>
    </div>
  )
}
