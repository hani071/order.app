import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ORDER_STATUS } from '../constants/orderStatus.js'
import { INITIAL_PRODUCTS } from '../data/products.js'
import { lineTotal } from '../utils/format.js'

const ORDERS_KEY = 'order-app-orders'
const ORDER_SEQ_KEY = 'order-app-order-seq'
const PRODUCTS_KEY = 'order-app-products'
const MOCK_MEMBER_COUNT = 56

/** 재고 현황 위젯에 표시할 대표 부품 3종 */
export const INVENTORY_MENU_IDS = ['cpu-1', 'gpu-1', 'ram-1']

const CartContext = createContext(null)

function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function loadProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
}

function saveProducts(products) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
}

function nextOrderNumber() {
  const seq = Number(localStorage.getItem(ORDER_SEQ_KEY) || '0') + 1
  localStorage.setItem(ORDER_SEQ_KEY, String(seq))
  return `ORD-${String(seq).padStart(3, '0')}`
}

export function CartProvider({ children }) {
  const [products, setProducts] = useState(() => loadProducts() ?? INITIAL_PRODUCTS)
  const [cartItems, setCartItems] = useState([])
  const [orders, setOrders] = useState(loadOrders)
  const [ordererName] = useState('홍길동')

  useEffect(() => {
    saveProducts(products)
  }, [products])

  const getProduct = useCallback(
    (productId) => products.find((p) => p.id === productId),
    [products],
  )

  const addToCart = useCallback(
    (productId) => {
      const product = getProduct(productId)
      if (!product || product.stock < 1) return

      setCartItems((prev) => {
        const existing = prev.find((item) => item.productId === productId)
        if (existing) {
          if (existing.quantity >= product.stock) return prev
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        }
        return [...prev, { productId, quantity: 1 }]
      })
    },
    [getProduct],
  )

  const updateQuantity = useCallback(
    (productId, delta) => {
      const product = getProduct(productId)
      if (!product) return

      setCartItems((prev) =>
        prev
          .map((item) => {
            if (item.productId !== productId) return item
            const nextQty = item.quantity + delta
            return { ...item, quantity: nextQty }
          })
          .filter((item) => item.quantity > 0)
          .map((item) => ({
            ...item,
            quantity: Math.min(item.quantity, product.stock),
          })),
      )
    },
    [getProduct],
  )

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId))
  }, [])

  const clearCart = useCallback(() => setCartItems([]), [])

  const adjustStock = useCallback((productId, delta) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, stock: Math.max(0, p.stock + delta) }
          : p,
      ),
    )
  }, [])

  const startManufacturing = useCallback((orderNumber) => {
    setOrders((prev) => {
      const next = prev.map((order) =>
        order.orderNumber === orderNumber &&
        order.status === ORDER_STATUS.RECEIVED
          ? { ...order, status: ORDER_STATUS.MANUFACTURING }
          : order,
      )
      saveOrders(next)
      return next
    })
  }, [])

  const cartDetails = useMemo(() => {
    return cartItems
      .map((item) => {
        const product = getProduct(item.productId)
        if (!product) return null
        return {
          ...item,
          product,
          lineTotal: lineTotal(product.price, item.quantity),
        }
      })
      .filter(Boolean)
  }, [cartItems, getProduct])

  const cartTotal = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartDetails],
  )

  const cartCount = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.quantity, 0),
    [cartDetails],
  )

  const dashboardSummary = useMemo(
    () => ({
      totalOrders: orders.length,
      totalSales: orders.reduce((sum, o) => sum + o.totalAmount, 0),
      inStockProductCount: products.filter((p) => p.stock > 0).length,
      memberCount: MOCK_MEMBER_COUNT,
    }),
    [orders, products],
  )

  const inventoryMenuProducts = useMemo(
    () =>
      INVENTORY_MENU_IDS.map((id) => products.find((p) => p.id === id)).filter(
        Boolean,
      ),
    [products],
  )

  const placeOrder = useCallback(() => {
    if (cartDetails.length === 0) {
      return { ok: false, message: '장바구니에 담긴 상품이 없습니다.' }
    }

    for (const item of cartDetails) {
      if (item.quantity > item.product.stock) {
        return {
          ok: false,
          message: `${item.product.name}의 재고가 부족합니다. (가용: ${item.product.stock}개)`,
        }
      }
    }

    const orderNumber = nextOrderNumber()
    const orderedAt = new Date().toISOString()

    setProducts((prev) =>
      prev.map((p) => {
        const cartLine = cartDetails.find((c) => c.productId === p.id)
        if (!cartLine) return p
        return { ...p, stock: p.stock - cartLine.quantity }
      }),
    )

    const order = {
      orderNumber,
      ordererName,
      totalAmount: cartTotal,
      status: ORDER_STATUS.RECEIVED,
      orderedAt,
      items: cartDetails.map((item) => ({
        productId: item.productId,
        productName: item.product.name,
        unitPrice: item.product.price,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
      })),
    }

    const nextOrders = [order, ...orders]
    setOrders(nextOrders)
    saveOrders(nextOrders)
    setCartItems([])

    return { ok: true, order }
  }, [cartDetails, cartTotal, ordererName, orders])

  const value = useMemo(
    () => ({
      products,
      cartItems,
      cartDetails,
      cartTotal,
      cartCount,
      orders,
      ordererName,
      dashboardSummary,
      inventoryMenuProducts,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      adjustStock,
      startManufacturing,
      getProduct,
    }),
    [
      products,
      cartItems,
      cartDetails,
      cartTotal,
      cartCount,
      orders,
      ordererName,
      dashboardSummary,
      inventoryMenuProducts,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      adjustStock,
      startManufacturing,
      getProduct,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
