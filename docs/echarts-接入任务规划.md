# ECharts 图表渲染接入任务规划

## 目标与范围

在当前 Vite 8、React 19、TypeScript、Tailwind CSS 4 骨架中引入 Apache ECharts，用于可交互的数据图表渲染。

首次接入采用 ECharts 官方包与项目内薄封装，不额外引入第三方 React 包装器；这样可直接控制模块按需注册、图表生命周期和类型。本文仅为实施规划，不包含依赖安装或源码修改。

## 现状与原则

- 当前依赖中不含 `echarts`，包管理器为 `pnpm@11.17.0`。
- 图表仅在浏览器端渲染，当前 Vite SPA 不涉及服务端渲染适配。
- ECharts 图表容器必须有明确的宽度和高度，否则无法可靠绘制。
- 优先使用 `echarts/core` 的按需导入与 `echarts.use` 注册，避免 `import * as echarts from 'echarts'` 导入整包。
- 组件卸载时必须调用 `dispose()`；容器尺寸变化时必须调用 `resize()`。

## 实施任务

### 1. 确认版本并安装

1. 在实施当天确认 ECharts 最新稳定版、发布说明与 TypeScript 支持情况。
2. 使用既有包管理器执行 `pnpm add echarts`。
3. 仅提交 `package.json` 与 `pnpm-lock.yaml` 的预期变更，不新增 CDN 脚本、npm/yarn 锁文件或未请求的图表包装器。

验收：`pnpm install --frozen-lockfile` 正常通过，生产构建可解析 ECharts ESM 模块。

### 2. 建立模块注册边界

1. 新建图表基础模块（建议 `src/utils/echarts.ts`），统一从 `echarts/core` 导出初始化所需 API，并集中调用 `echarts.use`。
2. 初始只注册首批实际图表所需内容：相应 Chart、坐标系/提示框/图例/数据集等 Component、特性模块以及一个 Renderer。
3. 默认选择 `CanvasRenderer`，适用于常规交互图表与较多数据点；只有图表数量少、需要更清晰的矢量缩放或导出场景时，才按页面选择 `SVGRenderer`。
4. 后续增加图表类型时同步扩展该注册表，禁止页面各自重复 `echarts.use`。

验收：缺失组件能在开发期由严格 Option 类型或运行时提示快速定位；构建产物不包含未使用的大量图表模块。

### 3. 编写可复用 React 图表组件

1. 新建通用组件（建议 `src/components/EChart.tsx`），接收 `option`、`className`、`style`、加载状态、空数据状态和可选 `onEvents` 等最小必要 props。
2. 使用 `useRef` 保存容器和 ECharts 实例；在挂载时初始化，在 `option` 变化时执行 `setOption`，卸载时执行 `dispose`。
3. 使用 `ResizeObserver` 监听容器尺寸变化并调用 `resize`；同时在清理阶段解除监听，避免页面切换后的泄漏。
4. 为容器提供明确高度：由调用方以 Tailwind（如 `h-80`）或组件 `style` 指定；组件不擅自猜测业务图表高度。
5. 对数据加载中、空数据、初始化失败提供普通 React 占位内容，避免空白画布；错误日志不暴露接口敏感数据。

验收：重复进入和离开页面不会残留图表实例；窗口缩放、侧栏收起或父容器尺寸变化后图表可正确重绘。

### 4. 建立类型与配置约定

1. 使用 ECharts 导出的 `ComposeOption` 与具体系列/组件 Option 类型组合出项目实际使用的严格 Option 类型；不将核心图表配置写成 `any`。
2. 图表专属的业务数据类型就近放在页面/领域模块；跨页面复用的数据结构再放入 `src/types/`。
3. 页面只负责把领域数据转换为 Option，通用颜色、网格、Tooltip、空状态等视觉默认值可集中成配置工厂或主题模块。
4. Formatter、事件处理器仅接收可信数据；不要把外部字符串直接作为 HTML formatter 内容，避免引入 XSS 风险。

验收：新增折线图、柱状图等常用图表时，业务页面不需处理实例创建与销毁；错误的 series 或组件配置可在类型检查中尽早发现。

### 5. 与现有样式和主题协作

1. Tailwind 继续负责图表卡片的布局、间距、响应式断点和容器高度；ECharts 负责画布内元素。
2. 首次接入不编造品牌色；待设计规范确定后，在统一主题配置中定义调色板、字体、背景和文字颜色，并由 Option 工厂引用。
3. 如后续引入 Ant Design，ECharts 不直接依赖 AntD；可由同一应用主题状态分别映射为 AntD Token 与 ECharts 配色。
4. 暗色模式切换时，重新计算 Option 并调用 `setOption`，必要时使用 `notMerge` 策略；切换后验证 tooltip、坐标轴和图例对比度。

验收：图表在窄屏下不溢出，亮/暗主题下文字与数据系列均具有足够对比度。

### 6. 最小验证与性能检查

1. 在现有演示页或临时演示路由中创建最小柱状图或折线图，不虚构业务接口；数据使用清晰标注的演示数据。
2. 验证首次绘制、数据更新、容器 resize、路由切换、空数据和加载状态。
3. 执行 `pnpm lint` 与 `pnpm build`，在浏览器控制台确认不存在重复初始化、未销毁实例或尺寸为零的警告。
4. 查看生产构建体积。若图表仅在少数页面使用，将图表页面或 ECharts 模块放入路由级懒加载；如果数据量大，再评估 `large`、渐进渲染、数据采样等 ECharts 专项优化。

验收：构建与静态检查通过，图表页面首开、更新与切换稳定，且优化方案以实际体积和性能测量为依据。

## 决策记录

| 决策 | 推荐初始选择 | 何时调整 |
| --- | --- | --- |
| 集成方式 | ECharts 官方包 + 项目内 `EChart` 薄封装 | 仅在多团队需要统一高级 API 时评估包装器 |
| 模块导入 | `echarts/core` 按需注册 | 原型验证可临时全量导入，合入前必须收敛 |
| 渲染器 | Canvas | 小数据量且 SVG 导出/清晰缩放优先时选择 SVG |
| 尺寸监听 | `ResizeObserver` | 需要兼容极旧浏览器时再补充降级策略 |
| 主题 | 初期静态统一配置 | 出现亮暗主题或多品牌时接入主题状态 |

## 不在本次范围

- 不接入 ECharts GL、地图边界数据、BMap/Gaode 扩展或商业地图服务。
- 不安装第三方 React ECharts 包装器、日期库或数据处理库。
- 不创建真实数据分析接口、仪表盘业务页面或导出服务。
- 不替换既有 Tailwind、React Router、Zustand、Axios 和 SVGR 方案。

## 参考资料

- [Apache ECharts：按需导入](https://echarts.apache.org/handbook/en/basics/import/)
- [Apache ECharts：Canvas 与 SVG 的选择](https://echarts.apache.org/handbook/en/best-practices/canvas-vs-svg/)
- [Apache ECharts：快速开始](https://echarts.apache.org/handbook/en/get-started/)
