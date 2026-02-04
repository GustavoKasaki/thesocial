'use client'
import Footer from '@/src/components/Footer/Footer'

const Dashboard = () => {
  return (
    <div className=" min-h-screen w-full flex justify-center items-center font-lato">
      <main className=" w-full h-screen max-w-6xl flex justify-center items-center p-8">
        <div className="w-full max-w-4xl flex-row md:flex-row items-center gap-8">
          <section className="flex justify-center w-full mt-12"></section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Dashboard
