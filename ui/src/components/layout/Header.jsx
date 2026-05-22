import { NavLink } from 'react-router-dom'
import { ROUTES, USER_NAV_LINKS } from '../../constants/routes.js'
import { useCart } from '../../context/CartContext.jsx'

export default function Header() {
  const { cartCount } = useCart()

  return (
    <header className="app-header">
      <NavLink to={ROUTES.home} className="app-header__brand" end>
        <span className="app-header__icon" aria-hidden="true">
          🖥
        </span>
        컴퓨터 부품 주문
      </NavLink>
      <nav className="app-header__nav" aria-label="주요 메뉴">
        {USER_NAV_LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? 'app-header__link app-header__link--active' : 'app-header__link'
            }
          >
            {label}
            {to === ROUTES.cart && cartCount > 0 && (
              <span className="app-header__badge">{cartCount}</span>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="app-header__user">
        <button type="button" className="app-header__user-btn">
          사용자 ▾
        </button>
      </div>
    </header>
  )
}
