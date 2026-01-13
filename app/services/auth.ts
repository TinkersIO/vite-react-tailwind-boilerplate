import { request } from './../utils/http-client'

export const signIn = async (credentials: { username: string; password: string }) => {
  return request('/adminauth', {
    method: 'POST',
    data: credentials,
  })
}
