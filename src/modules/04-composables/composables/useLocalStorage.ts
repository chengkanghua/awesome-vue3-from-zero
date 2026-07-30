import { ref, watch, type Ref } from 'vue'

/**
 * ============================================
 *  useLocalStorage —— 响应式的本地存储（支持过期时间）
 * ============================================
 * 将 localStorage 和 Vue 响应式系统结合：
 * - 修改值时自动存储到 localStorage
 * - 刷新页面后值仍然保留（持久化）
 * - 支持 TTL 过期时间，过期自动失效
 * - 自动 JSON 序列化 / 反序列化
 *
 * 泛型 T 让这个函数可以处理任意类型的数据，全程类型安全。
 */

// 内部存储结构：真实值 + 过期时间戳
interface StoragePayload<T> {
  value: T
  expireAt?: number // 毫秒时间戳，undefined 表示永不过期
}

export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  ttl?: number // 过期时间（毫秒），如 1000*60*5 = 5 分钟
): Ref<T> {
  // 从 localStorage 读取时处理过期逻辑
  function readValue(): T {
    const stored = localStorage.getItem(key)
    if (!stored) return defaultValue
    try {
      const parsed = JSON.parse(stored) as StoragePayload<T>
      // 已过期：删除并返回默认值
      if (parsed.expireAt && Date.now() > parsed.expireAt) {
        localStorage.removeItem(key)
        return defaultValue
      }
      return parsed.value
    } catch {
      return defaultValue
    }
  }

  // 创建响应式引用
  const data = ref<T>(readValue()) as Ref<T>

  // 监听变化，自动同步到 localStorage（含过期时间戳）
  watch(
    data,
    (newVal) => {
      const payload: StoragePayload<T> = {
        value: newVal,
        expireAt: ttl ? Date.now() + ttl : undefined,
      }
      localStorage.setItem(key, JSON.stringify(payload))
    },
    { deep: true }
  )

  return data
}
