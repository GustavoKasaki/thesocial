'use client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const Home = () => {
  const router = useRouter()

  useEffect(() => {
    const cookies = document.cookie.split(';')
    const userCookie = cookies.find((cookie) =>
      cookie.trim().startsWith('user=')
    )
    if (userCookie) {
      router.push('/dashboard')
    } else {
      router.push('/login')
    }
  }, [router])

  return null // or a loading component
}

export default Home
