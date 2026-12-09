import '../globals.css'
import type { Metadata, Viewport } from 'next'
import { ThemeScript } from '@/components/theme'

export const metadata: Metadata = {
  title: 'Helpdesk D.P',
  description: 'Personal support',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'Helpdesk D.P' },
}

export const viewport: Viewport = { themeColor: '#2563eb' }

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id" suppressHydrationWarning><body><ThemeScript />{children}</body></html>
}
