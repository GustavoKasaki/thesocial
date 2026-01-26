'use client'
import Image from 'next/image'
import logo from '@/src/assets/logo.png'
import { useRouter } from 'next/navigation'

const SignUp = () => {
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const username = form.get('username')
    const password = form.get('password')
    // TODO: replace with real auth call
    console.log('submit', { username, password })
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
                <input
                  name="username"
                  type="text"
                  placeholder="Username"
                  required
                  autoComplete="username"
                  className="mt-1 block w-full rounded border px-3 py-2 bg-gray-100"
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  required
                  autoComplete="email"
                  className="mt-1 block w-full rounded border px-3 py-2 bg-gray-100"
                />
                <input
                  name="password"
                  type="password"
                  placeholder="Password"
                  required
                  className="mt-1 block w-full rounded border px-3 py-2 bg-gray-100"
                />
                <input
                  name="confirm-password"
                  type="password"
                  placeholder="Confirm Password"
                  required
                  className="mt-1 block w-full rounded border px-3 py-2 bg-gray-100"
                />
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

          <footer className="absolute bottom-0 left-0 w-full text-center py-2">
            <p className="text-[14px] text-tertiary-500">
              Made by Gustavo Kasaki
            </p>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default SignUp
