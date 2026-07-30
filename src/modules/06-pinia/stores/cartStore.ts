import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * ============================================
 *  Cart Store —— 购物车状态管理
 * ============================================
 * 演示多个 Store 如何独立定义和使用
 * 注意：Store 之间可以互相引用
 */

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
}

export const useCartStore = defineStore('cart', () => {
  // ============ State ============
  const items = ref<CartItem[]>([])

  // ============ Getters ============
  /**
   * 商品总数量
   */
  const totalCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  /**
   * 总价格
   */
  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  /**
   * 是否为空
   */
  const isEmpty = computed(() => items.value.length === 0)

  // ============ Actions ============
  function addItem(item: { id: number; name: string; price: number }) {
    const existing = items.value.find(i => i.id === item.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ ...item, quantity: 1 })
    }
  }

  function removeItem(id: number) {
    const index = items.value.findIndex(i => i.id === id)
    if (index !== -1) items.value.splice(index, 1)
  }

  function increaseQuantity(id: number) {
    const item = items.value.find(i => i.id === id)
    if (item) item.quantity++
  }

  function decreaseQuantity(id: number) {
    const item = items.value.find(i => i.id === id)
    if (item && item.quantity > 1) {
      item.quantity--
    } else {
      removeItem(id)
    }
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    totalCount,
    totalPrice,
    isEmpty,
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart
  }
}, {
  // persist 选项：购物车持久化（刷新页面不丢失）
  persist: {
    key: 'cart-store',        // localStorage 的 key
    storage: localStorage,
    // 只持久化商品列表，计算属性无需持久化
    paths: ['items']
  }
})
