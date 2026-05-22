import SummaryCards from '../../components/admin/SummaryCards.jsx'
import InventoryWidget from '../../components/admin/InventoryWidget.jsx'
import OrderStatusWidget from '../../components/admin/OrderStatusWidget.jsx'
import RecentOrdersWidget from '../../components/admin/RecentOrdersWidget.jsx'
import ProductManagementWidget from '../../components/admin/ProductManagementWidget.jsx'

export default function AdminDashboardPage() {
  return (
    <div className="admin-dashboard">
      <h1 className="admin-dashboard__title">관리자 대시보드</h1>
      <SummaryCards />
      <div className="admin-dashboard__grid">
        <ProductManagementWidget />
        <OrderStatusWidget />
        <InventoryWidget />
        <RecentOrdersWidget />
      </div>
    </div>
  )
}
