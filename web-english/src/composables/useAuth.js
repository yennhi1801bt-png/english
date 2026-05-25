const STORAGE_KEY = 'english-admin'

export function isAuthenticated() {
  return sessionStorage.getItem(STORAGE_KEY) === 'true'
}

export function login(email, password) {
  const ok =
    email?.trim().toLowerCase() === 'admin@gmail.com' && password === '123456'
  if (ok) {
    sessionStorage.setItem(STORAGE_KEY, 'true')
  }
  return ok
}

export function logout() {
  sessionStorage.removeItem(STORAGE_KEY)
}
