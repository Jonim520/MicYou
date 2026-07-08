export interface HttpResponse {
  code: number
  message: string
  data?: any
}

export async function httpRequest(
  url: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  data?: any
): Promise<HttpResponse> {
  return new Promise((resolve, reject) => {
    uniCloud.callFunction({
      name: url,
      data: {
        method,
        ...data
      },
      success: (res) => {
        resolve(res.result as HttpResponse)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

export async function get<T = any>(url: string, params?: any): Promise<T> {
  const res = await httpRequest(url, 'GET', params)
  return res.data as T
}

export async function post<T = any>(url: string, data?: any): Promise<T> {
  const res = await httpRequest(url, 'POST', data)
  return res.data as T
}

export async function put<T = any>(url: string, data?: any): Promise<T> {
  const res = await httpRequest(url, 'PUT', data)
  return res.data as T
}

export async function del<T = any>(url: string, data?: any): Promise<T> {
  const res = await httpRequest(url, 'DELETE', data)
  return res.data as T
}
