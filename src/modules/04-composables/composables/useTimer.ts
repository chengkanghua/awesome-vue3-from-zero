import { ref, onUnmounted } from 'vue'

/**
 * ============================================
 *  useTimer —— 定时器自动销毁
 * ============================================
 * 封装 setInterval，组件卸载时自动清除，防止内存泄漏。
 *
 * @param callback 定时回调
 * @param ms       间隔毫秒，默认 1000
 * @param immediate 是否立即执行一次，默认 false
 * @returns { isRunning, start, stop, restart }
 */
export function useTimer(
  callback: () => void,
  ms = 1000,
  immediate = false
) {
  const isRunning = ref(false)
  let timer: ReturnType<typeof setInterval> | null = null

  function start() {
    if (isRunning.value) return
    isRunning.value = true
    if (immediate) callback()
    timer = setInterval(callback, ms)
  }

  function stop() {
    if (!isRunning.value) return
    isRunning.value = false
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  function restart() {
    stop()
    start()
  }

  // 组件卸载自动清理
  onUnmounted(stop)

  return { isRunning, start, stop, restart }
}
