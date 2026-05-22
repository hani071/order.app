import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'

export default function UserLayout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main app-main--wide">
        <Outlet />
      </main>
    </div>
  )
}
