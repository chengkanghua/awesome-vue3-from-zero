# 🎯 Awesome Vue3 From Zero

> **从零开始系统学习 Vue3** —— 基于 Vue 官方文档 + 主流培训机构大纲的渐进式教学项目

[![Vue](https://img.shields.io/badge/Vue-3.4-10b981?logo=vue.js)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.1-646cff?logo=vite)](https://vitejs.dev/)
[![Pinia](https://img.shields.io/badge/Pinia-2.1-f7d23c)](https://pinia.vuejs.org/)
[![Router](https://img.shields.io/badge/Vue_Router-4.3-42b883)](https://router.vuejs.org/)

---

## 📚 项目简介

本项目是**面向零基础新手**的 Vue3 系统教学项目，参考了 **Vue 官方文档**、**黑马/尚硅谷等主流培训机构**以及**社区经典路线图**，将整个学习过程划分为 **10 个模块**，从 ES2026+ JavaScript/TypeScript 零基础到项目上线优化，循序渐进。

### ✨ 特色

- 🧱 **十个模块**，每个模块从零开始教学
- 💬 **详尽中文注释**，逐行解释核心代码
- 🎮 **交互式 Demo**，运行即可看到效果
- 🏗️ **真实项目**，Todo + 后台管理 + 移动商城
- 🔷 **TypeScript 融合**，从一开始就培养类型思维

---

## 🚀 快速开始

```bash
# 1. 克隆项目
git clone <repo-url>
cd awesome-vue3-from-zero

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 打开浏览器访问 http://localhost:3000
```

---

## 📖 学习路径（十大模块）

| 模块 | 内容 | 核心知识点 | 周期 |
|------|------|------------|------|
| 🧱 01 | **前置基础** | ES2026+ JavaScript 零基础、TypeScript 7.0 零基础、Promise/async-await | 2~3 天 |
| ⚡ 02 | **Vue3 快速上手** | Vite、模板语法、ref/reactive、computed/watch、生命周期 | 2~3 天 |
| 🧩 03 | **组件化开发** | Props/Emits、Slots、v-model、provide/inject、异步组件 | ★3~4 天 |
| 🪝 04 | **组合式 API** | Composables、模板引用、useMouse/useFetch/useLocalStorage | 2~3 天 |
| 🗺️ 05 | **Vue Router 4** | 路由配置、动态路由、导航守卫、懒加载 | 2~3 天 |
| 📦 06 | **Pinia 状态管理** | Setup Store、持久化、购物车/登录实战 | 2~3 天 |
| 🔷 07 | **TypeScript 融合** | Props/Emits 类型、泛型、declare module 声明合并 | 2~3 天 |
| 🚀 08 | **进阶生态** | 自定义指令、插件、Teleport、Transition、VueUse、测试 | 2~3 天 |
| 💼 09 | **项目实战** | TodoList + 后台管理 + 移动商城完整实现 | 5~7 天 |
| 📤 10 | **上线与优化** | 打包优化、环境变量、EdgeOne/Vercel/Nginx 部署 | 1~2 天 |

---

## 📁 项目结构

```
awesome-vue3-from-zero/
├── README.md                     ← 项目说明（本文件）
├── package.json                  ← 依赖配置
├── vite.config.ts                ← Vite 构建配置
├── tsconfig.json                 ← TypeScript 配置
├── index.html                    ← 入口 HTML
├── public/                       ← 静态资源
└── src/
    ├── main.ts                   ← 应用入口（创建 Vue 实例）
    ├── App.vue                   ← 首页（10 个模块导航卡片）
    ├── router/index.ts           ← Vue Router 路由配置
    ├── assets/main.css           ← 全局样式
    ├── stores/                   ← Pinia 状态管理
    └── modules/
        ├── 01-pre-basics/        ← 模块一：前置基础
        │   ├── PreBasicsIndex.vue         ES2026+ JS / TS 7.0 教学页
        │   ├── JavaScriptDemos.vue        12 个交互式 JavaScript Demo
        │   └── TypeScriptDemos.vue        10 个交互式 TypeScript 7.0 Demo
        ├── 02-quick-start/       ← 模块二：Vue3 快速上手
        │   ├── QuickStartIndex.vue   教学索引页
        │   ├── ViteSetup.vue         Vite 项目搭建说明
        │   ├── TemplateDemo.vue      模板语法 6 大指令
        │   ├── ReactivityDemo.vue    ref/reactive 深入演示
        │   ├── ComputedWatchDemo.vue computed/watch/watchEffect
        │   └── LifecycleDemo.vue     生命周期钩子全解
        ├── 03-components/        ← 模块三：组件化开发 ★重点
        │   ├── ComponentsIndex.vue   教学索引页
        │   ├── PropsDemo.vue         Props/Emits 父子通信
        │   ├── SlotsDemo.vue         默认/具名/作用域三种插槽
        │   ├── VModelDemo.vue        defineModel 双向绑定
        │   ├── ProvideInjectDemo.vue 跨层级 provide/inject
        │   └── DynamicAsyncDemo.vue  动态组件+KeepAlive+异步
        ├── 04-composables/       ← 模块四：组合式 API
        │   ├── ComposablesIndex.vue  教学索引页
        │   ├── composables/          Composables 源码
        │   │   ├── useCounter.ts      计数器逻辑复用
        │   │   ├── useMouse.ts        鼠标追踪+事件清理
        │   │   ├── useLocalStorage.ts 响应式本地存储
        │   │   └── useFetch.ts        通用数据请求封装
        │   ├── TemplateRefsDemo.vue   模板引用/nextTick
        │   └── UtilityDemo.vue        toRef/unref/isRef 工具
        ├── 05-router/            ← 模块五：Vue Router 4
        │   └── RouterIndex.vue        路由全解+守卫+懒加载
        ├── 06-pinia/             ← 模块六：Pinia 状态管理
        │   ├── PiniaIndex.vue         Pinia 索引页+购物车演示
        │   └── stores/
        │       ├── counterStore.ts     Setup Store 示例
        │       ├── userStore.ts       用户登录+持久化
        │       └── cartStore.ts       购物车状态管理
        ├── 07-typescript/        ← 模块七：TypeScript 融合
        │   └── TypescriptIndex.vue    Props/Emits 类型+声明扩展
        ├── 08-advanced/          ← 模块八：进阶生态
        │   ├── AdvancedIndex.vue      索引页
        │   ├── CustomDirectivesDemo.vue 自定义指令（focus/permission）
        │   ├── TeleportDemo.vue        模态框传送门
        │   ├── TransitionDemo.vue      6种过渡动画+列表动画
        │   └── VueUseDemo.vue          VueUse 常用 API 演示
        ├── 09-practice/          ← 模块九：项目实战
        │   └── PracticeIndex.vue       Todo + 后台管理 + 商城
        └── 10-deploy/            ← 模块十：上线与优化
            └── DeployIndex.vue         打包/环境/部署/性能分析
```

---

## 🛠️ 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| **Vue** | 3.4+ | 渐进式前端框架 |
| **Vite** | 5.1+ | 极速构建工具 |
| **TypeScript** | 7.0+ | 类型安全 JavaScript（Go 编译器，10 倍性能） |
| **Vue Router** | 4.3+ | SPA 路由管理 |
| **Pinia** | 2.1+ | 状态管理（替代 Vuex） |
| **pinia-plugin-persistedstate** | 3.2+ | Pinia 持久化插件 |

---

## 🎓 学习建议

1. **按顺序学习**：模块一→十，不可跳跃（每个模块都依赖前面的知识）
2. **动手实践**：每个 Demo 都要运行，修改代码验证理解
3. **先看懂，再复写**：阅读理解注释后，关掉代码自己写一遍
4. **做笔记**：把不懂的概念记下来，反复查阅
5. **项目驱动**：模块九的三个实战项目，建议独立完成

### 推荐学习节奏

```
第 1 周：模块 01-03（基础 + 核心组件化）  ← 最关键
第 2 周：模块 04-06（组合式 + 路由 + 状态）
第 3 周：模块 07-08（TS 融合 + 进阶生态）
第 4 周：模块 09-10（项目实战 + 上线）
```

---

## 📖 推荐资源

- 📘 [Vue 3 官方中文文档](https://cn.vuejs.org/)
- 📗 [Vite 官方文档](https://cn.vitejs.dev/)
- 📙 [Pinia 官方文档](https://pinia.vuejs.org/zh/)
- 📕 [Vue Router 4 文档](https://router.vuejs.org/zh/)
- 📓 [TypeScript 官方文档](https://www.typescriptlang.org/zh/)
- 🎬 [B 站黑马程序员 Vue3 教程](https://www.bilibili.com/)
- 📖 《Vue.js 设计与实现》（霍春阳著）
- 🧰 [VueUse 工具库](https://vueuse.org/)

---

## 📄 License

MIT — 自由学习、分享、修改。
