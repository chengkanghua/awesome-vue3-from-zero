import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * ============================================
 *  Counter Store —— Setup Store 风格
 * ============================================
 * Setup Store 是最推荐的写法，和 Composition API 一致
 *
 * defineStore 第一个参数：Store 的唯一 ID
 * defineStore 第二个参数：Setup 函数（类似组件的 setup）
 */
export const useCounterStore = defineStore('counter', () => {
  // ============ State（相当于 data）============
  const count = ref(0)

  // ============ Getters（相当于 computed）============
  const doubleCount = computed(() => count.value * 2)
  const isEven = computed(() => count.value % 2 === 0)

  // ============ Actions（相当于 methods + 异步操作）============
  function increment() {
    count.value++
  }

  function decrement() {
    count.value--
  }

  function reset() {
    count.value = 0
  }

  // 异步 Action 示例
  async function incrementAsync(delay = 1000) {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        count.value++
        resolve()
      }, delay)
    })
  }

  // 必须把需要暴露的属性 return 出去
  return {
    // State
    count,
    // Getters
    doubleCount,
    isEven,
    // Actions
    increment,
    decrement,
    reset,
    incrementAsync
  }
})
