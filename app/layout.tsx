import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mercedes-Benz Virtual Assistant',
  description: 'Official Mercedes-Benz customer support assistant',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
