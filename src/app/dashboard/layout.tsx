import { Metadata } from 'next'

import Header from '@/src/components/Header/Header'
// import Sidebar from '@/src/components/dashboard/Sidebar'

export const metadata: Metadata = {
  title: 'TheSocial - Dashboard'
}

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      {/* <Sidebar /> */}
      {children}
    </>
  )
}
