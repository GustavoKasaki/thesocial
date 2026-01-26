import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Social',
  description: 'Made by Gustavo Kasaki'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="/icon?<generated>"
          type="image/<generated>"
          sizes="<generated>"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
