/**
 * ============================================
 *  stores 统一出口
 * ============================================
 * 所有 store 在此集中导出，组件里统一从 './stores' 导入，
 * 既缩短路径，又避免散落引用、方便维护。
 */
export { useCounterStore } from './counterStore'
export { useUserStore } from './userStore'
export { useCartStore } from './cartStore'
