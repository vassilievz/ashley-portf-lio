import { useEffect, type ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

interface PaperShellProps {
  children: ReactNode
}

export function PaperShell({ children }: PaperShellProps) {
  useEffect(() => {
    function clearSectionHash() {
      const { hash, pathname, search } = window.location
      if (hash && document.getElementById(hash.slice(1))) {
        window.history.replaceState(window.history.state, '', pathname + search)
      }
    }

    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    clearSectionHash()
    window.addEventListener('hashchange', clearSectionHash)
    return () => window.removeEventListener('hashchange', clearSectionHash)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper text-ink">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
