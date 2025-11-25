'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Heart, MessageCircle, Send, Bookmark, Play, Pause, Volume2, VolumeX } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import MobileNavigation from '@/components/MobileNavigation'

export default function ReelsPage() {
  const [currentReel, setCurrentReel] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [likedReels, setLikedReels] = useState<number[]>([])
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  const reels = [
    { 
      id: 1, 
      video: 'https://picsum.photos/seed/reel1/400/700.jpg', // Using image as placeholder
      username: 'emma_wilson', 
      avatar: 'https://picsum.photos/seed/emma/100/100.jpg',
      caption: 'Amazing sunset view! 🌅',
      likes: 12345,
      comments: 892,
      shares: 234
    },
    { 
      id: 2, 
      video: 'https://picsum.photos/seed/reel2/400/700.jpg',
      username: 'alex_chen', 
      avatar: 'https://picsum.photos/seed/alex/100/100.jpg',
      caption: 'Morning workout routine 💪',
      likes: 8923,
      comments: 567,
      shares: 123
    },
    { 
      id: 3, 
      video: 'https://picsum.photos/seed/reel3/400/700.jpg',
      username: 'sarah_jones', 
      avatar: 'https://picsum.photos/seed/sarah/100/100.jpg',
      caption: 'Coffee time ☕',
      likes: 15678,
      comments: 1234,
      shares: 456
    },
    { 
      id: 4, 
      video: 'https://picsum.photos/seed/reel4/400/700.jpg',
      username: 'mike_brown', 
      avatar: 'https://picsum.photos/seed/mike/100/100.jpg',
      caption: 'City lights at night 🌃',
      likes: 23456,
      comments: 1789,
      shares: 678
    },
  ]

  const handleLike = (reelId: number) => {
    setLikedReels(prev => 
      prev.includes(reelId) 
        ? prev.filter(id => id !== reelId)
        : [...prev, reelId]
    )
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const handleScroll = () => {
    const container = document.getElementById('reels-container')
    if (container) {
      const scrollPosition = container.scrollTop
      const reelHeight = container.clientHeight
      const newReel = Math.round(scrollPosition / reelHeight)
      if (newReel !== currentReel && newReel >= 0 && newReel < reels.length) {
        setCurrentReel(newReel)
      }
    }
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  useEffect(() => {
    const container = document.getElementById('reels-container')
    if (container) {
      container.addEventListener('scroll', handleScroll)
      return () => container.removeEventListener('scroll', handleScroll)
    }
  }, [currentReel])

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <div className="flex pt-12">
        <Sidebar />
        <main className="flex-1 lg:ml-64">
          <div className="h-[calc(100vh-48px)] overflow-hidden">
            {/* Mobile Reels */}
            <div 
              id="reels-container"
              className="md:hidden h-full overflow-y-auto scroll-smooth"
              style={{ scrollSnapType: 'y mandatory' }}
            >
              {reels.map((reel, index) => (
                <div 
                  key={reel.id}
                  className="h-full relative scroll-snap-align-start"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  {/* Reel Video/Image */}
                  <div className="h-full bg-black flex items-center justify-center">
                    <img 
                      src={reel.video} 
                      alt={`Reel by ${reel.username}`}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Reel Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50">
                    {/* Top Info */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-8 w-8 border-2 border-white">
                          <AvatarImage src={reel.avatar} alt={reel.username} />
                          <AvatarFallback>{reel.username[0].toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <span className="text-white font-medium text-sm">{reel.username}</span>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-white">
                        <VolumeX className="h-5 w-5" />
                      </Button>
                    </div>

                    {/* Bottom Actions */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      {/* Caption */}
                      <div className="flex-1 mr-4">
                        <p className="text-white text-sm mb-2">{reel.caption}</p>
                        <div className="flex items-center space-x-4 text-white text-xs">
                          <span>{formatNumber(reel.likes)} likes</span>
                          <span>{formatNumber(reel.comments)} comments</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col items-center space-y-4">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-10 w-10 text-white"
                          onClick={() => handleLike(reel.id)}
                        >
                          <Heart className={`h-6 w-6 ${likedReels.includes(reel.id) ? 'fill-white' : ''}`} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-10 w-10 text-white">
                          <MessageCircle className="h-6 w-6" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-10 w-10 text-white">
                          <Send className="h-6 w-6" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-10 w-10 text-white">
                          <Bookmark className="h-6 w-6" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Reels Grid */}
            <div className="hidden md:block h-full overflow-y-auto">
              <div className="max-w-6xl mx-auto py-6 px-4">
                <h1 className="text-2xl font-bold text-white mb-6">Reels</h1>
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {reels.map((reel) => (
                    <div key={reel.id} className="relative group cursor-pointer">
                      <div className="aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden">
                        <img 
                          src={reel.video} 
                          alt={`Reel by ${reel.username}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 rounded-lg">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Play className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                        </div>
                        
                        {/* Bottom Info */}
                        <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <div className="flex items-center space-x-2 mb-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={reel.avatar} alt={reel.username} />
                              <AvatarFallback className="text-xs">{reel.username[0].toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <span className="text-white text-xs font-medium">{reel.username}</span>
                          </div>
                          <div className="flex items-center space-x-3 text-white text-xs">
                            <div className="flex items-center space-x-1">
                              <Heart className="h-3 w-3" />
                              <span>{formatNumber(reel.likes)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MessageCircle className="h-3 w-3" />
                              <span>{formatNumber(reel.comments)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <MobileNavigation />
    </div>
  )
}
