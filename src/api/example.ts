import http from '@/utils/request'
import type { PageResult } from '@/types/api'

/**
 * Axios 使用示例（骨架演示，非真实业务接口）。
 *
 * 约定：
 * - 所有接口走 `@/utils/request`，不要单独 `axios.create`
 * - 成功时拿到的已是解包后的 `data`（见响应拦截器）
 *
 * 页面中调用示例：
 * ```ts
 * import { fetchExampleProfile, loginExample } from '@/api/example'
 *
 * const profile = await fetchExampleProfile()
 * await loginExample({ username: 'demo', password: '***' })
 * ```
 */

export type ExampleProfile = {
  id: string
  name: string
}

export type ExampleLoginPayload = {
  username: string
  password: string
}

/** GET 示例 */
export function fetchExampleProfile() {
  return http.get<ExampleProfile>('/example/profile')
}

/** GET 分页示例 */
export function fetchExampleList(params?: { page?: number; pageSize?: number }) {
  return http.get<PageResult<ExampleProfile>>('/example/list', { params })
}

/** POST 示例（登录类接口可 skipAuth） */
export function loginExample(data: ExampleLoginPayload) {
  return http.post<{ token: string }>('/example/login', data, { skipAuth: true })
}

/** PUT 示例 */
export function updateExampleProfile(data: Partial<ExampleProfile>) {
  return http.put<ExampleProfile>('/example/profile', data)
}

/** DELETE 示例 */
export function deleteExample(id: string) {
  return http.delete<void>(`/example/${id}`)
}
