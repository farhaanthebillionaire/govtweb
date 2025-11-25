'use client'

import React, { useState } from 'react'
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu'
import PostDetail from './PostDetail'

interface PostProps {
  id: string
  username: string
  userAvatar: string
  image: string
  likes: number
  caption: string
  timestamp: string
  comments: Array<{
    id: string
    username: string
    text: string
  }>
}

const Post = ({ id, username, userAvatar, image, likes, caption, timestamp, comments }: PostProps) => {
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [currentLikes, setCurrentLikes] = useState(likes)
  const [comment, setComment] = useState('')
  const [showDetail, setShowDetail] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setCurrentLikes(isLiked ? currentLikes - 1 : currentLikes + 1)
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
  }

  const formatLikes = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`
    return count.toString()
  }

  const postDetailData = {
    id,
    username,
    userAvatar,
    image,
    likes: currentLikes,
    caption,
    timestamp,
    comments: comments.map((comment, index) => ({
      ...comment,
      timestamp: index === 0 ? '2h' : index === 1 ? '4h' : '6h'
    }))
  }

  if (showDetail) {
    return <PostDetail post={postDetailData} onClose={() => setShowDetail(false)} />
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-4 lg:mb-6">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={userAvatar} alt={username} />
            <AvatarFallback>{username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{username}</p>
          </div>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Report</DropdownMenuItem>
            <DropdownMenuItem>Unfollow</DropdownMenuItem>
            <DropdownMenuItem>Add to favorites</DropdownMenuItem>
            <DropdownMenuItem>Go to post</DropdownMenuItem>
            <DropdownMenuItem>Share to...</DropdownMenuItem>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Hide like count</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Post Image */}
      <div className="aspect-square bg-gray-100 cursor-pointer" onClick={() => setShowDetail(true)}>
        <img 
          src={image} 
          alt={`${username}'s post`}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Post Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleLike}
              className={`h-8 w-8 ${isLiked ? 'text-red-500' : 'text-black'}`}
            >
              <Heart className={`h-6 w-6 ${isLiked ? 'fill-current' : ''}`} />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-black">
              <MessageCircle className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-black">
              <Send className="h-6 w-6" />
            </Button>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleSave}
            className={`h-8 w-8 ${isSaved ? 'text-black' : ''}`}
          >
            <Bookmark className={`h-6 w-6 ${isSaved ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Likes */}
        <div className="mb-2">
          <p className="text-sm font-medium">{formatLikes(currentLikes)} likes</p>
        </div>

        {/* Caption */}
        <div className="mb-2">
          <p className="text-sm">
            <span className="font-medium mr-1">{username}</span>
            {caption}
          </p>
        </div>

        {/* Comments */}
        {comments.length > 0 && (
          <div className="mb-2">
            <button className="text-sm text-gray-500 hover:text-gray-700">
              View all {comments.length} comments
            </button>
            {comments.slice(0, 2).map((comment) => (
              <p key={comment.id} className="text-sm mt-1">
                <span className="font-medium mr-1">{comment.username}</span>
                {comment.text}
              </p>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <div className="mb-3">
          <p className="text-xs text-gray-500 uppercase">{timestamp}</p>
        </div>

        {/* Add Comment */}
        <div className="flex items-center border-t border-gray-100 pt-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Smile className="h-6 w-6" />
          </Button>
          <input
            type="text"
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 text-sm outline-none px-2"
          />
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-blue-500 font-medium text-sm"
            disabled={!comment.trim()}
          >
            Post
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Post
