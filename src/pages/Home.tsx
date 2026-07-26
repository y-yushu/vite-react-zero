import Icon from '@/components/Icon'
import StartIcon from '@/assets/svgs/start.svg?react'
import { useCounterStore } from '@/stores/counterStore'

export default function Home() {
  const count = useCounterStore(s => s.count)
  const increment = useCounterStore(s => s.increment)
  const reset = useCounterStore(s => s.reset)

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
      <div className="flex items-center gap-2">
        <Icon icon={StartIcon} size={28} color="#f5a623" />
        <h1 className="text-2xl font-medium text-slate-900">首页</h1>
        <Icon icon={StartIcon} size={20} className="text-sky-600" />
      </div>
      <p className="text-slate-600">Zustand / SVG Icon 演示</p>
      <p className="text-lg text-slate-800">count: {count}</p>
      <div className="flex gap-3">
        <button type="button" className="rounded bg-sky-600 px-4 py-2 text-white" onClick={increment}>
          +1
        </button>
        <button type="button" className="rounded border border-slate-300 px-4 py-2 text-slate-700" onClick={reset}>
          重置
        </button>
      </div>
    </main>
  )
}
