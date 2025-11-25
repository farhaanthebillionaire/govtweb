'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Home, Search, Compass, Video, Heart, PlusSquare, MessageSquare, Bookmark, LogOut } from 'lucide-react'
import InstagramTextLogo from './InstagramTextLogo'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Separator } from './ui/separator'

const Sidebar = () => {
  const router = useRouter()

  const handleNavClick = (item: string, path?: string) => {
    if (path) {
      router.push(path)
    } else {
      switch(item) {
        case 'Home':
          router.push('/')
          break
        case 'Log Out':
          if (confirm('Are you sure you want to log out?')) {
            router.push('/')
          }
          break
        default:
          console.log(`${item} functionality coming soon!`)
      }
    }
  }

  return (
    <aside className="hidden lg:block fixed left-0 top-12 bottom-0 w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
      <div className="space-y-8">
        {/* Logo */}
        <div className="px-2">
          <InstagramTextLogo className="text-black" />
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          <Button 
            variant="ghost" 
            className="w-full justify-start h-11 px-2 text-black hover:bg-gray-100"
            onClick={() => handleNavClick('Home', '/')}
          >
            <Home className="h-6 w-6 mr-4" />
            <span className="text-base font-medium">Home</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start h-11 px-2 text-black hover:bg-gray-100"
            onClick={() => handleNavClick('Search', '/search')}
          >
            <Search className="h-6 w-6 mr-4" />
            <span className="text-base font-medium">Search</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start h-11 px-2 text-black hover:bg-gray-100"
            onClick={() => handleNavClick('Explore', '/explore')}
          >
            <Compass className="h-6 w-6 mr-4" />
            <span className="text-base font-medium">Explore</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start h-11 px-2 text-black hover:bg-gray-100"
            onClick={() => handleNavClick('Reels', '/reels')}
          >
            <Video className="h-6 w-6 mr-4" />
            <span className="text-base font-medium">Reels</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start h-11 px-2 text-black hover:bg-gray-100"
            onClick={() => handleNavClick('Messages', '/messages')}
          >
            <MessageSquare className="h-6 w-6 mr-4" />
            <span className="text-base font-medium">Messages</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start h-11 px-2 text-black hover:bg-gray-100"
            onClick={() => handleNavClick('Notifications', '/notifications')}
          >
            <Heart className="h-6 w-6 mr-4" />
            <span className="text-base font-medium">Notifications</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start h-11 px-2 text-black hover:bg-gray-100"
            onClick={() => handleNavClick('Create', '/create')}
          >
            <PlusSquare className="h-6 w-6 mr-4" />
            <span className="text-base font-medium">Create</span>
          </Button>

          <div 
            className="flex items-center space-x-3 px-2 h-11 hover:bg-gray-100 rounded-lg cursor-pointer"
            onClick={() => handleNavClick('Profile', '/profile')}
          >
            <Avatar className="h-6 w-6">
              <AvatarImage src="https://picsum.photos/seed/user1/100/100.jpg" alt="User" />
              <AvatarFallback className="text-xs">JD</AvatarFallback>
            </Avatar>
            <span className="text-base font-medium">Profile</span>
          </div>
        </nav>

        <Separator />

        {/* More Options */}
        <nav className="space-y-1">
          <Button 
            variant="ghost" 
            className="w-full justify-start h-11 px-2 text-black hover:bg-gray-100"
            onClick={() => handleNavClick('Saved', '/saved')}
          >
            <Bookmark className="h-6 w-6 mr-4" />
            <span className="text-base font-medium">Saved</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start h-11 px-2 text-black hover:bg-gray-100"
            onClick={() => handleNavClick('Log Out')}
          >
            <LogOut className="h-6 w-6 mr-4" />
            <span className="text-base font-medium">Log Out</span>
          </Button>
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar
