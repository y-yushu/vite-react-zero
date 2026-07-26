import axios, { type AxiosInstance, type AxiosRequestConfig, type InternalAxiosRequestConfig } from 'axios'
import { API_SUCCESS_CODE, ApiError, type ApiResult } from '@/types/api'

const TOKEN_KEY = 'token'

export type RequestConfig = AxiosRequestConfig & {
  /** 为 true 时不附带 Authorization */
  skipAuth?: boolean
}

type InternalRequestConfig = InternalAxiosRequestConfig & {
  skipAuth?: boolean
}

function getToken(): string | null {
  // 骨架占位：后续可改为从 Zustand 等读取
  return localStorage.getItem(TOKEN_KEY)
}

const instance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

instance.interceptors.request.use(
  (config: InternalRequestConfig) => {
    if (!config.skipAuth) {
      const token = getToken()
      if (token) {
        config.headers.set('Authorization', `Bearer ${token}`)
      }
    }
    return config
  },
  error => Promise.reject(error)
)

instance.interceptors.response.use(
  response => {
    const payload = response.data as ApiResult

    // 非标准包装（如文件流）时原样返回
    if (payload == null || typeof payload !== 'object' || !('code' in payload)) {
      return response
    }

    if (payload.code === API_SUCCESS_CODE) {
      // 拦截器解包 data；axios 类型仍要求 AxiosResponse，故做断言
      return payload.data as never
    }

    // 预留：登录失效时可在此清 token / 跳转登录
    // if (payload.code === 401) { localStorage.removeItem(TOKEN_KEY) }

    return Promise.reject(new ApiError(payload.message || '请求失败', payload.code, response))
  },
  error => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      const message =
        (error.response?.data as { message?: string } | undefined)?.message || error.message || '网络异常'

      // 预留：HTTP 401 未登录处理
      // if (status === 401) { localStorage.removeItem(TOKEN_KEY) }

      return Promise.reject(new ApiError(message, status ?? -1, error.response))
    }

    return Promise.reject(error)
  }
)

async function request<T>(config: RequestConfig): Promise<T> {
  return instance.request<T, T>(config)
}

export const http = {
  get<T>(url: string, config?: RequestConfig) {
    return request<T>({ ...config, method: 'GET', url })
  },
  post<T>(url: string, data?: unknown, config?: RequestConfig) {
    return request<T>({ ...config, method: 'POST', url, data })
  },
  put<T>(url: string, data?: unknown, config?: RequestConfig) {
    return request<T>({ ...config, method: 'PUT', url, data })
  },
  delete<T>(url: string, config?: RequestConfig) {
    return request<T>({ ...config, method: 'DELETE', url })
  }
}

export default http
