<script setup lang="ts">
/**
 * App.vue —— 根组件（固定导航栏 + 路由出口）
 */

import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

/** "前置基础" 下拉子菜单项（独立路由，二选一） */
const preBasicsSubItems = [
  { label: 'JavaScript',  path: '/01-pre-basics/js' },
  { label: 'TypeScript',  path: '/01-pre-basics/ts' },
]

/** 当前是否在"前置基础"路由下（用于高亮下拉触发器） */
const isPreBasicsActive = computed(() => route.path.startsWith('/01-pre-basics'))

/** 导航栏菜单项（01 前置基础已拆为下拉） */
const navItems = [
  { id: '02', label: '快速上手',    path: '/02-quick-start' },
  { id: '03', label: '组件化',      path: '/03-components' },
  { id: '04', label: '组合式API',   path: '/04-composables' },
  { id: '05', label: '路由',        path: '/05-router' },
  { id: '06', label: '状态管理',    path: '/06-pinia' },
  { id: '07', label: 'TS融合',      path: '/07-typescript' },
  { id: '08', label: '进阶',        path: '/08-advanced' },
  { id: '09', label: '实战',        path: '/09-practice' },
  { id: '10', label: '上线',        path: '/10-deploy' },
]

/** 移动端菜单开关 */
const menuOpen = ref(false)

/** 桌面端下拉开关 */
const dropdownOpen = ref(false)

function closeMenu() { menuOpen.value = false }

const emit = defineEmits<{}>()
</script>

<template>
  <!-- ==================== 固定导航栏 ==================== -->
  <header class="navbar">
    <div class="navbar-inner">
      <!-- Logo -->
      <router-link to="/" class="logo" @click="closeMenu">
        <span class="logo-icon">▶</span>
        <span class="logo-text">Awesome <strong>Vue3</strong></span>
      </router-link>

      <!-- 桌面端导航 -->
      <nav class="nav-links">
        <!-- "前置基础" 下拉菜单 -->
        <div
          class="nav-dropdown"
          @mouseenter="dropdownOpen = true"
          @mouseleave="dropdownOpen = false"
        >
          <span
            class="nav-link dropdown-trigger"
            :class="{ active: isPreBasicsActive }"
          >
            <span class="nav-id">01</span>
            前置基础
            <span class="dropdown-arrow" :class="{ open: dropdownOpen }">▾</span>
          </span>
          <Transition name="dropdown-fade">
            <div v-if="dropdownOpen" class="dropdown-menu">
              <router-link
                v-for="sub in preBasicsSubItems"
                :key="sub.label"
                :to="sub.path"
                class="dropdown-item"
                :class="{ active: route.path === sub.path }"
                @click="dropdownOpen = false"
              >
                {{ sub.label }}
              </router-link>
            </div>
          </Transition>
        </div>

        <router-link
          v-for="item in navItems"
          :key="item.id"
          :to="item.path"
          class="nav-link"
          :class="{ active: route.path === item.path }"
          :title="item.label"
        >
          <span class="nav-id">{{ item.id }}</span>
          {{ item.label }}
        </router-link>
      </nav>

      <!-- 移动端汉堡按钮 -->
      <button class="menu-toggle" @click="menuOpen = !menuOpen" aria-label="菜单">
        <span :class="{ open: menuOpen }"></span>
        <span :class="{ open: menuOpen }"></span>
        <span :class="{ open: menuOpen }"></span>
      </button>
    </div>

    <!-- 移动端下拉菜单 -->
    <Transition name="slide-down">
      <nav v-if="menuOpen" class="mobile-menu">
        <!-- "前置基础" 分组 -->
        <div class="mobile-group-label"><span class="nav-id">01</span> 前置基础</div>
        <router-link
          v-for="sub in preBasicsSubItems"
          :key="sub.label"
          :to="sub.path"
          class="mobile-link mobile-sub-link"
          :class="{ active: route.path === sub.path }"
          @click="closeMenu"
        >
          {{ sub.label }}
        </router-link>

        <router-link
          v-for="item in navItems"
          :key="item.id"
          :to="item.path"
          class="mobile-link"
          :class="{ active: route.path === item.path }"
          @click="closeMenu"
        >
          <span class="nav-id">{{ item.id }}</span> {{ item.label }}
        </router-link>
      </nav>
    </Transition>
  </header>

  <!-- ==================== 路由出口 ==================== -->
  <main class="main-content">
    <router-view />
  </main>
</template>

<style scoped>
/* ========== 导航栏 ========== */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  background: rgba(15, 23, 42, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.navbar-inner {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 56px;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  flex-shrink: 0;
}
.logo:hover { text-decoration: none; }
.logo-icon {
  font-size: 16px;
  color: var(--color-primary);
}
.logo-text {
  font-size: 18px;
  color: var(--color-text);
  white-space: nowrap;
}
.logo-text strong {
  color: var(--color-primary);
}

/* 桌面导航 */
.nav-links {
  display: flex;
  gap: 2px;
  overflow: visible;  /* 必须 visible，否则下拉菜单被裁剪 */
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 13px;
  color: var(--color-text-dim);
  text-decoration: none;
  transition: all 0.2s;
  white-space: nowrap;
}
.nav-link:hover {
  background: var(--color-bg-hover);
  color: var(--color-text);
  text-decoration: none;
}
.nav-link.active {
  background: rgba(16, 185, 129, 0.12);
  color: var(--color-primary);
}

.nav-id {
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 10px;
  background: var(--color-bg);
  color: var(--color-text-dim);
}
.nav-link.active .nav-id {
  background: var(--color-primary);
  color: white;
}

/* ========== 桌面端下拉菜单 ========== */
.nav-dropdown {
  position: relative;
}

.dropdown-trigger {
  cursor: pointer;
  user-select: none;
}

.dropdown-arrow {
  font-size: 10px;
  margin-left: 2px;
  transition: transform 0.2s;
}
.dropdown-arrow.open {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 6px;
  min-width: 180px;
  background: rgba(15, 23, 42, 0.98);
  backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 6px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 6px;
  font-size: 14px;
  color: var(--color-text-dim);
  text-decoration: none;
  transition: all 0.15s;
  white-space: nowrap;
}
.dropdown-item:hover {
  background: var(--color-bg-hover);
  color: var(--color-text);
  text-decoration: none;
}
.dropdown-item.active {
  background: rgba(16, 185, 129, 0.12);
  color: var(--color-primary);
}

/* 下拉动画 */
.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: all 0.15s ease;
}
.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* 汉堡按钮 */
.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
}
.menu-toggle span {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--color-text);
  border-radius: 2px;
  transition: all 0.3s;
}
.menu-toggle span.open:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.menu-toggle span.open:nth-child(2) { opacity: 0; }
.menu-toggle span.open:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* 移动端菜单 */
.mobile-menu {
  display: none;
  flex-direction: column;
  padding: 8px 16px 16px;
  background: rgba(15, 23, 42, 0.98);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.mobile-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  font-size: 14px;
  color: var(--color-text-dim);
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s;
}
.mobile-link:hover { background: var(--color-bg-hover); color: white; text-decoration: none; }
.mobile-link.active { background: rgba(16, 185, 129, 0.12); color: var(--color-primary); }

/* 移动端 "前置基础" 分组标签 */
.mobile-group-label {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px 4px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-dim);
  opacity: 0.7;
}

.mobile-sub-link {
  padding-left: 36px;
  font-size: 13px;
}

/* 过渡动画 */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.25s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* ========== 主内容区 ========== */
.main-content {
  padding-top: 56px;  /* 与导航栏高度一致，避免内容被遮挡 */
  min-height: calc(100vh - 56px);
}

/* ========== 响应式 ========== */
@media (max-width: 1024px) {
  .nav-links { display: none; }
  .menu-toggle { display: flex; }
  .mobile-menu { display: flex; }
}
</style>
