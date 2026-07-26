import { Outlet } from 'react-router'

export default function RootLayout() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-3xl flex-col px-4 py-6">
      <Outlet />
    </div>
  )
}
