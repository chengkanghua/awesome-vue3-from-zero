import { ref, watch, type Ref, type MaybeRefOrGetter, toValue } from 'vue'

/**
 * ============================================
 *  useFetch —— 通用的数据请求封装
 * ============================================
 * 封装了异步请求的常见状态：
 * - data：响应数据（泛型 T，类型安全）
 * - loading：加载状态
 * - error：错误信息
 * - execute()：手动触发请求
 * - cancel()：取消正在进行的请求（AbortController，避免竞态/内存浪费）
 *
 * 核心知识点：
 * - MaybeRefOrGetter 让参数可以是 ref 或普通值
 * - 泛型 T 让返回数据有类型安全
 * - AbortController 实现请求取消（axios 同理，只是换 api）
 */
export function useFetch<T>(
  url: MaybeRefOrGetter<string>,
  options?: { immediate?: boolean }
) {
  const data = ref<T | null>(null) as Ref<T | null>
  const loading = ref(false)
  const error = ref<string | null>(null)
  // 每次请求创建一个 controller，用于取消上一次请求
  let controller: AbortController | null = null

  async function execute() {
    loading.value = true
    error.value = null

    // 取消上一次未完成的请求（防止竞态：快速切换时旧请求覆盖新结果）
    controller?.abort()
    controller = new AbortController()

    try {
      // toValue 可以将 ref / getter / 普通值统一转为值
      const resolvedUrl = toValue(url)
      const response = await fetch(resolvedUrl, { signal: controller.signal })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      data.value = (await response.json()) as T
    } catch (e) {
      // AbortError 是取消请求抛出的，不是真正的错误，忽略
      if ((e as Error).name === 'AbortError') return
      error.value = (e as Error).message || '请求失败'
    } finally {
      loading.value = false
    }
  }

  // 主动取消正在进行的请求
  function cancel() {
    controller?.abort()
    loading.value = false
  }

  // immediate: true 时自动执行（通常用于进入页面就请求数据）
  if (options?.immediate !== false) {
    execute()
  }

  return { data, loading, error, execute, cancel }
}
