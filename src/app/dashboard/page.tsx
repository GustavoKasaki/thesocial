'use client'
import { useAuth } from '@/src/hooks/useAuth'
import Footer from '@/src/components/Footer/Footer'

const Dashboard = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen w-full flex justify-center items-center bg-primary-500 font-lato text-white">
        <p className="text-xl animate-pulse">Loading Dashboard...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center font-lato">
      <main className="w-full flex-1 max-w-6xl flex flex-col justify-center items-center p-8">
        <div className="w-full max-w-4xl text-center">
          <h1 className="text-3xl font-bold mb-4">
            Welcome, {user?.displayName || 'User'}!
          </h1>
          <section className="flex justify-center w-full mt-12">
            <div className="p-10 bg-white/10 rounded-xl border border-white/20">
              Your Social Feed is coming soon.
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Dashboard
