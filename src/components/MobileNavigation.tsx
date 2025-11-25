'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Home, Search, PlusSquare, Video, Heart, User } from 'lucide-react'
import { Button } from './ui/button'

const MobileNavigation = () => {
  const [activeTab, setActiveTab] = useState('home')
  const router = useRouter()

  const navItems = [
    { id: 'home', icon: Home, label: 'Home', path: '/' },
    { id: 'search', icon: Search, label: 'Search', path: '/search' },
    { id: 'create', icon: PlusSquare, label: 'Create', path: '/create' },
    { id: 'reels', icon: Video, label: 'Reels', path: '/reels' },
    { id: 'profile', icon: User, label: 'Profile', path: '/profile' },
  ]

  const handleNavClick = (tabId: string, path: string) => {
    setActiveTab(tabId)
    router.push(path)
  }

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex items-center justify-around h-14">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            size="icon"
            onClick={() => handleNavClick(item.id, item.path)}
            className={`h-8 w-8 ${activeTab === item.id ? 'text-black' : 'text-gray-600'}`}
            title={item.label}
          >
            <item.icon className="h-6 w-6" />
          </Button>
        ))}
      </div>
    </div>
  )
}

export default MobileNavigation
