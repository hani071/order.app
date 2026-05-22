import { Link } from 'react-router-dom'

/**
 * @param {{ links: { to: string, label: string }[] }} props
 */
export default function PageQuickLinks({ links }) {
  if (!links?.length) return null

  return (
    <nav className="page-quick-links" aria-label="화면 바로가기">
      <p className="page-quick-links__title">바로가기</p>
      <ul className="page-quick-links__list">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
