'use client'
import Image from 'next/image'
import logo from '@/src/assets/logo.png'
import { logout } from '@/src/app/api/logout/actions'

const Header = () => {
  return (
    <>
      <header className="w-full py-4 px-6 bg-secondary-500 flex items-center justify-between">
        <Image src={logo} alt="The Social Logo" height={30} />
      </header>
      <button
        className="bg-primary-500 text-white px-4 py-2 rounded-md hover:bg-primary-600 transition-colors"
        onClick={() => {
          logout()
        }}
      >
        Log out
      </button>
    </>
  )
}

export default Header
