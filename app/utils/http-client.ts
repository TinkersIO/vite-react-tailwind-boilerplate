import axios, { type AxiosRequestConfig, type AxiosResponse, AxiosError } from 'axios'

const API_URL: string = import.meta.env.VITE_API_BASE || ''

// Custom error classes for specific error scenarios
export class NetworkError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'NetworkError'
  }
}

export class APIError extends Error {
  status: number
  response: AxiosResponse

  constructor(message: string, status: number, response: AxiosResponse) {
    super(message)
    this.name = 'APIError'
    this.status = status
    this.response = response
  }
}

export class AuthenticationError extends APIError {
  override status: number

  constructor(message: string, status: number, response: AxiosResponse) {
    super(message, status, response)
    this.name = 'AuthenticationError'
    this.status = status
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ValidationError'
  }
}

export type AppError = NetworkError | APIError | AuthenticationError | ValidationError

interface RequestOptions extends Omit<AxiosRequestConfig, 'url' | 'baseURL'> {
  bearerToken?: string
}

// Generic axios wrapper with type support
export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { bearerToken, headers = {}, ...restOptions } = options

  try {
    const requestHeaders = {
      'Content-Type': 'application/json',
      ...(bearerToken && { Authorization: `Bearer ${bearerToken}` }),
      ...headers,
    }

    const response = await axios({
      url: `${API_URL}${url}`,
      headers: requestHeaders,
      ...restOptions,
    })

    // Axios automatically handles JSON parsing and throws for non-2xx status codes
    // But we need to validate the content type like the fetch version
    const contentType = response.headers['content-type']
    if (!contentType || !contentType.includes('application/json')) {
      throw new ValidationError('Response is not JSON')
    }

    return response.data as T
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError

      // Network errors (no response received)
      if (!axiosError.response) {
        throw new NetworkError('Network request failed')
      }

      const status = axiosError.response.status

      // Authentication errors
      if ([401, 403].includes(status)) {
        throw new AuthenticationError(
          `Authentication error! status: ${status}`,
          status,
          axiosError.response
        )
      }

      // Other API errors
      throw new APIError(`HTTP error! status: ${status}`, status, axiosError.response)
    }

    // Re-throw any other errors (like ValidationError)
    throw error
  }
}
