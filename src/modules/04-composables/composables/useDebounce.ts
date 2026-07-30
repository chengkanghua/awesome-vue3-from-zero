import { ref, onUnmounted } from 'vue'

/**
 * ============================================
 *  useDebounce —— 防抖
 * ============================================
 * 输入停止 N 毫秒后才执行回调。
 * 典型场景：搜索框输入、窗口 resize、表单验证
 *
 * @param fn    要防抖的函数
 * @param delay 延迟时间（ms），默认 300
 * @returns { run, cancel } 手动执行 / 取消
 */
export function useDebounce<T extends (...args: any[]) => any>(
  fn: T,
  delay = 300
) {
  let timer: ReturnType<typeof setTimeout> | null = null

  function run(...args: Parameters<T>) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn(...args)
      timer = null
    }, delay)
  }

  function cancel() {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  // 组件卸载时自动清理定时器
  onUnmounted(cancel)

  return { run, cancel }
}
