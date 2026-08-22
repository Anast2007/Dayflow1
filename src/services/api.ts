const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

export interface UserSession {
  token: string
  email: string
  role: 'employee' | 'admin'
  name: string
  initials: string
  employeeId?: string
  department?: string
  title?: string
}

export const tokenStorage = {
  getToken: (): string | null => localStorage.getItem('dayflow_token'),
  setToken: (token: string) => localStorage.setItem('dayflow_token', token),
  removeToken: () => localStorage.removeItem('dayflow_token'),
  getUser: (): UserSession | null => {
    const raw = localStorage.getItem('dayflow_user')
    if (!raw) return null
    try {
      return JSON.parse(raw) as UserSession
    } catch {
      return null
    }
  },
  setUser: (user: UserSession) => localStorage.setItem('dayflow_user', JSON.stringify(user)),
  clear: () => {
    localStorage.removeItem('dayflow_token')
    localStorage.removeItem('dayflow_user')
  },
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = tokenStorage.getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`

  const response = await fetch(url, {
    ...options,
    headers,
  })

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`
    try {
      const errorData = await response.json()
      if (errorData && (errorData.message || errorData.error)) {
        errorMessage = errorData.message || errorData.error
      }
    } catch {
      // response not json
    }
    throw new Error(errorMessage)
  }

  // Check if response has content
  const contentType = response.headers.get('content-type')
  if (contentType && contentType.includes('application/json')) {
    return (await response.json()) as T
  }
  return null as unknown as T
}

export const apiClient = {
  get: <T>(endpoint: string, options?: RequestInit) => request<T>(endpoint, { ...options, method: 'GET' }),
  post: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    }),
  put: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    }),
  delete: <T>(endpoint: string, options?: RequestInit) => request<T>(endpoint, { ...options, method: 'DELETE' }),
}

export const api = {
  baseUrl: BASE_URL,
  client: apiClient,
  token: tokenStorage,
}
