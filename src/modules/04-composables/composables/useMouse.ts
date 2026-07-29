import { ref, onMounted, onUnmounted } from 'vue'

/**
 * ============================================
 *  useMouse —— 追踪鼠标位置
 * ============================================
 * 这个 Composable 展示了如何在组件挂载/卸载时
 * 添加/移除事件监听器 —— 防止内存泄漏
 *
 * 核心知识点：
 * - onMounted 中添加事件
 * - onUnmounted 中移除事件（★重要★）
 */
export function useMouse() {
  // 响应式的鼠标坐标
  const x = ref(0)
  const y = ref(0)

  // 事件处理函数（定义为独立函数，方便后续移除）
  function update(event: MouseEvent) {
    x.value = event.pageX
    y.value = event.pageY
  }

  onMounted(() => {
    // 组件挂载后添加全局鼠标移动监听
    window.addEventListener('mousemove', update)
  })

  onUnmounted(() => {
    // 【关键】组件卸载时移除监听，防止内存泄漏
    window.removeEventListener('mousemove', update)
  })

  return { x, y }
}
