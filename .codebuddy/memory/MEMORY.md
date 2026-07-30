# 项目约定与偏好

## 命名规范

- **文件名必须与内容一致**：如果内容改变，文件名也必须同步更新。例如 `Es6Demos.vue` 升级为 ES2026+ 教学内容后，应重命名为 `JavaScriptDemos.vue`
- 组件文件名使用 PascalCase：`JavaScriptDemos.vue`、`TypeScriptDemos.vue`
- 路由路径使用 kebab-case：`/01-pre-basics`
- 导入变量名与文件名保持一致

## 技术栈

- Vue 3.4 + Vite 5 + **TypeScript 5.4**（package.json 实际锁定 `typescript: ^5.4.2`、`vite: ^5.1.6`、`vue: ^3.4.21`、`vue-router: ^4.3.0`、`pinia: ^2.1.7`、`pinia-plugin-persistedstate: ^3.2.1`）
- ⚠️ 注意：早期记忆曾记成 "TypeScript 7.0（Go 编译器）"，与 package.json 实际版本不符，已更正为 5.4。README 与文档一律以 package.json 为准。
- 每个 `.vue` 文件只能有一个 `<script setup>` 块
- SFC 子组件提取到独立文件，避免多 `<script setup>` 问题
- 教学 Demo 使用"注释说明 + 可交互按钮 + 运行结果展示"模式

## 构建验证

- 每次修改后必须运行 `npm run build`（vue-tsc + vite build）确认无错误
- tsconfig.json: target/lib 使用 ES2023（支持现代 JS 方法）
- 临时文件（如 tsc_errors.txt）用后即删
