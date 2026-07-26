const stack = [
  { name: 'Vite 8', detail: 'SPA 构建；开发代理 /api' },
  { name: 'React 19', detail: '函数组件 + Hooks' },
  { name: 'React Router 8', detail: 'History 模式（无 #）' },
  { name: 'Tailwind CSS 4', detail: '@tailwindcss/vite；CSS 入口' },
  { name: 'Zustand', detail: '客户端全局状态' },
  { name: 'Axios', detail: '统一 request 实例与拦截器' },
  { name: 'SVGR + Icon', detail: '按需引入 *.svg?react' },
  { name: 'TypeScript', detail: '路径别名 @ → src' }
] as const

const dirs = [
  { path: 'pages/', note: '路由页面' },
  { path: 'layouts/', note: '布局（Outlet）' },
  { path: 'components/', note: '通用组件' },
  { path: 'router/', note: '路由表' },
  { path: 'stores/', note: 'Zustand store' },
  { path: 'api/', note: '按领域拆分接口' },
  { path: 'utils/request.ts', note: 'HTTP 封装' },
  { path: 'types/', note: '跨模块类型' }
] as const

const pres = ['pnpm install', 'pnpm dev', 'pnpm build', 'pnpm lint'] as const

export default function Home() {
  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-[#e8eef2] text-slate-900">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_10%_-10%,#9ec5c1_0%,transparent_55%),radial-gradient(ellipse_70%_50%_at_90%_0%,#c5d4e0_0%,transparent_50%),linear-gradient(180deg,#e8eef2_0%,#dfe8ed_45%,#f3f6f8_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.04)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)] bg-size-[48px_48px] opacity-[0.35]"
      />

      <div className="relative mx-auto flex w-full max-w-3xl flex-col px-6 pt-16 pb-20 sm:px-8 sm:pt-24">
        <section className="animate-[rise_0.7s_ease-out_both]">
          <p className="font-display text-sm tracking-[0.18em] text-teal-800/80 uppercase">pnpm · Vite SPA · TypeScript</p>
          <h1 className="font-display mt-5 text-[clamp(2rem,6vw,3.25rem)] leading-[1.1] font-semibold tracking-tight text-slate-900">
            vite-react-zero
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
            空白前端框架骨架，无业务功能。可同时用于 H5 与后续服务后台类前端工程；演示代码可替换或删除。
          </p>
        </section>

        <section className="mt-16 animate-[rise_0.7s_ease-out_0.12s_both]">
          <h2 className="font-display text-xl font-semibold tracking-tight text-slate-900">技术栈</h2>
          <p className="mt-2 text-slate-600">约定已就绪，版本以 package.json 为准。</p>
          <ul className="mt-8 divide-y divide-slate-900/10 border-y border-slate-900/10">
            {stack.map(item => (
              <li key={item.name} className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-6">
                <span className="font-medium text-slate-900">{item.name}</span>
                <span className="text-slate-600">{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 animate-[rise_0.7s_ease-out_0.24s_both]">
          <h2 className="font-display text-xl font-semibold tracking-tight text-slate-900">目录约定</h2>
          <p className="mt-2 text-slate-600">新功能按既有分层落位，勿另起平行结构。</p>
          <ul className="mt-8 space-y-3">
            {dirs.map(item => (
              <li key={item.path} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <code className="font-mono text-[0.95rem] text-teal-900">{item.path}</code>
                <span className="text-slate-600">{item.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 animate-[rise_0.7s_ease-out_0.36s_both] border-t border-slate-900/10 pt-10">
          <h2 className="font-display text-xl font-semibold tracking-tight text-slate-900">常用命令</h2>
          <pre className="mt-6 flex flex-col overflow-x-auto font-mono text-sm leading-7 text-slate-700">
            {pres.map(item => (
              <code key={item} className="font-mono text-[0.95rem] text-teal-900">
                {item}
              </code>
            ))}
          </pre>
        </section>
      </div>
    </main>
  )
}
