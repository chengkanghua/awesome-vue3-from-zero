import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * ============================================
 *  User Store —— 用户登录状态管理
 * ============================================
 * 使用 persist 选项实现自动持久化（刷新页面数据不丢失）
 */

export const useUserStore = defineStore('user', () => {
  // ============ State ============
  const username = ref('')
  const role = ref('guest') // guest | user | admin
  const token = ref('')

  // ============ Getters ============
  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => role.value === 'admin')

  // ============ Actions ============
  function login(name: string, password: string): boolean {
    // 模拟登录逻辑
    if (password !== '123456') return false

    username.value = name
    role.value = name === 'admin' ? 'admin' : 'user'
    token.value = `token_${Date.now()}`
    return true
  }

  function logout() {
    username.value = ''
    role.value = 'guest'
    token.value = ''
  }

  return {
    username,
    role,
    token,
    isLoggedIn,
    isAdmin,
    login,
    logout
  }
}, {
  // persist 选项：持久化配置
  persist: {
    key: 'user-store',      // localStorage 的 key
    storage: localStorage,   // 存储方式（默认 localStorage）
    // 可选：只持久化部分字段
    // pick: ['username', 'role', 'token']
  }
})
