'use client'

import React from 'react'
import { Plus } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'

const Stories = () => {
  const stories = [
    { id: 1, username: 'Your Story', hasStory: false, isOwn: true, avatar: 'https://picsum.photos/seed/user1/100/100.jpg' },
    { id: 2, username: 'emma_wilson', hasStory: true, isOwn: false, avatar: 'https://picsum.photos/seed/emma/100/100.jpg' },
    { id: 3, username: 'alex_chen', hasStory: true, isOwn: false, avatar: 'https://picsum.photos/seed/alex/100/100.jpg' },
    { id: 4, username: 'sarah_jones', hasStory: true, isOwn: false, avatar: 'https://picsum.photos/seed/sarah/100/100.jpg' },
    { id: 5, username: 'mike_brown', hasStory: true, isOwn: false, avatar: 'https://picsum.photos/seed/mike/100/100.jpg' },
    { id: 6, username: 'lisa_rose', hasStory: true, isOwn: false, avatar: 'https://picsum.photos/seed/lisa/100/100.jpg' },
    { id: 7, username: 'david_kim', hasStory: true, isOwn: false, avatar: 'https://picsum.photos/seed/david/100/100.jpg' },
    { id: 8, username: 'anna_taylor', hasStory: true, isOwn: false, avatar: 'https://picsum.photos/seed/anna/100/100.jpg' },
  ]

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 lg:p-4 mb-4 lg:mb-6">
      <div className="flex space-x-3 lg:space-x-4 overflow-x-auto scrollbar-hide">
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center space-y-1 min-w-[58px] lg:min-w-[66px] cursor-pointer">
            <div className="relative">
              {story.isOwn ? (
                <div className="relative">
                  <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gray-200 flex items-center justify-center">
                    <Plus className="w-5 h-5 lg:w-6 lg:h-6 text-blue-500" />
                  </div>
                  <Avatar className="w-12 h-12 lg:w-14 lg:h-14 absolute top-1 left-1">
                    <AvatarImage src={story.avatar} alt={story.username} />
                    <AvatarFallback className="text-xs">Y</AvatarFallback>
                  </Avatar>
                </div>
              ) : (
                <div className={`w-14 h-14 lg:w-16 lg:h-16 rounded-full p-0.5 ${story.hasStory ? 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600' : 'bg-gray-300'}`}>
                  <div className="w-full h-full rounded-full bg-white p-0.5">
                    <Avatar className="w-full h-full">
                      <AvatarImage src={story.avatar} alt={story.username} />
                      <AvatarFallback className="text-xs">{story.username[0].toUpperCase()}</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              )}
            </div>
            <span className="text-xs text-gray-600 truncate w-14 lg:w-16 text-center">
              {story.isOwn ? 'Your story' : story.username}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stories
