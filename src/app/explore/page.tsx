'use client'

import React, { useState } from 'react'
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import MobileNavigation from '@/components/MobileNavigation'

export default function ExplorePage() {
  const [likedPosts, setLikedPosts] = useState<number[]>([])

  const explorePosts = [
    { id: 1, image: 'https://picsum.photos/seed/explore1/400/400.jpg', likes: 1234, comments: 89 },
    { id: 2, image: 'https://picsum.photos/seed/explore2/400/400.jpg', likes: 5678, comments: 234 },
    { id: 3, image: 'https://picsum.photos/seed/explore3/400/400.jpg', likes: 3456, comments: 167 },
    { id: 4, image: 'https://picsum.photos/seed/explore4/400/400.jpg', likes: 8901, comments: 456 },
    { id: 5, image: 'https://picsum.photos/seed/explore5/400/400.jpg', likes: 2345, comments: 123 },
    { id: 6, image: 'https://picsum.photos/seed/explore6/400/400.jpg', likes: 6789, comments: 345 },
    { id: 7, image: 'https://picsum.photos/seed/explore7/400/400.jpg', likes: 4567, comments: 234 },
    { id: 8, image: 'https://picsum.photos/seed/explore8/400/400.jpg', likes: 7890, comments: 567 },
    { id: 9, image: 'https://picsum.photos/seed/explore9/400/400.jpg', likes: 3456, comments: 189 },
    { id: 10, image: 'https://picsum.photos/seed/explore10/400/400.jpg', likes: 5678, comments: 290 },
    { id: 11, image: 'https://picsum.photos/seed/explore11/400/400.jpg', likes: 9012, comments: 678 },
    { id: 12, image: 'https://picsum.photos/seed/explore12/400/400.jpg', likes: 1234, comments: 89 },
  ]

  const handleLike = (postId: number) => {
    setLikedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    )
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex pt-12">
        <Sidebar />
        <main className="flex-1 lg:ml-64 pb-14 lg:pb-0">
          <div className="max-w-5xl mx-auto py-6 px-4">
            {/* Explore Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Explore</h1>
              <p className="text-gray-600">Discover photos and videos from around the world</p>
            </div>

            {/* Explore Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
              {explorePosts.map((post) => (
                <div key={post.id} className="relative group cursor-pointer">
                  {/* Post Image */}
                  <div className="aspect-square bg-gray-200">
                    <img 
                      src={post.image} 
                      alt={`Explore post ${post.id}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center">
                    <div className="flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <div className="flex items-center space-x-1 text-white">
                        <Heart className="h-5 w-5" />
                        <span className="text-sm font-medium">
                          {formatNumber(likedPosts.includes(post.id) ? post.likes + 1 : post.likes)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-white">
                        <MessageCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">{formatNumber(post.comments)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 bg-white/20 backdrop-blur-sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleLike(post.id)
                      }}
                    >
                      <Heart className={`h-4 w-4 ${likedPosts.includes(post.id) ? 'fill-white text-white' : 'text-white'}`} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-8 text-center">
              <Button variant="outline" className="px-8">
                Load More
              </Button>
            </div>
          </div>
        </main>
      </div>
      <MobileNavigation />
    </div>
  )
}
