import { http } from './http'

export const authApi = {
  login: (username, password) => http.post('/auth/login', { username, password }),
  register: ({ username, password, fullName }) =>
    http.post('/auth/register', { username, password, fullName }),
  me: () => http.get('/auth/me'),
}
