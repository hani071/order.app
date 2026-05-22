import { useState } from 'react'

/**
 * @param {{ src: string | null, alt: string, className?: string }} props
 */
export default function ProductImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={`product-image product-image--fallback ${className}`}>
        <span>{alt}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`product-image ${className}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
