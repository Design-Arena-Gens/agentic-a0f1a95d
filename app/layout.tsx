import './globals.css'
import type { Metadata } from 'next'
import { ThemeProvider } from 'next-themes'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Air.inc Clone',
  description: 'Google Drive for brands: manage static and video ads',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
