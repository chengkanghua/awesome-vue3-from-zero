import { ref, type Ref, type MaybeRefOrGetter, toValue } from 'vue'

/**
 * ============================================
 *  useFetch —— 通用的数据请求封装
 * ============================================
 * 封装了异步请求的常见状态：
 * - data：响应数据
 * - loading：加载状态
 * - error：错误信息
 * - execute()：手动触发请求
 *
 * 核心知识点：
 * - MaybeRefOrGetter 让参数可以是 ref 或普通值
 * - 泛型 T 让返回数据有类型安全
 */
export function useFetch<T>(
  url: MaybeRefOrGetter<string>,
  options?: { immediate?: boolean }
) {
  const data = ref<T | null>(null) as Ref<T | null>
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function execute() {
    loading.value = true
    error.value = null

    try {
      // toValue 可以将 ref / getter / 普通值统一转为值
      const resolvedUrl = toValue(url)
      const response = await fetch(resolvedUrl)

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      data.value = await response.json()
    } catch (e: any) {
      error.value = e.message || '请求失败'
    } finally {
      loading.value = false
    }
  }

  // immediate: true 时自动执行（通常用于进入页面就请求数据）
  if (options?.immediate !== false) {
    execute()
  }

  return { data, loading, error, execute }
}
