const TOKEN_KEY = 'kdr_token'
const ROLE_KEY = 'kdr_role'
const USER_KEY = 'kdr_user'

export const auth = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  getRole: () => localStorage.getItem(ROLE_KEY),
  getUser: () => localStorage.getItem(USER_KEY),
  isAuthenticated: () => !!localStorage.getItem(TOKEN_KEY),
  save: (token: string, role: string, username: string) => {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(ROLE_KEY, role)
    localStorage.setItem(USER_KEY, username)
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(ROLE_KEY)
    localStorage.removeItem(USER_KEY)
  },
}