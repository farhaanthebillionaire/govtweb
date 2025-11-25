'use client'

import React, { useState } from 'react'
import { Search, Send, Paperclip, Smile, MoreVertical, Camera } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import MobileNavigation from '@/components/MobileNavigation'

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState<number | null>(1)
  const [messageInput, setMessageInput] = useState('')

  const conversations = [
    {
      id: 1,
      username: 'emma_wilson',
      avatar: 'https://picsum.photos/seed/emma/100/100.jpg',
      lastMessage: 'Hey! How are you doing?',
      timestamp: '2m',
      unread: 2,
      online: true
    },
    {
      id: 2,
      username: 'alex_chen',
      avatar: 'https://picsum.photos/seed/alex/100/100.jpg',
      lastMessage: 'See you tomorrow!',
      timestamp: '1h',
      unread: 0,
      online: false
    },
    {
      id: 3,
      username: 'sarah_jones',
      avatar: 'https://picsum.photos/seed/sarah/100/100.jpg',
      lastMessage: 'Thanks for the help!',
      timestamp: '3h',
      unread: 1,
      online: true
    },
    {
      id: 4,
      username: 'mike_brown',
      avatar: 'https://picsum.photos/seed/mike/100/100.jpg',
      lastMessage: 'Sure, let\'s catch up soon',
      timestamp: '5h',
      unread: 0,
      online: false
    },
    {
      id: 5,
      username: 'lisa_rose',
      avatar: 'https://picsum.photos/seed/lisa/100/100.jpg',
      lastMessage: 'Great photos! 📸',
      timestamp: '1d',
      unread: 0,
      online: false
    },
  ]

  const messages = [
    {
      id: 1,
      sender: 'emma_wilson',
      text: 'Hey! How are you doing?',
      timestamp: '2:30 PM',
      isOwn: false
    },
    {
      id: 2,
      sender: 'you',
      text: 'Hi Emma! I\'m doing great, thanks for asking! How about you?',
      timestamp: '2:32 PM',
      isOwn: true
    },
    {
      id: 3,
      sender: 'emma_wilson',
      text: 'I\'m good too! Just finished my workout 💪',
      timestamp: '2:33 PM',
      isOwn: false
    },
    {
      id: 4,
      sender: 'emma_wilson',
      text: 'Want to grab coffee later?',
      timestamp: '2:34 PM',
      isOwn: false
    },
    {
      id: 5,
      sender: 'you',
      text: 'Sounds great! What time works for you?',
      timestamp: '2:35 PM',
      isOwn: true
    },
  ]

  const selectedConversation = conversations.find(c => c.id === selectedChat)

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // In a real app, this would send the message
      console.log('Sending message:', messageInput)
      setMessageInput('')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex pt-12">
        <Sidebar />
        <main className="flex-1 lg:ml-64 pb-14 lg:pb-0">
          <div className="h-[calc(100vh-48px)] flex">
            {/* Conversations List */}
            <div className={`${selectedChat ? 'hidden md:flex' : 'flex'} flex-col w-full md:w-80 border-r border-gray-200 bg-white`}>
              {/* Search */}
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search conversations"
                    className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-300 text-sm"
                  />
                </div>
              </div>

              {/* Conversations */}
              <div className="flex-1 overflow-y-auto">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedChat(conversation.id)}
                    className={`flex items-center space-x-3 p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 ${
                      selectedChat === conversation.id ? 'bg-gray-50' : ''
                    }`}
                  >
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={conversation.avatar} alt={conversation.username} />
                        <AvatarFallback>{conversation.username[0].toUpperCase()}</AvatarFallback>
                      </Avatar>
                      {conversation.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm truncate">{conversation.username}</p>
                        <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                        {conversation.unread > 0 && (
                          <span className="bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                            {conversation.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Window */}
            {selectedChat && selectedConversation ? (
              <div className="flex-1 flex flex-col bg-white">
                {/* Chat Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                  <div className="flex items-center space-x-3">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="md:hidden h-8 w-8"
                      onClick={() => setSelectedChat(null)}
                    >
                      ←
                    </Button>
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.username} />
                        <AvatarFallback>{selectedConversation.username[0].toUpperCase()}</AvatarFallback>
                      </Avatar>
                      {selectedConversation.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{selectedConversation.username}</p>
                      <p className="text-xs text-gray-500">
                        {selectedConversation.online ? 'Active now' : 'Offline'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Camera className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                          message.isOwn
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p className={`text-xs mt-1 ${message.isOwn ? 'text-blue-100' : 'text-gray-500'}`}>
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Paperclip className="h-5 w-5" />
                    </Button>
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        placeholder="Message..."
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="w-full px-3 py-2 bg-gray-100 border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-gray-300 text-sm"
                      />
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Smile className="h-5 w-5" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-blue-500"
                      onClick={handleSendMessage}
                    >
                      <Send className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex flex-1 items-center justify-center bg-white">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Paperclip className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">Your Messages</h3>
                  <p className="text-gray-500 text-sm">Send private photos and messages to a friend or group.</p>
                  <Button className="mt-4">Send Message</Button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
      <MobileNavigation />
    </div>
  )
}
