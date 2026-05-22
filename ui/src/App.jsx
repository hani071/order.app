import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx'
import AdminLayout from './components/layout/AdminLayout.jsx'
import UserLayout from './components/layout/UserLayout.jsx'
import { ROUTES } from './constants/routes.js'
import './styles/global.css'
import './styles/ordering.css'
import './styles/admin.css'
import AdminDashboardPage from './pages/admin/AdminDashboardPage.jsx'
import AdminPlaceholderPage from './pages/admin/AdminPlaceholderPage.jsx'
import CartPage from './pages/CartPage.jsx'
import HomePage from './pages/HomePage.jsx'
import OrderHistoryPage from './pages/OrderHistoryPage.jsx'
import OrderPage from './pages/OrderPage.jsx'

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<UserLayout />}>
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path={ROUTES.cart} element={<CartPage />} />
            <Route path={ROUTES.order} element={<OrderPage />} />
            <Route path={ROUTES.orderHistory} element={<OrderHistoryPage />} />
          </Route>
          <Route path={ROUTES.admin} element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route
              path="products"
              element={<AdminPlaceholderPage title="상품 관리" />}
            />
            <Route
              path="products/new"
              element={<AdminPlaceholderPage title="상품 추가" />}
            />
            <Route
              path="orders"
              element={<AdminPlaceholderPage title="주문 목록" />}
            />
            <Route
              path="inventory"
              element={<AdminPlaceholderPage title="재고 관리" />}
            />
            <Route
              path="users"
              element={<AdminPlaceholderPage title="사용자 관리" />}
            />
            <Route
              path="statistics"
              element={<AdminPlaceholderPage title="통계" />}
            />
            <Route
              path="settings"
              element={<AdminPlaceholderPage title="설정" />}
            />
          </Route>
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
