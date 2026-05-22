/** 앱 전체 경로 */
export const ROUTES = {
  home: '/',
  cart: '/cart',
  order: '/order',
  orderHistory: '/orders',
  admin: '/admin',
  adminProducts: '/admin/products',
  adminProductsNew: '/admin/products/new',
  adminOrders: '/admin/orders',
  adminInventory: '/admin/inventory',
  adminUsers: '/admin/users',
  adminStatistics: '/admin/statistics',
  adminSettings: '/admin/settings',
}

/** 사용자 헤더 메뉴 (PRD §2.4.1) */
export const USER_NAV_LINKS = [
  { to: ROUTES.home, label: '상품 목록' },
  { to: ROUTES.cart, label: '장바구니' },
  { to: ROUTES.orderHistory, label: '주문 내역' },
  { to: ROUTES.admin, label: '관리자' },
]

/** 관리자 사이드바 (PRD §3.4) */
export const ADMIN_NAV_LINKS = [
  { to: ROUTES.admin, label: '대시보드', end: true },
  {
    label: '상품 관리',
    children: [
      { to: ROUTES.adminProducts, label: '상품 목록' },
      { to: ROUTES.adminProductsNew, label: '상품 추가' },
    ],
  },
  {
    label: '주문 관리',
    children: [{ to: ROUTES.adminOrders, label: '주문 목록' }],
  },
  { to: ROUTES.adminInventory, label: '재고 관리' },
  { to: ROUTES.adminUsers, label: '사용자 관리' },
  { to: ROUTES.adminStatistics, label: '통계' },
  { to: ROUTES.adminSettings, label: '설정' },
]
