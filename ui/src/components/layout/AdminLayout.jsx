import { NavLink, Outlet } from 'react-router-dom'
import { ADMIN_NAV_LINKS } from '../../constants/routes.js'

export default function AdminLayout() {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <p className="admin-sidebar__title">컴퓨터 부품 주문 시스템</p>
        <nav className="admin-sidebar__nav" aria-label="관리자 메뉴">
          {ADMIN_NAV_LINKS.map((item) =>
            item.to ? (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? 'admin-sidebar__link admin-sidebar__link--active' : 'admin-sidebar__link'
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <div key={item.label} className="admin-sidebar__group">
                <span className="admin-sidebar__group-label">{item.label}</span>
                {item.children?.map((child) => (
                  <NavLink
                    key={child.to}
                    to={child.to}
                    className={({ isActive }) =>
                      isActive
                        ? 'admin-sidebar__sublink admin-sidebar__sublink--active'
                        : 'admin-sidebar__sublink'
                    }
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            ),
          )}
        </nav>
        <button type="button" className="admin-sidebar__logout">
          로그아웃
        </button>
      </aside>
      <div className="admin-content">
        <header className="admin-header">
          <span aria-hidden="true">🔔</span>
          <span>관리자</span>
        </header>
        <main className="admin-main">
          <Outlet />
        </main>
        <footer className="admin-footer">
          © 2024 Computer Parts Order System. All rights reserved.
        </footer>
      </div>
    </div>
  )
}
