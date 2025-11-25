import { Metadata } from 'next'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import Feed from '@/components/Feed'
import MobileNavigation from '@/components/MobileNavigation'
import CookieConsent from '@/components/CookieConsent'

export const metadata: Metadata = {
  title: 'Instagram',
  description: 'Instagram clone',
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex pt-12">
        <Sidebar />
        <main className="flex-1 lg:ml-64 pb-14 lg:pb-0">
          <div className="py-4 px-2 lg:py-6 lg:px-4">
            <Feed />
          </div>
        </main>
      </div>
      <MobileNavigation />
      <CookieConsent />
    </div>
  )
}
