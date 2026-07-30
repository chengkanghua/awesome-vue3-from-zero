import { ref, onUnmounted } from 'vue'

/**
 * ============================================
 *  useThrottle —— 节流
 * ============================================
 * 在 N 毫秒内最多执行一次回调。
 * 典型场景：滚动事件、按钮防连点、mousemove 优化
 *
 * @param fn       要节流的函数
 * @param interval 间隔时间（ms），默认 300
 * @returns { run, cancel }
 */
export function useThrottle<T extends (...args: any[]) => any>(
  fn: T,
  interval = 300
) {
  let lastTime = 0
  let timer: ReturnType<typeof setTimeout> | null = null

  function run(...args: Parameters<T>) {
    const now = Date.now()
    if (now - lastTime >= interval) {
      // 距上次执行已超过间隔，立即执行
      lastTime = now
      fn(...args)
    }
  }

  function cancel() {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  onUnmounted(cancel)

  return { run, cancel }
}
