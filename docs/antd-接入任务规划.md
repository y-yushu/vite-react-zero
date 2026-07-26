# Ant Design 接入任务规划

## 目标与范围

在当前 Vite 8、React 19、TypeScript、Tailwind CSS 4 的骨架中引入 Ant Design（以下简称 AntD），用于复杂交互与后台类界面组件；保留 Tailwind 作为页面布局、间距和少量自定义样式工具。

本规划只描述后续实施步骤，不包含依赖安装或源码改动。

## 现状结论

- 当前项目使用 `pnpm@11.17.0`，依赖中未包含 `antd`。
- Vite 已集成 React、SVGR 与 Tailwind 插件；接入 AntD 不需要额外的 Vite 插件，也不应引入旧方案中的 `babel-plugin-import` 或 Less 主题编译配置。
- 当前 React 19 满足 AntD 6 对 React 18+ 的要求。
- AntD 组件样式默认由运行时 CSS-in-JS 生成；全局重置样式需按项目选择性引入 `antd/dist/reset.css`。

## 实施任务

### 1. 锁定版本与安装依赖

1. 查看实施当日的 AntD 稳定版本、发布说明及 React 兼容性。
2. 使用项目既有包管理器安装：`pnpm add antd`。
3. 提交 `package.json` 与 `pnpm-lock.yaml` 的变更；不新增 npm 或 yarn 锁文件。

验收：`pnpm install --frozen-lockfile` 可通过，依赖树中只有预期的 AntD 相关新增项。

### 2. 建立根级 UI 配置

1. 新增就近且语义明确的根级配置组件（建议 `src/components/AppProvider.tsx`），在其中使用 AntD `ConfigProvider` 包裹应用。
2. 初始只配置必要的全局 Token，例如 `colorPrimary`、`borderRadius`、`fontFamily`；具体数值待视觉规范确定后填写，避免凭空定义品牌色。
3. 如需运行时明暗主题切换，再启用 `theme.cssVar`；单主题项目先保持默认配置，避免过早增加复杂度。
4. 将 `message`、`notification`、`Modal` 等需要继承上下文的全局反馈能力纳入设计：优先使用 AntD `App` 组件及其 hooks，而不是在业务模块直接调用静态方法。

验收：任意路由页面中的 AntD 组件均继承同一主题；全局提示组件的主题与语言配置一致。

### 3. 处理全局样式边界

1. 在 `src/index.css` 中评估并按需加入 `@import 'antd/dist/reset.css';`；保留现有 `@import 'tailwindcss';`。
2. 实测两种导入顺序后确定最终顺序，并记录原因。重点检查 `button`、`input`、标题、列表和链接等基础标签的默认样式。
3. 明确职责：Tailwind 用于布局和非 AntD 元素；AntD 组件优先通过 `ConfigProvider` Token、组件 `className` 或组件 API 定制，避免用全局选择器覆盖 `.ant-*`。
4. 不引入 AntD 4 的 Less 变量方案；不手工导入整包旧式 CSS 来替代当前版本的默认样式机制。

验收：Tailwind utilities 正常生成，AntD 的 Button、Input、Form、Table 在桌面与移动端均无明显样式冲突。

### 4. 制作最小验证页

1. 在现有演示页面或单独的临时演示路由中加入少量代表性组件：`Button`、`Form`、`Input`、`Table`、`Modal`/反馈提示。
2. 使用严格 TypeScript 类型定义表格列、表单值和事件处理函数，不使用 `any` 绕过类型检查。
3. 验证与现有 React Router 的 History 路由、Zustand store、Axios 请求封装共同使用时没有控制台警告或上下文问题。
4. 验证结束后，根据产品是否需要示例决定保留演示页面；该项目是骨架，演示不应演变为虚构业务功能。

验收：最小页面可访问，组件交互正常，控制台无 React key、受控组件或样式注入相关警告。

### 5. 质量验证与交付

1. 执行 `pnpm lint`。
2. 执行 `pnpm build`，确认 TypeScript 检查与生产构建通过。
3. 执行 `pnpm dev`，人工检查首屏、路由切换、弹层、表单与窄屏布局。
4. 检查生产构建产物体积；若 AntD 成为主要体积来源，再评估按路由懒加载页面或 AntD 6 的 `zeroRuntime`/静态样式提取方案，不作为首次接入前置条件。

## 实施决策点

| 决策 | 推荐初始选择 | 何时调整 |
| --- | --- | --- |
| AntD 定位 | 复杂表单、表格、弹层与反馈组件 | 纯展示页面可继续优先使用 Tailwind 自建样式 |
| 主题 | `ConfigProvider` Token 单主题 | 出现品牌主题或暗色模式需求时再启用 CSS 变量与主题状态 |
| 全局 reset | 引入后以实际页面回归结果确认 | 若项目已有强约束设计系统，可改为局部补偿样式 |
| 图标 | 继续沿用现有 SVG + `Icon` | 只有明确需要 AntD 图标库时才额外安装 `@ant-design/icons` |
| 性能优化 | 默认运行时样式 | 实测首屏或 CSS-in-JS 开销成为问题时再采用静态样式方案 |

## 不在本次接入范围

- 不替换现有 React Router、Zustand、Axios、SVGR 图标方案。
- 不安装 `@ant-design/icons`、日期库、Pro Components 等附加包，除非后续需求明确。
- 不建立业务接口、权限体系或后台页面。
- 不修改 Vite 代理、History 路由、Tailwind 4 配置方式。

## 参考资料

- [Ant Design：在 Vite 中使用](https://ant.design/docs/react/use-with-vite-cn/)
- [Ant Design：定制主题](https://ant.design/docs/react/customize-theme/)
- [Ant Design：使用 CSS 变量](https://ant.design/docs/react/css-variables-cn/)
