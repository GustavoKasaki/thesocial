'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useAuth } from '@/src/hooks/useAuth'
import logo from '@/src/assets/logo.png'
import Footer from '@/src/components/Footer/Footer'

const Login = () => {
  const router = useRouter()
  const { login } = useAuth()
  const [errors, setErrors] = useState<{
    username?: string
    password?: string
  }>({})

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const username = form.get('username') as string
    const password = form.get('password') as string

    const newErrors: { username?: string; password?: string } = {}

    // Validate username
    if (!username || username.trim() === '') {
      newErrors.username = 'Username is required'
    } else if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    }

    // Validate password
    if (!password || password.trim() === '') {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)

    // If no errors, proceed with login
    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ username, password })
        })

        const data = await response.json()

        if (response.ok) {
          // Store user data (in production, use proper auth)
          login(data.user)
          router.push('/dashboard') // Redirect to Dashboard after login
        } else {
          setErrors({ password: data.error })
        }
      } catch (error) {
        setErrors({ password: 'Login failed. Please try again.' })
      }
    }
  }

  return (
    <div className="bg-primary-500 min-h-screen w-full flex justify-center items-center font-lato">
      <main className="bg-secondary-500 w-full h-screen max-w-6xl flex justify-center items-center p-8">
        <div className="w-full max-w-4xl flex-row md:flex-row items-center gap-8">
          <header className="flex-1 flex flex-col items-center text-center">
            <Image src={logo} alt="The Social Logo" width={600} />
            <div className="mt-12 text-4xl grid gap-2">
              <p>Connect with your friends.</p>
              <p>Share what you do.</p>
              <p>Meet new people.</p>
              <p>Live.</p>
            </div>
          </header>

          <section className="flex justify-center w-full mt-12">
            <form
              onSubmit={handleSubmit}
              aria-labelledby="login-heading"
              className="space-y-4"
            >
              <div className="flex gap-5 w-150">
                <div className="w-full">
                  <input
                    name="username"
                    type="text"
                    placeholder="Username"
                    required
                    autoComplete="username"
                    className={`mt-1 block w-full rounded border px-3 py-2 bg-gray-100 ${
                      errors.username ? 'border-red-500 border-2' : ''
                    }`}
                    onChange={() =>
                      setErrors((prev) => ({ ...prev, username: '' }))
                    }
                  />
                  {errors.username && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.username}
                    </p>
                  )}
                </div>
                <div className="w-full">
                  <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    required
                    autoComplete="current-password"
                    className={`mt-1 block w-full rounded border px-3 py-2 bg-gray-100 ${
                      errors.password ? 'border-red-500 border-2' : ''
                    }`}
                    onChange={() =>
                      setErrors((prev) => ({ ...prev, password: '' }))
                    }
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-center gap-2">
                <input
                  type="checkbox"
                  name="Remember me"
                  id="remember"
                  className="cursor-pointer"
                />
                <label htmlFor="remember" className="cursor-pointer">
                  Remember me
                </label>
              </div>

              <div className="flex gap-4 mx-auto justify-center">
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded cursor-pointer transition-colors duration-800 hover:bg-primary-400"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/signup')}
                  className="px-4 py-2 border rounded cursor-pointer transition-colors duration-800 hover:bg-primary-500"
                >
                  Sign Up
                </button>
              </div>
            </form>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  )
}

export default Login
