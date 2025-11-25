'use client'

import React, { useState } from 'react'
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile, ArrowLeft } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu'

interface PostDetailProps {
  post: {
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
      timestamp: string
    }>
  }
  onClose: () => void
}

const PostDetail = ({ post, onClose }: PostDetailProps) => {
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [currentLikes, setCurrentLikes] = useState(post.likes)
  const [comment, setComment] = useState('')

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

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-hidden flex flex-col">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-3 border-b border-gray-100">
        <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <p className="font-medium">Posts</p>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </div>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <Avatar className="h-8 w-8">
            <AvatarImage src={post.userAvatar} alt={post.username} />
            <AvatarFallback>{post.username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{post.username}</p>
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

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side - Image (Desktop) */}
        <div className="hidden md:flex flex-1 bg-black items-center justify-center">
          <img 
            src={post.image} 
            alt={`${post.username}'s post`}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Right Side - Comments (Desktop) / Full Content (Mobile) */}
        <div className="flex flex-col flex-1 md:max-w-md">
          {/* Mobile Image */}
          <div className="md:hidden flex-shrink-0">
            <img 
              src={post.image} 
              alt={`${post.username}'s post`}
              className="w-full object-cover"
              style={{ maxHeight: '70vh' }}
            />
          </div>

          {/* Mobile User Info */}
          <div className="md:hidden flex items-center justify-between p-3 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={post.userAvatar} alt={post.username} />
                <AvatarFallback>{post.username[0].toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{post.username}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-500 font-medium text-xs">
              Follow
            </Button>
          </div>

          {/* Actions Bar */}
          <div className="flex items-center justify-between p-3 border-b border-gray-100">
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
          <div className="px-3 py-2">
            <p className="text-sm font-medium">{formatLikes(currentLikes)} likes</p>
          </div>

          {/* Caption */}
          <div className="px-3 py-2">
            <p className="text-sm">
              <span className="font-medium mr-1">{post.username}</span>
              {post.caption}
            </p>
            <button className="text-sm text-gray-500 mt-1">more</button>
          </div>

          {/* Comments Section */}
          <div className="flex-1 overflow-y-auto px-3 py-2">
            <p className="text-sm text-gray-500 mb-3">View all {post.comments.length} comments</p>
            {post.comments.map((comment) => (
              <div key={comment.id} className="mb-3">
                <p className="text-sm">
                  <span className="font-medium mr-1">{comment.username}</span>
                  {comment.text}
                </p>
                <div className="flex items-center space-x-4 mt-1">
                  <p className="text-xs text-gray-500">{comment.timestamp}</p>
                  <button className="text-xs font-medium">Reply</button>
                </div>
              </div>
            ))}
          </div>

          {/* Timestamp */}
          <div className="px-3 py-2 border-t border-gray-100">
            <p className="text-xs text-gray-500 uppercase">{post.timestamp}</p>
          </div>

          {/* Add Comment */}
          <div className="flex items-center border-t border-gray-100 p-3">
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
    </div>
  )
}

export default PostDetail
