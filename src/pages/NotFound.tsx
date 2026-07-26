import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-2xl font-medium text-slate-900">404</h1>
      <p className="text-slate-600">页面不存在</p>
      <Link className="text-sky-600 underline" to="/">
        返回首页
      </Link>
    </main>
  )
}
