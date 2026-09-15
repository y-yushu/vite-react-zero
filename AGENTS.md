# AGENTS.md

面向 AI Agent 的项目技术说明。

本仓库是 **空白前端框架骨架**（无业务功能）。`Home`、`counterStore`、`api/example`、示例 SVG 仅为技术演示，可替换或删除。

骨架可同时用于 **H5** 与后续 **服务后台** 类前端工程。

## 项目概览

| 项 | 说明 |
|----|------|
| 名称 | `vite-react-zero` |
| 形态 | Vite SPA |
| 包管理器 | **pnpm**（勿用 npm / yarn） |
| 语言 | TypeScript（以仓库内 `tsconfig*.json` 为准） |
| 路径别名 | `@` → `src` |

## 技术栈

| 类别 | 选型 | 说明 |
|------|------|------|
| 构建 | Vite 8 | `@vitejs/plugin-react`；`vite-plugin-svgr`；开发代理 `/api` |
| UI | React 19 | 函数组件 + Hooks |
| 路由 | React Router 8 | `createBrowserRouter`，**History 模式（无 `#`）** |
| 样式 | Tailwind CSS 4 | `@tailwindcss/vite`；CSS 入口 `@import 'tailwindcss'` |
| 图标 | SVGR + Icon | `*.svg?react` + [`src/components/Icon.tsx`](src/components/Icon.tsx) |
| 状态 | Zustand 5 | 客户端全局状态；一领域一 store |
| HTTP | Axios | 统一实例与拦截器，见 `src/utils/request.ts` |
| 规范 | ESLint | flat config（`eslint.config.js`）；勿改回 `.eslintrc` |
| 格式化 | Prettier | 以 `.prettierrc.json` 为准；`eslint-config-prettier` + `prettier-plugin-tailwindcss` |

未引入：Hash 路由、Redux、TanStack Query、iconfont 字体 / sprite、完整鉴权流、husky / lint-staged。

## 目录约定

```
src/
  main.tsx              # 入口
  App.tsx               # 仅渲染 <RouterProvider />
  index.css             # `@import 'tailwindcss'` + 全局基础样式
  layouts/              # 布局（含 <Outlet />）
  pages/                # 路由页面
  components/           # 通用组件（可扩展组件采用一组件一文件夹）
  router/               # createBrowserRouter 路由表
  stores/               # Zustand（useXxxStore）
  api/                  # 按领域拆分的接口函数
  utils/request.ts      # Axios 实例、拦截器、get/post/put/delete
  types/                # 跨模块公共 TypeScript 类型
  types/api.ts          # ApiResult、PageResult、ApiError 等
  assets/svgs/          # 从 iconfont 等下载的 SVG
  vite-env.d.ts         # ImportMetaEnv + *.svg?react
```

环境变量：`.env.production`、`.env.development`（`VITE_API_BASE_URL`）。

根目录配置：`vite.config.ts`（含 `@tailwindcss/vite`）、`eslint.config.js`、`.prettierrc.json`、`.editorconfig`。

## 图标（SVG）

- 资源放 `src/assets/svgs/`
- 引入：`import Xxx from '@/assets/svgs/xxx.svg?react'`
- 使用：`<Icon icon={Xxx} size={24} color="#f5a623" />` 或 `className="text-sky-600"`（`color` 默认 `currentColor`）
- 单色图标请使用 / 改为 `fill="currentColor"`（或 stroke），否则 `color` 无效
- 不做按 `name` 的全局注册表；按需 import

## HTTP（Axios）

- 统一从 `@/utils/request` 发起请求；**禁止**在业务里散落 `axios.create`
- 新接口写在 `src/api/`（参考 [`src/api/example.ts`](src/api/example.ts)）
- 后端约定包装：`{ code, data, message }`，**`code === 0` 为成功**；拦截器成功时直接返回 `data`
- 请求默认带 `Authorization: Bearer <token>`（`localStorage.token`）；可用 `skipAuth: true` 跳过
- 环境变量：`VITE_API_BASE_URL`（开发默认 `/api`，配合 Vite proxy）

## TypeScript 类型（`src/types`）

**跨模块复用** 的类型集中放在 `src/types/`。

- 单文件 / 单模块类型：就近定义
- 多处引用：抽到 `src/types/`，按领域拆文件（如 `api.ts`）

## 路由

- 定义：[`src/router/index.tsx`](src/router/index.tsx)
- `basename: import.meta.env.BASE_URL`
- 现有：`/` → Home；`*` → NotFound

## 状态（Zustand）

- 目录：`src/stores/`；Hook：`useXxxStore`；选择器订阅字段

## 样式

- 优先 Tailwind utility；入口 [`src/index.css`](src/index.css)（`@import 'tailwindcss'`）
- 通过 Vite 插件集成，**无** `tailwind.config.js` / `postcss.config.js`
- 主题与自定义优先写在 CSS（`@theme` 等），勿回退到 Tailwind 3 的 JS 配置习惯

### Tailwind 4：引用 CSS 变量

仅把自定义属性当作 utility 值时，用 **括号简写**，不要包 `var()`，也不要用方括号任意值：

| 错误（v3 习惯 / 会触发提示） | 正确（v4） |
|---|---|
| `border-[var(--ks-rule)]` | `border-(--ks-rule)` |
| `bg-[var(--ks-graphite-2)]` | `bg-(--ks-graphite-2)` |
| `text-[var(--ks-champagne)]` | `text-(--ks-champagne)` |
| `hover:border-[var(--ks-rule)]` | `hover:border-(--ks-rule)` |
| `outline-[var(--ks-patina)]` | `outline-(--ks-patina)` |

前缀、变体同样适用：`before:bg-(--ks-kinpaku)`、`group-hover:text-(--ks-kinpaku-pale)`、`focus-visible:outline-(--ks-patina)`。

**仍须用方括号**（值不是「单独一个自定义属性」）：

- CSS 函数：`bg-[color-mix(in_oklch,var(--ks-kinpaku)_12%,transparent)]`、`bg-[linear-gradient(...)]`
- 组合值：`shadow-[0_0_12px_var(--ks-patina)]`
- 无对应 scale 的任意尺寸：`text-[0.625rem]`；有等价 scale 时优先用 scale（如 `xl:w-[17rem]` → `xl:w-68`）

写 class 前先对照：值若只是 `--token`，一律 `utility-(--token)`。

## 代码风格

### 组件目录

- 在 `src/components/` 中新增组件时，原则上一个组件使用一个同名文件夹，入口使用 `index.tsx`。
- 与组件相关的类型、Hook、样式、测试和子组件放在该组件目录内，方便后续扩展。
- 仅内容非常简单且明确不会扩展的基础组件，可以保留为单文件。

以 [`.prettierrc.json`](.prettierrc.json) 为准：`semi: false`，`singleQuote: true`，`trailingComma: "none"`，`printWidth: 155`，`arrowParens: "avoid"`。

### 注释

编写或修改代码时，在合理位置**及时**补充注释；语言与现有代码一致，优先 **中文**。

**应当注释：**

- 模块 / 导出类型 / 公共函数：简短 JSDoc，说明用途、关键约定或返回含义（参考 `src/types/api.ts`、`src/api/example.ts`）
- 非显而易见的逻辑：业务规则、边界条件、兼容性、临时方案、与后端/协议的约定（写「为什么」，而非复述代码在做什么）
- 拦截器、鉴权、环境差异、魔法数字、特殊分支等易踩坑处
- 预留扩展点或刻意未实现的行为（可用 `// 预留：...`）

**不必注释：**

- 仅重复变量名 / 函数名、或一眼可读的语句
- 逐行「叙事式」注释、大段装饰性分隔线
- 已由 TypeScript 类型充分表达的内容（除非补充类型无法表达的约束）

注释应与代码同步更新；删除或改写逻辑时同步删改对应注释，避免过时误导。

## 常用命令

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm lint:fix
```

## 给 Agent 的约束

1. 使用 **pnpm**。
2. 保持 **History 路由（无 `#`）**。
3. 无业务域：勿编造真实接口/产品文案；演示代码可删改。
4. 新页面：`pages` + `router`；状态：`stores`；类型：`types`；接口：`api` + 统一 `request`；图标：`assets/svgs` + `Icon`。
5. 沿用 Tailwind **4**（`@tailwindcss/vite`）、ESLint flat、Prettier、Axios、SVGR。引用 CSS 变量用 `border-(--ks-rule)` 这类括号简写，禁止 `border-[var(--ks-rule)]`（见「样式 → Tailwind 4：引用 CSS 变量」）。
6. 改动小而聚焦；勿擅自加 husky 或未请求依赖。
7. 按「代码风格 → 注释」在合理处及时加注释（公共 API、非显然逻辑、约定与预留）；禁止无意义废话注释；改代码时同步维护注释。
