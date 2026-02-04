import { useState, useEffect } from 'react'

export function useAuth() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check if user is stored in cookies
    const cookies = document.cookie.split(';')
    const userCookie = cookies.find((cookie) =>
      cookie.trim().startsWith('user=')
    )
    if (userCookie) {
      const userData = userCookie.split('=')[1]
      setUser(JSON.parse(decodeURIComponent(userData)))
    }
  }, [])

  const login = (userData: any) => {
    setUser(userData)
    // Set cookie with user data, expires in 7 days
    const expires = new Date()
    expires.setTime(expires.getTime() + 7 * 24 * 60 * 60 * 1000)
    document.cookie = `user=${encodeURIComponent(JSON.stringify(userData))};expires=${expires.toUTCString()};path=/`
  }

  const logout = () => {
    setUser(null)
    // Clear the user cookie
    document.cookie = 'user=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;'
  }

  return { user, login, logout }
}
