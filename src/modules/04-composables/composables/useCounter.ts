import { ref, computed } from 'vue'

/**
 * ============================================
 *  useCounter —— 可复用的计数器逻辑
 * ============================================
 * 组合式函数的第一个示例：
 * - 封装状态（count）和修改状态的方法
 * - 不同组件调用会创建独立的闭包实例
 *
 * 💡 命名规范：必须以 use 开头，驼峰命名
 */
export function useCounter(initialValue = 0) {
  // 响应式状态
  const count = ref(initialValue)

  // 计算属性 —— 基于状态派生
  const isEven = computed(() => count.value % 2 === 0)

  // 方法 —— 修改状态
  function increment() {
    count.value++
  }

  function decrement() {
    if (count.value > 0) count.value--
  }

  function reset() {
    count.value = initialValue
  }

  // 返回需要暴露的状态和方法
  return {
    count,
    isEven,
    increment,
    decrement,
    reset
  }
}
