'use client'
import Image from 'next/image'
import logo from '@/src/assets/logo.png'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useAuth } from '@/src/hooks/useAuth'
import Footer from '@/src/components/Footer/Footer'

const SignUp = () => {
  const router = useRouter()
  const { login } = useAuth()
  const [errors, setErrors] = useState<{
    username?: string
    email?: string
    password?: string
    confirmPassword?: string
  }>({})

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const username = form.get('username') as string
    const email = form.get('email') as string
    const password = form.get('password') as string
    const confirmPassword = form.get('confirm-password') as string
    const displayName = form.get('displayName') as string

    const newErrors: {
      username?: string
      email?: string
      password?: string
      confirmPassword?: string
    } = {}

    // Validate username
    if (!username || username.trim() === '') {
      newErrors.username = 'Username is required'
    } else if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    }

    // Validate email
    if (!email || email.trim() === '') {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email is invalid'
    }

    // Validate password
    if (!password || password.trim() === '') {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    // Validate confirm password
    if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)

    // If no errors, proceed with signup
    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await fetch('/api/signup', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ username, email, password, displayName })
        })

        const data = await response.json()

        if (response.ok) {
          // Store user data (in production, use proper auth)
          login(data.user)
          router.push('/') // Redirect to home
        } else {
          setErrors({ email: data.error })
        }
      } catch (error) {
        setErrors({ email: 'Signup failed. Please try again.' })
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
              <p>Sign Up</p>
            </div>
          </header>

          <section className="flex justify-center w-full mt-6">
            <form
              onSubmit={handleSubmit}
              aria-labelledby="signup-heading"
              className="space-y-4"
            >
              <div className="flex flex-col gap-5 w-100">
                <div>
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
                <div>
                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    required
                    autoComplete="email"
                    className={`mt-1 block w-full rounded border px-3 py-2 bg-gray-100 ${
                      errors.email ? 'border-red-500 border-2' : ''
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <input
                    name="displayName"
                    type="text"
                    placeholder="Full Name (optional)"
                    className="mt-1 block w-full rounded border px-3 py-2 bg-gray-100"
                  />
                </div>
                <div>
                  <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    required
                    className={`mt-1 block w-full rounded border px-3 py-2 bg-gray-100 ${
                      errors.password ? 'border-red-500 border-2' : ''
                    }`}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    name="confirm-password"
                    type="password"
                    placeholder="Confirm Password"
                    required
                    className={`mt-1 block w-full rounded border px-3 py-2 bg-gray-100 ${
                      errors.confirmPassword ? 'border-red-500 border-2' : ''
                    }`}
                  />
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-4 mx-auto justify-center mt-10">
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded cursor-pointer transition-colors duration-800 hover:bg-primary-400"
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/login')}
                  className="px-4 py-2 border rounded cursor-pointer transition-colors duration-800 hover:bg-primary-500"
                >
                  Go back to Login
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

export default SignUp
