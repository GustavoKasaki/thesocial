import { useState, useEffect } from 'react'

export function useAuth() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cookies = document.cookie.split(';')
    const userCookie = cookies.find((cookie) =>
      cookie.trim().startsWith('user=')
    )

    if (userCookie) {
      try {
        const userData = userCookie.split('=')[1]
        setUser(JSON.parse(decodeURIComponent(userData)))
      } catch (e) {
        console.error('Cookie parse error', e)
      }
    }
    setLoading(false)
  }, [])

  const login = (userData: any) => {
    console.log('Setting cookie for:', userData)

    setUser(userData)
    // Set cookie with user data, expires in 7 days
    const expires = new Date()
    expires.setTime(expires.getTime() + 7 * 24 * 60 * 60 * 1000)
    // document.cookie = `user=${encodeURIComponent(JSON.stringify(userData))};expires=${expires.toUTCString()};path=/`
    document.cookie = `user=${encodeURIComponent(JSON.stringify(userData))};path=/;max-age=604800`

    console.log('Current cookies after set:', document.cookie)
  }

  const logout = () => {
    setUser(null)
    // Clear the user cookie
    document.cookie = 'user=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;'
  }

  return { user, login, logout, loading }
}
