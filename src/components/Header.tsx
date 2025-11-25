'use client'

import React, { useState } from 'react'
import { Search, Heart, Home, PlusSquare, MessageSquare, Compass, Video } from 'lucide-react'
import InstagramTextLogo from './InstagramTextLogo'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu'

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleNavClick = (item: string) => {
    switch(item) {
      case 'Home':
        window.scrollTo({ top: 0, behavior: 'smooth' })
        break
      case 'Messages':
        alert('Messages functionality coming soon!')
        break
      case 'Create':
        alert('Create post functionality coming soon!')
        break
      case 'Explore':
        alert('Explore functionality coming soon!')
        break
      case 'Notifications':
        alert('Notifications functionality coming soon!')
        break
      case 'Profile':
        alert('Profile functionality coming soon!')
        break
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-6xl mx-auto px-0">
        <div className="flex items-center justify-between h-12">
          {/* Mobile Header */}
          <div className="md:hidden flex items-center justify-between w-full px-4">
            <div className="w-8"></div>
            <InstagramTextLogo className="text-black scale-90" />
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="icon" className="h-6 w-6 text-black" onClick={() => handleNavClick('Create')}>
                <PlusSquare className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6 text-black" onClick={() => handleNavClick('Notifications')}>
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full p-0" onClick={() => handleNavClick('Profile')}>
                <Avatar className="h-5 w-5">
                  <AvatarImage src="https://picsum.photos/seed/user1/100/100.jpg" alt="User" />
                  <AvatarFallback className="text-xs">JD</AvatarFallback>
                </Avatar>
              </Button>
            </div>
          </div>

          {/* Desktop Header */}
          <div className="hidden md:flex items-center justify-between w-full px-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <InstagramTextLogo className="text-black" />
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xs mx-8">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-300 text-sm"
                  />
                </div>
              </form>
            </div>

            {/* Navigation Icons */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="text-black" onClick={() => handleNavClick('Home')}>
                <Home className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="text-black" onClick={() => handleNavClick('Messages')}>
                <MessageSquare className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="text-black" onClick={() => handleNavClick('Create')}>
                <PlusSquare className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="text-black" onClick={() => handleNavClick('Explore')}>
                <Compass className="h-6 w-6" />
              </Button>
              <Button variant="ghost" size="icon" className="text-black" onClick={() => handleNavClick('Notifications')}>
                <Heart className="h-6 w-6" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 rounded-full p-0">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="https://picsum.photos/seed/user1/100/100.jpg" alt="User" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="https://picsum.photos/seed/user1/100/100.jpg" alt="User" />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">john_doe</p>
                        <p className="text-sm text-gray-500">John Doe</p>
                      </div>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Saved</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Switch Accounts</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Log Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
