import { ref, watch } from 'vue'

/**
 * ============================================
 *  useLocalStorage —— 响应式的本地存储
 * ============================================
 * 将 localStorage 和 Vue 响应式系统结合
 * - 修改值时自动存储到 localStorage
 * - 刷新页面后值仍然保留
 *
 * 泛型 T 让这个函数可以处理任意类型的数据
 */
export function useLocalStorage<T>(key: string, defaultValue: T) {
  // 从 localStorage 读取初始值
  const stored = localStorage.getItem(key)
  const initial: T = stored ? JSON.parse(stored) : defaultValue

  // 创建响应式引用
  const data = ref<T>(initial) as { value: T }

  // 监听变化，自动同步到 localStorage
  watch(
    data,
    (newVal) => {
      if (newVal === null || newVal === undefined) {
        localStorage.removeItem(key)
      } else {
        localStorage.setItem(key, JSON.stringify(newVal))
      }
    },
    { deep: true } // 深度监听对象内部变化
  )

  return data
}
