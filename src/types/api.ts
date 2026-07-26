import type { AxiosResponse } from 'axios'

/** 后端统一响应包；业务成功约定 code === 0 */
export type ApiResult<T = unknown> = {
  code: number
  data: T
  message: string
}

/** 通用分页结果 */
export type PageResult<T> = {
  list: T[]
  total: number
  page?: number
  pageSize?: number
}

/** 业务成功码 */
export const API_SUCCESS_CODE = 0

export class ApiError extends Error {
  readonly code: number
  readonly response?: AxiosResponse

  constructor(message: string, code: number, response?: AxiosResponse) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.response = response
  }
}
