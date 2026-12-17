import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

interface PaperShellProps {
  children: ReactNode
}

export function PaperShell({ children }: PaperShellProps) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper text-ink">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
